"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";


const BACKEND_URL = "https://localhost:7251"; // ASP.NET backend

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleRegister = async () => {
    const res = await fetch(`${BACKEND_URL}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullName, email, password }),
      credentials: "include", // ✅ session cookie
    });

    if (res.ok) {
      alert("Registered successfully");
      router.push("/login"); // redirect to login
    } else {
      const data = await res.text();
      alert(data);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100
    bg-gradient-to-br from-blue-700 to-white">
      <div className="p-6 bg-white shadow rounded w-80">
        <h2 className="text-2xl font-bold mb-4 text-indigo-700">Register</h2>
        <input
          className="w-full p-2 border rounded mb-2 placeholder-gray-500 text-black"
          placeholder="Full Name"
          value={fullName}
          onChange={e => setFullName(e.target.value)}
        />
        <input
          type="email"
          className="w-full p-2 border rounded mb-2 placeholder-gray-500 text-black"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <input
          type="password"
          className="w-full p-2 border rounded mb-2 placeholder-gray-500 text-black"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <button className="w-full bg-green-500 text-white p-2 rounded" onClick={handleRegister}>
          Register
        </button>
        <p className="mt-4 text-sm text-center text-gray-500">
          Already have an account?{" "}
          <span
            className="text-blue-700 cursor-pointer"
            onClick={() => router.push("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
