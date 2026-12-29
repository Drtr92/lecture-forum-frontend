import { useNavigate, useParams } from "react-router";
import { useCallback, useEffect, useState } from "react";
import type { Notice } from "../../../types/notice.type.ts";
import noticeApi from "../../../api/user/noticeApi.ts";
import { DetailContent, DetailHeader, DetailWrapper, PostContainer, PostInfo, PostTitle } from "../../../styles/PostStyles.tsx";
import { AdminButtonGroup } from "../../../styles/AdminStyles.tsx";
import Button from "../../../components/common/button/Button.tsx";

function NoticeListPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [notice, setNotice] = useState<Notice | null>(null);

    const loadNotice = useCallback(async () => {
        const parseId = Number(id);
        if (isNaN(parseId)) return;
        try {
            const result = await noticeApi.getNoticeById(parseId);
            setNotice(result);
        } catch (error) {
            console.error(error);
            alert("공지문을 불러오는데 실패했습니다.");
        }
    },[id]);

    useEffect(() => {
        loadNotice().then(() => {});
    }, [id]);

    if (!notice) return null;

    return (
        <PostContainer>
            <DetailWrapper>
                <DetailHeader>
                    <PostTitle>{notice.title}</PostTitle>
                    <PostInfo>
                        <div className={"left-info"}>
                            <span>
                                <b>톡톡 운영자</b>
                            </span>
                            <span>
                                작성날짜 :{" "}
                                {new Date(notice.createdAt).toLocaleString("ko-KR", {
                                    year: "numeric",
                                    month: "2-digit",
                                    day: "2-digit",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                })}
                            </span>
                        </div>
                        <div className={"right-info"}>
                            <span>조회수 : {notice.views}</span>
                        </div>
                    </PostInfo>
                </DetailHeader>
                <DetailContent>{notice.content}</DetailContent>

                <AdminButtonGroup $align={"right"}>
                    <Button
                        color={"secondary"}
                        variant={"contained"}
                        onClick={() => navigate(`/notice`)}>
                        목록으로
                    </Button>
                </AdminButtonGroup>
            </DetailWrapper>
        </PostContainer>
    );
}

export default NoticeListPage;