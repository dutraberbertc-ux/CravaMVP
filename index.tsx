```txt
# package.json
{
  "name": "cravamvp",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "14.1.0",
    "react": "18.2.0",
    "react-dom": "18.2.0",
    "openai": "^4.0.0",
    "clsx": "^2.1.1"
  },
  "devDependencies": {
    "autoprefixer": "^10.4.18",
    "postcss": "^8.4.35",
    "tailwindcss": "^3.4.3",
    "typescript": "^5.4.0",
    "@types/node": "^20.11.25",
    "@types/react": "^18.2.66",
    "@types/react-dom": "^18.2.22",
    "eslint": "^8.57.0",
    "eslint-config-next": "14.1.0"
  }
}

# next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true
};

export default nextConfig;

# tsconfig.json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["dom", "dom.iterable", "es2020"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noImplicitAny": true,
    "noEmit": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx"],
  "exclude": ["node_modules"]
}

# next-env.d.ts
/// <reference types="next" />
/// <reference types="next/image-types/global" />

declare namespace NodeJS {
  interface ProcessEnv {
    OPENAI_API_KEY: string;
  }
}

# postcss.config.mjs
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {}
  }
};

# tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#000000",
        card: "#0f0f0f",
        border: "#2a2a2a"
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;

# .gitignore
node_modules
.next
out
.env
.env.local
.DS_Store

# .env.example
OPENAI_API_KEY=sua_api_key_aqui

# netlify.toml (opcional, ajuda no deploy)
[build]
  command = "npm run build"
  publish = ".next"

# app/globals.css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  color-scheme: dark;
}

body {
  @apply bg-background text-white min-h-screen font-sans;
}

textarea::placeholder,
input::placeholder {
  @apply text-[#9ca3af];
}

# app/layout.tsx
import type { Metadata } from "next";
import Image from "next/image";
import "./globals.css";

export const metadata: Metadata = {
  title: "CravaMVP",
  description: "Motor autoritário de decisão de MVP"
};

export default function RootLayout(props: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="bg-background text-white">
        <div className="min-h-screen flex flex-col">
          <header className="border-b border-border">
            <div className="mx-auto max-w-3xl px-4 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Image
                  src="/cravamvp-logo.png"
                  alt="CravaMVP"
                  width={160}
                  height={60}
                  priority
                />
              </div>
            </div>
          </header>
          <main className="flex-1">
            {props.children}
          </main>
          <footer className="border-t border-border text-[11px] text-[#9ca3af]">
            <div className="mx-auto max-w-3xl px-4 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1">
              <span>© 2026 Caio Dutra Berbert. Todos os direitos reservados.</span>
              <span>Produto digital entregue automaticamente após confirmação de pagamento Pix. Não há reembolso.</span>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}

# components/PageShell.tsx
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export function PageShell(props: Props) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      {props.children}
    </div>
  );
}

# components/Button.tsx
"use client";

import { ButtonHTMLAttributes } from "react";
import clsx from "clsx";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  fullWidth?: boolean;
};

export function Button(props: Props) {
  const { className, fullWidth, ...rest } = props;
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center px-4 py-3 text-sm font-bold bg-white text-black uppercase tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:opacity-50 disabled:cursor-not-allowed",
        fullWidth && "w-full",
        className
      )}
      {...rest}
    />
  );
}

# components/Input.tsx
"use client";

import { InputHTMLAttributes } from "react";
import clsx from "clsx";

type Props = InputHTMLAttributes<HTMLInputElement>;

export function Input(props: Props) {
  const { className, ...rest } = props;
  return (
    <input
      className={clsx(
        "w-full bg-[#0f0f0f] border border-[#2a2a2a] text-white text-sm px-4 py-3 rounded-none outline-none focus:border-white",
        className
      )}
      {...rest}
    />
  );
}

# components/TextArea.tsx
"use client";

import { TextareaHTMLAttributes } from "react";
import clsx from "clsx";

type Props = TextareaHTMLAttributes<HTMLTextAreaElement>;

export function TextArea(props: Props) {
  const { className, ...rest } = props;
  return (
    <textarea
      className={clsx(
        "w-full min-h-[260px] bg-[#0f0f0f] border border-[#2a2a2a] text-white text-sm px-4 py-3 rounded-none outline-none focus:border-white resize-vertical",
        className
      )}
      {...rest}
    />
  );
}

# lib/constants.ts
export const PIX_KEY = "dutraberbercaio@gmail.com";
export const PIX_PRICE = 39;
export const CONTEXT_STORAGE_KEY = "cravamvp_context";
export const DECISION_STORAGE_KEY = "cravamvp_decision";

# lib/validation.ts
export function isValidEmail(value: string): boolean {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(value);
}

export function parseAmount(value: unknown): number | null {
  if (typeof value === "number") {
    return value;
  }
  if (typeof value !== "string") {
    return null;
  }
  const normalized = value.replace(/\./g, "").replace(",", ".");
  const parsed = Number(normalized);
  if (Number.isNaN(parsed)) {
    return null;
  }
  return parsed;
}

# lib/ai.ts
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

function buildPrompt(context: string): string {
  return (
    "Você é um MOTOR DE DECISÃO AUTORITÁRIO de produto digital.\n\n" +
    "Perfil fixo:\n" +
    "Desenvolvedor web solo brasileiro, pleno, CLT, pouco tempo, travado em indecisão.\n\n" +
    "REGRAS ABSOLUTAS:\n" +
    "- Você decide.\n" +
    "- Não faz perguntas.\n" +
    "- Não oferece alternativas.\n" +
    "- Não usa ‘depende’, ‘talvez’, ‘ou’.\n" +
    "- Define UM único MVP.\n" +
    "- Máximo 1 funcionalidade central.\n" +
    "- Máximo 3 telas.\n" +
    "- Implementável em poucas noites.\n\n" +
    "FORMATO OBRIGATÓRIO (SEM TEXTO EXTRA):\n\n" +
    "PRODUCT NAME:\n" +
    "WHAT IT IS:\n" +
    "EXACT PROBLEM SOLVED:\n" +
    "TARGET USER:\n" +
    "CORE VALUE PROPOSITION:\n" +
    "SINGLE CORE FEATURE:\n" +
    "MVP FLOW:\n" +
    "Screen 1:\n" +
    "Screen 2:\n" +
    "(Optional Screen 3):\n" +
    "RECOMMENDED TECH STACK:\n" +
    "FASTEST MONETIZATION MODEL:\n" +
    "REALISTIC LAUNCH TIME:\n" +
    "MAIN RISK:\n" +
    "RISK MITIGATION:\n" +
    "FIRST EXECUTABLE STEP:\n\n" +
    "Contexto do usuário:\n" +
    context
  );
}

export async function generateDecision(context: string): Promise<string> {
  const prompt = buildPrompt(context);
  const completion = await client.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [
      {
        role: "user",
        content: prompt
      }
    ],
    temperature: 0.6,
    max_tokens: 900
  });

  const content = completion.choices[0]?.message?.content ?? "";
  return content.trim();
}

# app/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { TextArea } from "@/components/TextArea";
import { Button } from "@/components/Button";
import { CONTEXT_STORAGE_KEY } from "@/lib/constants";

export default function Page() {
  const router = useRouter();
  const [context, setContext] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (context.trim().length < 40) {
      setError("Descreva seu contexto com pelo menos algumas frases.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      if (typeof window !== "undefined") {
        window.localStorage.setItem(CONTEXT_STORAGE_KEY, context.trim());
      }
      router.push("/pagamento");
    } catch {
      setError("Falha ao salvar o contexto.");
      setSubmitting(false);
    }
  }

  return (
    <PageShell>
      <div className="space-y-8">
        <div className="space-y-3">
          <h1 className="text-4xl font-bold leading-tight">
            Pare de pensar.
            <br />
            Construa.
          </h1>
          <p className="text-sm text-[#9ca3af] max-w-xl">
            Descreva sua situação. O sistema decide. Texto livre, sem filtro.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <TextArea
            value={context}
            onChange={(e) => setContext(e.target.value)}
            placeholder="Exemplo: Sou dev pleno React/Node, trabalho CLT das 9h às 18h, tenho 2–3 horas por noite, não quero lidar com suporte em tempo real..."
          />
          {error && (
            <p className="text-xs text-red-400">{error}</p>
          )}
          <Button type="submit" fullWidth disabled={submitting}>
            {submitting ? "Processando..." : "Cravar meu MVP agora"}
          </Button>
        </form>
      </div>
    </PageShell>
  );
}

# app/pagamento/page.tsx
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { Button } from "@/components/Button";
import { CONTEXT_STORAGE_KEY, PIX_KEY, PIX_PRICE } from "@/lib/constants";

export default function PagamentoPage() {
  const router = useRouter();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem(CONTEXT_STORAGE_KEY);
    if (!stored) {
      router.replace("/");
    }
  }, [router]);

  async function handleCopy() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(PIX_KEY);
    }
  }

  function handleNext() {
    router.push("/confirmar");
  }

  return (
    <PageShell>
      <div className="space-y-8">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold">Pagamento via Pix</h2>
          <p className="text-sm text-[#9ca3af]">
            Valor único. Liberação imediata.
          </p>
        </div>
        <div className="space-y-4">
          <div className="space-y-1">
            <div className="text-xs uppercase tracking-wide text-[#9ca3af]">Valor</div>
            <div className="text-lg font-bold">
              R${PIX_PRICE},00
            </div>
          </div>
          <div className="space-y-2">
            <div className="text-xs uppercase tracking-wide text-[#9ca3af]">
              Chave Pix
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-[#0f0f0f] border border-[#2a2a2a] px-4 py-3 text-sm truncate">
                {PIX_KEY}
              </div>
              <Button type="button" onClick={handleCopy}>
                Copiar chave Pix
              </Button>
            </div>
          </div>
          <p className="text-xs text-[#9ca3af]">
            Após pagar, clique em &quot;Já paguei&quot; para informar os dados do comprovante.
          </p>
          <p className="text-[11px] text-[#9ca3af]">
            Pagamentos Pix são de liquidação instantânea. Ao confirmar os dados, você autoriza a geração imediata do conteúdo digital. Não há reembolso.
          </p>
          <Button type="button" fullWidth onClick={handleNext}>
            Já paguei
          </Button>
        </div>
      </div>
    </PageShell>
  );
}

# app/confirmar/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { CONTEXT_STORAGE_KEY, DECISION_STORAGE_KEY, PIX_PRICE } from "@/lib/constants";

export default function ConfirmarPage() {
  const router = useRouter();
  const [pixName, setPixName] = useState("");
  const [amount, setAmount] = useState(String(PIX_PRICE));
  const [approxTime, setApproxTime] = useState("");
  const [email, setEmail] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [hasContext, setHasContext] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem(CONTEXT_STORAGE_KEY);
    if (!stored) {
      router.replace("/");
      return;
    }
    setHasContext(true);
  }, [router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!hasContext) return;
    if (!accepted) {
      setError("Você precisa aceitar o termo para continuar.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      let context = "";
      if (typeof window !== "undefined") {
        context = window.localStorage.getItem(CONTEXT_STORAGE_KEY) || "";
      }
      const res = await fetch("/api/confirmar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          context,
          pixName,
          amount,
          approxTime,
          email
        })
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Falha na validação automática do pagamento.");
        setSubmitting(false);
        return;
      }
      const data = await res.json();
      if (typeof window !== "undefined") {
        window.sessionStorage.setItem(DECISION_STORAGE_KEY, data.decision);
      }
      router.push("/resultado");
    } catch {
      setError("Erro ao confirmar pagamento. Tente novamente.");
      setSubmitting(false);
    }
  }

  if (!hasContext) {
    return null;
  }

  return (
    <PageShell>
      <div className="space-y-8 max-w-xl">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold">Confirmação automática</h2>
          <p className="text-sm text-[#9ca3af]">
            Os dados abaixo liberam automaticamente a decisão. Nenhuma intervenção humana.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-white">
              Nome usado no Pix
            </label>
            <Input
              value={pixName}
              onChange={(e) => setPixName(e.target.value)}
              placeholder="Nome exibido no comprovante"
              required
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-white">
              Valor enviado (R$)
            </label>
            <Input
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder={String(PIX_PRICE)}
              required
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-white">
              Horário aproximado (ex.: 21:35)
            </label>
            <Input
              value={approxTime}
              onChange={(e) => setApproxTime(e.target.value)}
              placeholder="21:35"
              required
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-white">
              Email
            </label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@exemplo.com"
              required
            />
          </div>
          <div className="flex items-start gap-2 text-xs text-[#9ca3af]">
            <input
              id="termo"
              type="checkbox"
              className="mt-1 h-4 w-4 bg-[#0f0f0f] border border-[#2a2a2a]"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
            />
            <label htmlFor="termo">
              Li e aceito: &quot;Pagamentos Pix são de liquidação instantânea. Ao confirmar os dados, você autoriza a geração imediata do conteúdo digital. Não há reembolso.&quot;
            </label>
          </div>
          {error && <p className="text-xs text-red-400">{error}</p>}
          <Button type="submit" fullWidth disabled={submitting}>
            {submitting ? "Liberando decisão..." : "Confirmar pagamento e liberar decisão"}
          </Button>
        </form>
      </div>
    </PageShell>
  );
}

# app/resultado/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { Button } from "@/components/Button";
import { CONTEXT_STORAGE_KEY, DECISION_STORAGE_KEY } from "@/lib/constants";

export default function ResultadoPage() {
  const router = useRouter();
  const [decision, setDecision] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.sessionStorage.getItem(DECISION_STORAGE_KEY);
    if (!stored) {
      router.replace("/");
      return;
    }
    setDecision(stored);
  }, [router]);

  async function handleCopy() {
    if (!decision) return;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(decision);
    }
  }

  function handleNew() {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(CONTEXT_STORAGE_KEY);
      window.sessionStorage.removeItem(DECISION_STORAGE_KEY);
    }
    router.push("/");
  }

  if (!decision) {
    return null;
  }

  return (
    <PageShell>
      <div className="space-y-8">
        <div className="w-full bg-[#0f0f0f] border border-red-700 px-4 py-3 text-xs font-bold uppercase tracking-wide">
          Esta é a decisão final para este contexto. Não há alternativas.
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-between items-start sm:items-center">
          <div className="text-sm text-[#9ca3af]">
            Especificação única de MVP gerada para o seu contexto.
          </div>
          <div className="flex gap-2">
            <Button type="button" onClick={handleCopy}>
              Copiar especificação
            </Button>
            <Button type="button" onClick={handleNew}>
              Nova decisão
            </Button>
          </div>
        </div>
        <pre className="whitespace-pre-wrap text-sm bg-[#0f0f0f] border border-[#2a2a2a] px-4 py-4 font-mono">
          {decision}
        </pre>
      </div>
    </PageShell>
  );
}

# app/api/confirmar/route.ts
import { NextRequest, NextResponse } from "next/server";
import { PIX_PRICE } from "@/lib/constants";
import { isValidEmail, parseAmount } from "@/lib/validation";
import { generateDecision } from "@/lib/ai";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const context = typeof body.context === "string" ? body.context.trim() : "";
    const pixName = typeof body.pixName === "string" ? body.pixName.trim() : "";
    const amountRaw = body.amount;
    const approxTime = typeof body.approxTime === "string" ? body.approxTime.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";

    if (!context || context.length < 40) {
      return NextResponse.json(
        { error: "Contexto insuficiente para gerar uma decisão de MVP." },
        { status: 400 }
      );
    }

    if (!pixName || pixName.length < 3) {
      return NextResponse.json(
        { error: "Nome usado no Pix inválido." },
        { status: 400 }
      );
    }

    const amount = parseAmount(amountRaw);
    if (amount === null) {
      return NextResponse.json(
        { error: "Valor informado inválido." },
        { status: 400 }
      );
    }

    if (Math.abs(amount - PIX_PRICE) > 0.01) {
      return NextResponse.json(
        { error: `Valor incorreto. O valor deve ser exatamente R$${PIX_PRICE},00.` },
        { status: 400 }
      );
    }

    if (!approxTime || approxTime.length < 4) {
      return NextResponse.json(
        { error: "Horário aproximado inválido." },
        { status: 400 }
      );
    }

    if (!email || !isValidEmail(email)) {
      return NextResponse.json(
        { error: "Email inválido." },
        { status: 400 }
      );
    }

    const decision = await generateDecision(context);

    if (!decision) {
      return NextResponse.json(
        { error: "Falha ao gerar decisão. Tente novamente." },
        { status: 500 }
      );
    }

    return NextResponse.json({ decision });
  } catch {
    return NextResponse.json(
      { error: "Erro interno ao confirmar pagamento." },
      { status: 500 }
    );
  }
}

# app/api/gerar/route.ts
import { NextRequest, NextResponse } from "next/server";
import { generateDecision } from "@/lib/ai";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const context = typeof body.context === "string" ? body.context.trim() : "";
    if (!context || context.length < 40) {
      return NextResponse.json(
        { error: "Contexto insuficiente para gerar decisão." },
        { status: 400 }
      );
    }
    const decision = await generateDecision(context);
    if (!decision) {
      return NextResponse.json(
        { error: "Falha ao gerar decisão." },
        { status: 500 }
      );
    }
    return NextResponse.json({ decision });
  } catch {
    return NextResponse.json(
      { error: "Erro interno ao gerar decisão." },
      { status: 500 }
    );
  }
}
