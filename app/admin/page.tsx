import AdminPanel from "@/components/admin/AdminPanel";
import { getSiteContent } from "@/lib/cms/content";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const content = await getSiteContent();
  return <AdminPanel initialContent={content} />;
}
