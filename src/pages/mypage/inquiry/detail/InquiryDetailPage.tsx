import { useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import inquiryApi from "../../../../api/user/inquiryApi.ts";
import {
    DetailContent,
    DetailHeader,
    DetailWrapper,
    PostContainer,
    PostInfo,
    PostTitle,
} from "../../../../styles/PostStyles.tsx";
import { AdminButtonGroup } from "../../../../styles/AdminStyles.tsx";
import Button from "../../../../components/common/button/Button.tsx";
import type { Inquiry } from "../../../../types/inquiry.type.ts";
import { AnswerBox, AnswerHeader } from "../../../../styles/inquiryStyles.tsx";

function InquiryDetailPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [inquiry, setInquiry] = useState<Inquiry | null>(null);

    const loadInquiry = async () => {
        const parseId = Number(id);
        if (isNaN(parseId)) return;
        try {
            const result = await inquiryApi.getInquiry(parseId);
            setInquiry(result);
        } catch (error) {
            console.error(error);
            alert("1:1 문의글을 불러오는데 실패했습니다.");
        }
    };
    useEffect(() => {
        loadInquiry().then(() => {});
    }, [id]);

    const onDelete = async () => {
        if (!confirm("이 문의를 정말로 지우시겠습니까?")) return;

        try {
            await inquiryApi.deleteInquiry(Number(id));
            navigate(`/mypage/inquiry`);
        } catch (error) {
            console.error(error);
            alert("문의글 삭제가 실패되었습니다.");
        }
    };

    if (!inquiry) return null;

    return (
        <PostContainer>
            <DetailWrapper>
                <DetailHeader>
                    <PostTitle>{inquiry.title}</PostTitle>
                    <PostInfo>
                        <div className={"left-info"}>
                            <span>
                                작성날짜 :{" "}
                                {new Date(inquiry.createdAt).toLocaleString("ko-KR", {
                                    year: "numeric",
                                    month: "2-digit",
                                    day: "2-digit",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                })}
                            </span>
                        </div>
                    </PostInfo>
                </DetailHeader>
                <DetailContent>{inquiry.content}</DetailContent>

                {inquiry.answer && (
                    <AnswerBox>
                        <AnswerHeader>
                            <span className={"admin-label"}>관리자 답변</span>
                            <span className={"answer-date"}>
                                {inquiry.answeredAt &&
                                    new Date(inquiry.answeredAt).toLocaleString()}
                            </span>
                        </AnswerHeader>
                        <DetailContent className={"answer-content"}>{inquiry.answer}</DetailContent>
                    </AnswerBox>
                )}

                <AdminButtonGroup $align={"right"}>
                    <Button
                        color={"secondary"}
                        variant={"contained"}
                        onClick={() => navigate(`/mypage/inquiry`)}>
                        목록으로
                    </Button>
                    {!inquiry.answer && (  <Button
                        color={"warning"}
                        variant={"contained"}
                        onClick={() => navigate(`/mypage/inquiry/${id}/update`)}>
                        수정
                    </Button>)}
                    <Button color={"error"} variant={"contained"} onClick={onDelete}>
                        삭제
                    </Button>
                </AdminButtonGroup>
            </DetailWrapper>
        </PostContainer>
    );
}

export default InquiryDetailPage;
