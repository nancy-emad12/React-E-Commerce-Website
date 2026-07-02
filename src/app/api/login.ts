import { loginType } from "@/types/login.type";
import axios from "axios";
import { toast } from "sonner";

export const login = async (data: loginType)=>{
  try {
    const res = await axios.post( "https://ecommerce.routemisr.com/api/v1/auth/signin",data,);
    console.log(res);
   toast.success("Welcome Back",{position:"top-center"});
    return true;
  } catch (error:any) {
    toast.error(error.response.data.message,{position:"top-center"});
    return null;
  }
};