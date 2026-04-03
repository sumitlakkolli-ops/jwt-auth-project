"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const [data, setData] = useState({});
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    fetch("/api/protected", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((resData) => {
        setData(resData);
      });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  return (
    <div className="p-10 flex flex-col gap-3">
      <h1 className="text-2xl font-bold">{data.message}</h1>

      <p><b>Email:</b> {data.email}</p>
      <p><b>Role:</b> {data.role}</p>

      <button
        onClick={handleLogout}
        className="bg-blue-500 text-white p-2 w-32 mt-4"
      >
        Logout
      </button>
    </div>
  );
}