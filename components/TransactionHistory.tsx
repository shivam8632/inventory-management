"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Clock, FileText } from "lucide-react";
import type { Transaction, InventoryItem } from "../lib/data";
import { cn } from "../lib/utils";

interface TransactionHistoryProps {
  transactions: Transaction[];
  inventory: InventoryItem[];
}

export function TransactionHistory({ transactions, inventory }: TransactionHistoryProps) {
  // Sort by date descending
  const sorted = [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col h-full">
      <div className="p-5 border-b border-border flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">Recent Transactions</h2>
        <button className="text-sm font-medium text-primary hover:text-primary/80 transition-colors">
          View All
        </button>
      </div>
      <div className="flex-1 overflow-auto p-5">
        <div className="relative border-l border-border/60 ml-4 space-y-6 pb-4">
          {sorted.map((tx, i) => {
            const item = inventory.find(i => i.id === tx.itemId);
            const isOut = tx.type === "OUT";
            
            return (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                key={tx.id} 
                className="relative pl-6"
              >
                <div className={cn(
                  "absolute -left-[11px] top-1 w-5 h-5 rounded-full flex items-center justify-center ring-4 ring-card",
                  isOut ? "bg-rose-100 text-rose-600 dark:bg-rose-900/40 dark:text-rose-400" : "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400"
                )}>
                  {isOut ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                </div>
                
                <div className="bg-muted/30 p-4 rounded-xl border border-border/50 hover:bg-muted/50 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <span className={cn(
                        "text-xs font-semibold px-2 py-0.5 rounded-md",
                        isOut ? "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400" : "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                      )}>
                        {tx.type}
                      </span>
                      <span className="text-sm font-medium text-foreground">{item?.name || "Unknown Item"}</span>
                    </div>
                    <span className="text-sm font-semibold whitespace-nowrap">
                      {isOut ? "-" : "+"}{tx.quantity.toLocaleString()} {item?.unit || "qty"}
                    </span>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs text-muted-foreground mt-2">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{new Date(tx.date).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FileText className="w-3.5 h-3.5" />
                      <span>{tx.party}</span>
                    </div>
                  </div>
                  {tx.notes && (
                    <div className="italic text-xs text-muted-foreground mt-2 pt-2 border-t border-border/50">
                      Note: {tx.notes}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
