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
import { Link, useNavigate, useParams } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as axios from "axios";
import {
    type AdminEditCategoryInputType,
    adminEditCategorySchema,
} from "../../../../schemas/admin/category/adminEditCategorySchema.ts";
import { useEffect } from "react";
import adminCategoryApi from "../../../../api/admin/adminCategoryApi.ts";

function AdminCategoryEditPage() {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();

    // 수정 화면은,
    // 수정하려고 하는 하나의 데이터를 백엔드에게 받아와서 그 내용을 input들에게 넣어줘야 함
    // 원래 하던건, state를 만들고 그 state를 업데이트 하는거 였는데
    // 이미 react-hook-form이 관리하는 state가 존재하는 상황
    // 업데이트 대상을 우리가 만든 state가 아닌 react-hook-form이 만든 state로 돌려서 씀
    // 그러기 위해서 react-hook-form에게 꺼내야 되는 기능은 'setValue'

    const {
        register,
        setError,
        handleSubmit,
        setValue,   // react-hook-form 이 관리하는 state의 값을 변경할 수 있는 메소드
        formState: { errors, isSubmitting },
    } = useForm<AdminEditCategoryInputType>({
        resolver: zodResolver(adminEditCategorySchema),
        mode: "onBlur",
    });

    useEffect(() =>{
        const loadCategory = async () => {
            try {
                if (!id) {
                    throw new Error("ID 가 존재하지 않습니다.")
                }
                const parseId = Number(id)
                if (isNaN(parseId)) {
                    throw new Error ("ID를 변환하는데 실패했습니다.");
                }
                const result = await adminCategoryApi.fetchCategoryById(parseId);
                setValue("name", result.name)
            } catch (error) {
                console.log(error);
                alert ("존재하지 않거나 삭제된 카테고리입니다.");
                navigate("/admin/category");
            }
        };

        loadCategory().then(() => {});
    },[]);

    const onSubmit = async (input: AdminEditCategoryInputType) => {
        try {
            await
            navigate("/admin/category");
        } catch (error) {
            if (axios.isAxiosError(error) && error.response?.status === 409) {
                setError("name", { message: "이미 존재하는 카테고리 이름입니다" });
            } else {
                alert("카테고리 수정 중 오류가 발생했습니다.");
            }
        }
    };

    return (
        <AdminContainer>
            <AdminPageHeader>
                <AdminTitle>카테고리 수정</AdminTitle>
            </AdminPageHeader>
            <Card padding={"32px"}>
                <AdminForm onSubmit={handleSubmit(onSubmit)}>
                    <InputGroup
                        id={"name"}
                        label={"카테고리 이름"}
                        placeholder={"변경할 카테고리명을 입력하세요 (최대 50자)"}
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

export default AdminCategoryEditPage;
