import React from "react";
import Link from "next/link";

export default function Sidebar({ role }: { role: "User" | "Admin" }) {
  return (
    <aside className="w-64 bg-white shadow-md rounded p-4">
      <nav className="flex flex-col space-y-2">
        <Link
          href="/dashboard"
          className="px-3 py-2 rounded hover:bg-indigo-50"
        >
          Overview
        </Link>

        <Link
          href="/dashboard"
          className="px-3 py-2 rounded hover:bg-indigo-50"
        >
          Profile
        </Link>

        {role === "Admin" && (
          <>
            <Link
              href="/dashboard"
              className="px-3 py-2 rounded hover:bg-indigo-50"
            >
              Manage Users
            </Link>

            <Link
              href="/dashboard"
              className="px-3 py-2 rounded hover:bg-indigo-50"
            >
              Settings
            </Link>
          </>
        )}
      </nav>
    </aside>
  );
}
