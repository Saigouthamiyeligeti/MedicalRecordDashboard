"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const BACKEND_URL = "https://localhost:7251"; // ASP.NET backend

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async () => {
    const res = await fetch(`${BACKEND_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
      credentials: "include", // ✅ session cookie
    });

    if (res.ok) {
    //   alert("Logged in successfully");
      router.push("/"); // redirect to dashboard (page.tsx)
    } else {
      const data = await res.text();
      alert(data);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100
   bg-gradient-to-br from-blue-700 to-white">
      <div className="p-6 bg-white shadow rounded w-80">
        <h2 className="text-2xl font-bold mb-4 text-black">Login</h2>
        <input
          type="email"
          className="w-full p-2 border rounded mb-2 text-gray-700"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <input
          type="password"
          className="w-full p-2 border rounded mb-2 text-gray-700"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <button className="w-full bg-blue-500 text-white p-2 rounded" onClick={handleLogin}>
          Login
        </button>
        <p className="mt-4 text-sm text-center text-gray-500">
          Don't have an account?{" "}
          <span
            className="text-blue-700 cursor-pointer"
            onClick={() => router.push("/register")}
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
}
