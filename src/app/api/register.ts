import { RegisterType } from "@/types/register.type";
import { toast } from "sonner";

export const register=async (data:RegisterType)=>{
  try {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signup",
      {
           method:"post",
            body:JSON.stringify(data),
            headers:{
              "Content-Type":"application/json",
            },
    },
  );
    const finalData=await res.json()
    console.log(finalData);
    if(!res.ok){
      toast.error(finalData.message,{position:"top-center"});
      throw new Error(finalData.message);
    }
   toast.success("user added successfuly",{position:"top-center"});
    return true
  } catch (error) {
    console.log(error);
    return null
  }
}