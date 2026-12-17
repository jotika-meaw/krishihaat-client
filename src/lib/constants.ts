export const ROLES = ["user", "operator", "admin"] as const
export type Role = (typeof ROLES)[number]

export const CATEGORIES = ["Fruit", "Vegetable", "Rice & Grain", "Fish", "Honey & Dairy", "Spice"] as const
export type Category = (typeof CATEGORIES)[number]

export const BATCH_STATUSES = ["open", "dispatched", "delivered", "cancelled"] as const
export const ORDER_STATUSES = ["pending", "confirmed", "dispatched", "delivered", "failed", "cancelled"] as const
export const PAYMENT_STATUSES = ["unpaid", "paid", "refund_pending"] as const
export const TRANSACTION_STATUSES = ["VALID", "FAILED", "CANCELLED"] as const

export const SORTS = [
  { value: "harvest-asc", label: "Harvest date: soonest" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
] as const

/** The 64 districts of Bangladesh (same list and spelling as the API). */
export const DISTRICTS = [
  "Bagerhat", "Bandarban", "Barguna", "Barishal", "Bhola", "Bogura", "Brahmanbaria", "Chandpur", "Chapai Nawabganj",
  "Chattogram", "Chuadanga", "Cox's Bazar", "Cumilla", "Dhaka", "Dinajpur", "Faridpur", "Feni", "Gaibandha", "Gazipur",
  "Gopalganj", "Habiganj", "Jamalpur", "Jashore", "Jhalokathi", "Jhenaidah", "Joypurhat", "Khagrachhari", "Khulna",
  "Kishoreganj", "Kurigram", "Kushtia", "Lakshmipur", "Lalmonirhat", "Madaripur", "Magura", "Manikganj", "Meherpur",
  "Moulvibazar", "Munshiganj", "Mymensingh", "Naogaon", "Narail", "Narayanganj", "Narsingdi", "Natore", "Netrokona",
  "Nilphamari", "Noakhali", "Pabna", "Panchagarh", "Patuakhali", "Pirojpur", "Rajbari", "Rajshahi", "Rangamati", "Rangpur",
  "Satkhira", "Shariatpur", "Sherpur", "Sirajganj", "Sunamganj", "Sylhet", "Tangail", "Thakurgaon",
] as const

export const dashboardPath = (role?: string | null) =>
  role === "admin" ? "/dashboard/admin" : role === "operator" ? "/dashboard/operator" : "/dashboard/user"

export const ROLE_LABEL: Record<string, string> = { user: "Buyer", operator: "Operator", admin: "Admin" }
