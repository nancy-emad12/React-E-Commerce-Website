"use client"
import { ArrowLeft, Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useContext, useEffect, useState } from "react";
import { cartContext } from "../_context/CartContext";
import { Product } from "@/types/product.type";
import { updateCount } from "./updateCount.action";
import { toast } from "sonner";
import { clearcart, deleteItem } from "./deleteItem.action";
import { getUserCart } from "../_actions/getCartData";

export default function Cart() {
    const [isLoading, setIsLoading] = useState(true)
    const { cartData, numOfCartItems, setcartData, setnumOfCartItems } = useContext(cartContext)

    useEffect(() => {
        getUserCart().then((res) => {
            setcartData(res.data)
            setnumOfCartItems(res.numOfCartItems)
            setIsLoading(false)
        })
    }, [])

    type cartDataItem = {
        count: number,
        price: number,
        product: Product
    }

    async function handlecountupdate(productId: string, count: number) {
        toast.promise(() => updateCount(productId, count), {
            success: function (res) {
                setcartData(res.data)
                setnumOfCartItems(res.numOfCartItems)
                return "added successfully"
            },
            loading: "loading...",
            error: "حصل ايرور",
            position: "top-center",
            richColors: true
        })
    }

    async function handleDeleteItem(productId: string) {
        const res = await deleteItem(productId)
        setcartData(res.data)
        setnumOfCartItems(res.numOfCartItems)
        toast.success("deleted successfully", { position: "top-center" })
    }

    async function handleClear() {
        await clearcart()
        setnumOfCartItems(0)
        setcartData(null)
    }

    if (isLoading) return (
        <div className='h-screen flex justify-center items-center'>
            <span className="loader"></span>
        </div>
    )

    if (!cartData || cartData.products?.length === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-4">
                <i className="fa-solid fa-cart-shopping text-6xl text-gray-300"></i>
                <p className="text-gray-500 text-lg">Your cart is empty</p>
                <Link href="/" className="text-indigo-600 hover:underline">Continue Shopping</Link>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

                <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start lg:gap-y-8">

                    {/* LEFT: Cart Items */}
                    <div className="lg:col-span-8">
                        <div className="bg-white shadow sm:rounded-lg overflow-hidden border border-gray-200">
                            <ul role="list" className="divide-y divide-gray-200">
                                {cartData?.products.map((item: cartDataItem, index: any) => (
                                    <li key={item.product._id || index} className="flex py-6 px-4 sm:px-6 hover:bg-gray-50 transition-colors">
                                        <div className="h-24 w-24 shrink-0 overflow-hidden rounded-md border border-gray-200">
                                            <Image
                                                src={item.product.imageCover}
                                                alt="Product"
                                                width={96}
                                                height={96}
                                                className="h-full w-full object-cover object-center"
                                            />
                                        </div>

                                        <div className="ml-4 flex flex-1 flex-col">
                                            <div>
                                                <div className="flex justify-between text-base font-medium text-gray-900">
                                                    <h3>
                                                        <span className="cursor-pointer hover:underline">
                                                            {item.product.title}
                                                        </span>
                                                    </h3>
                                                    <p className="font-bold text-green-600">${item.price}</p>
                                                </div>
                                                <p className="mt-1 text-sm text-gray-500">{item.product.brand?.name}</p>
                                                <p className="mt-1 text-sm text-gray-400">{item.product.category?.name}</p>
                                            </div>

                                            <div className="flex flex-1 items-end justify-between text-sm">
                                                <div className="flex items-center space-x-2 border rounded-md p-1 bg-white">
                                                    <button
                                                        type="button"
                                                        aria-label="Decrease quantity"
                                                        onClick={() => handlecountupdate(item.product._id, item.count - 1)}
                                                        className="p-1 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 disabled:opacity-50">
                                                        <Minus className="h-4 w-4" />
                                                    </button>
                                                    <span className="font-medium text-gray-900 w-8 text-center">
                                                        {item.count}
                                                    </span>
                                                    <button
                                                        type="button"
                                                        aria-label="Increase quantity"
                                                        onClick={() => handlecountupdate(item.product._id, item.count + 1)}
                                                        className="p-1 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100">
                                                        <Plus className="h-4 w-4" />
                                                    </button>
                                                </div>

                                                <button
                                                    className="flex items-center text-red-500 hover:text-red-700 font-medium"
                                                    onClick={() => handleDeleteItem(item.product._id)}>
                                                    <Trash2 className="h-4 w-4 mr-1" />
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="mt-6 flex justify-between items-center">
                            <Link href="/" className="inline-flex items-center text-indigo-600 hover:text-indigo-500 font-medium">
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Continue Shopping
                            </Link>
                            <button
                                type="button"
                                className="inline-flex items-center text-red-500 hover:text-red-700 font-medium"
                                onClick={handleClear}>
                                <Trash2 className="h-4 w-4 mr-1" />
                                Clear Cart
                            </button>
                        </div>
                    </div>

                    {/* RIGHT: Order Summary */}
                    <div className="lg:col-span-4 mt-8 lg:mt-0">
                        <div className="bg-white shadow p-6 sm:rounded-lg border border-gray-200 overflow-hidden">
                            <h2 className="text-lg font-medium text-gray-900 border-b border-gray-200 pb-4 mb-4">
                                Order Summary
                            </h2>
                            <dl className="mt-2 space-y-4">
                                <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                                    <dt className="text-sm text-gray-600">Total Items</dt>
                                    <dd className="text-sm font-medium text-gray-900">{numOfCartItems}</dd>
                                </div>
                                <div className="flex items-center justify-between pt-4">
                                    <dt className="text-base font-bold text-gray-900">Total Price</dt>
                                    <dd className="text-base font-bold text-indigo-600">${cartData?.totalCartPrice}</dd>
                                </div>
                            </dl>
                            <div className="mt-6">
                                <Link href={"/payment"}
                                    className="w-full flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-6 py-3 text-base font-medium text-white hover:bg-indigo-700">
                                    Checkout
                                </Link>
                            </div>
                            <p className="text-xs text-gray-400 text-center mt-2">
                                Taxes and shipping calculated at checkout
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}