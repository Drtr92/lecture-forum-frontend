import { useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import type { Inquiry } from "../../../types/inquiry.type.ts";
import adminInquiryApi from "../../../api/admin/adminInquiryApi.ts";
import {
    DetailContent,
    DetailHeader,
    DetailWrapper,
    PostContainer,
    PostInfo,
    PostTitle,
} from "../../../styles/PostStyles.tsx";
import { AdminButtonGroup } from "../../../styles/AdminStyles.tsx";
import Button from "../../../components/common/button/Button.tsx";
import AdminInquiryAnswerBox from "../../../components/inquiry/AdminInquiryAnswerBox.tsx";
import AdminInquiryAnswerForm from "../../../components/inquiry/AdminInquiryAnswerForm.tsx";

function AdminInquiryDetailPage() {
    const { inquiryId } = useParams<{ inquiryId: string }>();
    const navigate = useNavigate();

    const [inquiry, setInquiry] = useState<Inquiry | null>(null);

    const loadInquiry = async () => {
        const parseId = Number(inquiryId);
        if (isNaN(parseId)) return;
        try {
            const result = await adminInquiryApi.getInquiry(parseId);
            setInquiry(result);
        } catch (error) {
            console.error(error);
            alert("1:1 문의글을 불러오는데 실패했습니다.");
        }
    };
    useEffect(() => {
        loadInquiry().then(() => {});
    }, [inquiryId]);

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
                            <span>
                                <b>{inquiry.user && inquiry.user.nickname}</b>
                            </span>
                        </div>
                    </PostInfo>
                </DetailHeader>
                <DetailContent>{inquiry.content}</DetailContent>

                {/*
                    만약에, 답변이 아직 달리지 않았다면 Textarea를 띄워서 답변을 달 수 있도록 할 것이고
                           답변이 이미 달렸다면 답변 내용이 출력될 수 있도록 함
                */}

                {inquiry.answer ? (
                    <AdminInquiryAnswerBox inquiry={inquiry} />
                ) : (
                    <AdminInquiryAnswerForm inquiry={inquiry} loadInquiry={loadInquiry} />
                )}

                <AdminButtonGroup $align={"right"}>
                    <Button
                        color={"secondary"}
                        variant={"contained"}
                        onClick={() => navigate(`/admin/inquiry`)}>
                        목록으로
                    </Button>
                </AdminButtonGroup>
            </DetailWrapper>
        </PostContainer>
    );
}

export default AdminInquiryDetailPage;
