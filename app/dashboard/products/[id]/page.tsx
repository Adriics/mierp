"use client"

import { Product } from "@/app/types/Product"
import Button from "@mui/material/Button"
import { parseCookies } from "nookies"
import { use, useEffect, useState } from "react"


export default function ProductDashboardPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = use(params)

    const [product, setProduct] = useState<Product | null>(null)

    useEffect(() => {
        const token = parseCookies().token
        fetch(`http://localhost:5004/v1/products/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then((res) => res.json())
            .then((data) => setProduct(data))
    }, [])



    return (
        <>
            <section className="w-full bg-(--background)">
                <div className="w-full px-10 flex flex-col items-center">
                    <header className="w-full flex justify-between">
                        <Button>Volver</Button>
                        <h2 className="position-right">Producto: {product?.name}</h2>
                    </header>

                    {/* Info del Producto */}
                    <section className="py-6 w-full max-w-2xl">
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h3 className="text-xl font-semibold text-(--foreground) pb-5">Info del Producto</h3>
                            <div className="flex flex-col">
                                <span>Nombre: {product?.name}</span>
                                <span>Descripción: {product?.description}</span>
                                <span>Precio: {product?.price}€</span>
                                <span>Stock: {product?.stock} uds</span>
                                <span>Categoría: {product?.category}</span>
                            </div>
                        </div>
                    </section>


                </div>
            </section>
        </>
    )
}