import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { AppHeader } from "@/components/app/header";
import { AppSidebar } from "@/components/app/sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { requireOrgMember } from "@/lib/auth/guards";
import { getUserOrgs } from "@/lib/orgs/queries";
import { createClient } from "@/lib/supabase/server";

// M-14: páginas autenticadas sempre dinâmicas, com `Cache-Control: private,
// no-store` herdado do response (Next adiciona em rotas dynamic). Sem isso,
// proxies CDN podem cachear HTML com dados do user.
export const dynamic = "force-dynamic";

type Props = {
  children: ReactNode;
  params: Promise<{ orgSlug: string }>;
};

export default async function AppLayout({ children, params }: Props) {
  const { orgSlug } = await params;
  const { user, org, role } = await requireOrgMember({ orgSlug });
  const orgs = await getUserOrgs(user.id);

  const supabase = await createClient();
  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, avatar_url")
    .eq("id", user.id)
    .maybeSingle();

  if (!profile) notFound();

  return (
    <SidebarProvider>
      <AppSidebar
        orgSlug={orgSlug}
        currentOrg={{
          id: org.id,
          slug: org.slug,
          name: org.name,
          logo_url: org.logo_url,
        }}
        orgs={orgs.map((m) => m.organization)}
        currentRole={role}
      />
      <SidebarInset>
        <AppHeader
          orgSlug={orgSlug}
          user={{
            fullName: profile.full_name,
            email: user.email ?? "",
            avatarUrl: profile.avatar_url,
          }}
        />
        <main className="flex-1 p-6 pb-24">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
