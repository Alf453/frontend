import React from "react";
import { User } from "../lib/api";
import { api } from "../lib/api";
import { useRouter } from "next/router";

export default function Header({ user }: { user: User | null }) {
  const router = useRouter();
  const logout = async () => {
    try {
      await api.post("/auth/logout");
      router.push("/login");
    } catch (err) {
      router.push("/login");
    }
  };

  return (
    <header className="flex items-center justify-between py-4 px-6 bg-gradient-to-r from-indigo-600 to-indigo-400 text-white shadow-md">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold">
          RB
        </div>
        <div>
          <div className="text-sm opacity-90">Role-based App</div>
          <div className="font-semibold">
            {user ? `Welcome, ${user.name} (${user.role})` : "Welcome"}
          </div>
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <button
          onClick={logout}
          className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-md"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
