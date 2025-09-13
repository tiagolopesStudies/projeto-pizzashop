import { api } from '@/lib/axios'

export interface AproveOrderRequest {
  orderId: string
}

export async function approveOrder({ orderId }: AproveOrderRequest) {
  await api.patch(`/orders/${orderId}/approve`)
}
