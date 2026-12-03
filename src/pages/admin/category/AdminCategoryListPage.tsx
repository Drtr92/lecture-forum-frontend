import Button from "../../../components/common/button/Button.tsx";
import { Link } from "react-router";
import { AdminContainer, AdminPageHeader, AdminTitle } from "../../../styles/AdminStyles.tsx";
import { useEffect, useState } from "react";
import type {Category} from "../../../types/category.types.ts";
import axiosInstance from "../../../api/axiosInstance.ts";

function AdminCategoryListPage() {
    const [loading, setLoading] = useState(true);
    const [categories, setCategories] = useState<Category[]>([]);

    useEffect(() => {
        // useEffect 에 들어가는 첫번째 매개변수의 함수엔 async가 붙으면 안됨

        const loadCategories = async () => {
            // useEffect 안에서 비동기 함수를 asunc - await 방법으로 사용할거라면
            // 그 비동기 함수를 사용하는 함수를 만들어서 감싸주고, 그걸 실행하도록 문법에 맞춰 작성해야 함

            // .then().catch()로 쓴 것을 async - await 으로 바꾼 코드
            try {
                const response = await axiosInstance.get("/admin/category");
                // response.data 라는 항목에 백엔드가 보내온 body값이 존재함
                setCategories(response.data.data);
            } catch (error) {
                console.log(error);
                alert("카테고리 목록을 불러오는데 실패했습니다.");
            } finally {
                setLoading(false);
            }
        };
        loadCategories().then(() => {});
    }, []);

    return (
        <AdminContainer>
            <AdminPageHeader>
                <AdminTitle>카테고리 관리</AdminTitle>
                <Button
                    color={"primary"}
                    variant={"contained"}
                    as={Link}
                    to={"/admin/category/create"}>
                    + 카테고리 추가
                </Button>
            </AdminPageHeader>
        </AdminContainer>
    );
}

export default AdminCategoryListPage;
