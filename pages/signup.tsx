import React from "react";
import { useForm } from "react-hook-form";
import { api } from "../lib/api";
import { useRouter } from "next/router";

type FormData = {
  name: string;
  email: string;
  password: string;
  role: "User" | "Admin";
};

export default function SignupPage() {
  const { register, handleSubmit } = useForm<FormData>({
    defaultValues: { role: "User" },
  });
  const router = useRouter();

  const onSubmit = async (data: FormData) => {
    try {
      await api.post("/auth/signup", data);
      router.push("/dashboard");
    } catch (err: any) {
      alert(err?.response?.data?.message || "Error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 via-pink-500 to-rose-500 p-8 relative overflow-hidden">
      {/* Decorative glowing circles */}
      <div className="absolute w-80 h-80 bg-purple-300/40 blur-3xl rounded-full -top-10 -left-10 animate-pulse"></div>
      <div className="absolute w-80 h-80 bg-rose-300/40 blur-3xl rounded-full bottom-0 right-0 animate-pulse"></div>

      <div className="max-w-4xl w-full grid grid-cols-2 gap-10 relative z-10">
        {/* LEFT SIDE — ENHANCED VISIBILITY */}
        <div
          className="hidden md:flex flex-col justify-center px-8
                      bg-white/20 backdrop-blur-xl rounded-xl shadow-2xl
                      border border-white/30 p-6 text-white"
        >
          <h1 className="text-4xl font-extrabold text-amber-700 drop-shadow-xl">
            Create your account
          </h1>

          <p className="mt-4 text-amber-700 text-lg drop-shadow">
            Pick a role and start exploring the beautiful dashboard UI.
          </p>

          <div className="mt-8 space-y-4">
            <div className="p-4 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg shadow-lg text-amber-700 font-semibold border border-white/20">
              Fast. Secure. Role-based.
            </div>

            <div className="p-4 bg-gradient-to-r from-pink-500 to-rose-500 rounded-lg shadow-lg text-amber-700 font-semibold border border-white/20">
              Tailwind + Next.js + Express (TypeScript)
            </div>
          </div>
        </div>

        {/* RIGHT SIDE — YOUR ORIGINAL FORM WITH COLOR UI */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white/95 backdrop-blur-xl rounded-lg shadow-2xl p-6 border border-white/30"
        >
          <h2 className="text-3xl font-bold mb-4 text-purple-800">Sign up</h2>

          <input
            {...register("name")}
            placeholder="Name"
            required
            className="mb-3 w-full p-3 border rounded-lg shadow-sm bg-purple-50 text-purple-900 placeholder-purple-400 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
          />

          <input
            {...register("email")}
            type="email"
            placeholder="Email"
            required
            className="mb-3 w-full p-3 border rounded-lg shadow-sm bg-rose-50 text-rose-900 placeholder-rose-400 focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition"
          />

          <input
            {...register("password")}
            type="password"
            placeholder="Password"
            required
            className="mb-3 w-full p-3 border rounded-lg shadow-sm bg-pink-50 text-pink-900 placeholder-pink-400 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition"
          />

          <select
            {...register("role")}
            className="mb-4 w-full p-3 border rounded-lg shadow-sm bg-indigo-50 text-indigo-900 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          >
            <option value="User">User</option>
            <option value="Admin">Admin</option>
          </select>

          <button className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-indigo-600 hover:to-purple-600 text-amber-700 rounded-lg font-semibold shadow-lg transition active:scale-95">
            Create Account
          </button>

          <p className="mt-3 text-sm text-gray-700 text-center">
            Already have an account?{" "}
            <a
              href="/login"
              className="text-purple-700 font-bold hover:underline hover:text-purple-900"
            >
              Log in
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
