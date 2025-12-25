"use client";
import React, { useState, useContext } from "react";
import axiosInstance from "@/utils/axiosInstance";
import { useRouter } from "next/router"; 
import toast from "react-hot-toast"; // تم فصل التوست في سطر لوحده
import { AuthContext } from "@/contexts/AuthContext";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  const authContext = useContext(AuthContext);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { data } = await axiosInstance.post("/api/v1/auth/signin", {
        email,
        password,
      });

      if (data.message === "success") {
        // 1. حفظ التوكن
        localStorage.setItem("userToken", data.token);
        
        // 2. تحديث الـ Context
        (authContext as any)?.setUserToken(data.token);
        
        toast.success("Welcome back! ❤️");
        router.push("/"); 
      }
    } catch (err: any) {
      // سطر 38: استخدام التوست لعرض الخطأ
      toast.error(err.response?.data?.message || "Invalid email or password");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh] bg-gray-50">
      <form onSubmit={handleLogin} className="w-full max-w-md p-8 bg-white border rounded-xl shadow-sm">
        <h2 className="text-3xl font-bold mb-2 text-center">Login</h2>
        <p className="text-gray-500 text-center mb-8">Enter your details to access your account</p>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email Address</label>
            <input 
              type="email" 
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-black outline-none transition"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input 
              type="password" 
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-black outline-none transition"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full bg-black text-white p-3 rounded-lg font-bold hover:bg-gray-800 transition disabled:bg-gray-400"
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </div>

        <p className="mt-6 text-center text-sm text-gray-600">
          Don't have an account? 
          <a href="/register" className="text-black font-bold hover:underline ml-1">Register now</a>
        </p>
      </form>
    </div>
  );
}