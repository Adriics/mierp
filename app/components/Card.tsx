type CardProps = {
  icon: string
  title: string
  description: string
}

export function Card({ icon, title, description }: CardProps) {
  return (
    <>
      <div className="w-64 bg-(--primary) p-5 rounded-lg ">
        <span className="text-3xl mb-3">{icon}</span>
        <h4 className="text-white text-lg font-bold mb-2">{title}</h4>
        <span className="text-white">{description}</span>
      </div>
    </>
  )
}
