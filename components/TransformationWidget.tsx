"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Settings2, Package2 } from "lucide-react";
import type { InventoryItem, TransformationRule } from "../lib/data";

interface TransformationWidgetProps {
  inventory: InventoryItem[];
  rules: TransformationRule[];
  onTransform: (sourceId: string, outId: string, sourceQty: number, outQty: number) => void;
}

export function TransformationWidget({ inventory, rules, onTransform }: TransformationWidgetProps) {
  const [selectedRuleId, setSelectedRuleId] = useState<string>(rules[0]?.id || "");
  const [quantityToConvert, setQuantityToConvert] = useState<number>(1);

  const selectedRule = rules.find(r => r.id === selectedRuleId);
  const sourceItem = inventory.find(i => i.id === selectedRule?.sourceItemId);
  const outItem = inventory.find(i => i.id === selectedRule?.outputItemId);

  const expectedOutput = selectedRule ? quantityToConvert * selectedRule.conversionRate : 0;
  const canConvert = sourceItem && quantityToConvert > 0 && quantityToConvert <= sourceItem.stock;

  const handleTransform = () => {
    if (canConvert && selectedRule) {
      onTransform(selectedRule.sourceItemId, selectedRule.outputItemId, quantityToConvert, expectedOutput);
      setQuantityToConvert(1);
    }
  };

  return (
    <div className="bg-card border border-border rounded-2xl shadow-sm p-6 overflow-hidden">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400 flex items-center justify-center">
          <Settings2 className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Transformation Engine</h2>
          <p className="text-sm text-muted-foreground">Convert raw materials into processed items</p>
        </div>
      </div>

      <div className="space-y-5">
        <div>
          <label className="block text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wider">
            Select Operation
          </label>
          <select 
            value={selectedRuleId}
            onChange={(e) => setSelectedRuleId(e.target.value)}
            className="w-full h-10 px-3 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
          >
            {rules.map(rule => {
              const src = inventory.find(i => i.id === rule.sourceItemId);
              const out = inventory.find(i => i.id === rule.outputItemId);
              return (
                <option key={rule.id} value={rule.id}>
                  {src?.name} → {out?.name}
                </option>
              );
            })}
          </select>
        </div>

        {sourceItem && outItem && (
          <div className="flex flex-col md:flex-row items-center gap-4 bg-muted/30 p-4 rounded-xl border border-border/50">
            <div className="flex-1 w-full flex flex-col gap-2">
              <span className="text-xs text-muted-foreground font-medium">Source Material</span>
              <div className="flex items-center gap-3 bg-card px-4 py-3 rounded-lg border border-border shadow-sm">
                <Package2 className="w-5 h-5 text-muted-foreground" />
                <div className="flex-1">
                  <div className="text-sm font-medium">{sourceItem.name}</div>
                  <div className="text-xs text-muted-foreground">Stock: {sourceItem.stock} {sourceItem.unit}</div>
                </div>
                <div className="w-20">
                  <input
                    type="number"
                    min="1"
                    max={sourceItem.stock}
                    value={quantityToConvert || ""}
                    onChange={(e) => setQuantityToConvert(parseInt(e.target.value) || 0)}
                    className="w-full h-8 px-2 text-right text-sm border-b border-border bg-transparent focus:outline-none focus:border-primary"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center p-2 text-muted-foreground rotate-90 md:rotate-0">
              <ArrowRight className="w-5 h-5" />
            </div>

            <div className="flex-1 w-full flex flex-col gap-2">
              <span className="text-xs text-muted-foreground font-medium">Expected Output</span>
              <div className="flex items-center gap-3 bg-card px-4 py-3 rounded-lg border border-border shadow-sm">
                <Package2 className="w-5 h-5 text-primary" />
                <div className="flex-1">
                  <div className="text-sm font-medium">{outItem.name}</div>
                  <div className="text-xs text-muted-foreground">Rate: {selectedRule?.conversionRate}x</div>
                </div>
                <div className="font-semibold text-primary">
                  +{expectedOutput.toLocaleString()} <span className="text-xs font-normal text-muted-foreground ml-1">{outItem.unit}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {sourceItem && quantityToConvert > sourceItem.stock && (
          <div className="text-sm text-destructive mt-2">
            Insufficient stock for this conversion!
          </div>
        )}

        <div className="pt-2">
          <button
            onClick={handleTransform}
            disabled={!canConvert}
            className="w-full h-11 flex items-center justify-center gap-2 bg-foreground text-background hover:bg-foreground/90 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg text-sm font-medium transition-all shadow-sm"
          >
            <Settings2 className="w-4 h-4" />
            Execute Transformation
          </button>
        </div>
      </div>
    </div>
  );
}
