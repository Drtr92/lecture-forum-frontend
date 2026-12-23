import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    type InquiryAnswerInputType,
    inquiryAnswerSchema,
} from "../../schemas/inquiry/InquiryAnswerSchema.ts";
import { AdminButtonGroup, AdminForm } from "../../styles/AdminStyles.tsx";
import TextareaGroup from "../common/textarea/TextareaGroup.tsx";
import Button from "../common/button/Button.tsx";
import adminInquiryApi from "../../api/admin/adminInquiryApi.ts";
import type { Inquiry } from "../../types/inquiry.type.ts";

type Props = {
    inquiry: Inquiry;
    loadInquiry: () => Promise<void>;
};

function AdminInquiryAnswerForm({ inquiry, loadInquiry }: Props) {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<InquiryAnswerInputType>({
        resolver: zodResolver(inquiryAnswerSchema),
        mode: "onBlur",
    });

    const onSubmit = async (input: InquiryAnswerInputType) => {
        try {
            await adminInquiryApi.createInquiryAnswer(inquiry.id, input);
            await loadInquiry();
        } catch (error) {
            console.log(error);
            alert("답변을 등록하는데 실패했습니다.");
        }
    };

    return (
        <AdminForm onSubmit={handleSubmit(onSubmit)}>
            <TextareaGroup
                id={"answer"}
                label={"관리자 답변 작성"}
                placeholder={"사용자에게 전달할 답변을 상세히 작성해주세요."}
                errorMessage={errors.answer?.message}
                registerObj={register("answer")}>
                <AdminButtonGroup $align={"right"}>
                    <Button
                        color={"success"}
                        variant={"contained"}
                        type={"submit"}
                        disabled={isSubmitting}>
                        답변등록
                    </Button>
                </AdminButtonGroup>
            </TextareaGroup>
        </AdminForm>
    );
}

export default AdminInquiryAnswerForm;
