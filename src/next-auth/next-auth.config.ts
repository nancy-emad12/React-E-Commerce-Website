import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { unstable_PasswordToggleField } from "radix-ui";

export const nextAuthConfig : NextAuthOptions ={
    providers:[
        Credentials({
            credentials :{
                email:{label:"Email",type:"email"} ,
                password: {label:"password",type:"password"}
            },
         authorize: async function(credentials){
             const res = await fetch( "https://ecommerce.routemisr.com/api/v1/auth/signin",
                  {
           method:"post",
            body:JSON.stringify(credentials),
            headers:{
              "Content-Type":"application/json",
            },
             },
            );
            const finalResponse=await res.json()
           if(finalResponse.message=="success"){
           return{
                    ...finalResponse.user,
                    realTokenFromBackEnd:finalResponse.token
           }
           } 
           else{
            return null;
           }
         }
  })
    ],
    pages:{
        signIn:"/login"
    },
//    secret:process.env.AUTH_SECRET
    callbacks:{
    jwt(params) {
        if(params.user){
          params.token.realTokenFromBackEnd = params.user.realTokenFromBackEnd
        }

       
        
        return params.token
    },
    session(params) {
        return params.session
    },
    },
}