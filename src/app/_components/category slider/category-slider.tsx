import getAllCategories from '@/app/api/getAllCategories'
import MySlider from '@/components/ui/my slider/my-slider'
import React from 'react'

export default async function CategorySlider() {
    const data=await getAllCategories();
    const dataImgs=data.map((categ)=>categ.image );
  return (
    <div className='w-[80%] mx-auto my-10'>
      <MySlider imglist={dataImgs} slidesPerView={7}/>
    </div>
  )
}
