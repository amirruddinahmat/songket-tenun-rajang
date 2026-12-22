"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
  label: string;
  side: "left" | "right" | "top" | "center";
  children: ReactNode;
}

/** Matches --duration-sheet in globals.css, with a little slack */
const EXIT_MS = 500;

/** Native modal dialog: the browser handles focus containment, Escape and focus return. */
export function Sheet({ open, onClose, label, side, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  // contents stay mounted while the sheet slides away
  const [mounted, setMounted] = useState(open);
  if (open && !mounted) setMounted(true);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (open) return;
    if (dialog.open) dialog.close();
    const timer = setTimeout(() => setMounted(false), EXIT_MS);
    return () => clearTimeout(timer);
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={`sheet sheet-${side}`}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {mounted && children}
    </dialog>
  );
}

export function CloseButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} className="-mr-2.5 grid size-11 shrink-0 place-items-center">
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="m5 5 14 14M19 5 5 19" />
      </svg>
    </button>
  );
}
