"use server"

import axios from "axios"
import { getMyToken } from "../getMyToken"
import {jwtDecode} from "jwt-decode"


type UserToken = {
  id: string
}

export async function getUserOrder(){
    const token= await getMyToken() as string

    const userData= jwtDecode<UserToken>(token)

    console.log("userData",userData);
    
    const {data} = await axios.get(`https://ecommerce.routemisr.com/api/v1/orders/user/${userData.id}`)
    return data
}