import { useQuery } from '@tanstack/react-query'
import { Ban } from 'lucide-react'

import { getMonthCanceledOrdersAmount } from '@/api/get-month-canceled-orders-amount'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { MetricsCardSkeleton } from './metrics-card-skeleton'

export function MonthCanceledOrdersAmount() {
  const { data: canceledOrdersAmount } = useQuery({
    queryKey: ['metrics', 'canceled-orders-amount'],
    queryFn: getMonthCanceledOrdersAmount
  })

  return (
    <Card>
      <CardHeader className="flex items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-base font-semibold">
          Cancelamentos (mês)
        </CardTitle>
        <Ban className="text-muted-foreground size-4" />
      </CardHeader>
      <CardContent className="space-y-1">
        {canceledOrdersAmount ? (
          <>
            <span className="text-2xl font-bold tracking-tight">
              {canceledOrdersAmount.amount.toLocaleString('pt-BR')}
            </span>
            {canceledOrdersAmount.diffFromLastMonth >= 0 ? (
              <p className="text-muted-foreground text-xs">
                <span className="text-emerald-500 dark:text-emerald-400">
                  {canceledOrdersAmount.diffFromLastMonth}%
                </span>{' '}
                em relação ao mês passado
              </p>
            ) : (
              <p className="text-muted-foreground text-xs">
                <span className="text-rose-500 dark:text-rose-400">
                  +{canceledOrdersAmount.diffFromLastMonth}%
                </span>{' '}
                em relação ao mês passado
              </p>
            )}
          </>
        ) : (
          <MetricsCardSkeleton />
        )}
      </CardContent>
    </Card>
  )
}
