import { getAuthenticatedAdmin } from "@/lib/adminAuth";
import { readLeads } from "@/lib/leads";
import { readPosts } from "@/lib/posts";
import AdminDashboardClient from "@/components/AdminDashboardClient";
import AdminLoginForm from "@/components/AdminLoginForm";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return <AdminLoginForm />;
  }

  const [leads, posts] = await Promise.all([readLeads(), readPosts()]);
  return (
    <AdminDashboardClient
      initialLeads={leads}
      initialPosts={posts}
      adminEmail={admin.email}
    />
  );
}
