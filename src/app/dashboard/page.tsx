import type { Metadata } from "next";
import { DashboardView } from "@/components/DashboardView";

export const metadata: Metadata = {
  title: "Buyer Portal Dashboard",
  description:
    "Manage your VELAN COMMERCIALS enquiry basket, view supply analytics, and browse product lines.",
};

export default function DashboardPage() {
  return <DashboardView />;
}
