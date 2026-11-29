import { redirect } from "next/navigation";
import { isAuthenticated } from "../lib/auth";
import { getAllEnquiries } from "../lib/db";
import DashboardClient from "./DashboardClient";

export default async function AdminDashboard() {
  const authed = await isAuthenticated();
  
  if (!authed) {
    redirect("/admin/login");
  }

  const enquiries = await getAllEnquiries();

  return (
    <div className="flex-1 bg-warm-50">
      <DashboardClient initialEnquiries={enquiries} />
    </div>
  );
}
