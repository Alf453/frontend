import React from "react";
import { useForm } from "react-hook-form";
import { api } from "../lib/api";
import { useRouter } from "next/router";

type FormData = { email: string; password: string };

export default function LoginPage() {
  const { register, handleSubmit } = useForm<FormData>();
  const router = useRouter();

  const onSubmit = async (data: FormData) => {
    try {
      await api.post("/auth/login", data);
      router.push("/dashboard");
    } catch (err: any) {
      alert(err?.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-rose-500 p-4 relative overflow-hidden">
      {/* Decorative glow elements */}
      <div className="absolute w-72 h-72 bg-purple-400/30 rounded-full blur-3xl -top-10 -left-10 animate-pulse"></div>
      <div className="absolute w-72 h-72 bg-pink-400/30 rounded-full blur-3xl bottom-0 right-0 animate-pulse"></div>

      <div className="w-full max-w-md p-6 relative z-10">
        <div className="bg-white/95 backdrop-blur-xl rounded-lg shadow-2xl p-6 border border-purple-200/40 transform transition-all hover:scale-[1.02] duration-300">
          <h2 className="text-3xl font-extrabold mb-4 text-center text-purple-800 tracking-tight">
            Log in
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            <input
              {...register("email")}
              type="email"
              placeholder="Email"
              required
              className="w-full p-3 border rounded-lg shadow-md bg-purple-50/50 text-purple-900 placeholder-purple-400 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
            />

            <input
              {...register("password")}
              type="password"
              placeholder="Password"
              required
              className="w-full p-3 border rounded-lg shadow-md bg-pink-50/50 text-pink-900 placeholder-pink-400 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition"
            />

            <button className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-purple-600 hover:to-indigo-600 active:scale-95 text-amber-700 rounded-lg font-semibold shadow-lg transition">
              Login
            </button>
          </form>

          <p className="mt-5 text-sm text-center text-gray-700">
            Don't have an account?{" "}
            <a
              href="/signup"
              className="text-purple-700 font-bold hover:underline hover:text-purple-900 transition"
            >
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
