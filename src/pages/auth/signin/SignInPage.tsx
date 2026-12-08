import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import {
    AuthContainer,
    AuthFormCard,
    AuthRootErrorMessage,
    AuthSubTitle,
    AuthTitle,
} from "../../../styles/AuthStyles.tsx";
import InputGroup from "../../../components/common/input/InputGroup.tsx";
import Button from "../../../components/common/button/Button.tsx";
import { type LoginInputType, loginSchema } from "../../../schemas/auth/loginSchema.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import axiosInstance from "../../../api/axiosInstance.ts";
import * as axios from "axios";
import { useAuthStore } from "../../../stores/authStore.ts";

function SignInPage() {
    const navigate = useNavigate();
    const { login } = useAuthStore();

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
    } = useForm<LoginInputType>({
        resolver: zodResolver(loginSchema),
        mode: "onBlur",
    });

    const onSubmit = async (input: LoginInputType) => {
        try {
            const response = await axiosInstance.post("/user/login", input );
            // axios를 사용한 응답값 response는 response.data에 실제 백엔드가 응답한 데이터가 담겨 있음
            //      response.data ===> HTTP 메세지 body영역의 내용
            const { user, token } = response.data;
            login(user, token);

            alert("로그인에 성공했습니다.");
            navigate("/");
        } catch (error) {
            let errorMessage = "로그인 중 오류가 발생했습니다.";
            if (axios.isAxiosError(error)) {
                errorMessage = error.response?.data?.message || errorMessage;
            } else if (error instanceof Error) {
                errorMessage = error.message;
            }

            setError("root", { message: errorMessage });
        }
    };

    return (
        <AuthContainer>
            <AuthFormCard onSubmit={handleSubmit(onSubmit)}>
                <AuthTitle>로그인</AuthTitle>
                <AuthSubTitle>다시 오신 것을 환영합니다!</AuthSubTitle>
                <InputGroup
                    label={"아이디"}
                    registerObj={register("username")}
                    errorMessage={errors.username?.message}
                    placeholder={"아이디를 입력해주세요"}
                />
                <InputGroup
                    label={"비밀번호"}
                    type={"password"}
                    registerObj={register("password")}
                    errorMessage={errors.password?.message}
                    placeholder={"비밀번호를 입력해주세요"}
                />
                {errors.root && <AuthRootErrorMessage>{errors.root.message}</AuthRootErrorMessage>}
                <Button
                    color={"primary"}
                    variant={"contained"}
                    type={"submit"}
                    disabled={isSubmitting}>
                    로그인
                </Button>
                <Button color={"secondary"} variant={"contained"} as={Link} to={"/auth/signup"}>
                    회원가입
                </Button>
            </AuthFormCard>
        </AuthContainer>
    );
}
export default SignInPage;
