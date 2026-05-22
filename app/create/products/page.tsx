import CreateProductForm from "@/app/components/create/product/CreateProductForm";

export default function createProductPage() {
  return (
    <>
      <section className="w-full p-10">
        <h3 className='text-3xl p-20 text-center text-(--primary) font-semibold'>Crear producto nuevo</h3>
        <CreateProductForm />
      </section>
    </>
  )
}
