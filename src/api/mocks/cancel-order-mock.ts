import { http } from 'msw'

import { CancelOrderRequest } from '../cancel-order'

export const cancelOrderMock = http.patch<CancelOrderRequest>(
  '/orders/:orderId/cancel',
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
