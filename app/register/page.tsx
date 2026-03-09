"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import RegisterForm from "../components/RegisterForm";
import { register, login } from "../services/auth.service";

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | undefined>(undefined);

  const handleRegister = async (data: { name: string; email: string; password: string; phoneNumber: string; consent: boolean }) => {
    setError(undefined);
    setLoading(true);
    try {
      const res = await register(data);
      if (res && res.user && res.user._id) {
        // attempt to log in immediately
        try {
          const loginRes = await login(data.email, data.password);
          if (loginRes && loginRes.accessToken) {
            localStorage.setItem("token", loginRes.accessToken);
            router.push("/dashboard");
            return;
          }
        } catch (_err) {
          // fallback to redirecting to login if auto-login fails
        }
        router.push("/login?registered=1");
      } else {
        setError("Registration succeeded but no user id returned");
      }
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return <RegisterForm onRegister={handleRegister} loading={loading} error={error} />;
}
