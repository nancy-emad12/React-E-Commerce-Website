'use server';
import { decode } from 'next-auth/jwt';
import { cookies } from 'next/headers';

const BASE_URL = 'https://ecommerce.routemisr.com/api/v1';

async function getMyToken() {
  const myCookies = await cookies();
  const tokenFromCookies = myCookies.get('next-auth.session-token')?.value;
  const decodedToken = await decode({
    token: tokenFromCookies,
    secret: process.env.NEXTAUTH_SECRET!,
  });
  return decodedToken?.realTokenFromBackEnd ;
}

export async function getWishlist() {
  const token = await getMyToken();

  const res = await fetch(`${BASE_URL}/wishlist`, {
    method: 'GET',
    headers: { 
        token : token as string
     },
    cache: 'no-store',
  });
  const data = await res.json();
  return data;
}

export async function addToWishlist(productId: string) {
  const token = await getMyToken();

  const res = await fetch(`${BASE_URL}/wishlist`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      token:token as string,
    },
    body: JSON.stringify({ productId }),
  });
  const data = await res.json();
  return data;
}

export async function removeFromWishlist(productId: string) {
  const token = await getMyToken();

  const res = await fetch(`${BASE_URL}/wishlist/${productId}`, {
    method: 'DELETE',
    headers: {
         token : token as string
        },
  });
  const data = await res.json();
  return data;
}