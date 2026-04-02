"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Save } from "lucide-react";
import { useState } from "react";
import type { InventoryItem } from "../lib/data";

interface AddItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  inventory: InventoryItem[];
  onSave: (itemId: string, type: "IN" | "OUT", qty: number, party: string, notes?: string) => void;
}

export function AddItemModal({ isOpen, onClose, inventory, onSave }: AddItemModalProps) {
  const [itemId, setItemId] = useState(inventory[0]?.id || "");
  const [type, setType] = useState<"IN" | "OUT">("IN");
  const [qty, setQty] = useState<number>(0);
  const [party, setParty] = useState("");
  const [notes, setNotes] = useState("");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (qty > 0 && party && itemId) {
      onSave(itemId, type, qty, party, notes);
      onClose();
      // Reset
      setQty(0);
      setParty("");
      setNotes("");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40"
          />
          <div className="fixed inset-0 flex items-center justify-center p-4 z-50 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-card w-full max-w-md rounded-2xl border border-border shadow-lg pointer-events-auto"
            >
              <div className="flex items-center justify-between p-5 border-b border-border">
                <h2 className="text-lg font-semibold">New Transaction</h2>
                <button 
                  onClick={onClose}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-muted text-muted-foreground transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSave} className="p-5 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wider">
                      Item
                    </label>
                    <select
                      value={itemId}
                      onChange={(e) => setItemId(e.target.value)}
                      required
                      className="w-full h-10 px-3 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    >
                      {inventory.map(item => (
                        <option key={item.id} value={item.id}>{item.name} ({item.stock} in stock)</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wider">
                      Type
                    </label>
                    <div className="flex bg-muted p-1 rounded-lg">
                      <button
                        type="button"
                        onClick={() => setType("IN")}
                        className={`flex-1 text-xs font-medium h-8 rounded-md transition-all ${type === "IN" ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                      >
                        Stock IN
                      </button>
                      <button
                        type="button"
                        onClick={() => setType("OUT")}
                        className={`flex-1 text-xs font-medium h-8 rounded-md transition-all ${type === "OUT" ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                      >
                        Stock OUT
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wider">
                      Quantity
                    </label>
                    <input
                      type="number"
                      min="1"
                      required
                      value={qty || ""}
                      onChange={(e) => setQty(parseInt(e.target.value) || 0)}
                      className="w-full h-10 px-3 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="block text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wider">
                      Party / Department
                    </label>
                    <input
                      type="text"
                      required
                      value={party}
                      onChange={(e) => setParty(e.target.value)}
                      placeholder="e.g. Acme Corp, Factory Floor"
                      className="w-full h-10 px-3 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="block text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wider">
                      Notes (Optional)
                    </label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      rows={2}
                      className="w-full p-3 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                    ></textarea>
                  </div>
                </div>

                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-sm"
                  >
                    <Save className="w-4 h-4" />
                    Save Entry
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
