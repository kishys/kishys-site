"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { HiArrowRight } from "react-icons/hi2";
import { FiExternalLink, FiCreditCard } from "react-icons/fi";
import { ProjectDataProps, PositionItem } from "@/data";

interface ExperienceListItemProps {
  exp: ProjectDataProps;
  index: number;
  calcDuration: (start?: string, end?: string) => string;
}

export default function ExperienceListItem({
  exp,
  index,
  calcDuration,
}: ExperienceListItemProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"positions" | "awards">("positions");

  const hasAwards = Boolean(exp.awards && exp.awards.length > 0);
  const isPresent = exp.endDate === "Present" || !exp.endDate;

  // Extract short name for monospace index eyebrow (e.g. "01 · FRC TEAM 1241: THEORY6")
  const shortName = exp.title.split(" - ")[0].trim().toUpperCase();
  const numberLabel = `0${index + 1}`.slice(-2);

  const getPositionTitle = (pos: PositionItem): string => {
    return typeof pos === "string" ? pos : pos.title;
  };

  const getPositionDate = (pos: PositionItem): string | undefined => {
    return typeof pos === "string" ? undefined : pos.date;
  };

  const handleCardClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (
      target.closest("button") ||
      target.closest("a") ||
      target.closest(".no-navigate")
    ) {
      return;
    }
    if (exp.href) {
      router.push(`/experience/${exp.href}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && exp.href) {
      router.push(`/experience/${exp.href}`);
    }
  };

  return (
    <div
      role="link"
      tabIndex={0}
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
      className="group block cursor-pointer"
    >
      <div className="rounded-xl border border-border/60 bg-card/40 px-4 py-3 shadow-xs transition-all duration-300 hover:border-accent/40 hover:bg-card/80 space-y-2.5">
        {/* Card Header: Index Eyebrow + Compact Status Badges */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="font-mono text-[11px] font-semibold tracking-wider text-muted-foreground/80">
            {numberLabel} · {shortName}
          </span>
          <div className="flex items-center gap-1">
            {hasAwards && (
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-500 border border-amber-500/20">
                AWARDS: {exp.awards?.length}
              </span>
            )}
            {isPresent && (
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-accent/10 text-accent border border-accent/20">
                ACTIVE
              </span>
            )}
          </div>
        </div>

        {/* Title & Compact Summary */}
        <div className="space-y-1">
          <h3 className="text-base font-semibold text-foreground group-hover:text-accent transition-colors leading-snug">
            {exp.title}
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
            {exp.summary}
          </p>
        </div>

        {/* Compact Real Data Receipt / Timeline Component */}
        <div className="no-navigate rounded-md border border-border/50 bg-background/50 px-3 py-2 space-y-1.5">
          {/* Compact Header with Tabs */}
          {hasAwards ? (
            <div className="flex items-center justify-between border-b border-border/40 pb-1.5">
              <span className="text-[11px] font-mono text-muted-foreground">
                {activeTab === "positions" ? "Positions Timeline" : "Honors & Awards"}
              </span>
              <div className="flex items-center gap-0.5 bg-background border border-border/80 rounded p-0.5">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveTab("positions");
                  }}
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded transition-all ${
                    activeTab === "positions"
                      ? "bg-foreground text-background font-medium"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Roles ({exp.positions?.length || 0})
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveTab("awards");
                  }}
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded transition-all ${
                    activeTab === "awards"
                      ? "bg-foreground text-background font-medium"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Awards ({exp.awards?.length || 0})
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between border-b border-border/40 pb-1">
              <span className="text-[11px] font-mono text-muted-foreground">
                Positions Timeline ({exp.positions?.length || 0})
              </span>
            </div>
          )}

          {/* High-Density List Content (Curve border, no emojis, neutral background with color outline) */}
          <div className="space-y-1.5 pt-0.5">
            {activeTab === "positions" && exp.positions ? (
              exp.positions.map((pos, idx) => {
                const posTitle = getPositionTitle(pos);
                const posDate = getPositionDate(pos);
                return (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-2 text-[11px] font-mono py-1 px-2.5 rounded-lg bg-background/60 border border-border/40 border-l-2 border-l-emerald-500 hover:border-emerald-500/40 hover:bg-emerald-500/5 transition-all"
                  >
                    <span className="text-foreground font-medium truncate">
                      {posTitle}
                    </span>
                    {posDate && (
                      <span className="text-emerald-500/90 font-medium shrink-0 text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                        {posDate}
                      </span>
                    )}
                  </div>
                );
              })
            ) : activeTab === "awards" && exp.awards ? (
              exp.awards.map((award, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-2 text-[11px] font-mono py-1 px-2.5 rounded-lg bg-background/60 border border-amber-500/30 border-l-2 border-l-amber-500 hover:border-amber-500/40 hover:bg-amber-500/5 transition-all"
                >
                  <span className="text-foreground font-medium truncate">
                    {award.title}
                  </span>
                  <span className="text-amber-500/90 font-medium shrink-0 text-[10px] px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20">
                    {award.date}
                  </span>
                </div>
              ))
            ) : null}
          </div>
        </div>

        {/* Compact Card Footer: Date/Duration + Action Links */}
        <div className="flex items-center justify-between pt-1.5 border-t border-border/40 text-[11px] text-muted-foreground">
          <div className="flex items-center gap-1.5 font-mono">
            <span>{exp.date}</span>
            {exp.startDate && (
              <>
                <span className="text-muted-foreground/40">•</span>
                <span className="text-muted-foreground/70">
                  {calcDuration(exp.startDate, exp.endDate)}
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            {exp.website && (
              <a
                href={exp.website}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`${exp.title} website`}
                className="no-navigate px-2.5 py-1 rounded border border-border/60 hover:border-accent hover:text-accent transition-colors flex items-center justify-center min-w-[28px]"
              >
                <FiExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {exp.vcard && (
              <a
                href={exp.vcard}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`${exp.title} vCard`}
                className="no-navigate px-2.5 py-1 rounded border border-border/60 hover:border-accent hover:text-accent transition-colors flex items-center justify-center min-w-[28px]"
              >
                <FiCreditCard className="w-3.5 h-3.5" />
              </a>
            )}
            {exp.href && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  router.push(`/experience/${exp.href}`);
                }}
                className="no-navigate px-3 py-1 rounded bg-foreground text-background font-medium hover:bg-accent hover:text-background transition-colors flex items-center gap-1.5 text-[11px]"
              >
                <span>Explore</span>
                <HiArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
