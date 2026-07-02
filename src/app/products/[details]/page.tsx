// app/products/[details]/page.tsx
import productdetails from '@/app/api/productdetails';
import { Button } from '@/components/ui/button';
import { CardFooter } from '@/components/ui/card';
import WishlistButton from './../wisthlistbtn';
import AddToCartBtn from '../AddToCartBtn';

export default async function Details({ params }: any) {
  let { details } = await params;
  let data = await productdetails(details);

  return (
    <div>
      <div className="container mx-auto w-[80%]">
        <div className='flex flex-wrap items-center'>
          <div className='w-full md:w-1/4'>
            <img src={data.imageCover} alt={data.title} />
          </div>
          <div className='w-full md:w-3/4'>
            <h2>{data.title}</h2>
            <p>{data.description}</p>
            <h5>{data.category.name}</h5>
            <CardFooter>
              <div className='flex justify-between w-full'>
                <h6>{data.price} EGP</h6>
                <p><i className="fa-solid text-yellow-300 fa-star"></i> {data.ratingsAverage}</p>
              </div>
            </CardFooter>

           
            <div className='flex gap-9 mt-3'>
               <AddToCartBtn productId={data._id} />
             
              <WishlistButton product={data} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}