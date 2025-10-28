import { Content } from "next/font/google";
import { z } from "zod";

export const verifySchema = z.object({
  content: z
    .string()
    .min(10, { message: "Content must be atleast 6 characters" })
    .max(300, { message: "Content must be not longer than 300 characters" }),
});
