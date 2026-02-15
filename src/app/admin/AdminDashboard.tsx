"use client";
import { useEffect, useState } from "react";

export default function AdminDashboard() {
  // Placeholder for admin dashboard content
  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-neutral-900 rounded-xl p-6 shadow-lg">Total Users (diagram)</div>
        <div className="bg-neutral-900 rounded-xl p-6 shadow-lg">Total Orders</div>
        <div className="bg-neutral-900 rounded-xl p-6 shadow-lg">Monthly Growth Graph</div>
        <div className="bg-neutral-900 rounded-xl p-6 shadow-lg">Recent Orders Table</div>
        <div className="bg-neutral-900 rounded-xl p-6 shadow-lg">Messages Panel</div>
        <div className="bg-neutral-900 rounded-xl p-6 shadow-lg">Export to CSV</div>
        <div className="bg-neutral-900 rounded-xl p-6 shadow-lg">Order Status Control</div>
      </div>
    </div>
  );
}
