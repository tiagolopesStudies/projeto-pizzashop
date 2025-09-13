import { http, HttpResponse } from 'msw'

import { GetDailyRevenueInPeriodResponse } from '../get-daily-revenue-in-period'

export const getDailyRevenueInPeriodMock = http.get<
  never,
  never,
  GetDailyRevenueInPeriodResponse
>('/metrics/daily-receipt-in-period', async () => {
  return HttpResponse.json(
    [
      {
        date: '2023-01-01',
        receipt: 1000
      },
      {
        date: '2023-01-02',
        receipt: 2000
      },
      {
        date: '2023-01-03',
        receipt: 3000
      },
      {
        date: '2023-01-03',
        receipt: 3000
      },
      {
        date: '2023-01-04',
        receipt: 4000
      },
      {
        date: '2023-01-05',
        receipt: 5000
      }
    ],
    {
      status: 200
    }
  )
})
