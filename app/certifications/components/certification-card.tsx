"use client";

import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { CertificationDataProps } from "@/data";
import { FiAward, FiX } from "react-icons/fi";

interface CertificationCardProps {
  cert: CertificationDataProps;
}

export default function CertificationCard({ cert }: CertificationCardProps) {
  const details = (
    <>
      {cert.certificateImage && (
        <div className="relative aspect-[4/3] w-full border-b border-border/50 bg-muted/30">
          <Image
            src={cert.certificateImage}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, 280px"
            className="object-contain"
          />
        </div>
      )}
      <div className="flex items-start gap-3 p-4">
        <div className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-md border border-border/50 bg-accent/10 text-accent">
          {cert.orgLogo ? (
            <Image src={cert.orgLogo} alt="" fill sizes="36px" className="object-contain p-0.5" />
          ) : (
            <FiAward className="h-4 w-4" />
          )}
        </div>
        <div className="min-w-0 space-y-1">
          <h2 className="text-sm font-medium">{cert.title}</h2>
          <p className="text-xs text-muted-foreground">{cert.organization}</p>
          {cert.provider && (
            <p className="text-xs text-muted-foreground">via {cert.provider}</p>
          )}
          <div className="pt-1 text-xs text-muted-foreground">
            <p>
              {cert.recertified ? "Recertified" : "Certified"} {cert.dateObtained}
            </p>
            {cert.validUntil && <p className="text-accent">Valid until {cert.validUntil}</p>}
          </div>
        </div>
      </div>
    </>
  );

  const cardClass =
    "block h-full w-full overflow-hidden rounded-lg border border-border/50 text-left";

  if (!cert.certificateImage) return <div className={cardClass}>{details}</div>;

  return (
    <Dialog.Root>
      <Dialog.Trigger
        className={`${cardClass} transition-all hover:border-accent/30 hover:bg-accent/5 focus:outline-none focus:ring-2 focus:ring-accent/40`}
      >
        {details}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 focus:outline-none"
        >
          <Dialog.Title className="sr-only">{cert.title}</Dialog.Title>
          <Image
            src={cert.certificateImage}
            alt={`${cert.title} certificate`}
            width={1200}
            height={900}
            className="h-auto max-h-[90vh] w-auto max-w-[90vw] rounded-lg object-contain"
          />
          <Dialog.Close
            aria-label="Close"
            className="absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition-colors hover:bg-black/80"
          >
            <FiX className="h-5 w-5" />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
