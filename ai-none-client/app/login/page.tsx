"use client";

import api from "@/services/baseUrl";
import { LockIcon, Mail } from "lucide-react";
// import { baseUrl } from "@/services/baseUrl";
import axios from "axios";
// import { navigate } from "next/dist/client/components/segment-cache/navigation";
import React, { useState } from "react";
import Link from "next/link";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  //   const navigate=

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const submit = async () => {
    console.log("my register form", form);
    await api
      .post(`/auth/login`, form)
      .then((res) => {
        if (res.data.token) {
          localStorage.setItem("token", res.data.token);
          alert("Login Successfull");
          window.location.href = "/";
          return;
        }
        throw res.data.message || "error";
      })
      .catch((err) => alert(err));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md bg-slate-900 rounded-2xl shadow-xl p-8">
        {/* Heading */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-indigo-100 text-indigo-600 text-3xl">
            <LockIcon></LockIcon>
          </div>

          <h1 className="text-3xl font-bold mt-4">Welcome Back</h1>
          <p className="text-gray-500 mt-2">Sign in to continue</p>
        </div>

        {/* Form */}
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>

            <input
              type="email"
              name="email"
              onChange={onChange}
              placeholder="Enter your email"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              onChange={onChange}
              placeholder="Enter your password"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            />
          </div>
          <button
            onClick={submit}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold transition duration-200 cursor-pointer"
          >
            Login →
          </button>
          new user? <Link href={"/register"}> register </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
