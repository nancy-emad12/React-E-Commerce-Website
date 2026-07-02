"use client"
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { loginSchema } from '@/schemas/auth.schemas';
import { zodResolver } from '@hookform/resolvers/zod';
import { redirect, useRouter } from 'next/navigation';
import React, { useState } from 'react'
import { Controller, useForm } from 'react-hook-form';
import { loginType } from '@/types/login.type';
import { loginFormInput } from '@/constants/login-inputs';
import { login } from '../api/login';
import { signIn } from 'next-auth/react';
import { toast } from 'sonner';

export default function Login() {
  const router=useRouter()
 const [loading, setloading] = useState(false);
 
const {handleSubmit,control}=useForm({
  defaultValues:{
    email:"",
    password:"",
  },
  resolver:zodResolver(loginSchema),
});

 const onSubmit=async (data:loginType)=>{
  setloading(true);
//  const res=await login(data);
  const res=   await  signIn("credentials",{...data,redirect:false})
 if(res?.ok && !res?.error){
   toast.success("Welcome Back",{position:"top-center"});
   router.push("/")
 }
 else{
      toast.error("something went wrong",{position:"top-center"});
 }
      setloading(false);

 }; 
 
  return(
     <>
  <h1>login page</h1>
 <form onSubmit={handleSubmit(onSubmit)} className="w-1/2 mx-auto">
  <FieldGroup>
   {loginFormInput.map(({name,placeholder})=> (
                 <Controller key={name} control={control} name={name} render={({fieldState,field})=> (               
                 <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                  {name}
                  </FieldLabel>
                  <Input
                  type={name}
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    placeholder={placeholder}
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
)}
/>
))}
     <Button disabled={loading} className="disabled:opacity-50">Submit</Button>
  </FieldGroup>
 </form>
  </>
);
}
