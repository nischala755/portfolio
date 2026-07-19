import type { Metadata } from "next";
import { AdminClient } from "./admin-client";

export const metadata: Metadata = { title: "Admin — Nischala G. S." };

export default function AdminPage() {
  return <AdminClient />;
}
