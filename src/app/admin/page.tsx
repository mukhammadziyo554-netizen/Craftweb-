"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import jwt from "jsonwebtoken";
import AdminDashboard from "./AdminDashboard";

const ADMIN_EMAIL = "mukhammadziyo554@gmail.com";
const JWT_SECRET = process.env.JWT_SECRET || "devsecret";

export default function AdminPage() {
  const [authorized, setAuthorized] = useState(false);
  const router = useRouter();
  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem("token") : null;
    if (token) {
      try {
        const decoded: any = jwt.verify(token, JWT_SECRET);
        if (decoded.email === ADMIN_EMAIL) {
          setAuthorized(true);
          return;
        }
      } catch (e) {}
    }
    router.replace("/");
  }, [router]);
  if (!authorized) return null;
  return <AdminDashboard />;
}
