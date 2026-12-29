import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { type NoticeInputType, noticeSchema } from "../../../../schemas/notice/noticeSchema.ts";
import AdminNoticeApi from "../../../../api/admin/adminNoticeApi.ts";
import {
    FormDivider,
    FormWrapper,
    PostContainer,
    PostPageHeader,
    PostTitle,
} from "../../../../styles/PostStyles.tsx";
import InputGroup from "../../../../components/common/input/InputGroup.tsx";
import TextareaGroup from "../../../../components/common/textarea/TextareaGroup.tsx";
import { AdminButtonGroup } from "../../../../styles/AdminStyles.tsx";
import Button from "../../../../components/common/button/Button.tsx";

function AdminNoticeCreatePage() {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<NoticeInputType>({
        resolver: zodResolver(noticeSchema),
        mode: "onBlur",
    });

    const onSubmit = async (input: NoticeInputType) => {
        try {
            await AdminNoticeApi.createNotice(input);
            // 1. 사용자를 게시글 목록으로 이동
            // 2. 이렇게 등록된 글의 상세 페이지로 이동
            navigate(`/admin/notice`);
        } catch (error) {
            console.log(error);
            alert("공지문 등록에 실패했습니다.");
        }
    };

    return (
        <PostContainer>
            <PostPageHeader>
                <PostTitle>
                    공지 등록 <small>회원님들께 공지할 내용을 작성해 주세요.</small>
                </PostTitle>
            </PostPageHeader>
            <FormWrapper onSubmit={handleSubmit(onSubmit)}>
                <InputGroup
                    label={"공지 제목"}
                    id={"title"}
                    placeholder={"공지문의 제목을 작성해 주세요."}
                    errorMessage={errors.title?.message}
                    registerObj={register("title")}
                />
                <TextareaGroup
                    label={"공지 (본문)"}
                    id={"content"}
                    placeholder={"회원님들께 공지할 내용을 꼼꼼히 확인하여 작성해 주세요."}
                    errorMessage={errors.content?.message}
                    registerObj={register("content")}
                />
                <FormDivider />

                <AdminButtonGroup $align={"right"}>
                    <Button
                        type={"button"}
                        color={"primary"}
                        variant={"text"}
                        onClick={() => navigate(-1)}>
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
            </FormWrapper>
        </PostContainer>
    );
}

export default AdminNoticeCreatePage;