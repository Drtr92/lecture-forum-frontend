import { AnswerBox, AnswerHeader } from "../../styles/InquiryStyles.tsx";
import { DetailContent } from "../../styles/PostStyles.tsx";
import type { Inquiry } from "../../types/inquiry.type.ts";
import { AdminButtonGroup } from "../../styles/AdminStyles.tsx";
import Button from "../common/button/Button.tsx";
import adminInquiryApi from "../../api/admin/adminInquiryApi.ts";
import type { Dispatch, SetStateAction } from "react";

type Props = {
    inquiry: Inquiry;
    loadInquiry: () => Promise<void>;
    setIsEdit: Dispatch<SetStateAction<boolean>>;
};

function AdminInquiryAnswerBox({ inquiry, loadInquiry, setIsEdit }: Props) {
    const handleDeleteAnswer = async () => {
        if (!confirm("정말로 삭제하시겠습니까?")) return;

        try {
            await adminInquiryApi.deleteInquiryAnswer(inquiry.id);
            await loadInquiry();
        } catch (error) {
            console.log(error);
            alert("답변 삭제 시 오류가 발생되었습니다.");
        }
    };

    return (
        <AnswerBox>
            <AnswerHeader>
                <span className={"admin-label"}>관리자 답변</span>
                <span className={"answer-date"}>
                    {inquiry.answeredAt && new Date(inquiry.answeredAt).toLocaleString()}
                </span>
            </AnswerHeader>
            <DetailContent className={"answer-content"}>{inquiry.answer}</DetailContent>

            <AdminButtonGroup $align={"right"}>
                <Button color={"warning"} variant={"contained"} onClick={() => setIsEdit(true)}>
                    답변 수정
                </Button>
                <Button color={"error"} variant={"contained"} onClick={handleDeleteAnswer}>
                    답변 삭제
                </Button>
            </AdminButtonGroup>
        </AnswerBox>
    );
}

export default AdminInquiryAnswerBox;
