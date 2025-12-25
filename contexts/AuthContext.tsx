"use client";
import { createContext, useState, useEffect, ReactNode } from "react";

// تحديد شكل البيانات (Type) اللي هتوكون في الـ Context
interface AuthContextType {
  userToken: string | null;
  setUserToken: (token: string | null) => void;
}

// السطر 4: إعطاء قيمة ابتدائية متوافقة مع TypeScript
export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export default function AuthContextProvider({ children }: { children: ReactNode }) {
  // السطر 6: تعريف الـ State مع تحديد النوع
  const [userToken, setUserToken] = useState<string | null>(null);

  useEffect(() => {
    // السطر 12: التأكد من وجود localStorage (لأن Next.js بيشتغل Server-side الأول)
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("userToken");
      if (token) {
        setUserToken(token);
      }
    }
  }, []);

  return (
    <AuthContext.Provider value={{ userToken, setUserToken }}>
      {children}
    </AuthContext.Provider>
  );
}