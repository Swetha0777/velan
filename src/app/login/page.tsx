import type { Metadata } from "next";
import { AuthCard } from "@/components/AuthCard";

export const metadata: Metadata = {
  title: "Buyer Portal Sign In",
  description:
    "Sign in or register for the VELAN COMMERCIALS Buyer Portal to manage your supply enquiries.",
};

export default function LoginPage() {
  return <AuthCard />;
}
