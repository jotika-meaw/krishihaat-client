/**
 * Which gateway the API is using (must match the server's PAYMENT_PROVIDER).
 * SSLCommerz is the default; Stripe is the fallback while the SSLCommerz sandbox is down.
 */
const isStripe = process.env.NEXT_PUBLIC_PAYMENT_PROVIDER === "stripe"

export const GATEWAY_NAME = isStripe ? "Stripe" : "SSLCommerz"
/** e.g. "bKash, Nagad or card" */
export const PAY_METHODS = isStripe ? "card" : "bKash, Nagad or card"
/** e.g. "bKash, Nagad, Rocket or card" */
export const PAY_METHODS_LONG = isStripe ? "Visa, Mastercard or Amex card" : "bKash, Nagad, Rocket or card"
/** Footer line */
export const PAYMENTS_BY = isStripe ? "Payments by Stripe · Visa · Mastercard" : "Payments by SSLCommerz · bKash · Nagad · Visa"
