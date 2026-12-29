import { FormDivider, FormWrapper, PostContainer, PostPageHeader, PostTitle } from "../../../../styles/PostStyles.tsx";
import InputGroup from "../../../../components/common/input/InputGroup.tsx";
import TextareaGroup from "../../../../components/common/textarea/TextareaGroup.tsx";
import { AdminButtonGroup } from "../../../../styles/AdminStyles.tsx";
import Button from "../../../../components/common/button/Button.tsx";
import { useNavigate, useParams } from "react-router";
import { useForm } from "react-hook-form";
import { type NoticeInputType, noticeSchema } from "../../../../schemas/notice/noticeSchema.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import AdminNoticeApi from "../../../../api/admin/adminNoticeApi.ts";
import { useEffect } from "react";
import noticeApi from "../../../../api/user/noticeApi.ts";


function AdminNoticeCreatePage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        setValues,
        formState: { errors, isSubmitting },
    } = useForm<NoticeInputType>({
        resolver: zodResolver(noticeSchema),
        mode: "onBlur",
    });

    useEffect(() => {
        const loadNotice = async () => {
            const parseId = Number(id);
            if (isNaN(parseId)) return;
            try {
                const result = await noticeApi.getNoticeById(parseId);
                setValues({
                    title: result.title,
                    content: result.content,
                });
            } catch (error) {
                console.error(error);
                alert("공지문을 불러오는데 실패했습니다.");
            }
        };
        loadNotice().then(() => {});
    }, [id]);

    const onSubmit = async (input: NoticeInputType) => {
        try {
            await AdminNoticeApi.updateNotice(Number(id), input);
            navigate(`/admin/notice/${id}`);
        } catch (error) {
            console.error(error);
            alert("공지문 수정에 실패했습니다.");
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
                        수정
                    </Button>
                </AdminButtonGroup>
            </FormWrapper>
        </PostContainer>
    );
}

export default AdminNoticeCreatePage;