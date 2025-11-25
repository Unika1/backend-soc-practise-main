import z from "zod";
import { UserSchema } from "../types/user.types";

export const CreateUserDTO=UserSchema.pick({id:true,username:true,email:true,name:true});
export type CreateBookDTO = z.infer<typeof CreateUserDTO>;
