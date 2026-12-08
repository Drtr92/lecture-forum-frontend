import { useForm } from "react-hook-form";
import {
    type AdminUpdateUserInputType,
    adminUpdateUserSchema,
} from "../../../../schemas/admin/user/adminUpdateUserSchema.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    AdminButtonGroup,
    AdminContainer,
    AdminForm,
    AdminLoadingText,
    AdminPageHeader,
    AdminTitle,
} from "../../../../styles/AdminStyles.tsx";
import Card from "../../../../components/common/card/Card.tsx";
import { useEffect, useState } from "react";
import InputGroup from "../../../../components/common/input/InputGroup.tsx";
import SelectGroup from "../../../../components/common/select/SelectGroup.tsx";
import { genderOptions, roleOptions } from "../../../../types/user.type.ts";
import { AuthRootErrorMessage } from "../../../../styles/AuthStyles.tsx";
import Button from "../../../../components/common/button/Button.tsx";
import { Link, useNavigate, useParams } from "react-router";
import adminUserApi from "../../../../api/admin/adminUserApi.ts";

function AdminUserUpdatePage() {
    // react-hook-form -> zod schema
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const { id } = useParams<{ id: string }>();

    const {
        register,
        handleSubmit,
        setError,
        setValues,
        formState: { errors, isSubmitting },
    } = useForm<AdminUpdateUserInputType>({
        resolver: zodResolver(adminUpdateUserSchema),
        mode: "onBlur",
    });

    useEffect(() => {
        const loadUser = async () => {
            try {
                const parseId = Number(id);
                if (isNaN(parseId)) {
                    throw new Error("ID오류");
                }

                const user = await adminUserApi.fetchUserById(parseId);
                setValues({
                    nickname: user.nickname,
                    email: user.email,
                    phoneNumber: user.phoneNumber,
                    gender: user.gender,
                    role: user.role,
                });
            } catch (error) {
                console.log(error);
                alert("사용자 정보를 불러오는 도중 오류가 발생했습니다.");
                navigate("/admin/user");
            } finally {
                setLoading(false);
            }
        };

        loadUser().then(() => {});
    }, []);

    const onSubmit = async (input: AdminUpdateUserInputType) => {
        try {
            // input을 백엔드에게 전달하는 순간, 비밀번호는 바뀜
            // input.password = "" 이니까
            // 그렇기 때문에 여기에서 백엔드에 보내기 전에 재조립을 해야함
            const { password: prevPW, ...etc } = input;
            const sendData: AdminUpdateUserInputType = {
                ...etc,
                password: prevPW !== "" ? prevPW : undefined,
            };
            const user = await adminUserApi.updateUser(Number(id), sendData);
            alert("사용자 정보 수정이 완료되었습니다.");
            // setValue("password", "");   // 업데이트가 끝났으니, 지금 입력된 것들이 최신이라고 치고 진행
            setValues({
                password: "",
                nickname: user.nickname,
                email: user.email,
                phoneNumber: user.phoneNumber,
                gender: user.gender,
                role: user.role,
            });
        } catch (error) {
            console.log(error);
            setError("root", { message: "사용자 정보 수정이 실패 되었습니다." });
        }
    };

    return (
        <AdminContainer>
            <AdminPageHeader>
                <AdminTitle>사용자 정보 변경</AdminTitle>
            </AdminPageHeader>

            <Card>
                {loading ? (
                    <AdminLoadingText>불러오는 중...</AdminLoadingText>
                ) : (
                    <AdminForm onSubmit={handleSubmit(onSubmit)}>
                        <InputGroup
                            label={"비밀번호"}
                            id={"password"}
                            errorMessage={errors.password?.message}
                            registerObj={register("password")}
                            placeholder={"6자 이상 필요"}
                            type={"password"}
                        />
                        <InputGroup
                            label={"닉네임"}
                            id={"nickname"}
                            errorMessage={errors.nickname?.message}
                            registerObj={register("nickname")}
                            placeholder={"2자 이상 필요"}
                        />
                        <InputGroup
                            label={"이메일"}
                            id={"email"}
                            errorMessage={errors.email?.message}
                            registerObj={register("email")}
                            type={"email"}
                        />
                        <InputGroup
                            label={"전화번호"}
                            id={"phoneNumber"}
                            errorMessage={errors.phoneNumber?.message}
                            registerObj={register("phoneNumber")}
                            type={"tel"}
                        />
                        <SelectGroup
                            options={genderOptions}
                            label={"성별"}
                            id={"gender"}
                            errorMessage={errors.gender?.message}
                            registerObj={register("gender")}
                        />
                        <SelectGroup
                            options={roleOptions}
                            label={"종류"}
                            id={"role"}
                            errorMessage={errors.role?.message}
                            registerObj={register("role")}
                        />

                        {errors.root && (
                            <AuthRootErrorMessage>{errors.root.message}</AuthRootErrorMessage>
                        )}

                        <AdminButtonGroup $align={"right"}>
                            <Button color={"primary"} variant={"text"} as={Link} to={"/admin/user"}>
                                취소
                            </Button>
                            <Button
                                color={"success"}
                                variant={"contained"}
                                type={"submit"}
                                disabled={isSubmitting}>
                                등록
                            </Button>
                        </AdminButtonGroup>
                    </AdminForm>
                )}
            </Card>
        </AdminContainer>
    );
}

export default AdminUserUpdatePage;
