import { api } from '@/lib/axios'

export interface CancelOrderRequest {
  orderId: string
}

export async function cancelOrder({
  orderId
}: CancelOrderRequest): Promise<void> {
  await api.patch(`/orders/${orderId}/cancel`)
}
