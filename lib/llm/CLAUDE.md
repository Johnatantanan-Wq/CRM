# CLAUDE.md — lib/llm (placeholder)

## Status

Esta pasta está **planejada para uma release futura** (v1.1).

Vai conter um wrapper de LLM provider (interface comum + adapters pra OpenAI, Anthropic Claude e outros), pra alunos construírem agentes IA com setup mínimo.

## Padrão planejado

Mesma arquitetura de `lib/email/`:

```typescript
// lib/llm/provider.ts
export interface LLMProvider {
  complete(opts: { messages: Message[]; model?: string }): Promise<string>;
  stream(opts: {...}): AsyncIterable<string>;
}

// lib/llm/adapters/openai.ts → implementa LLMProvider via SDK OpenAI
// lib/llm/adapters/anthropic.ts → implementa LLMProvider via SDK Anthropic

// lib/llm/index.ts
export function getLLMProvider(): LLMProvider { /* baseado em env LLM_PROVIDER */ }
```

## Quando esta pasta receber conteúdo

Atualize este CLAUDE.md com:
1. Lista de adapters disponíveis
2. Env vars necessárias
3. Padrão de uso em Server Actions
4. Como adicionar novo adapter
5. Como integrar com Server-Sent Events pra streaming
