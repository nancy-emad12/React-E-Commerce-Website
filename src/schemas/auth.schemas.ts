import z, { string } from "zod";

export const registerSchema =z
.object({
    name:string().nonempty("name is required").min(3),
    email:string().nonempty("email is required").email(),
    password:string().nonempty("password is required").min(6),
    rePassword:string().nonempty("rePassword is required").min(6),
    phone:string().nonempty("phone is required"),
})
.refine(
    (data)=>{
    return data.password===data.rePassword;
    },
    {
    message:"passwords do not match",
    path:["rePassword"],
    },
);


export const loginSchema =z
.object({
    
    email:string().nonempty("email is required").email(),
    password:string().nonempty("password is required").min(6),
    
})

