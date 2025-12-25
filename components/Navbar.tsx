"use client";
import React, { useContext } from "react";
import Link from "next/link";

// 1. المسارات الصحيحة بناءً على الصورة (سطر 5 و 6)
import { AuthContext } from "../contexts/AuthContext"; // هنا بالـ s
import { CartContext } from "../context/CartContext";   // هنا من غير s

import { User, ShoppingCart, Heart, LogOut } from "lucide-react";
import { useRouter } from "next/router"; 

export default function Navbar() {
  // 2. استخدام as any لحل إيرور سطر 18 و 26 (سطور التعريف)
  const authContext = useContext(AuthContext) as any;
  const cartContext = useContext(CartContext) as any;
  const router = useRouter();

  // جلب البيانات بأمان
  const cartCount = cartContext?.cartCount || 0;
  const userToken = authContext?.userToken;

  const handleLogout = () => {
    localStorage.removeItem("userToken");
    if (authContext?.setUserToken) {
      authContext.setUserToken(null);
    }
    router.push("/auth/login");
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-decoration-none">
            <div className="bg-black text-white w-8 h-8 flex items-center justify-center rounded font-bold text-xl">
              S
            </div>
            <span className="text-xl font-extrabold tracking-tight text-black">
              ShopMart
            </span>
          </Link>

          {/* Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-600">
            <Link href="/products" className="hover:text-black transition-colors text-decoration-none">Products</Link>
            <Link href="/brands" className="hover:text-black transition-colors text-decoration-none">Brands</Link>
            <Link href="/categories" className="hover:text-black transition-colors text-decoration-none">Categories</Link>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-5">
            {userToken ? (
              <>
                <Link href="/cart" className="text-gray-600 hover:text-black relative">
                  <ShoppingCart size={22} />
                  <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                    {cartCount}
                  </span>
                </Link>
                <button onClick={handleLogout} className="border-0 bg-transparent p-0 text-gray-600 hover:text-red-600">
                  <LogOut size={22} />
                </button>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <Link href="/auth/login" className="text-sm font-medium text-gray-700 hover:text-black text-decoration-none">Login</Link>
                <Link href="/auth/register" className="bg-black text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-800 text-decoration-none transition">
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}