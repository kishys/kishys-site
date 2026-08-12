"use client";

import React from "react";
import { PositionItem, AwardItem } from "@/data";

interface ProgressionReceiptProps {
  positions?: PositionItem[];
  defaultDate: string;
}

export function ProgressionReceipt({
  positions = [],
  defaultDate,
}: ProgressionReceiptProps) {
  if (!positions || positions.length === 0) {
    return null;
  }

  return (
    <div className="space-y-2 pt-2">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground/80">
          03 · positions receipt
        </span>
        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-medium">
          ROLES: {positions.length}
        </span>
      </div>

      <div className="rounded-xl border border-border/80 bg-card/60 p-4 shadow-xs space-y-3 transition-all duration-300 hover:border-emerald-500/30">
        {/* Receipt Header Bar */}
        <div className="flex items-center justify-between border-b border-border/60 pb-2.5 text-xs font-mono">
          <span className="font-semibold text-foreground">
            ROLE PROGRESSION & TIMELINE
          </span>
          <span className="text-muted-foreground/70">ARCHIVED ROLES</span>
        </div>

        {/* Receipt Timeline Rows (Emerald Curve Border, No Numbers, No Emojis) */}
        <div className="space-y-2">
          {positions.map((pos, idx) => {
            const title = typeof pos === "string" ? pos : pos.title;
            const posDate =
              typeof pos === "string" ? defaultDate : pos.date || defaultDate;

            return (
              <div
                key={idx}
                className="group flex items-center justify-between gap-3 p-2.5 rounded-lg border border-border/50 border-l-2 border-l-emerald-500 bg-background/60 hover:border-emerald-500/40 hover:bg-emerald-500/5 transition-all"
              >
                <span className="text-sm font-medium text-foreground truncate">
                  {title}
                </span>
                <span className="text-xs font-mono font-medium text-emerald-500/90 shrink-0 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                  {posDate}
                </span>
              </div>
            );
          })}
        </div>

        {/* Receipt Footer Note */}
        <div className="flex items-center justify-between pt-2 border-t border-border/40 text-[11px] font-mono text-muted-foreground/70">
          <span>STATUS: ALL POSITIONS ARCHIVED</span>
          <span>RECEIPT ID: #LOG-{positions.length}00</span>
        </div>
      </div>
    </div>
  );
}

interface AwardsRegistryProps {
  awards?: AwardItem[];
}

export function AwardsRegistry({ awards = [] }: AwardsRegistryProps) {
  if (!awards || awards.length === 0) {
    return null;
  }

  return (
    <div className="space-y-2 pt-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground/80">
          04 · awards registry
        </span>
        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 font-medium">
          HONORS: {awards.length}
        </span>
      </div>

      <div className="rounded-xl border border-border/80 bg-card/60 p-4 shadow-xs space-y-3 transition-all duration-300 hover:border-amber-500/30">
        {/* Registry Header */}
        <div className="flex items-center justify-between border-b border-border/60 pb-2.5 text-xs font-mono">
          <span className="font-semibold text-foreground">
            HONORS, AWARDS & RECOGNITION
          </span>
          <span className="text-muted-foreground/70">VERIFIED CITATIONS</span>
        </div>

        {/* Citation Cards (Amber Curve Border, No Numbers, No Emojis) */}
        <div className="space-y-2">
          {awards.map((award, idx) => (
            <div
              key={idx}
              className="group flex items-center justify-between gap-3 p-2.5 rounded-lg border border-border/50 border-l-2 border-l-amber-500 bg-background/60 hover:border-amber-500/40 hover:bg-amber-500/5 transition-all"
            >
              <span className="text-sm font-medium text-foreground truncate">
                {award.title}
              </span>
              <span className="text-xs font-mono font-medium text-amber-500/90 shrink-0 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20">
                {award.date}
              </span>
            </div>
          ))}
        </div>

        {/* Registry Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-border/40 text-[11px] font-mono text-muted-foreground/70">
          <span>TYPE: RECOGNITION REGISTRY</span>
          <span>CITATIONS SECURED</span>
        </div>
      </div>
    </div>
  );
}
