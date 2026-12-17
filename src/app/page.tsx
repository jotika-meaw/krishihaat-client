import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

// Temporary landing page for Phase 2; replaced by the approved home page in Phase 4.
export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-6 px-6 py-24 text-center">
      <Badge variant="outline">Phase 2 · infrastructure</Badge>
      <h1 className="text-5xl font-semibold tracking-tighter">Book the harvest before it’s picked</h1>
      <p className="max-w-prose text-lg text-muted-foreground">
        KrishiHaat client is set up with Next.js, Tailwind and shadcn/ui on Base UI. কৃষিহাট
      </p>
      <div className="flex gap-3">
        <Button size="lg">Browse harvests</Button>
        <Button size="lg" variant="outline">Sell your harvest</Button>
      </div>
    </main>
  )
}
