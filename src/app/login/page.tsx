import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth/auth-form";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export default async function LoginPage() {
  const supabase = await getSupabaseServerClient();
  const { data } = await supabase.auth.getClaims();
  const authClaims = data?.claims;
  if (authClaims?.sub) redirect("/");

  return <main className="grid min-h-dvh place-items-center bg-[var(--canvas)] px-4 py-8"><AuthForm /></main>;
}
