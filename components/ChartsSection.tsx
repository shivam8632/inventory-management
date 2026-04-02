"use client";

import { useMemo } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { InventoryItem, Transaction } from "../lib/data";

interface ChartsSectionProps {
  inventory: InventoryItem[];
  transactions: Transaction[];
}

export function ChartsSection({ inventory, transactions }: ChartsSectionProps) {
  // Generate dummy trend data based on transactions
  const trendData = useMemo(() => {
    return [
      { name: "Mon", stockIn: 400, stockOut: 240 },
      { name: "Tue", stockIn: 300, stockOut: 139 },
      { name: "Wed", stockIn: 200, stockOut: 980 },
      { name: "Thu", stockIn: 278, stockOut: 390 },
      { name: "Fri", stockIn: 189, stockOut: 480 },
      { name: "Sat", stockIn: 239, stockOut: 380 },
      { name: "Sun", stockIn: 349, stockOut: 430 },
    ];
  }, []);

  const categoryData = useMemo(() => {
    const cats = inventory.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    return Object.entries(cats).map(([name, value]) => ({ name, value }));
  }, [inventory]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 bg-card border border-border rounded-2xl shadow-sm p-6 flex flex-col">
        <h3 className="text-base font-semibold mb-6">Stock Movement (7 Days)</h3>
        <div className="flex-1 w-full min-h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorIn" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorOut" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} stroke="var(--muted-foreground)" />
              <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} stroke="var(--muted-foreground)" />
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
              <Tooltip 
                contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)', borderRadius: '8px', color: 'var(--foreground)' }}
                itemStyle={{ color: 'var(--foreground)' }}
              />
              <Area type="monotone" dataKey="stockIn" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorIn)" />
              <Area type="monotone" dataKey="stockOut" stroke="#f43f5e" strokeWidth={2} fillOpacity={1} fill="url(#colorOut)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-card border border-border rounded-2xl shadow-sm p-6 flex flex-col">
        <h3 className="text-base font-semibold mb-6">Items by Category</h3>
        <div className="flex-1 w-full min-h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryData} layout="vertical" margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} stroke="var(--foreground)" width={100} />
              <Tooltip 
                cursor={{ fill: 'var(--muted)' }} 
                contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)', borderRadius: '8px', color: 'var(--foreground)' }}
              />
              <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
