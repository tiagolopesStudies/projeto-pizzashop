import { OrderStatus } from '@/types'
import { api } from '../lib/axios'

export interface Order {
  orderId: string
  createdAt: Date
  status: OrderStatus
  customerName: string
  total: number
}

export interface GetOrdersQuery {
  pageIndex?: number
  orderId?: string
  customerName?: string
  status?: OrderStatus
}

export interface GetOrdersResponse {
  orders: Order[]
  meta: {
    pageIndex: number
    perPage: number
    totalCount: number
  }
}

export async function getOrders({
  pageIndex = 0,
  orderId,
  customerName,
  status
}: GetOrdersQuery) {
  const { data } = await api.get<GetOrdersResponse>('/orders', {
    params: {
      pageIndex: pageIndex,
      orderId,
      customerName,
      status: status !== 'all' ? status : undefined
    }
  })

  return data
}
