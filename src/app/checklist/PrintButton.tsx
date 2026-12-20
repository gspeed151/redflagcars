"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print rounded-lg bg-red-600 px-5 py-2.5 font-semibold text-white hover:bg-red-500"
    >
      Print this checklist
    </button>
  );
}
