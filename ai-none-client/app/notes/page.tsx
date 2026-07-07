"use client";

import EditNote from "@/components/EditNote/page";
// import EditNote from "@/components/EditNote/page";
import Navbar from "@/components/navbar/page";
import api from "@/services/baseUrl";
import { useEffect, useState } from "react";

const NoteCard = () => {
  const [form, setForm] = useState({ title: "", content: "" });
  const [notes, setNotes] = useState([]);
  const [AISummerize, setAISummerize] = useState({ result: "" });
  const [AIImprove, setAIImprove] = useState({});
  const [AITitle, setAITitle] = useState({});
  const [loading, setLoading] = useState(false);
  const [loading2, setLoading2] = useState(false);
  const [open, setOpen] = useState(0);

  const getAllNotes = async () => {
    await api.get("/notes").then((res) => {setNotes(res.data);console.log("my notes", res.data)});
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
          .map((i: { content: "" }) => i.content)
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
    await api
      .post("/ai/improve", {
        content: form.content,
      })
      .then((res) => {
        setAIImprove(res.data);
        setForm({ ...form, content: res.data.result[0].text });
        const aiCount = Number(localStorage.getItem("aiCount") || 0);
        localStorage.setItem("aiCount", String(aiCount + 1));
        console.log("AI short Improve", res.data);
      })
      .finally(() => setLoading(false));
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
    // console.log("my notes form", form);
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
    <div className="min-h-screen bg-zinc-950 text-white mx-auto max-w-7xl p-6 space-y-8 ">
      <Navbar />

      
      <div className="mx-auto max-w-7xl grid gap-8 lg:grid-cols-[2fr_1fr]">
        {/* Left Panel */}
        <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6 shadow-lg">
          <h2 className="text-2xl font-bold mb-6">Create Note</h2>

          <input
            onChange={onChange}
            value={loading2 ? "" : form.title}
            name="title"
            placeholder={loading2 ? "Loading..." : "Title"}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 p-3 outline-none focus:border-green-500 mb-4"
          />

          <textarea
            onChange={onChange}
            value={loading ? "" : form.content}
            name="content"
            placeholder={loading ? "Loading..." : "Start typing your note..."}
            className="h-96 w-full rounded-lg border border-zinc-700 bg-zinc-950 p-4 resize-none outline-none focus:border-green-500"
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

          <div className="mt-8 rounded-xl border border-zinc-700 bg-zinc-950 p-5">
            <h3 className="font-semibold text-green-400 mb-3">AI Suggestion</h3>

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
        <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6 h-fit">
          <h2 className="text-xl font-bold mb-5">Recent Notes</h2>

          <div className="space-y-4">
            {notes?.map((item: { title: ""; content: "",id:'' }, index) => (
              <div key={index}>{open===index+1 && <EditNote id={item.id} titl={item.title} con={item.content} setOpen={setOpen}></EditNote>}

              <div
                
                className="rounded-xl bg-zinc-950 border border-zinc-800 p-4 hover:border-green-500 transition"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>

                    <p className="text-sm text-zinc-500 mt-1 line-clamp-2">
                      {item.content}
                    </p>
                  </div>

                  <div className="flex gap-3 text-lg">
                    <button onClick={()=>setOpen(open==index+1?0:index+1)} className="hover:text-green-400">✏️</button>

                    <button className="hover:text-red-500">🗑️</button>
                  </div>
                </div>
              </div></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
