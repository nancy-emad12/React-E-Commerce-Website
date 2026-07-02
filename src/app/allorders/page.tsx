import Image from 'next/image'
import React from 'react'
import { getUserOrder } from './order.action'

// Types based on the Route E-Commerce API response
interface OrderItem {
  count: number
  _id: string
  product: {
    _id: string
    title: string
    imageCover: string
    brand: { name: string }
    category: { name: string }
  }
  price: number
}

interface ShippingAddress {
  details: string
  phone: string
  city: string
}

interface Order {
  _id: string
  id: number
  createdAt: string
  paymentMethodType: string
  shippingPrice: number
  taxPrice: number
  totalOrderPrice: number
  isPaid: boolean
  isDelivered: boolean
  cartItems: OrderItem[]
  shippingAddress: ShippingAddress
}

export default async function OrdersPage() {
  const res: Order[] = await getUserOrder()

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">My Orders</h1>

      {res.length === 0 ? (
        <div className="text-center py-16 text-gray-500">
          <p className="text-xl">No orders found.</p>
        </div>
      ) : (
        <div className="space-y-8">
          {res.map((order, index) => (
            <div
              key={order._id}
              className="bg-white shadow-md rounded-lg overflow-hidden border border-gray-200"
            >
              {/* Header */}
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex flex-col md:flex-row justify-between items-start gap-4">
                <div>
                  <p className="text-sm text-gray-500">Order ID</p>
                  <p className="font-medium text-gray-900">#{index + 1}</p>
                  <p className="text-xs text-gray-400">ID: {order._id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Placed On</p>
                  <p className="font-medium text-gray-900">
                    {new Date(order.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Status</p>
                  <div className="flex gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        order.isPaid
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {order.isPaid ? 'Paid' : 'Unpaid'}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        order.isDelivered
                          ? 'bg-green-100 text-green-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {order.isDelivered ? 'Delivered' : 'Processing'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="p-6">
                <h2 className="text-lg font-semibold mb-4 text-gray-700">Items</h2>
                <div className="space-y-6">
                  {order.cartItems.map((item) => (
                    <div
                      key={item._id}
                      className="flex flex-col sm:flex-row items-center sm:items-start gap-6 border-b border-gray-100 last:border-0 pb-6"
                    >
                      <div className="relative w-24 h-24 flex-shrink-0 border border-gray-200 rounded-md overflow-hidden">
                        <Image
                          src={item.product.imageCover}
                          alt={item.product.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 text-center sm:text-left">
                        <h3 className="text-base font-medium text-gray-900">
                          {item.product.title}
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">
                          Brand: {item.product.brand?.name} | Category:{' '}
                          {item.product.category?.name}
                        </p>
                        <div className="mt-2 flex flex-col sm:flex-row justify-between items-center text-sm">
                          <p className="text-gray-600">
                            Qty: <span className="font-medium">{item.count}</span>
                          </p>
                          <p className="font-semibold text-gray-900">
                            {item.price} EGP
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Summary & Payment */}
              <div className="bg-gray-50 px-6 py-6 border-t border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Payment Summary */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
                      Payment Summary
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between text-gray-600">
                        <span>Payment Method</span>
                        <span className="font-medium capitalize">
                          {order.paymentMethodType}
                        </span>
                      </div>
                      <div className="flex justify-between text-gray-600">
                        <span>Shipping Price</span>
                        <span className="font-medium">{order.shippingPrice} EGP</span>
                      </div>
                      <div className="flex justify-between text-gray-600">
                        <span>Tax Price</span>
                        <span className="font-medium">{order.taxPrice} EGP</span>
                      </div>
                      <div className="flex justify-between text-gray-900 font-semibold border-t border-gray-200 pt-3">
                        <span>Total</span>
                        <span>{order.totalOrderPrice} EGP</span>
                      </div>
                    </div>
                  </div>

                  {/* Shipping Address */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
                      Shipping Address
                    </h3>
                    {order.shippingAddress ? (
                      <div className="text-gray-600 space-y-1">
                        <p>{order.shippingAddress.details}, {order.shippingAddress.city}</p>
                        <p>Phone: {order.shippingAddress.phone}</p>
                        <p>City: {order.shippingAddress.city}</p>
                      </div>
                    ) : (
                      <p className="text-gray-400 text-sm">No shipping address available</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
