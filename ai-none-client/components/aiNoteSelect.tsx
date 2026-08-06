"use client";

import { X } from "lucide-react";

interface AIImproveModalProps {
  open: boolean;
  options: Array<{ title: string; text: string }>;
  onClose: () => void;
  onSelect: (item: { title: string; text: string }) => void;
}

export default function AIImproveModal({
  open,
  options,
  onClose,
  onSelect,
}: AIImproveModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="w-full max-w-3xl rounded-2xl bg-zinc-900 p-6 text-white">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Choose an AI Improvement</h2>

          <button onClick={onClose}>
            <X />
          </button>
        </div>

        <div className="space-y-4 max-h-[500px] overflow-y-auto">
          {options.map((item, index) => (
            <div
              key={index}
              className="rounded-xl border border-zinc-700 p-5 hover:border-green-500 transition"
            >
              <h3 className="font-semibold text-lg text-green-400">
                {item.title}
              </h3>

              <p className="mt-3 text-zinc-300">{item.text}</p>

              <button
                onClick={() => onSelect(item)}
                className="mt-5 rounded-lg bg-green-600 px-5 py-2 hover:bg-green-700"
              >
                Use This
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
