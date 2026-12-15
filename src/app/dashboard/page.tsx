"use client";

import AuthGuard from "@/components/auth/AuthGuard";
import OwnerDashboard from "@/components/dashboard/OwnerDashboard";

export default function DashboardPage() {
  return (
    <AuthGuard>
      {(user) => <OwnerDashboard user={user} />}
    </AuthGuard>
  );
}
