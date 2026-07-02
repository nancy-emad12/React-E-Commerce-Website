'use client';
import { useState } from 'react';
import { removeFromWishlist } from './wishlist.actions';
import { useRouter } from 'next/navigation';

export default function RemoveFromWishlistBtn({ productId }: { productId: string }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleRemove() {
    setLoading(true);
    await removeFromWishlist(productId);
    router.refresh(); // ← بيعمل refresh للصفحة عشان يشيل الـ product
    setLoading(false);
  }

  return (
    <button
      onClick={handleRemove}
      disabled={loading}
      className="w-10 h-10 rounded-full border-2 border-red-500 bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100 transition-all"
    >
      {loading
        ? <i className="fa-solid fa-spinner fa-spin"></i>
        : <i className="fa-solid fa-heart-crack"></i>
      }
    </button>
  );
}