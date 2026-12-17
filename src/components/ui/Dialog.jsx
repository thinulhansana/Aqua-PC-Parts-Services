"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { XClose } from "lucide-react";

const USE_YOUTUBE_NO_COOKIE = true;

export default function Dialog({ project, onClose }) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const dialogRef = useRef(null);

  // Initialize dialog constraints
  useEffect(() => {
    if (dialogRef.current) {
      dialogRef.current.showModal();
      dialogRef.current.style.width = "90vw";
      dialogRef.current.style.maxWidth = "800px";
    }
  }, []);

  const handleClose = () => {
    if (onClose) onClose();
    if (dialogRef.current) dialogRef.current.close();
  };

  // YouTube no-cookie player
  const ytPlayer = USE_YOUTUBE_NO_COOKIE ? (
    <iframe
      title={project.title || "Video"}
      src={`https://www.youtube.com/embed/${project.media}?rel=0&showinfo=0&autoplay=1&controls=1`}
      allow="autoplay; encrypted-media; picture-in-picture"
      allowFullScreen
      className="w-full h-[480px] rounded-t-2xl"
      frameBorder="0"
    />
  ) : null;

  // Vimeo or other host
  const otherPlayer = !USE_YOUTUBE_NO_COOKIE && project.media
    ? <iframe
        src={project.media}
        title={project.title || "Video"}
        className="w-full h-[480px] rounded-t-2xl"
        frameBorder="0"
        allowFullScreen
      />
    : null;

  return (
    <dialog
      ref={dialogRef}
      className="modal-backdrop:fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
      onClose={handleClose}
      aria-modal="true"
      aria-labelledby="dialog-title"
    >
      <div className="relative flex flex-col w-full max-w-2xl mx-auto bg-[var(--panel-bg)] border border-[var(--line)]/20 rounded-2xl p-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <h2 id="dialog-title" className="text-2xl font-bold text-[var(--ink)]">
            {project.title}
          </h2>
          <button
            onClick={handleClose}
            className="rounded-full bg-[var(--panel-bg)]/50 p-2 hover:bg-[var(--panel-bg)]/75 transition-colors"
            aria-label="Close dialog"
          >
            <XClose className="w-5 h-5 text-[var(--muted)]" />
          </button>
        </div>

        {/* Media */}
        {isLoading ? (
          <div className="h-[200px] bg-[var(--panel-bg)]/50 rounded-t-2xl flex items-center justify-center text-[var(--muted)]">
            Loading&hellip;
          </div>
        ) : hasError ? (
          <div className="h-[200px] bg-[var(--panel-bg)]/50 rounded-t-2xl flex items-center justify-center text-[var(--muted)]">
            Failed to load. <button onClick={() => setIsLoading(true)} className="text-[var(--coral)]">Retry</button>
          </div>
        ) : project.media.type === "youtube"
          ? ytPlayer
          : project.media.type === "drive"
          ? (
            <iframe
              src={`https://drive.google.com/file/d/${project.media}/preview`}
              title={project.title || "Video"}
              className="w-full h-[480px] rounded-t-2xl"
              frameBorder="0"
              allowFullScreen
            />
          ) : otherPlayer}

        {/* Description & Details */}
        <div className="mt-6 space-y-4">
          {/* Tags */}
          {project.tags && project.tags.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 rounded-md text-xs font-medium bg-[var(--panel-bg)]/50 border border-[var(--line)]/20 text-[var(--muted)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : null}

          {/* Description */}
          {project.description && (
            <p className="text-[var(--muted)] text-base line-clamp-3">
              {project.description}
            </p>
          )}

          {/* Details */}
          <div className="flex items-center gap-4 text-[var(--muted)] text-sm">
            <span>
              {project.role || "Role"}
            </span>
            <span>·</span>
            <span>
              {project.year || "2024"}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-6 border-t border-[var(--line)]/20">
          <button
            onClick={() => window.open(project.media, "_blank")}
            className="flex-1 px-4 py-2 rounded-md text-[var(--coral)] font-medium text-sm hover:bg-[var(--coral)/10] transition-colors"
            aria-label="Open original"
          >
            Open Original
          </button>
          <button
            onClick={handleClose}
            className="flex-1 px-4 py-2 rounded-md bg-[var(--coral)/10] text-[var(--coral)] font-medium text-sm hover:bg-[var(--coral)/20] transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </dialog>
  );
}