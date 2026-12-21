import {
    type UpdatePasswordInputType,
    updatePasswordShema,
} from "../../../schemas/user/updatePasswordShema.ts";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    FormWrapper,
    PostContainer,
    PostPageHeader,
    PostTitle,
} from "../../../styles/PostStyles.tsx";
import InputGroup from "../../../components/common/input/InputGroup.tsx";
import userApi from "../../../api/user/userApi.ts";
import Button from "../../../components/common/button/Button.tsx";
import { isAxiosError } from "axios";

function MyPageUpdatePasswordPage() {
    const {
        register,
        handleSubmit,
        reset,  // 기본값으로 변경
        formState: { errors, isSubmitting },
    } = useForm<UpdatePasswordInputType>({
        resolver: zodResolver(updatePasswordShema),
        mode: "onBlur",
    });

    const onSubmit =async (input: UpdatePasswordInputType) => {
        try {
            const { prevPassword, nextPassword } = input;
            const data = { prevPassword, nextPassword };
            await userApi.updatePassword(data);
            alert("비밀번호 수정이 완료되었습니다.");
            reset();
        } catch (error) {
            console.log(error);
            let errorMessage = "비밀번호 수정 중 오류가 발생되었습니다.";
            if (isAxiosError(error)) {
                errorMessage = error.message || errorMessage;
            }
            alert(errorMessage);
        }
    };

    return (
        <PostContainer>
            <PostPageHeader>
                <PostTitle>
                    비밀번호 수정 <small>소중한 내 정보를 최신 상태로 관리하세요</small>
                </PostTitle>
            </PostPageHeader>

            <FormWrapper onSubmit={handleSubmit(onSubmit)}>
                <InputGroup
                    label={"현재 비밀번호"}
                    id={"prevPassword"}
                    type={"password"}
                    placeholder={"현재 비밀번호를 입력하세요."}
                    errorMessage={errors.prevPassword?.message}
                    registerObj={register("prevPassword")}
                />
                <InputGroup
                    label={"변경할 비밀번호"}
                    id={"nextPassword"}
                    type={"password"}
                    placeholder={"변경할 비밀번호를 입력하세요."}
                    errorMessage={errors.nextPassword?.message}
                    registerObj={register("nextPassword")}
                />
                <InputGroup
                    label={"변경할 비밀번호 확인"}
                    id={"confirmPassword"}
                    type={"password"}
                    placeholder={"변경할 비밀번호를 다시 한 번 확인해주세요."}
                    errorMessage={errors.confirmPassword?.message}
                    registerObj={register("confirmPassword")}
                />
                <Button
                    color={"success"}
                    variant={"contained"}
                    type={"submit"}
                    disabled={isSubmitting}>
                    수정
                </Button>
            </FormWrapper>
        </PostContainer>
    );
}
export default MyPageUpdatePasswordPage;
