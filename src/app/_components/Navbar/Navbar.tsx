"use client"
import { cartContext } from '@/app/_context/CartContext'
import { signOut, useSession } from 'next-auth/react'
import Link from 'next/link'
import React, { useContext } from 'react'

export default function Navbar() {
 function handlelogout(){
  signOut({redirect:true,callbackUrl:"/login"})
 }

const {numOfCartItems}=useContext(cartContext)


 let session=  useSession()

  return <>
  <nav className='bg-slate-200'>
    <div className="container py-4 w-full md:w-[80%] mx-auto flex justify-between items-center">
      <div className="left ">
        <ul className='flex gap-x-4 items-center'>
          <li><Link href="/" className='font-bold text-2xl'><i className="fa-solid text-green-600 fa-cart-arrow-down"></i>FreshCart</Link></li>
          <li><Link href="/">Home</Link></li>


          <li className='relative'>
            <span className='bg-red-500 text-white text-sm rounded-sxl absolute p-0.5ad -top-5 -right-2'>{numOfCartItems}</span>
            <Link href="/cart"> Cart</Link></li>
            <li><Link href="/allorders"> orders</Link></li>
            <li><Link href="/WishList"> WishList</Link></li>

          <li><Link href="/products">Products</Link></li>
          </ul>
      </div>
      <div className="right ">
        <ul className='flex gap-x-3'>
          <li><i className="fa-brands fa-instagram"></i></li>
          <li><i className="fa-brands fa-facebook"></i></li>
          <li><i className="fa-brands fa-youtube"></i></li>
          <li><i className="fa-brands fa-twitter"></i></li>
          <li><i className="fa-brands fa-linkedin"></i></li>

          {session.data?<li><Link onClick={handlelogout} href="/login">signOut</Link></li>:<>
           <li><Link href="/register">register</Link></li>
        <li><Link href="/login">login</Link></li>
          </>
         }

        
        </ul>
      </div>
    </div>
  </nav>
  </>
}
