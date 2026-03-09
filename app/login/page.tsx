"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import LoginForm from "../components/LoginForm";
import { login } from "../services/auth.service";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | undefined>(undefined);
  const [info, setInfo] = useState<string | undefined>(undefined);

  // if already logged in, send to dashboard
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      router.push("/dashboard");
    }
    // check query param for registration success
    const params = new URLSearchParams(window.location.search);
    if (params.get("registered") === "1") {
      setInfo("Registration successful! Please log in.");
    }
  }, [router]);

  const handleLogin = async (email: string, password: string) => {
    setError(undefined);
    setLoading(true);
    try {
      const res = await login(email, password);
      if (res && res.accessToken) {
        localStorage.setItem("token", res.accessToken);
        router.push("/dashboard");
      } else {
        setError("No token returned");
      }
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {info && <p className="text-green-500 mb-2 text-center">{info}</p>}
      <LoginForm onLogin={handleLogin} loading={loading} error={error} />
      <p className="text-center mt-4">
        Don't have an account?{' '}
        <a href="/register" className="text-blue-500 underline">
          Register
        </a>
      </p>
    </>
  );
}
