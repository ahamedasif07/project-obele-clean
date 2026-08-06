"use client";

import { Suspense } from "react";
import AdminLoginForm from "./AdminLoginForm";

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "#3d0018" }} />}>
      <AdminLoginForm />
    </Suspense>
  );
}
