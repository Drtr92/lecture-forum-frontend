import type { Reply } from "../../../types/reply.type.ts";
import { ReplyContent, ReplyHeader, StyledReplyItem } from "../../../styles/replyStyles.tsx";
import { useAuthStore } from "../../../stores/authStore.ts";
import Button from "../../common/button/Button.tsx";
import replyApi from "../../../api/user/replyApi.ts";
import { useState } from "react";
import ReplyForm from "./ReplyForm.tsx";

type Props = {
    postId: number;
    item: Reply;
    loadReplyList: () => Promise<void>;
};

function ReplyItem({ item, loadReplyList, postId }: Props) {
    const { user } = useAuthStore();
    const [isEditing, setIsEditing] = useState(false);

    const handleDelete = async () => {
        try {
            await replyApi.deleteReply(item.id);
            // 백엔드에게 요청한 삭제가 "성공"
            await loadReplyList();
        } catch (error) {
            // 백엔드에게 요청한 삭제가 "실패"
            alert("댓글 삭제가 실패되었습니다.");
            console.log(error);
        }
    };

    return (
        <StyledReplyItem>
            <ReplyHeader>
                <div className={"author-info"}>
                    <strong>{item.user.nickname}</strong>
                    <span className={"date"}>
                        {new Date(item.createdAt).toLocaleString("ko-KR", {
                            year: "numeric",
                            month: "2-digit",
                            day: "2-digit",
                            hour: "2-digit",
                            minute: "2-digit",
                        })}
                    </span>
                </div>
                {item.user.id === user?.id && (
                    <div style={{ display: "flex", gap: "6px" }}>
                        <Button
                            color={"warning"}
                            variant={"text"}
                            onClick={() => setIsEditing(!isEditing)}>
                            {isEditing ? "취소" : "수정"}
                        </Button>
                        <Button color={"error"} variant={"text"} onClick={handleDelete}>
                            삭제
                        </Button>
                    </div>
                )}
            </ReplyHeader>
            <ReplyContent>
                {isEditing ? (
                    <ReplyForm
                        loadReplyList={loadReplyList}
                        postId={postId}
                        isEditing={isEditing}
                        reply={item}
                        setIsEditing={setIsEditing}
                    />
                ) : (
                    <ReplyContent>{item.content}</ReplyContent>
                )}
            </ReplyContent>
        </StyledReplyItem>
    );
}

export default ReplyItem;
