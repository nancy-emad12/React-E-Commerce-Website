"use client"
import React, { createContext, useEffect, useState } from 'react'
import { getUserCart } from '../_actions/getCartData';
import { useSession } from 'next-auth/react';

export let cartContext = createContext({} as any)

export default function CartContextProvider({ children }: { children: React.ReactNode }) {
    const [cartData, setcartData] = useState(null);
    const [numOfCartItems, setnumOfCartItems] = useState(0);
    const [cartId, setcartId] = useState(null);
    // const [isLoading, setIsLoading] = useState(true);

    // const { data: session, status } = useSession();

    async function getData(){
       const userDataCart= await getUserCart()
       console.log("userDataCart",userDataCart);
       setcartData(userDataCart.data)
       setnumOfCartItems(userDataCart.numOfCartItems)
       setcartId(userDataCart.cartId)
    }

    useEffect(function(){
         getData()
    },[])

    return (
        <cartContext.Provider value={{ 
            cartData, 
            numOfCartItems, 
            cartId, 
            setcartData,        
            setnumOfCartItems
            // isLoading ,
            //  getData 
        }}>
            {children}
        </cartContext.Provider>
    )
}