"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Package, TrendingUp, AlertCircle, ArrowRightLeft } from "lucide-react";

import { initialInventory, transformationRules, initialTransactions, type Transaction, type InventoryItem } from "../lib/data";
import { Sidebar, type TabId } from "../components/Sidebar";
import { Topbar } from "../components/Topbar";
import { KpiCard } from "../components/KpiCard";
import { InventoryTable } from "../components/InventoryTable";
import { AddItemModal } from "../components/AddItemModal";
import { TransformationWidget } from "../components/TransformationWidget";
import { ChartsSection } from "../components/ChartsSection";
import { TransactionHistory } from "../components/TransactionHistory";

export default function Home() {
    const [activeTab, setActiveTab] = useState<TabId>("dashboard");
    const [inventory, setInventory] = useState<InventoryItem[]>(initialInventory);
    const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    // Computed Dashboard Metrics
    const totalItems = inventory.reduce((acc, item) => acc + item.stock, 0);
    const totalValue = inventory.reduce((acc, item) => acc + (item.stock * item.valuePerUnit), 0);
    const lowStockItems = inventory.filter(item => item.stock < 100).length;

    const handleAddTransaction = (itemId: string, type: "IN" | "OUT", qty: number, party: string, notes?: string) => {
        // 1. Log transaction
        const newTx: Transaction = {
            id: `tx_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
            itemId,
            type,
            quantity: qty,
            party,
            date: new Date().toISOString(),
            notes,
        };
        setTransactions(prev => [newTx, ...prev]);

        // 2. Adjust inventory
        setInventory(prev => prev.map(item => {
            if (item.id === itemId) {
                const newStock = type === "IN" ? item.stock + qty : item.stock - qty;
                return { ...item, stock: Math.max(0, newStock) }; // prevent negative stock
            }
            return item;
        }));
    };

    const handleTransform = (sourceId: string, outId: string, sourceQty: number, outQty: number) => {
        const now = new Date().toISOString();

        const outTx: Transaction = {
            id: `tx_${Date.now()}_out_${Math.random().toString(36).slice(2, 7)}`,
            itemId: sourceId,
            type: "OUT",
            quantity: sourceQty,
            party: "Internal System",
            date: now,
            notes: "Used in Transformation",
        };

        const inTx: Transaction = {
            id: `tx_${Date.now()}_in_${Math.random().toString(36).slice(2, 7)}`,
            itemId: outId,
            type: "IN",
            quantity: outQty,
            party: "Internal System",
            date: now,
            notes: "Produced via Transformation",
        };

        setTransactions(prev => [inTx, outTx, ...prev]);

        setInventory(prev => prev.map(item => {
            if (item.id === sourceId) {
                return { ...item, stock: Math.max(0, item.stock - sourceQty) };
            }
            if (item.id === outId) {
                return { ...item, stock: item.stock + outQty };
            }
            return item;
        }));
    };

    return (
        <div className="flex h-screen overflow-hidden bg-background">
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

            <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
                <Topbar />

                <main className="flex-1 overflow-y-auto p-4 md:p-8 space-y-8">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="h-full flex flex-col space-y-8"
                        >
                            {activeTab === "dashboard" && (
                                <>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                        <KpiCard
                                            title="Total Inventory Value"
                                            value={`$${totalValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
                                            icon={<TrendingUp className="w-5 h-5" />}
                                            trend="+2.4%"
                                            trendLabel="from last month"
                                            isPositive={true}
                                        />
                                        <KpiCard
                                            title="Total Items in Stock"
                                            value={totalItems.toLocaleString()}
                                            icon={<Package className="w-5 h-5" />}
                                            trend="+12%"
                                            trendLabel="from last week"
                                            isPositive={true}
                                        />
                                        <KpiCard
                                            title="Low Stock Alerts"
                                            value={lowStockItems}
                                            icon={<AlertCircle className="w-5 h-5 text-rose-500" />}
                                            className={lowStockItems > 0 ? "border-rose-200 dark:border-rose-900/50" : ""}
                                        />
                                        <KpiCard
                                            title="Total Transactions"
                                            value={transactions.length}
                                            icon={<ArrowRightLeft className="w-5 h-5" />}
                                        />
                                    </div>

                                    <ChartsSection inventory={inventory} transactions={transactions} />

                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                        <TransformationWidget
                                            inventory={inventory}
                                            rules={transformationRules}
                                            onTransform={handleTransform}
                                        />
                                        <div className="h-[400px]">
                                            <TransactionHistory transactions={transactions} inventory={inventory} />
                                        </div>
                                    </div>
                                </>
                            )}

                            {activeTab === "inventory" && (
                                <div className="flex-1 h-[calc(100vh-8rem)]">
                                    <InventoryTable
                                        items={inventory}
                                        onOpenAddModal={() => setIsAddModalOpen(true)}
                                    />
                                </div>
                            )}

                            {activeTab === "transformations" && (
                                <div className="max-w-3xl mx-auto w-full pt-4">
                                    <TransformationWidget
                                        inventory={inventory}
                                        rules={transformationRules}
                                        onTransform={handleTransform}
                                    />
                                </div>
                            )}

                            {activeTab === "transactions" && (
                                <div className="flex-1 h-[calc(100vh-8rem)]">
                                    <TransactionHistory transactions={transactions} inventory={inventory} />
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </main>
            </div>

            <AddItemModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                inventory={inventory}
                onSave={handleAddTransaction}
            />
        </div>
    );
}
