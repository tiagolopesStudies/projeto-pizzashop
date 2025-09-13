import { http, HttpResponse } from 'msw'

import {
  GetOrderDetailsRequest,
  GetOrderDetailsResponse
} from '../get-order-details'

export const getOrderDetailsMock = http.get<
  GetOrderDetailsRequest,
  never,
  GetOrderDetailsResponse
>('/orders/:orderId', async ({ params }) => {
  return HttpResponse.json({
    id: params.orderId,
    createdAt: new Date(),
    status: 'pending',
    totalInCents: 1000,
    customer: {
      id: 'custom-user-id',
      name: 'John Doe',
      phone: '19989709529',
      email: 'johndoe@example.com'
    },
    orderItems: [
      {
        id: 'order-item-1',
        product: {
          name: 'Pizza'
        },
        priceInCents: 1000,
        quantity: 1
      }
    ]
  })
})
