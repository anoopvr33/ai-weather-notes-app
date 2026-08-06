"use client";

import api from "@/services/baseUrl";
import { LockIcon } from "lucide-react";
import { toast } from "sonner";
import axios from "axios";
import React, { useState } from "react";
import Link from "next/link";
import { GoogleLogin, type CredentialResponse } from "@react-oauth/google";
import { useRouter } from "next/navigation";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const router = useRouter();

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const submit = async () => {
    try {
      console.log("Login Form:", form);

      const res = await api.post("/auth/login", form);

      if (res.status === 201) {
        toast.success("Login Successful");

        router.replace("/"); // or router.push("/")
        return;
      }

      throw new Error(res.data?.message || "Login failed");
    } catch (error: unknown) {
      let message = "Something went wrong";

      if (axios.isAxiosError(error)) {
        message = error.response?.data?.message || error.message || message;
      } else if (error instanceof Error) {
        message = error.message;
      }

      toast.error(message);
    }
  };

  const handleGoogleSuccess = async (
    credentialResponse: CredentialResponse,
  ) => {
    const credential = credentialResponse.credential;
    if (!credential) {
      console.log("Google credential missing");
      return;
    }

    try {
      const res = await api.post("/auth/google", { credential });
      if (res)
        // localStorage.setItem("token", res.data.token);
        router.push("/");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row md:gap-40 items-center justify-center   bg-slate-950 px-4">
      <h1 className=" text-white w-fit text-5xl text-center md:text-8xl md:text-right ">
        AI Weather <br /> Note App
      </h1>

      <div className="w-full max-w-md  rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-indigo-100 text-indigo-600 text-3xl">
            <LockIcon></LockIcon>
          </div>

          {/* <h1 className="text-3xl text-emerald-100 font-bold mt-4">
            Welcome Back
          </h1> */}
          <p className="text-gray-500 mt-2">Sign in to continue</p>
        </div>

        {/* Form */}
        <div className="space-y-5">
          <div>
            <input
              type="email"
              name="email"
              onChange={onChange}
              placeholder="Enter your email"
              className="w-full  text-blue-200 bg-gray-800 rounded   px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            />
          </div>
          <div>
            <input
              type="password"
              name="password"
              onChange={onChange}
              placeholder="Enter your password"
              className="w-full   text-blue-200 bg-gray-800 rounded  px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            />
          </div>
          <button
            onClick={submit}
            className="w-full bg-indigo-600 rounded hover:bg-indigo-700 text-white py-3  font-semibold transition duration-200 cursor-pointer"
          >
            Login →
          </button>
          <p
            className=" text-gray-300 
          "
          >
            New user?{" "}
            <Link className=" text-blue-500" href={"/register"}>
              {" "}
              Register{" "}
            </Link>
          </p>
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => console.log("Google Login Failed")}
          />
        </div>
      </div>
    </div>
  );
};

export default Login;
