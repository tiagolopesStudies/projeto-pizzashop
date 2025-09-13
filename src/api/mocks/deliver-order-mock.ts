import { http } from 'msw'

import { DeliverOrderRequest } from '../deliver-order'

export const deliverOrderMock = http.patch<DeliverOrderRequest>(
  '/orders/:orderId/deliver',
  async ({ params }) => {
    if (params.orderId === 'error-order-id') {
      return new Response(null, {
        status: 400
      })
    }

    return new Response(null, {
      status: 204
    })
  }
)
