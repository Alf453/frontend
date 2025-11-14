import { GetServerSideProps } from "next";
import React from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Card from "../components/Card";
import { User } from "../lib/api";

type Props = { user: User | null };

export default function Dashboard({ user }: Props) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header user={user} />
      <div className="p-6 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-3">
            <Sidebar role={user?.role || "User"} />
          </div>

          <div className="col-span-12 md:col-span-9">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card
                title="Total Users"
                value={user?.role === "Admin" ? 128 : 1}
              />
              <Card
                title="Active Today"
                value={user?.role === "Admin" ? 24 : 1}
              />
              <Card title="Projects" value={3} />
            </div>

            <section className="mt-6">
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold">
                  Welcome back, {user?.name}
                </h3>
                <p className="text-sm text-gray-500 mt-2">
                  This is your {user?.role === "Admin" ? "Admin" : "User"}{" "}
                  dashboard. Use the sidebar to navigate. Build on this scaffold
                  to add CRUD pages, tables, and more.
                </p>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border rounded">
                    <h4 className="font-semibold">Recent Activity</h4>
                    <ul className="mt-3 text-sm text-gray-600 space-y-2">
                      <li>Signed in</li>
                      <li>Viewed dashboard</li>
                      <li>Updated profile</li>
                    </ul>
                  </div>

                  <div className="p-4 border rounded">
                    <h4 className="font-semibold">Quick Actions</h4>
                    <div className="mt-3 flex space-x-2">
                      <button className="px-3 py-2 bg-indigo-600 text-white rounded">
                        Create Item
                      </button>
                      <button className="px-3 py-2 border rounded">
                        View Users
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  try {
    const cookie = context.req.headers.cookie || "";
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"}/auth/me`,
      {
        headers: { cookie },
        credentials: "include",
      }
    );

    if (res.status !== 200) {
      return {
        redirect: {
          destination: "/login",
          permanent: false,
        },
      };
    }
    const body = await res.json();
    return { props: { user: body.user } };
  } catch (err) {
    return {
      redirect: { destination: "/login", permanent: false },
    };
  }
};
