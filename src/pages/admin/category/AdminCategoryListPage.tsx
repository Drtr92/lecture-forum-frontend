import Button from "../../../components/common/button/Button.tsx";
import { Link } from "react-router";
import {
    AdminButtonGroup,
    AdminContainer,
    AdminLoadingText,
    AdminPageHeader,
    AdminTable,
    AdminTd,
    AdminTh,
    AdminTitle,
} from "../../../styles/AdminStyles.tsx";
import { useEffect, useState } from "react";
import { type Category, CategoryState } from "../../../types/category.types.ts";
import Card from "../../../components/common/card/Card.tsx";
import Badge from "../../../components/common/badge/Badge.tsx";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import adminCategoryApi from "../../../api/admin/adminCategoryApi.ts";

function AdminCategoryListPage() {
    const [loading, setLoading] = useState(true);
    const [categories, setCategories] = useState<Category[]>([]);

    useEffect(() => {
        const loadCategories = async () => {
            try {
                const data = await adminCategoryApi.fetchCategoryList();
                // axios는 json 가공처리를 자동으로 해준다
                // axios는 응답 내용 (body)가 response.data에 들어온다
                setCategories(data);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
                console.log(categories);
            }
        };
        loadCategories().then(() => {});
    }, []);

    const handleToggleCategoryStatus = async (id: number) => {
        try {
            const data = await adminCategoryApi.toggleCategoryStatus(id);
            setCategories(prev => prev.map(item => (item.id === id ? { ...item, status: data.status } : item)));

        } catch (error) {
            console.log(error);
        }
    };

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

            <Card padding={"32px"}>
                {loading ? (
                    <AdminLoadingText>불러오는 중...</AdminLoadingText>
                ) : (
                    <AdminTable>
                        <thead>
                            <tr>
                                <AdminTh $width={"10%"}>ID</AdminTh>
                                <AdminTh $width={"65%"}>카테고리명</AdminTh>
                                <AdminTh $width={"15%"}>상태</AdminTh>
                                <AdminTh $width={"15%"}>관리</AdminTh>
                            </tr>
                        </thead>
                        <tbody>
                            {categories.length === 0 && (
                                <tr>
                                    <AdminTd colSpan={4}>등록된 카테고리가 없습니다.</AdminTd>
                                </tr>
                            )}
                            {categories.map(item => (
                                <tr key={item.id}>
                                    <AdminTd>{item.id}</AdminTd>
                                    <AdminTd>{item.name}</AdminTd>
                                    <AdminTd>
                                        <Badge color={item.status === CategoryState.ACTIVE ? "success" : "secondary"}>
                                            {item.status === CategoryState.ACTIVE ? "활성" : "비활성"}
                                        </Badge>
                                    </AdminTd>
                                    <AdminTd>
                                        <AdminButtonGroup $align={"left"}>
                                            <Button color={"primary"} variant={"icon"} as={Link} to={`/admin/category/edit/${item.id}`}>
                                                <FiEdit />
                                            </Button>
                                            <Button color={"error"} variant={"icon"} onClick={() => handleToggleCategoryStatus(item.id)}>
                                                <FiTrash2 />
                                            </Button>
                                        </AdminButtonGroup>
                                    </AdminTd>
                                </tr>
                            ))}
                        </tbody>
                    </AdminTable>
                )}
            </Card>
        </AdminContainer>
    );
}

export default AdminCategoryListPage;
