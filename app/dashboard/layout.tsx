"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Navbar from "../components/Navbar";

interface Props {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: Props) {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
    }
  }, [router]);

  return (
    <>
      <Navbar />
      <div className="p-4">{children}</div>
    </>
  );
}
