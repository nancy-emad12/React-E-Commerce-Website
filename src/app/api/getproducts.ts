import { Product } from "@/types/product.type"
import { getMyToken } from "../getMyToken"

export default async function  getAllProducts(): Promise<Product[]>  {
    getMyToken()
    const response= await fetch(`https://ecommerce.routemisr.com/api/v1/products`, {method:"GET",cache:"no-cache"} )
 const {data}=await response.json()
 return data
}