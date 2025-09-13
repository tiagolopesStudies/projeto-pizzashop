import { api } from '@/lib/axios'
import { OrderStatus } from '@/types'

export interface GetOrderDetailsRequest {
  orderId: string
}

export interface GetOrderDetailsResponse {
  id: string
  createdAt: Date
  status: OrderStatus
  totalInCents: number
  customer: {
    id: string
    name: string
    phone: string | null
    email: string
  }
  orderItems: {
    id: string
    product: {
      name: string
    }
    priceInCents: number
    quantity: number
  }[]
}

export async function getOrderDetails({
  orderId
}: GetOrderDetailsRequest): Promise<GetOrderDetailsResponse> {
  const { data } = await api.get<GetOrderDetailsResponse>(`/orders/${orderId}`)

  return data
}
