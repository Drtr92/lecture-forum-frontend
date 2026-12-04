import axiosInstance from "../axiosInstance.ts";
import type { Category } from "../../types/category.types.ts";
import type { AdminCreateCategoryInputType } from "../../schemas/admin/category/adminCreateCategorySchema.ts";
import type {AdminEditCategoryInputType} from "../../schemas/admin/category/adminEditCategorySchema.ts";
// axiosInstance라는 도구를 기반으로 해서, adminCategory에 특화된 도구를 재제작할 것임

const fetchCategoryList = async (): Promise<Category[]> => {
    const response = await axiosInstance.get("/admin/category");
    return response.data.data;
};

const fetchCategoryById = async (id: number): Promise<Category> => {
    const response = await axiosInstance.get(`/admin/category/${id}`);
    return response.data.data;
};

const createCategory = async (input: AdminCreateCategoryInputType): Promise<Category> => {
    const response = await axiosInstance.post("/admin/category", input);
    return response.data.data;
};

// updateCategory를 실행하면 반환되는 타입이 Promise<Category>
// async - await을 쓰거나, then - catch 를 쓴다는건, 이 함수를 실행한 반환값은 비동기함수 의 결과물
// 비동기 함수를 통해 만들어진 결과물 반환타입에 대해 알려줄 때 Promise<Category>
const updateCategory = async (id: number, input: AdminEditCategoryInputType): Promise<Category> => {
    const response = await axiosInstance.patch(`/admin/category/${id}`, input);
    return response.data.data;
};

const toggleCategoryStatus = async (id: number): Promise<Category> => {
    const response = await axiosInstance.patch(`/admin/category/${id}/toggle`);
    return response.data.data;
};

export default {
    fetchCategoryList,
    createCategory,
    updateCategory,
    toggleCategoryStatus,
    fetchCategoryById,
};