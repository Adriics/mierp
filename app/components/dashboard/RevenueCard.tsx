type RevenueCardProps = {
  title: string
  revenue: number
}

export function RevenueCard({ title, revenue }: RevenueCardProps) {
  return (
    <>
      <div className="bg-(--primary) rounded-lg p-6 text-white shadow-md">
        <h4 className="text-sm font-medium opacity-80 mb-2">{title}</h4>
        <span className="text-3xl font-bold">{revenue}€</span>
      </div>
    </>
  )
}
