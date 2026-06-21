import { SparklesIcon } from "lucide-react";
import { DemoBanner } from "@/components/app/demo-banner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireOrgMember } from "@/lib/auth/guards";
import { Chat } from "./chat";

type Props = { params: Promise<{ orgSlug: string }> };

export const metadata = { title: "Chat IA" };

export default async function AiDemoPage({ params }: Props) {
  const { orgSlug } = await params;
  await requireOrgMember({ orgSlug });

  const hasKey = !!(process.env.ANTHROPIC_API_KEY || process.env.OPENAI_API_KEY);

  return (
    <div className="max-w-3xl space-y-8">
      <DemoBanner>
        Chat funcional com streaming via Vercel AI SDK. Use{" "}
        <code className="font-mono">getLanguageModel()</code> em
        <code className="font-mono"> lib/llm/</code> nas suas Server Actions pra
        construir features de IA. Cap diário de 50k tokens por user.
      </DemoBanner>

      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1.5">
          <span className="label-mono">/ chat ia</span>
          <h1 className="font-semibold text-3xl tracking-tight">Chat com IA</h1>
          <p className="text-muted-foreground text-sm">
            Demo do <code className="font-mono text-foreground/80">lib/llm/</code> em ação —
            streaming via Vercel AI SDK.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-border/60 bg-card/60 px-3 py-1.5">
          <SparklesIcon className="h-3 w-3 text-primary" />
          <span className="label-mono">demo</span>
        </div>
      </div>

      {!hasKey ? (
        <Card className="border-dashed">
          <CardContent className="p-8 text-center">
            <p className="font-mono text-[11px] text-muted-foreground uppercase tracking-wider">
              chave de api faltando
            </p>
            <p className="mt-2 text-sm">
              Adicione <code className="font-mono text-primary">ANTHROPIC_API_KEY</code> ou
              <code className="ml-1 font-mono text-primary">OPENAI_API_KEY</code> no{" "}
              <code className="font-mono">.env.local</code> e reinicie o dev server.
            </p>
          </CardContent>
        </Card>
      ) : (
        <Card className="overflow-hidden">
          <CardHeader className="border-b border-border/60 bg-card/40 py-3">
            <CardTitle className="label-mono text-[10px]">/ conversa</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Chat />
          </CardContent>
        </Card>
      )}
    </div>
  );
}
