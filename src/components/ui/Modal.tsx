"use client";
import { Button } from "./Button";
import { CheckIcon } from "./CheckIcon";
import type { ReactNode } from "react";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  confirmLabel?: string;
  onConfirm?: () => void;
  loading?: boolean; // blocks the modal while the request is running
};

const overlayStyles =
  "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4";
const boxStyles = "w-full max-w-md rounded-xl bg-white p-6 shadow-lg";

export function Modal({
  open,
  onClose,
  title,
  children,
  confirmLabel = "Confirmar",
  onConfirm,
  loading = false,
}: ModalProps) {
  if (!open) return null;

  return (
    <div className={overlayStyles} onClick={loading ? undefined : onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={boxStyles}
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the modal
      >
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
        <div className="mt-3 text-sm text-gray-600">{children}</div>
        {/* Button bellow, right */}
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" disabled={loading} onClick={onClose}>
            Cancelar
          </Button>
          <Button disabled={loading} onClick={onConfirm}>
            <CheckIcon />
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
