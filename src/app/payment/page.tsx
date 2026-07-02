"use client"
import React, { useContext } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Field, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { createCashOrder, createVisaOrder, shippingAddressType } from './payment.actions';
import { cartContext } from '../_context/CartContext';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';

export default function paymentPage() {
    const form = useForm({
        defaultValues: {
            details: "",
            phone: "",
            city: "",
            type: "cash"
        },
    })

    const { cartId, setnumOfCartItems, setcartData } = useContext(cartContext)

    async function handlePayment(value:any) {
        const userData: shippingAddressType = {
            shippingAddress: {
                city: value.city,
                phone: value.phone,
                details: value.details
            }
        }

        if (value.type == "cash") {
            const res = await createCashOrder(cartId, userData)
            if (res.status === "success") {
                setnumOfCartItems(0)
                setcartData(null)
                toast.success("order created", { position: "top-center" })
            } else {
                toast.error("error", { position: "top-center" })
            }
        } else {
            const res = await  createVisaOrder(cartId, userData)
            console.log(res);
            
            window.open(res.session.url)
        }
    }


    return (
        <>
            <h1 className='text-center text-5xl my-10'>Payment</h1>
            <div className='container max-w-5xl mx-auto'>
                <form onSubmit={form.handleSubmit(handlePayment)}>

                    <Controller
                        name="details"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor={field.name}>Details</FieldLabel>
                                <Input
                                    {...field}
                                    id={field.name}
                                    aria-invalid={fieldState.invalid}
                                    placeholder="enter your details"
                                    autoComplete="off"
                                />
                            </Field>
                        )}
                    />

                    <Controller
                        name="phone"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor={field.name}>Phone</FieldLabel>
                                <Input
                                    {...field}
                                    id={field.name}
                                    aria-invalid={fieldState.invalid}
                                    placeholder="enter your phone"
                                    autoComplete="off"
                                />
                            </Field>
                        )}
                    />

                    <Controller
                        name="city"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor={field.name}>City</FieldLabel>
                                <Input
                                    {...field}
                                    id={field.name}
                                    aria-invalid={fieldState.invalid}
                                    placeholder="enter your city"
                                    autoComplete="off"
                                />
                            </Field>
                        )}
                    />

                    {/* Payment Method */}
                    <div className='mt-4'>
                        <p className='mb-2 font-medium'>Payment Method</p>

                        <Controller
                            name="type"
                            control={form.control}
                            render={({ field }) => (
                                <div className='flex flex-col gap-3'>

                                    {/* Cash on Delivery */}
                                    <div
                                        onClick={() => field.onChange("cash")}
                                        className={`flex items-center gap-3 border rounded-md px-4 py-3 cursor-pointer transition-colors ${
                                            field.value === "cash"
                                                ? "border-blue-500 bg-blue-50"
                                                : "border-gray-300"
                                        }`}
                                    >
                                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                                            field.value === "cash" ? "border-blue-500" : "border-gray-400"
                                        }`}>
                                            {field.value === "cash" && (
                                                <div className="w-2 h-2 rounded-full bg-blue-500" />
                                            )}
                                        </div>
                                        <span>Cash on Delivery</span>
                                    </div>

                                    {/* Pay Online (Visa) */}
                                    <div
                                        onClick={() => field.onChange("visa")}
                                        className={`flex items-center gap-3 border rounded-md px-4 py-3 cursor-pointer transition-colors ${
                                            field.value === "visa"
                                                ? "border-blue-500 bg-blue-50"
                                                : "border-gray-300"
                                        }`}
                                    >
                                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                                            field.value === "visa" ? "border-blue-500" : "border-gray-400"
                                        }`}>
                                            {field.value === "visa" && (
                                                <div className="w-2 h-2 rounded-full bg-blue-500" />
                                            )}
                                        </div>
                                        <span>Pay Online (Visa)</span>
                                    </div>

                                </div>
                            )}
                        />
                    </div>

                    {/* Pay NOW Button */}
                    <Button
                        type="submit"
                        className='w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-md transition-colors'
                    >
                        Pay NOW
                    </Button>

                </form>
            </div>
        </>
    )
}