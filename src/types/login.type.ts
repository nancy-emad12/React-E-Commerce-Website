import { loginSchema } from "@/schemas/auth.schemas";
import z from "zod";

export type loginType = z.infer<typeof loginSchema>