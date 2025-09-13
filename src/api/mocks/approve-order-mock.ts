import { http } from 'msw'

import { AproveOrderRequest } from '../approve-order'

export const approveOrderMock = http.patch<AproveOrderRequest>(
  '/orders/:orderId/approve',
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
