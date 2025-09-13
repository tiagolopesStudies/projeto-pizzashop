import { http, HttpResponse } from 'msw'

import { GetPopularProductsResponse } from '../get-popular-products'

export const getPopularProductsMock = http.get<
  never,
  never,
  GetPopularProductsResponse
>('/metrics/popular-products', async () => {
  return HttpResponse.json(
    [
      {
        product: 'Pizza',
        amount: 100
      },
      {
        product: 'Burger',
        amount: 50
      },
      {
        product: 'Pasta',
        amount: 30
      }
    ],
    {
      status: 200
    }
  )
})
