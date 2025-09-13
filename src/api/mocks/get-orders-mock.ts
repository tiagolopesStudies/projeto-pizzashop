import { http, HttpResponse } from 'msw'

import { OrderStatus } from '@/types'
import type { Order, GetOrdersResponse } from '../get-orders'

const status: OrderStatus[] = [
  'pending',
  'canceled',
  'processing',
  'delivered',
  'delivering'
]

const orders: Order[] = Array.from({ length: 38 }).map((_, index) => ({
  orderId: `Order-${index + 1}`,
  customerName: `Customer ${index + 1}`,
  status: status[index % 5],
  createdAt: new Date(),
  total: 2400
}))

export const getOrdersMock = http.get<never, never, GetOrdersResponse>(
  '/orders',
  async ({ request }) => {
    const url = new URL(request.url)

    const pageIndex = url.searchParams.get('pageIndex')
      ? Number(url.searchParams.get('pageIndex'))
      : 0
    const orderId = url.searchParams.get('orderId')
    const customerName = url.searchParams.get('customerName')
    const status = url.searchParams.get('status')

    let filteredOrders = orders

    if (customerName) {
      filteredOrders = filteredOrders.filter((order) =>
        order.customerName.includes(customerName)
      )
    }

    if (orderId) {
      filteredOrders = filteredOrders.filter(
        (order) => order.orderId === orderId
      )
    }

    if (status) {
      filteredOrders = filteredOrders.filter((order) => order.status === status)
    }

    const paginatedOrders = filteredOrders.slice(
      pageIndex * 10,
      (pageIndex + 1) * 10
    )

    return HttpResponse.json({
      orders: paginatedOrders,
      meta: {
        pageIndex,
        perPage: 10,
        totalCount: filteredOrders.length
      }
    })
  }
)
