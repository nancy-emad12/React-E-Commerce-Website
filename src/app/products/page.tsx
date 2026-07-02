import React from 'react'
import getAllProducts from '../api/getproducts'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/types/product.type';
import AddToCartBtn from './AddToCartBtn';
import { getWishlist } from '../WishList/wishlist.actions';
import WishlistButton from './wisthlistbtn';

export default async function Products() {
  const data = await getAllProducts();
  const wishlistData = await getWishlist();
  const wishlistedIds = wishlistData?.data?.map((item: any) => item._id) || [];

  return <>
    <div className="container mx-auto md:w-[80%]">
      <div className='flex flex-wrap'>
        {data.map((product: Product, indx) => {
          return <Card key={indx} className='w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5 p-2'>
            <Link href={`/products/${product._id}`}>
              <Card className='px-2'>
                <CardHeader>
                  <CardTitle>
                    <Image width={100} height={100} className='w-full' src={product.imageCover} alt="" />
                  </CardTitle>
                  <CardDescription>{product.category.name}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className='font-bold line-clamp-1'>{product.title}</p>
                </CardContent>
                <CardFooter>
                  <div className='flex justify-between w-full'>
                    <h6>{product.price} EGP</h6>
                    <p><i className="fa-solid text-yellow-300 fa-star"></i> {product.ratingsAverage}</p>
                  </div>
                </CardFooter>
              </Card>
            </Link>

            <div className='flex gap-2 mt-2'>
              <AddToCartBtn productId={product._id} />
              <WishlistButton product={product} wishlistedIds={wishlistedIds} />
            </div>

          </Card>
        })}
      </div>
    </div>
  </>
}
