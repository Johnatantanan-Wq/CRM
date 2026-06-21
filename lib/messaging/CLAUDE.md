# CLAUDE.md — lib/messaging (placeholder)

## Status

Esta pasta está **planejada para uma release futura** (v1.3).

Vai conter wrapper de canais de mensagem (WhatsApp, Telegram, SMS) — comum no mercado brasileiro de SaaS.

## Padrão planejado

```typescript
// lib/messaging/provider.ts
export interface MessagingProvider {
  send(opts: { to: string; body: string; media?: string[] }): Promise<{ id: string }>;
}

// Adapters: lib/messaging/adapters/{zapi,wppconnect,twilio}.ts
```

## Por que ainda não está pronto

Cada provider WhatsApp tem caveats (Z-API requer instância paga, WPPConnect requer servidor próprio, Twilio é caro pra BR). Vamos decidir o melhor adapter "default" depois de feedback de uso real.
