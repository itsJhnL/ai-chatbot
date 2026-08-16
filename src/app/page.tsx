import { redirect } from "next/navigation";
import { ChatShell } from "@/components/chat/chat-shell";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export default async function Home() {
  const supabase = await getSupabaseServerClient();
  const { data } = await supabase.auth.getClaims();
  const authClaims = data?.claims;
  if (!authClaims?.sub) redirect("/login");
  return <ChatShell />;
}
