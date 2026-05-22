import Link from "next/link"

type HeroProps = {
  title: string
  slogan: string
  description: string
}
export function Hero({ title, slogan, description }: HeroProps) {
  return (
    <>
      <main className="w-full mx-auto h-screen bg-(--sidebar)">
        <div className="text-center align-middle py-24">
          <h1 className="text-5xl text-center text-(--primary) py-10">
            {title}
          </h1>
          <span className="text-white text-2xl">{slogan}</span>
          <p className="text-white mt-4">{description}</p>
        </div>

        <div className="flex justify-center gap-15">
          <Link href="/login">
            <button className="bg-(--primary) text-white px-6 py-3 rounded-lg cursor-pointer">
              Inicia sesión
            </button>
          </Link>
          <button className="border border-(--primary) bg-transparent text-white px-6 py-3 rounded-lg cursor-pointer">
            Registrate
          </button>
        </div>
      </main>
    </>
  )
}
