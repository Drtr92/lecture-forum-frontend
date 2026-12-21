import { useForm } from "react-hook-form";
import {
    type UpdateUserInputType,
    updateUserSchema,
} from "../../../schemas/user/updateUserSchemas.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import userApi from "../../../api/user/userApi.ts";
import { useNavigate } from "react-router";
import {
    FormWrapper,
    PostContainer,
    PostPageHeader,
    PostTitle,
} from "../../../styles/PostStyles.tsx";
import InputGroup from "../../../components/common/input/InputGroup.tsx";
import { useAuthStore } from "../../../stores/authStore.ts";
import Button from "../../../components/common/button/Button.tsx";
import { AdminButtonGroup } from "../../../styles/AdminStyles.tsx";
import { isAxiosError } from "axios";

function MyPageUpdateUser() {
    const navigate = useNavigate();
    const { user, updateUser } = useAuthStore();

    const {
        register,
        handleSubmit,
        setValues,
        formState: { errors, isSubmitting },
    } = useForm<UpdateUserInputType>({
        resolver: zodResolver(updateUserSchema),
        mode: "onBlur",
    });

    useEffect(() => {
        const loadUser = async () => {
            try {
                const result = await userApi.getMe();
                setValues({
                    nickname: result.nickname,
                    email: result.email,
                    phoneNumber: result.phoneNumber,
                }); // react-hook-form이 관리하는 state 값을 갱신하는 내용
                updateUser(result); // authStore가 가지고 있는 user 항목을 갱신하는 내용
            } catch (error) {
                console.log(error);
                alert("사용자 정보를 조회하는데 실패하였습니다.");
                navigate("/");
            }
        };
        loadUser().then(() => {});
    }, []);

    const onSubmit = async (input: UpdateUserInputType) => {
        try {
            const result = await userApi.updateUser(input);
            setValues({
                nickname: result.nickname,
                email: result.email,
                phoneNumber: result.phoneNumber,
            });
            alert("사용자 정보 변경이 완료되었습니다.");
        } catch (error) {
            console.log(error);
            let errorMessage = "회원 정보 수정 중 오류가 발생되었습니다.";
            if (isAxiosError(error)) {
                errorMessage = error.response?.data.message || errorMessage;
            }
            alert(errorMessage);
        }
    };

    return (
        <PostContainer>
            <PostPageHeader>
                <PostTitle>
                    회원정보 수정 <small>소중한 내 정보를 최신 상태로 관리하세요</small>
                </PostTitle>
            </PostPageHeader>

            <FormWrapper onSubmit={handleSubmit(onSubmit)}>
                <InputGroup
                    label={"아이디"}
                    id={"username"}
                    readOnly={true} // 읽기 전용
                    disabled={true} // 사용(선택) 불가
                    value={user?.username}
                />
                <InputGroup
                    label={"닉네임"}
                    id={"nickname"}
                    registerObj={register("nickname")}
                    placeholder={"새로운 닉네임을 입력하세요"}
                    errorMessage={errors.nickname?.message}
                />
                <InputGroup
                    label={"이메일"}
                    id={"email"}
                    registerObj={register("email")}
                    type={"email"}
                    placeholder={"새로운 이메일을 입력하세요"}
                    errorMessage={errors.email?.message}
                />
                <InputGroup
                    label={"휴대폰번호"}
                    id={"phoneNumber"}
                    registerObj={register("phoneNumber")}
                    placeholder={"010-xxxx-xxxx"}
                    errorMessage={errors.phoneNumber?.message}
                />
                <AdminButtonGroup $align={"right"}>
                    <Button
                        color={"success"}
                        variant={"contained"}
                        type={"submit"}
                        disabled={isSubmitting}>
                        수정
                    </Button>
                </AdminButtonGroup>
            </FormWrapper>
        </PostContainer>
    );
}
export default MyPageUpdateUser;
