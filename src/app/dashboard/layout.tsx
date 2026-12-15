import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Owner Dashboard",
  description:
    "Secure owner dashboard for Union Era Enterprises — account details and catalogue management tools.",
};

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return children;
}
