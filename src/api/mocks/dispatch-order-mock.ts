import { http } from 'msw'

import { DispatchOrderRequest } from '../dispatch-order'

export const dispatchOrderMock = http.patch<DispatchOrderRequest>(
  '/orders/:orderId/dispatch',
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
