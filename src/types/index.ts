import type { Category, Role } from "@/lib/constants"

export type BatchStatus = "open" | "dispatched" | "delivered" | "cancelled"
export type OrderStatus = "pending" | "confirmed" | "dispatched" | "delivered" | "failed" | "cancelled"
export type PaymentStatus = "unpaid" | "paid" | "refund_pending"
export type TransactionStatus = "VALID" | "FAILED" | "CANCELLED"

export interface User {
  _id?: string
  id?: string
  name: string
  email: string
  image?: string | null
  role: Role
  phone?: string
  district?: string
  address?: string
  farmName?: string
  isVerified: boolean
  createdAt: string
}

export interface Crop {
  _id: string
  name: string
  category: Category
  image: string
  season: string
  description: string
  isActive: boolean
  createdAt: string
}

export interface Batch {
  _id: string
  cropId: string
  cropName: string
  category: Category
  title: string
  description: string
  image: string
  district: string
  harvestDate: string
  totalKg: number
  availableKg: number
  pricePerKg: number
  minOrderKg: number
  deliveryCharge: number
  status: BatchStatus
  operatorName: string
  operatorEmail: string
  farmName: string
  createdAt: string
  soldKg?: number
}

export interface Order {
  _id: string
  batchId: string
  batchTitle: string
  cropName: string
  image: string
  harvestDate: string
  operatorEmail: string
  farmName: string
  buyerName: string
  buyerEmail: string
  buyerPhone: string
  deliveryAddress: string
  deliveryDistrict: string
  quantityKg: number
  pricePerKg: number
  deliveryCharge: number
  totalAmount: number
  status: OrderStatus
  paymentStatus: PaymentStatus
  tranId: string
  createdAt: string
}

export interface Payment {
  _id: string
  orderId: string
  batchId: string
  tranId: string
  valId?: string
  amount: number
  currency: string
  status: TransactionStatus
  cardType?: string
  buyerEmail: string
  operatorEmail: string
  cropName: string
  batchTitle?: string
  createdAt: string
}

export interface PageMeta {
  total: number
  page: number
  limit: number
  totalPages: number
  [key: string]: unknown
}
