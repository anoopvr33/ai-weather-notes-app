import React from "react";

const NoteCard = () => {
  return (
    <div className="flex gap-6 w-10/12 m-auto h-150">
      {/* Textarea */}
      <div className="flex-1">
        <textarea
          className="w-full h-full rounded-xl border p-4 resize-none"
          placeholder="Start typing..."
        />
      </div>

      {/* Right Panel */}
      <div className="w-80 flex flex-col gap-3">
        <button className="h-12 rounded-lg bg-green-600 text-white">
          + Add
        </button>

        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="rounded-lg border p-3 flex justify-between items-center"
          >
            <span className="font-medium">Title {item}</span>

            <div className="flex gap-2">
              <button>✏️</button>
              <button>🗑️</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NoteCard;
