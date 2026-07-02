import { getWishlist } from './wishlist.actions';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import AddToCartBtn from '../products/AddToCartBtn';
import RemoveFromWishlistBtn from './removefromwisthlistbtn';


export default async function WishlistPage() {
  const data = await getWishlist();
  const products = data?.data || [];

  return (
    <div className="container mx-auto w-[80%] py-10">
      <h1 className="text-3xl font-bold mb-8">My Wishlist ❤️</h1>

      {products.length === 0 ? (
        <div className="text-center py-20">
          <i className="fa-regular fa-heart text-6xl text-gray-300 mb-4 block"></i>
          <p className="text-gray-500 text-lg">Your wishlist is empty</p>
          <Link href="/">
            <Button className="mt-4">Continue Shopping</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product: any) => (
            <div key={product._id} className="border rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
              <Link href={`/products/${product._id}`}>
                <img
                  src={product.imageCover}
                  alt={product.title}
                  className="w-full h-48 object-contain rounded-lg mb-3"
                />
                <h3 className="font-semibold text-lg line-clamp-1">{product.title}</h3>
                <p className="text-gray-500 text-sm">{product.category?.name}</p>
              </Link>

              <div className="flex justify-between items-center mt-3">
                <span className="font-bold text-green-600">{product.price} EGP</span>
                <div className="flex gap-2">
                  <AddToCartBtn productId={product._id} />
                  <RemoveFromWishlistBtn productId={product._id} />
                </div>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}



