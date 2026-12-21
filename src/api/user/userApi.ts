import axiosInstance from "../axiosInstance.ts";
import type { User } from "../../types/user.type.ts";
import type { UpdateUserInputType } from "../../schemas/user/updateUserSchemas.ts";
import type { UpdatePasswordInputType } from "../../schemas/user/updatePasswordSchema.ts";

const getMe = async ():Promise<User> => {
    const response = await axiosInstance.get("/user");
    return response.data.data;
}

const updateUser = async (input: UpdateUserInputType):Promise<User> => {
    const response = await axiosInstance.patch("/user", input);
    return response.data.data;
}

const updatePassword = async (input: Omit<UpdatePasswordInputType, "confirmPassword">) => {
    const response = await axiosInstance.put("/user", input);
    return response.data.data;
};

export default {
    getMe,
    updateUser,
    updatePassword,
}