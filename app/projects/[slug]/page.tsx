"use client";
import FadeIn from "@/components/fade-in";
import Template from "@/components/template";
import StatusBadge from "../components/status-badge";
import { projectData } from "@/data";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, use } from "react";
import { SiGithub, SiLinkedin, SiGmail } from "react-icons/si";
import { openAndDownload } from "@/lib/utils";
import { HiDocumentText } from "react-icons/hi2";
import { FiSun, FiMoon, FiExternalLink, FiArrowLeft } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import { useTheme } from "@/components/theme-provider";
import { CommandPaletteTrigger } from "@/components/command-palette";

const socialLinks = [
  { icon: SiGithub, href: "https://github.com/kishys", label: "GitHub" },
  { icon: SiLinkedin, href: "https://www.linkedin.com/in/kishansuhirthan/", label: "LinkedIn" },
  { icon: SiGmail, href: "mailto:kishansuhirthan@gmail.com", label: "Email" },
  { icon: HiDocumentText, href: "/Kishan%20Suhirthan%20-%20Resume.pdf", label: "Resume" },
];

export default function Page(props: {
  params: Promise<{ slug: string }>;
}) {
  const params = use(props.params);
  const { theme, toggleTheme } = useTheme();
  const [time, setTime] = useState("00:00:00");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const updateTime = () => {
      const now = new Date();
      const estTime = now.toLocaleTimeString("en-US", {
        timeZone: "America/Toronto",
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      setTime(estTime);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const clean = (slug: string) => slug.toLowerCase().replaceAll(" ", "-");
  const project = projectData.find((p) => (p.href || clean(p.title)) === params.slug);

  if (!project) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Project not found</p>
      </div>
    );
  }

  const { title, description, tags, date, summary, status, image, highlights } = project;

  return (
    <>
      <div className="pointer-events-none absolute left-0 top-0 h-full w-full animate-background overflow-clip opacity-15 duration-1000 ease-smooth">
        <div className="absolute top-0 h-1/4 w-full bg-[radial-gradient(ellipse_at_top,hsl(var(--accent)),transparent,transparent)] blur-3xl" />
        <div className="absolute -left-20 h-full w-1/4 bg-[radial-gradient(ellipse_at_left,hsl(var(--accent)),transparent,transparent)] blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-3/4 w-5/6 bg-[radial-gradient(ellipse_at_bottom_right,hsl(var(--accent)),transparent,transparent)] blur-3xl" />
      </div>
      <Template>
        <FadeIn>
          <div className="flex min-h-screen items-start justify-center px-6 pt-[4vh]">
            <div className="w-full max-w-xl space-y-6">
              {/* Top Nav - Socials, Back, Theme, Command */}
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-6 text-lg text-muted-foreground">
                  {socialLinks.map(({ icon: Icon, href, label }) => {
                    if (label === "Resume") {
                      return (
                        <button
                          key={label}
                          onClick={() => openAndDownload(href, "Kishan Suhirthan - Resume.pdf")}
                          className="hover:text-accent transition-colors"
                          aria-label="Open resume"
                        >
                          <Icon />
                        </button>
                      );
                    }

                    return (
                      <Link
                        key={label}
                        href={href}
                        target={label !== "Email" ? "_blank" : undefined}
                        className="hover:text-accent transition-colors"
                      >
                        <Icon />
                      </Link>
                    );
                  })}
                </div>
                <Link
                  href="/projects"
                  className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-muted-foreground border border-border rounded-lg hover:border-accent hover:text-accent transition-colors"
                >
                  <FiArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </Link>
                <div className="flex items-center gap-3">
                  <button
                    onClick={toggleTheme}
                    className="text-muted-foreground hover:text-accent transition-colors"
                    aria-label="Toggle theme"
                  >
                    {theme === "dark" ? <FiSun className="h-4 w-4" /> : <FiMoon className="h-4 w-4" />}
                  </button>
                  <CommandPaletteTrigger />
                </div>
              </div>

              {/* Header */}
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-semibold">{title}</h1>
                  <StatusBadge status={status} />
                </div>
                <p className="text-sm text-accent">{date}</p>
              </div>

              {/* Image */}
              {image && (
                <div className="relative aspect-video w-full rounded-lg overflow-hidden border border-border/50">
                  <Image
                    src={image}
                    alt={`${title} screenshot`}
                    fill
                    sizes="(max-width: 640px) 100vw, 576px"
                    className="object-cover"
                    priority
                  />
                </div>
              )}

              {/* Links */}
              <div className="flex justify-center gap-3">
                {project.website && (
                  <a
                    href={project.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit site"
                    className="flex items-center rounded-md border border-border/50 px-3 py-1.5 transition-colors hover:border-accent hover:text-accent"
                  >
                    <FiExternalLink className="h-5 w-5" />
                  </a>
                )}
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View code"
                    className="flex items-center rounded-md border border-border/50 px-3 py-1.5 transition-colors hover:border-accent hover:text-accent"
                  >
                    <FaGithub className="h-5 w-5" />
                  </a>
                )}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 text-xs rounded-full bg-accent/10 text-muted-foreground border border-accent/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Description */}
              <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
                <p className="text-foreground">{summary}</p>
                <p>{description}</p>
                {highlights && (
                  <ul className="list-disc space-y-1 pl-5 marker:text-accent">
                    {highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Footer - Location & Time centered */}
              <div className="pt-4 border-t border-border/50">
                <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
                  <span>Toronto, CA</span>
                  <span>•</span>
                  <span className="font-mono tabular-nums">{mounted ? `${time} EST` : "00:00:00 EST"}</span>
                  <span>•</span>
                  <span>Kishan Suhirthan</span>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </Template>
    </>
  );
}
