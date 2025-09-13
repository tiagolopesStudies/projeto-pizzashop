import { z } from 'zod'
import { Helmet } from 'react-helmet-async'
import { useQuery } from '@tanstack/react-query'
import { useSearchParams } from 'react-router-dom'

import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import { Pagination } from '@/components/ui/pagination'
import { getOrders } from '@/api/get-orders'
import { OrderTableRow } from './order-table-row'
import { OrderTableFilters } from './order-table-filters'
import { OrderStatus } from '@/types'
import { OrderTableRowSkeleton } from './order-table-skeleton'
import { Skeleton } from '@/components/ui/skeleton'

export function Orders() {
  const [searchParams, setSearchParams] = useSearchParams()

  const { success, data: index } = z.coerce
    .number()
    .transform((page) => page - 1)
    .safeParse(searchParams.get('page') ?? '1')

  const pageIndex = success ? index : 0
  const orderId = searchParams.get('orderId') ?? undefined
  const customerName = searchParams.get('customerName') ?? undefined
  const status = (searchParams.get('status') as OrderStatus) ?? undefined

  const { data: result, isLoading: isOrdersLoading } = useQuery({
    queryKey: ['orders', pageIndex, orderId, customerName, status],
    queryFn: () =>
      getOrders({ pageIndex: pageIndex, orderId, customerName, status })
  })

  function handlePaginate(pageIndex: number) {
    setSearchParams((url) => {
      url.set('page', String(pageIndex + 1))
      return url
    })
  }

  return (
    <>
      <Helmet title="Pedidos" />
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Pedidos</h1>
        <div className="space-y-2.5">
          <OrderTableFilters />

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[64px]"></TableHead>
                  <TableHead className="w-[140px]">Identificador</TableHead>
                  <TableHead className="w-[180px]">Realizado há</TableHead>
                  <TableHead className="w-[140px]">Status</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead className="w-[140px]">Total do pedido</TableHead>
                  <TableHead className="w-[164px]"></TableHead>
                  <TableHead className="w-[132px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isOrdersLoading && <OrderTableRowSkeleton />}

                {result?.orders?.map((order) => (
                  <OrderTableRow key={order.orderId} order={order} />
                ))}
              </TableBody>
            </Table>
          </div>

          {result ? (
            <Pagination
              pageIndex={result.meta.pageIndex ?? 0}
              totalCount={result.meta.totalCount ?? 0}
              perPage={result.meta.perPage ?? 0}
              onPageChange={handlePaginate}
            />
          ) : (
            <Skeleton className="h-8 w-48" />
          )}
        </div>
      </div>
    </>
  )
}
