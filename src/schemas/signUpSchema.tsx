import { z } from "zod"

export const usernameValidation = z
.string()
.min(5, "Username must be atleast 5 characters").max(20, "username must be no more than 20 characters")
.max(20, "Username must be no more than 20 character")
.regex(/^[a=2A-Z0-9_]+/, "Username must be contain special character.")


export const signUpSchema = z.object({
    username: usernameValidation,
    email: z.string().email({message: "Invalid email address"}),
    password: z.string().min(6, {message: "Password must be atleast 6 characters"})
})