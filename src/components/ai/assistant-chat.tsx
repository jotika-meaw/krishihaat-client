"use client"

import { ArrowRight, Send } from "lucide-react"
import Link from "next/link"
import { motion } from "motion/react"
import { useEffect, useRef, useState } from "react"
import { toast } from "sonner"
import { RecommendationCard, normalizeRecommendation, type Recommendation } from "@/components/ai/recommendation-card"
import { LogoMark } from "@/components/layout/logo"
import { Button, buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useSession } from "@/lib/auth-client"
import { dashboardPath } from "@/lib/constants"
import { authApi } from "@/lib/use-api"
import { cn } from "cn"

interface ChatMessage {
  role: "user" | "model"
  text: string
  recommendations?: Recommendation[]
  isError?: boolean
}

interface AssistantResponse {
  reply: string
  recommendations?: unknown[]
}

const PROMPTS = [
  "10 kg of good mango in Dhaka this month",
  "Which honey is harvested next?",
  "Rice for a wedding of 200 guests",
  "How do I store lychee for a week?",
]

const GREETING: ChatMessage = {
  role: "model",
  text: "Hello! Tell me what you'd like to cook, how many kilos you need, or when you need it by — and I'll check the batches open on KrishiHaat right now.",
}

function ThinkingBubble() {
  return (
    <div className="grid max-w-[640px] gap-2" aria-label="Harvest assistant is thinking">
      <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
        <LogoMark className="size-[18px]" /> Harvest assistant
      </div>
      <div className="flex items-center gap-1.5 py-1 text-sm text-muted-foreground">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-1.5 animate-bounce rounded-full bg-primary"
            style={{ animationDelay: `${i * 150}ms` }}
            aria-hidden="true"
          />
        ))}
        <span className="ml-1.5">Checking open batches…</span>
      </div>
    </div>
  )
}

