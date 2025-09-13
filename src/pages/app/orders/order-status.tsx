import { OrderStatus as OrderStatusType } from '@/types'

interface OrderStatusProps {
  status: OrderStatusType
}

const orderStatusMap: Record<OrderStatusType, string> = {
  pending: 'Pendente',
  canceled: 'Cancelado',
  processing: 'Em preparo',
  delivering: 'Em entrega',
  delivered: 'Entregue',
  all: 'Todos'
}

function getStatusColor(status: OrderStatusType) {
  switch (status) {
    case 'pending':
      return 'bg-slate-400'
    case 'canceled':
      return 'bg-rose-400'
    case 'processing':
      return 'bg-amber-400'
    case 'delivering':
      return 'bg-violet-400'
    case 'delivered':
      return 'bg-emerald-400'
    default:
      return 'bg-slate-400'
  }
}

export function OrderStatus({ status }: OrderStatusProps) {
  return (
    <div className="flex items-center gap-2">
      <span
        data-testid="badge"
        className={`size-2 rounded-full ${getStatusColor(status)}`}
      />
      <span className="text-muted-foreground font-medium">
        {orderStatusMap[status]}
      </span>
    </div>
  )
}
