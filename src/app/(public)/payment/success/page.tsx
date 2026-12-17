import { PaymentSuccess } from "@/components/payments/payment-success"

type SearchParams = Promise<Record<string, string | string[] | undefined>>
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)

export default async function PaymentSuccessPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams
  return <PaymentSuccess tranId={first(sp.tranId) ?? undefined} soldOut={(first(sp.soldOut) ?? "") === "1"} />
}
