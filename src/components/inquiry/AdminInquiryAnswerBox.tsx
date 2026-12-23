import { AnswerBox, AnswerHeader } from "../../styles/inquiryStyles.tsx";
import { DetailContent } from "../../styles/PostStyles.tsx";
import type { Inquiry } from "../../types/inquiry.type.ts";

type Props = {
    inquiry: Inquiry;
};

function AdminInquiryAnswerBox({ inquiry }: Props) {
    return (
        <AnswerBox>
            <AnswerHeader>
                <span className={"admin-label"}>관리자 답변</span>
                <span className={"answer-date"}>
                    {inquiry.answeredAt && new Date(inquiry.answeredAt).toLocaleString()}
                </span>
            </AnswerHeader>
            <DetailContent className={"answer-content"}>{inquiry.answer}</DetailContent>
        </AnswerBox>
    );
}

export default AdminInquiryAnswerBox;
