'use client';
import { useState } from 'react';
import { addToWishlist, removeFromWishlist } from '../WishList/wishlist.actions';

export default function WishlistButton({ product, wishlistedIds = [] }: { product: any, wishlistedIds?: string[] }) {
  const [isWishlisted, setIsWishlisted] = useState(wishlistedIds.includes(product._id));
  const [loading, setLoading] = useState(false);

  async function handleWishlist() {
    setLoading(true);
    if (isWishlisted) {
      await removeFromWishlist(product._id);
      setIsWishlisted(false);
    } else {
      await addToWishlist(product._id);
      setIsWishlisted(true);
    }
    setLoading(false);
  }

  return (
    <button
      onClick={handleWishlist}
      disabled={loading}
      className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-300
        ${isWishlisted 
          ? 'border-red-500 bg-red-50 text-red-500' 
          : 'border-gray-300 bg-white text-gray-400 hover:border-red-400 hover:text-red-400'
        }`}
    >
      {loading 
        ? <i className="fa-solid fa-spinner fa-spin text-xl"></i>
        : <i className={`fa-heart text-xl ${isWishlisted ? 'fa-solid' : 'fa-regular'}`}></i>
      }
    </button>
  );
}
