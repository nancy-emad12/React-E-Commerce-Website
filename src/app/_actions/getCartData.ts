"use server"

import { getMyToken } from "../getMyToken"
import axios from "axios"

export async function getUserCart() {
      const token=await getMyToken()
      if (!token) return null
    const {data} = await axios.get("https://ecommerce.routemisr.com/api/v1/cart",{
        headers:{
            token: token as string
        }
    })
    return data
}

