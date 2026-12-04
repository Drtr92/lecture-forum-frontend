import axiosInstance from "../axiosInstance.ts";
import type { Category } from "../../types/category.types.ts";
import type { AdminCreateCategoryInputType } from "../../schemas/admin/category/adminCreateCategorySchema.ts";
import type {AdminEditCategoryInputType} from "../../schemas/admin/category/adminEditCategorySchema.ts";
// axiosInstance라는 도구를 기반으로 해서, adminCategory에 특화된 도구를 재제작할 것임

const fetchCategoryList = async (): Promise<Category[]> => {
    const response = await axiosInstance.get("/admin/category");
    return response.data.data;
}

const createCategory = async (input: AdminCreateCategoryInputType): Promise<Category> => {
    const response = await axiosInstance.post("/admin/category", input);
    return response.data.data;
};

const toggleCategoryStatus = async (id: number): Promise<Category> => {
    const response = await axiosInstance.patch(`/admin/category/${id}/toggle`);
    return response.data.data;
};

const editCategory = async (id: number, input: AdminEditCategoryInputType): Promise<Category> => {}

export default {
    fetchCategoryList,
    createCategory,
    toggleCategoryStatus,
    editCategory,
};