"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";
import { cn } from "../lib/utils";

interface KpiCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: string;
  trendLabel?: string;
  isPositive?: boolean;
  className?: string;
}

export function KpiCard({ title, value, icon, trend, trendLabel, isPositive, className }: KpiCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("p-5 rounded-2xl border border-border bg-card shadow-sm", className)}
    >
      <div className="flex items-center justify-between pb-3">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        <div className="w-9 h-9 rounded-full bg-muted/60 flex items-center justify-center text-muted-foreground">
          {icon}
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <div className="text-2xl font-semibold tracking-tight text-foreground">{value}</div>
        {(trend || trendLabel) && (
          <div className="flex items-center gap-1.5 mt-1">
            {trend && (
              <span className={cn("text-xs font-medium", isPositive ? "text-emerald-500" : "text-destructive")}>
                {trend}
              </span>
            )}
            {trendLabel && (
              <span className="text-xs text-muted-foreground">
                {trendLabel}
              </span>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
