"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { buildWhatsAppUrl } from "@/lib/shopData";
import { SITE_NAME, SITE_EMAIL } from "@/lib/constants";
import { EASE_PREMIUM } from "@/components/ui/MotionPrimitives";

interface TicketTracerProps {
  initialTicketId?: string;
}

interface TicketTelemetry {
  ticketId: string;
  customerName: string;
  item: string;
  dest: string;
  stage: number;
  workshopStage: number;
  telemetry: string;
  furmarkTemp: string;
  hotspotDelta: string;
  occtStatus: string;
  vramStatus: string;
  warrantyUntil: string;
  engineer: string;
  eta: string;
  verified: boolean;
}

const DEMO_TICKET_PILLS = ["AQ-48219", "AQP-2026-884", "AQP-2026-519"];

const WORKSHOP_STAGES = [
  { num: "01", label: "Intake Logged", note: "Serials & visual check recorded" },
  { num: "02", label: "Bench Diagnosis", note: "Fault isolation & thermal check" },
  { num: "03", label: "LKR Quote Approval", note: "Confirmed with you before work" },
  { num: "04", label: "Repair / Assembly", note: "Parts fitted & cable managed" },
  { num: "05", label: "24h Stress Test", note: "Continuous load verification" },
  { num: "06", label: "Ready / Dispatched", note: "Workshop pickup or Sri Lanka courier" },
];

