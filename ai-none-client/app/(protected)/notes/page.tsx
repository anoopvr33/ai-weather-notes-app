"use client";

import React from "react";
import api from "@/services/baseUrl";
import { Edit, Trash, Check, Clock } from "lucide-react";
import { useEffect, useState } from "react";
// import Navbar from "@/components/navbar";
import EditNote from "@/components/editNote";
import AIImproveModal from "@/components/aiNoteSelect";

const NoteCard = () => {
  const [form, setForm] = useState({ title: "", content: "" });
  const [notes, setNotes] = useState<
    { title: string; content: string; id: string; task: number }[]
  >([]);
  const [AISummerize, setAISummerize] = useState({ result: "" });
  const [AIImprove, setAIImprove] = useState({});
  const [AITitle, setAITitle] = useState({});

  const [showModal, setShowModal] = useState(false);
  const [aiOptions, setAiOptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loading2, setLoading2] = useState(false);
  const [open, setOpen] = useState(0);

  const getAllNotes = async () => {
    await api.get("/notes").then((res) => {
      setNotes(res.data || []);
      console.log("my notes", res.data);
    });
  };

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const getNoteSummerize = async () => {
    await api
      .post("/ai/summarize", {
        content: `${notes
          ?.slice(0, 5)
          .map((i) => i.content)
          .join(" ")}`,
      })
      .then((res) => {
        setAISummerize(res.data);
        const aiCount = Number(localStorage.getItem("aiCount") || 0);
        localStorage.setItem("aiCount", String(aiCount + 1));
        console.log("AI short Summerize", res.data);
      });
  };

  const getNoteImprove = async () => {
    setLoading(true);

    try {
      const res = await api.post("/ai/improve", {
        content: form.content,
      });

      setAiOptions(res.data.result);
      setShowModal(true);

      const aiCount = Number(localStorage.getItem("aiCount") || 0);
      localStorage.setItem("aiCount", String(aiCount + 1));
    } finally {
      setLoading(false);
    }
  };

  const handleSelectAI = (item: { text: string; title: string }) => {
    setForm((prev) => ({
      ...prev,
      content: item.text,
      title: item.title,
    }));

    setShowModal(false);
  };

  const getNoteTitle = async () => {
    setLoading2(true);
    await api
      .post("/ai/title", {
        content: form.title,
      })
      .then((res) => {
        setAITitle(res.data);
        setForm({ ...form, title: res?.data?.result });
        const aiCount = Number(localStorage.getItem("aiCount") || 0);
        localStorage.setItem("aiCount", String(aiCount + 1));
        console.log("AI short Title", res.data);
      })
      .finally(() => setLoading2(false));
  };

  useEffect(() => {
    if (notes?.length > 0) {
      getNoteSummerize();
    }
  }, [notes]);

  const submit = async () => {
    await api
      .post(`/notes`, form)
      .then((res) => {
        if (res.data.id) {
          alert("Submit Successfull");
          return;
        }
        throw res.data.message || "error";
      })
      .catch((err) => alert(err));
  };

  useEffect(() => {
    getAllNotes();
  }, []);

  return (
    <div className="w-full bg-black   ">
      <div className="min-h-screen  bg-black text-white  max-w-7xl mx-auto py-8 space-y-8 ">
        {/* <Navbar /> */}

        <AIImproveModal
          open={showModal}
          options={aiOptions}
          onClose={() => setShowModal(false)}
          onSelect={handleSelectAI}
        />

        <div className="mx-auto max-w-7xl grid gap-8 lg:grid-cols-[2fr_1fr]">
          {/* Left Panel */}
          <div className=" bg-blend-darken rounded-2xl  p-6 shadow-lg">
            <h2 className="text-2xl font-bold mb-6">Create Note</h2>

            <input
              onChange={onChange}
              value={loading2 ? "" : form.title}
              name="title"
              placeholder={loading2 ? "Loading..." : "Title"}
              className="w-full rounded-lg border border-zinc-700 bg-black p-3 outline-none focus:border-green-500 mb-4"
            />

            <textarea
              onChange={onChange}
              value={loading ? "" : form.content}
              name="content"
              placeholder={loading ? "Loading..." : "Start typing your note..."}
              className="h-96 w-full rounded-lg border border-zinc-700 bg-black  p-4 resize-none outline-none focus:border-green-500"
            />

            <div className="mt-6 flex flex-wrap gap-4">
              <button
                onClick={submit}
                className="rounded-lg bg-green-600 px-6 py-3 hover:bg-green-500 transition"
              >
                + Add Note
              </button>

              <button
                onClick={getNoteImprove}
                className="rounded-lg border border-green-600 px-6 py-3 hover:bg-green-600 transition"
              >
                Improve Note
              </button>

              <button
                onClick={getNoteTitle}
                className="rounded-lg border border-green-600 px-6 py-3 hover:bg-green-600 transition"
              >
                Improve Title
              </button>
            </div>

            <div className="mt-8 rounded-xl border border-zinc-700 bg-black  p-5">
              <h3 className="font-semibold text-green-400 mb-3">
                AI Summarize
              </h3>

              {AISummerize.result ? (
                <p className="text-zinc-300 whitespace-pre-wrap">
                  {AISummerize.result}
                </p>
              ) : (
                " No AI Suggestion Found"
              )}
            </div>
          </div>

          {/* Right Panel */}
          <div className=" bg-zinc-900 rounded-2xl  border-zinc-700 p-6 h-fit">
            <h2 className="text-xl font-bold mb-5">Recent Notes</h2>

            <div className="space-y-4">
              {notes.length > 0
                ? notes?.map(
                    (
                      item: {
                        title: string;
                        content: string;
                        id: string;
                        task: number;
                      },
                      index,
                    ) => (
                      <div key={index}>
                        {open === index + 1 && (
                          <EditNote
                            id={item.id}
                            titl={item.title}
                            con={item.content}
                            com={item.task}
                            setOpen={setOpen}
                          ></EditNote>
                        )}

                        <div className="rounded-xl bg-black border border-zinc-800 p-4 hover:border-green-500 transition-all duration-300">
                          <div className="flex items-start justify-between gap-4">
                            {/* Left */}
                            <div className="flex gap-3 flex-1">
                              <div
                                className={`mt-1 flex h-8 w-8 items-center justify-center rounded-full ${
                                  item.task
                                    ? "bg-green-500/20 text-green-500"
                                    : "bg-zinc-500/20 text-blue-500"
                                }`}
                              >
                                {item.task ? (
                                  <Check size={16} />
                                ) : (
                                  <Clock size={16} />
                                )}
                              </div>

                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <h3 className="font-semibold text-white">
                                    {item.title}
                                  </h3>

                                  <span
                                    className={`rounded-full px-2 py-0.5 text-xs ${
                                      item.task
                                        ? "bg-green-500/20 text-green-400"
                                        : "bg-zinc-500/20 text-blue-400"
                                    }`}
                                  >
                                    {item.task ? "Completed" : "Pending"}
                                  </span>
                                </div>

                                <p className="mt-2 line-clamp-2 text-sm text-zinc-400">
                                  {item.content}
                                </p>
                              </div>
                            </div>

                            {/* Right */}
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() =>
                                  setOpen(open === index + 1 ? 0 : index + 1)
                                }
                                className="rounded-lg p-2 text-zinc-400 transition hover:bg-zinc-800 hover:text-green-400"
                              >
                                <Edit size={18} />
                              </button>

                              <button className="rounded-lg p-2 text-zinc-400 transition hover:bg-zinc-800 hover:text-red-500">
                                <Trash size={18} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ),
                  )
                : "No notes available"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
