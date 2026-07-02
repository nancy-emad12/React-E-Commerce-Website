import { Category } from "@/types/product.type"

export default async function  getAllCategories() : Promise<Category[]>{
    let response= await fetch(`https://ecommerce.routemisr.com/api/v1/categories`, {method:"GET",cache:"no-cache"} )
 let {data}=await response.json()
 return data
}