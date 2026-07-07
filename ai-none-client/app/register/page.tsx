"use client";

import api from "@/services/baseUrl";
// import { baseUrl } from "@/services/baseUrl";
import { LockIcon } from "lucide-react";
import axios from "axios";
import Link from "next/link";
import React, { useState } from "react";

const Register = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const submit = async () => {
    console.log("my register form", form);
    await api
      .post(`/auth/register`, form)
      .then((res) => {
        alert(res.data.message);
      })
      .catch((err) => alert(err));
  };

  return (
    <div>
      <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
        <div className="w-full max-w-md bg-slate-900 rounded-2xl shadow-xl p-8">
          {/* Heading */}
          <div className="text-center mb-8">
            {/* <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-indigo-100 text-indigo-600 text-3xl">
              <LockIcon></LockIcon>
            </div> */}

            <h1 className="text-3xl font-bold mt-4">AI Weather Note</h1>
            <p className="text-gray-500 mt-2">Sign in to continue</p>
          </div>

          {/* Form */}
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1">
                Name
              </label>

              <input
                type="text"
                name="name"
                onChange={onChange}
                placeholder="Enter your name"
                className="w-full border-b border-indigo-600 bg-slate-700  px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1">
                Email
              </label>

              <input
                type="email"
                name="email"
                onChange={onChange}
                placeholder="Enter your email"
                className="w-full  border-b border-indigo-600 bg-slate-700 px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1">
                Password
              </label>

              <input
                type="password"
                name="password"
                onChange={onChange}
                placeholder="Enter your password"
                className="w-full  border-b border-indigo-600 bg-slate-700 px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              />
            </div>
            <button
              onClick={submit}
              className="w-full bg-indigo-600 hover:bg-indigo-700  text-white py-3 rounded-xl font-semibold transition duration-200 cursor-pointer"
            >
              Register →
            </button>
            already registered? <Link href={"/register"}> login </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
