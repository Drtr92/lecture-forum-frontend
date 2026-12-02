import Card from "../../../../components/common/card/Card.tsx";
import {
    AdminButtonGroup,
    AdminContainer,
    AdminForm,
    AdminPageHeader,
    AdminTitle,
} from "../../../../styles/AdminStyles.tsx";
import InputGroup from "../../../../components/common/input/InputGroup.tsx";
import Button from "../../../../components/common/button/Button.tsx";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    type AdminCreateCategoryInputType,
    adminCreateCategorySchema,
} from "../../../../schemas/admin/category/adminCreateCategorySchema.ts";
import axiosInstance from "../../../../api/axiosInstance.ts";

function AdminCategoryCreatePage() {
    const navigate = useNavigate();
    // 화면을 다 만들었는데, 이제 기능 코드를 작성하기 위해서는 (input에 대한 관리) 2가지 방법 중에 하나를 선택
    // 1. 입력이 하나 밖에 없는데 굳이 react-hook-form을 써야되는가? 그냥 state로 할까?
    // 2. 그래도 react-hook-form을 사용할까?

    // 그래도 react-hook-form을 사용하자 ->
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<AdminCreateCategoryInputType>({
        resolver: zodResolver(adminCreateCategorySchema),
        mode: "onBlur",
    });

    const onSubmit = async (input: AdminCreateCategoryInputType) => {
        try {
            await axiosInstance.post("/admin/category", input);
            navigate("/admin/category");
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <AdminContainer>
            <AdminPageHeader>
                <AdminTitle>새 카테고리 추가</AdminTitle>
            </AdminPageHeader>
            <Card padding={"32px"}>
                <AdminForm onSubmit={handleSubmit(onSubmit)}>
                    <InputGroup
                        id={"name"}
                        label={"카테고리 이름"}
                        placeholder={"추가할 카테고리명을 입력하세요 (최대 50자)"}
                        registerObj={register("name")}
                        errorMessage={errors.name?.message}
                    />
                    <AdminButtonGroup $align={"center"}>
                        <Button
                            color={"secondary"}
                            variant={"text"}
                            as={Link}
                            to={"/admin/category"}>
                            취소
                        </Button>
                        <Button
                            color={"primary"}
                            variant={"contained"}
                            type={"submit"}
                            disabled={isSubmitting}>
                            등록
                        </Button>
                    </AdminButtonGroup>
                </AdminForm>
            </Card>
        </AdminContainer>
    );
}

export default AdminCategoryCreatePage;
