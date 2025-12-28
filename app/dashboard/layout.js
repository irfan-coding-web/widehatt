// app/dashboard/layout.js
import DashboardClient from "./dashboard-client";
import { syncUserOnLogin } from "@/app/actions"; // Your Admin Sync Action
import { redirect } from "next/navigation";

export const metadata = {
  title: {
    default: "Dashboard ",
    template: "%s | WideHatt",
  },
  description: "Advanced analysis and history tracking dashboard.",
  keywords: ["SaaS", "Dashboard", "Analysis", "Zinc UI"],
  authors: [{ name: "Your Name" }],
  icons: {
    icon: "/favicon.ico",
  },
};

export default async function DashboardLayout({ children, sidebar }) {
  const userData = await syncUserOnLogin()
  
  return (
    <DashboardClient sidebar={sidebar}>
      {children}
    </DashboardClient>
  );
}