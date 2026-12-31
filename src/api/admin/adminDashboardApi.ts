import axiosInstance from "../axiosInstance.ts";
import type { User } from "../../types/user.type.ts";
import type { Post } from "../../types/post.type.ts";
import type { Inquiry } from "../../types/inquiry.type.ts";

const getDashboard = async (): Promise<{
    userResult: User[],
    postResult: Post[],
    inquiryResult: Inquiry[],
}> => {
    const response = await axiosInstance.get("/admin/dashboard");
    return response.data.data;
}

export default {
    getDashboard,
}