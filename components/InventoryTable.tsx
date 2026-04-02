"use client";

import { motion } from "framer-motion";
import { Plus, MoreHorizontal } from "lucide-react";
import type { InventoryItem } from "../lib/data";
import { cn } from "../lib/utils";

interface InventoryTableProps {
  items: InventoryItem[];
  onOpenAddModal: () => void;
}

export function InventoryTable({ items, onOpenAddModal }: InventoryTableProps) {
  return (
    <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col h-full">
      <div className="p-5 border-b border-border flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Inventory List</h2>
          <p className="text-sm text-muted-foreground mt-1">Manage your current stock and items</p>
        </div>
        <button
          onClick={onOpenAddModal}
          className="flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add Item</span>
        </button>
      </div>

      <div className="flex-1 overflow-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-muted-foreground uppercase bg-muted/40 sticky top-0 z-10 hidden sm:table-header-group">
            <tr>
              <th className="px-6 py-4 font-medium rounded-tl-xl border-b border-border">Item Name</th>
              <th className="px-6 py-4 font-medium border-b border-border">Category</th>
              <th className="px-6 py-4 font-medium border-b border-border">Stock Level</th>
              <th className="px-6 py-4 font-medium border-b border-border">Value / Unit</th>
              <th className="px-6 py-4 font-medium text-right rounded-tr-xl border-b border-border">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {items.map((item, i) => (
              <motion.tr
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                key={item.id}
                className="group hover:bg-muted/30 transition-colors flex flex-col sm:table-row py-4 sm:py-0 border-b border-border sm:border-b-0"
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="font-medium text-foreground">{item.name}</div>
                  <div className="text-xs text-muted-foreground sm:hidden mt-0.5">{item.category}</div>
                </td>
                <td className="px-6 py-3 whitespace-nowrap hidden sm:table-cell">
                  <span className={cn(
                    "px-2.5 py-1 text-xs font-medium rounded-full",
                    item.category === "Raw Material" ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" :
                    item.category === "Processed" ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" :
                    item.category === "Finished Good" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" :
                    "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400"
                  )}>
                    {item.category}
                  </span>
                </td>
                <td className="px-6 py-3 whitespace-nowrap flex sm:table-cell justify-between items-center">
                  <span className="sm:hidden text-xs text-muted-foreground">Stock:</span>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-foreground">{item.stock.toLocaleString()}</span>
                    <span className="text-xs text-muted-foreground">{item.unit}</span>
                  </div>
                </td>
                <td className="px-6 py-3 whitespace-nowrap hidden sm:table-cell text-muted-foreground">
                  ${item.valuePerUnit.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </td>
                <td className="px-6 py-3 whitespace-nowrap text-right hidden sm:table-cell">
                  <button className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
        {items.length === 0 && (
          <div className="p-12 text-center text-muted-foreground text-sm">
            No items in inventory. Add one to get started.
          </div>
        )}
      </div>
    </div>
  );
}