export function AssistantChat() {
  const { data: session, isPending } = useSession()
  const [messages, setMessages] = useState<ChatMessage[]>([GREETING])
  const [input, setInput] = useState("")
  const [sending, setSending] = useState(false)
  const logRef = useRef<HTMLDivElement>(null)

  const role = (session?.user as { role?: string } | undefined)?.role ?? "user"
  const loggedIn = !!session?.user
  const canChat = loggedIn && role === "user"

  useEffect(() => {
    const el = logRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages, sending])

  const send = async (raw: string) => {
    const text = raw.trim()
    if (!text || sending || !canChat) return

    // Keep the last 10 turns as history for the next request (no leading model greeting or error bubbles).
    const prior = messages.filter((m) => !m.isError)
    while (prior.length > 0 && prior[0].role === "model") prior.shift()
    const history = prior.slice(-10).map((m) => ({ role: m.role, text: m.text }))

    setMessages((prev) => [...prev, { role: "user", text }])
    setInput("")
    setSending(true)
    try {
      const { data } = await authApi<AssistantResponse>("/ai/assistant", {
        method: "POST",
        body: { message: text, history },
      })
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          text: data.reply ?? "Here are the batches that look like a good fit for you.",
          recommendations: (data.recommendations ?? []).map(normalizeRecommendation),
        },
      ])
    } catch (e) {
      const serverMessage = e instanceof Error ? e.message : "Something went wrong"
      toast.error(serverMessage)
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          text: `Sorry, I couldn't answer just now. ${serverMessage} Please try again in a moment.`,
          isError: true,
        },
      ])
    } finally {
      setSending(false)
    }
  }

  const composerPlaceholder = !loggedIn
    ? "Log in as a buyer to ask…"
    : !canChat
      ? "The assistant is for buyers"
      : "Ask about crops, prices or delivery…"

  return (
    <div className="grid bg-background lg:h-[calc(100dvh-4rem)] lg:grid-cols-[340px_1fr]">
      <aside className="flex flex-col gap-[18px] border-b bg-surface p-6 sm:p-8 lg:overflow-y-auto lg:border-r lg:border-b-0 lg:p-10">
        <h1 className="text-[28px] leading-tight font-semibold tracking-tight">Harvest assistant</h1>
        <p className="text-muted-foreground">
          Ask what’s in season, what to order for your family, or how to store it. Answers come from the batches open on
          KrishiHaat right now.
        </p>
        <h2 className="text-xs font-medium text-muted-foreground">Try asking</h2>
        <div className="grid gap-1.5">
          {PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              disabled={!canChat || sending}
              onClick={() => void send(prompt)}
              className="flex items-center justify-between gap-2.5 rounded-[10px] border bg-background px-3 py-2.5 text-left text-[13.5px] text-foreground/80 shadow-xs transition-colors hover:border-primary/40 hover:text-foreground disabled:cursor-not-allowed disabled:opacity-60"
            >
              {prompt}
              <ArrowRight className="size-3.5 shrink-0 text-muted-foreground" aria-hidden />
            </button>
          ))}
        </div>
        <p className="mt-auto text-xs text-muted-foreground">
          Powered by Google Gemini. It can be wrong; check the batch page before you pay.
        </p>
      </aside>

      <section aria-label="Conversation" className="flex min-h-[620px] flex-col lg:min-h-0">
        {!isPending && !loggedIn && (
          <div className="px-4 pt-4 sm:px-6">
            <div className="mx-auto flex w-full max-w-[760px] flex-wrap items-center justify-between gap-3 rounded-[12px] border border-primary/25 bg-brand-tint px-4 py-3">
              <p className="text-sm text-foreground/80">Log in as a buyer to ask the Harvest assistant about open batches.</p>
              <Link href="/login?redirect=/assistant" className={buttonVariants({ size: "sm" })}>
                Log in
              </Link>
            </div>
          </div>
        )}
        {!isPending && loggedIn && !canChat && (
          <div className="px-4 pt-4 sm:px-6">
            <div className="mx-auto flex w-full max-w-[760px] flex-wrap items-center justify-between gap-3 rounded-[12px] border border-st-pending/40 bg-st-pending-bg px-4 py-3">
              <p className="text-sm text-st-pending">
                The Harvest assistant is for buyers. Farmer groups and admins manage their batches from their dashboards.
              </p>
              <Link href={dashboardPath(role)} className={buttonVariants({ variant: "outline", size: "sm", className: "bg-background" })}>
                Go to your dashboard
              </Link>
            </div>
          </div>
        )}

        <div ref={logRef} className="flex-1 overflow-y-auto px-4 py-8 sm:px-6" aria-live="polite">
          <div className="mx-auto flex w-full max-w-[760px] flex-col gap-[22px]">
            {messages.map((message, index) =>
              message.role === "user" ? (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex justify-end"
                >
                  <div className="max-w-[85%] rounded-[18px] rounded-br-[4px] bg-muted px-4 py-2.5 text-[15px] whitespace-pre-line sm:max-w-[640px]">
                    {message.text}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="grid max-w-full gap-2 sm:max-w-[640px]"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                    <LogoMark className="size-[18px]" /> Harvest assistant
                  </div>
                  <div
                    className={cn(
                      "grid gap-3 text-[15px] text-foreground/80",
                      message.isError && "rounded-[14px] border border-st-cancelled/25 bg-st-cancelled-bg px-4 py-3 text-st-cancelled",
                    )}
                  >
                    <p className="whitespace-pre-line">{message.text}</p>
                    {message.recommendations?.map((rec, recIndex) => <RecommendationCard key={`${rec.id ?? rec.title}-${recIndex}`} recommendation={rec} />)}
                  </div>
                </motion.div>
              ),
            )}
            {sending && <ThinkingBubble />}
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            void send(input)
          }}
          className="px-4 pb-6 sm:px-6"
        >
          <div className="mx-auto w-full max-w-[760px]">
            <div className="grid grid-cols-[1fr_auto] items-center gap-2 rounded-2xl border border-input bg-background p-2 shadow-md">
              <label htmlFor="assistant-input" className="sr-only">
                Ask the harvest assistant
              </label>
              <Input
                id="assistant-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={composerPlaceholder}
                disabled={!canChat || sending}
                autoComplete="off"
                className="h-11 border-0 bg-transparent shadow-none focus-visible:ring-0 dark:bg-transparent"
              />
              <Button type="submit" size="lg" disabled={!canChat || sending || !input.trim()} aria-label="Send message">
                Send <Send aria-hidden />
              </Button>
            </div>
            <p className="mt-2 text-center text-xs text-muted-foreground">Press Enter to send.</p>
          </div>
        </form>
      </section>
    </div>
  )
}
