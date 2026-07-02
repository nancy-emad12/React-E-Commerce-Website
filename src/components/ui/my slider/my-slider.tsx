"use client";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import Image from 'next/image';
import React from 'react'
import { Pagination } from 'swiper/modules';
export type SliderProps={
  imglist:string[];
  slidesPerView?:number;
}
export default function MySlider({imglist,slidesPerView=1}: SliderProps ) {
  return (
   <Swiper
   pagination={{clickable:true}}
      spaceBetween={0}
      slidesPerView={slidesPerView}
     modules={[Pagination,Autoplay]}
     autoplay={{delay:1000}}
    >
      {imglist.map((src,ind)=>{
        return(
          <SwiperSlide key={ind}>
        <Image src={src} width={300} height={100} className="h-75 w-full" alt="e-commerce image" />
      </SwiperSlide>
        );
      })}
    </Swiper> );
}