export default function TicketTracer({ initialTicketId }: TicketTracerProps) {
  const [ticketInput, setTicketInput] = useState(initialTicketId || "");
  const [queriedId, setQueriedId] = useState<string | null>(
    initialTicketId || null
  );
  const [ticketData, setTicketData] = useState<TicketTelemetry | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const lookupTicket = async (rawId: string) => {
    const cleaned = rawId.trim().toUpperCase();
    if (!cleaned) return;
    setTicketInput(cleaned);
    setQueriedId(cleaned);
    setIsLoading(true);
    try {
      const res = await fetch(
        `/api/tickets?id=${encodeURIComponent(cleaned)}`,
        { cache: "no-store" }
      );
      if (res.ok) {
        const json = (await res.json()) as {
          ok?: boolean;
          ticket?: TicketTelemetry;
        };
        if (json?.ok && json.ticket) {
          setTicketData(json.ticket);
        }
      }
    } catch {
      // Keep UI functional offline or without backend
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (initialTicketId) {
      void lookupTicket(initialTicketId);
    }
  }, [initialTicketId]);

  const handlePrepareInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    void lookupTicket(ticketInput);
  };

  const activeTicket = queriedId || ticketInput.trim().toUpperCase();
  const activeStage = ticketData?.workshopStage ?? 0;
  const whatsappStatusUrl = buildWhatsAppUrl(
    activeTicket
      ? `Hi ${SITE_NAME}, I'd like a workshop status update for my Ticket ID: ${activeTicket}.`
      : `Hi ${SITE_NAME}, I'd like to check the status of my repair / custom build.`
  );
  const emailSubject = encodeURIComponent(
    activeTicket
      ? `[Ticket Status] ${activeTicket} - ${SITE_NAME}`
      : `[Ticket Status Inquiry] - ${SITE_NAME}`
  );
  const emailBody = encodeURIComponent(
    activeTicket
      ? `Hello ${SITE_NAME},\n\nPlease share the current workshop stage for my Ticket ID: ${activeTicket}.\n\nThank you.`
      : `Hello ${SITE_NAME},\n\nPlease share a status update for my repair / build.\n\nThank you.`
  );

  return (
    <div className="bg-surface-container-low rounded-xl p-space-lg sm:p-space-xl shadow-xl flex flex-col justify-between gap-space-lg relative overflow-hidden border border-outline-variant/20 h-full">
      <div className="absolute -right-8 -bottom-8 w-44 h-44 bg-secondary/10 rounded-full blur-2xl pointer-events-none" />
      <div>
        <div className="flex items-center gap-space-xs mb-space-xs">
          <span className="material-symbols-outlined text-primary text-[18px]">
            query_stats
          </span>
          <span className="font-mono text-label-tech text-primary uppercase">
            TICKET STATUS INQUIRY
          </span>
        </div>
        <h3 className="font-syne text-headline-md text-on-surface">
          Check Your Repair or Build Status
        </h3>
        <p className="text-body-md text-on-surface-variant mt-space-xs">
          Enter your ticket reference (e.g. <span className="font-mono text-primary">AQ-XXXXX</span> from your online requisition or drop-off receipt) to request an instant status photo or update via WhatsApp or email.
        </p>
      </div>

      <div className="flex flex-col gap-space-md">
        <form onSubmit={handlePrepareInquiry} className="flex gap-space-xs">
          <input
            className="w-full px-space-md py-space-sm rounded-lg bg-surface-container text-on-surface font-mono text-label-tech placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary uppercase border border-outline-variant/20"
            placeholder="e.g. AQ-48219"
            type="text"
            value={ticketInput}
            onChange={(e) => setTicketInput(e.target.value)}
          />
          <motion.button
            whileTap={{ scale: 0.96 }}
            className="px-space-lg py-space-sm rounded-lg bg-primary text-on-primary hover:bg-primary-fixed-dim font-syne text-title-md transition-all shrink-0"
            type="submit"
            disabled={isLoading}
          >
            {isLoading ? "Checking..." : "Check Status"}
          </motion.button>
        </form>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-on-surface-variant mr-1">
            Live Demos:
          </span>
          {DEMO_TICKET_PILLS.map((demoId) => (
            <button
              key={demoId}
              type="button"
              onClick={() => void lookupTicket(demoId)}
              className={`px-2 py-0.5 rounded border font-mono text-[11px] transition-colors ${
                activeTicket === demoId
                  ? "bg-primary/20 border-primary text-primary font-bold"
                  : "bg-surface-container border-outline-variant/25 text-on-surface-variant hover:text-primary"
              }`}
            >
              {demoId}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTicket || "workflow"}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: EASE_PREMIUM }}
            className="p-space-md rounded-lg bg-surface-container flex flex-col gap-space-sm border border-outline-variant/20"
          >
            <div className="flex items-center justify-between flex-wrap gap-2 pb-space-xs border-b border-outline-variant/15">
              <span className="font-mono text-label-tech text-on-surface font-bold">
                {activeTicket
                  ? `TICKET ${activeTicket}${ticketData?.verified ? " · VERIFIED LAB LOG" : ""}`
                  : "6-STAGE WORKSHOP PROCESS"}
              </span>
              <span className="px-space-xs py-0.5 rounded bg-secondary/15 text-secondary font-mono text-[10px] font-bold">
                {ticketData ? ticketData.eta : "EMBILIPITIYA BENCH"}
              </span>
            </div>

            {ticketData && (
              <div className="p-space-sm rounded-lg bg-surface-container-high/80 border border-primary/25 flex flex-col gap-2">
                <div className="flex items-start justify-between gap-2 flex-wrap">
                  <div>
                    <div className="font-mono text-[10px] text-primary uppercase font-bold tracking-wider">
                      24H LAB BENCH-TEST &amp; WARRANTY CERTIFICATE
                    </div>
                    <div className="font-syne text-title-sm text-on-surface mt-0.5">
                      {ticketData.item}
                    </div>
                    <div className="text-[11px] text-on-surface-variant">
                      {ticketData.dest} · Lead Engineer: {ticketData.engineer}
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-secondary/15 border border-secondary/30 text-secondary font-mono text-[10px] font-bold">
                    {ticketData.verified ? "✔ BENCH PASSED" : "⏳ IN QUEUE"}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 pt-1">
                  <div className="px-2 py-1.5 rounded bg-surface-container border border-outline-variant/15">
                    <span className="block font-mono text-[9px] text-on-surface-variant uppercase">
                      FurMark Peak
                    </span>
                    <strong className="font-mono text-[11px] text-primary">
                      {ticketData.furmarkTemp}
                    </strong>
                  </div>
                  <div className="px-2 py-1.5 rounded bg-surface-container border border-outline-variant/15">
                    <span className="block font-mono text-[9px] text-on-surface-variant uppercase">
                      OCCT Stability
                    </span>
                    <strong className="font-mono text-[11px] text-secondary">
                      {ticketData.occtStatus}
                    </strong>
                  </div>
                  <div className="px-2 py-1.5 rounded bg-surface-container border border-outline-variant/15">
                    <span className="block font-mono text-[9px] text-on-surface-variant uppercase">
                      Warranty Status
                    </span>
                    <strong className="font-mono text-[11px] text-on-surface">
                      {ticketData.warrantyUntil}
                    </strong>
                  </div>
                </div>
                <div className="text-[11px] font-mono text-on-surface-variant bg-surface-container/70 px-2 py-1 rounded border border-outline-variant/10">
                  Log: {ticketData.telemetry}
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-space-xs">
              {WORKSHOP_STAGES.map((stage, idx) => {
                const stepNum = idx + 1;
                const isReached = activeStage > 0 && stepNum <= activeStage;
                const isCurrent = activeStage > 0 && stepNum === activeStage;
                return (
                  <div
                    key={stage.num}
                    className={`p-2 rounded border flex flex-col gap-0.5 transition-colors ${
                      isCurrent
                        ? "bg-primary/15 border-primary/50"
                        : isReached
                          ? "bg-secondary/10 border-secondary/30"
                          : "bg-surface-container-high/60 border-outline-variant/10"
                    }`}
                  >
                    <span
                      className={`font-mono text-[10px] font-bold ${
                        isCurrent
                          ? "text-primary"
                          : isReached
                            ? "text-secondary"
                            : "text-primary"
                      }`}
                    >
                      {isReached ? "✔ " : ""}
                      {stage.num} // {stage.label}
                    </span>
                    <span className="text-[11px] text-on-surface-variant leading-tight">
                      {stage.note}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-space-xs pt-space-xs">
              <a
                href={whatsappStatusUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-1.5 px-space-md py-space-xs rounded-lg bg-[#25D366] hover:bg-[#1ebe5a] text-white font-syne text-body-sm font-bold transition-colors"
              >
                <span>Check on WhatsApp</span>
                <span className="material-symbols-outlined text-[16px]">
                  open_in_new
                </span>
              </a>
              <a
                href={`mailto:${SITE_EMAIL}?subject=${emailSubject}&body=${emailBody}`}
                className="inline-flex items-center justify-center gap-1.5 px-space-md py-space-xs rounded-lg bg-surface-container-high hover:bg-surface-bright text-on-surface font-syne text-body-sm border border-outline-variant/30 transition-colors"
              >
                <span className="material-symbols-outlined text-[16px] text-secondary">
                  mail
                </span>
                <span>Email Update</span>
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
