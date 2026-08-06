"use client";

import React, { useState } from "react";
import { XCircle } from "lucide-react";
import api from "@/services/baseUrl";

type EditNoteProps = {
  setOpen: React.Dispatch<React.SetStateAction<any>>;
  id: string;
  titl: string;
  con: string;
  com: number;
};

export default function EditNote({
  setOpen,
  id,
  titl,
  con,
  com,
}: EditNoteProps) {
  const [form, setForm] = useState({
    title: titl,
    content: con,
    task: com,
  });

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleUpdate = async () => {
    // console.log("my notes form", form);
    await api
      .put(`/notes/${id}`, form)
      .then((res) => {
        console.log("my notes form", res.data);
        if (res.data.id) {
          alert("Submit Successfull");
          return;
        }
        throw res.data.message || "error";
      })
      .catch((err) => alert(err));

    // /api/notes/:id
  };

  return (
    <div className="min-h-screen fixed left-[50%]   translate-x-[-50%] top-0 bg-zinc-950 flex items-center justify-center p-6">
      {/* <i class="fa fa-close" aria-hidden="true"></i> */}

      <div className="w-full md:w-2xl rounded-2xl bg-zinc-900 border border-zinc-800 p-8 shadow-xl">
        <span onClick={() => setOpen(null)} className=" float-end">
          <XCircle />
        </span>
        <h1 className="text-2xl font-bold text-white mb-6">Edit Note</h1>

        <div className="space-y-5">
          <div>
            <label className="block text-sm text-zinc-400 mb-2">Title</label>

            <input
              type="text"
              name="title"
              value={form.title}
              onChange={onChange}
              placeholder="Enter note title..."
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 p-3 text-white outline-none focus:border-green-500"
            />
          </div>

          <div>
            <label className="block text-sm text-zinc-400 mb-2">Content</label>

            <textarea
              name="content"
              value={form.content}
              onChange={onChange}
              placeholder="Write your note..."
              rows={10}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 p-3 text-white resize-none outline-none focus:border-green-500"
            />
          </div>

          <div className="flex gap-4">
            <button
              onClick={handleUpdate}
              className="rounded-lg bg-green-600 px-6 py-3 text-white hover:bg-green-500 transition"
            >
              Save Changes
            </button>
            <button
              disabled={form.task === 1}
              onClick={() =>
                setForm((prev) => ({
                  ...prev,
                  task: 1,
                }))
              }
              className={`rounded-lg  ${form.task === 1 ? "bg-zinc-700" : "bg-blue-600"} px-6 py-3 text-white hover:bg-green-500 transition`}
            >
              {form.task === 1 ? "Completed" : "Mark as Completed"}
            </button>

            <button className="rounded-lg border border-zinc-700 px-6 py-3 text-white hover:bg-zinc-800 transition">
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
