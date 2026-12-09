"use client";
import { useEffect } from "react";

type ToastProps = {
    open: boolean; 
    onClose: () => void;
    message: string;
    type?: "success" | "error" | "info";
    duration?: number; 
}

const boxStyles = "fixed right-4 top-4 z-50 flex items-center gap-3 rounded-lg border px-4 py-3 text-sm shadow-lg";
const typeStyles = {
  success: "border-green-200 bg-green-50 text-green-800", //green
  error: "border-red-200 bg-red-50 text-red-800", //red 
  info: "border-blue-200 bg-blue-50 text-blue-800", //blue
};

export function Toast({ 
    open, 
    onClose, 
    message, 
    type = "info", 
    duration = 4000 
}: ToastProps) {
    useEffect(() => {
        if (!open) return;
        const timer = setTimeout(onClose, duration);
        return () => clearTimeout(timer);}, [open, onClose, duration]);
        
        if (!open) return null; 

    return (
        <div 
        role="status"
        className={`${boxStyles} ${typeStyles[type]}`}
        >
            <span>{message}</span>  
            
            {/* x closes the button */}
            <button 
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="text-lg leading-none opacity-70 hover:opacity-100"
        > 
        x 
        </button>
        </div>
    );
}