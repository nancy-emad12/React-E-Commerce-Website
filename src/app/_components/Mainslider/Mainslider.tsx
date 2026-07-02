"use client"
import React from 'react'

import img1 from"../../../../public/images/50-Best-eCommerce-Website-Templates.jpg"
import img2 from"../../../../public/images/ecommerce-website-development.jpg"
import img3 from"../../../../public/images/1d5eaede-1aee-4215-84d0-dbee28896f1e-cover.png"
import img4 from"../../../../public/images/grocery-banner-2.jpeg"
import img5 from"../../../../public/images/slider-image-2.jpeg"
import Image from 'next/image';

import MySlider from '@/components/ui/my slider/my-slider';
export default function Mainslider() {
  return (
    <div className='container w-[80%] mx-auto'>
   <div className='flex '>
      <div className='w-3/4'>
        <MySlider imglist={[img1.src,img2.src]}/>
     </div>
    <div className='w-1/4'>
      <Image src={img4} className='h-[150] object-cover' alt="e-commerce image" />
             <Image src={img5} className='h-[150] object-cover' alt="e-commerce image" />
             </div>
   </div>
           
    </div>
  )
}
