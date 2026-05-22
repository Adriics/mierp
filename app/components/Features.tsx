import { Card } from "./Card"

type Feature = {
  id: string
  icon: string
  title: string
  description: string
}

type FeaturesProps = {
  features: Feature[]
}

export function Features({ features }: FeaturesProps) {
  return (
    <>
      <main id="features" className="w-full min-h-screen bg-(--backgound)">
        <h2>¿Que puedes hacer con NexusERP?</h2>
        <div className="flex justify-center gap-6 px-16 py-20">
          {features.map((f) => (
            <Card
              key={f.id}
              title={f.title}
              description={f.description}
              icon={f.icon}
            />
          ))}
        </div>
      </main>
    </>
  )
}
