import type { Reply } from "../../../types/reply.type.ts";
import { ReplyContent, ReplyHeader, StyledReplyItem } from "../../../styles/replyStyles.tsx";
import { useAuthStore } from "../../../stores/authStore.ts";
import Button from "../../common/button/Button.tsx";
import replyApi from "../../../api/user/replyApi.ts";

type Props = {
    item: Reply;
    loadReplyList: () => Promise<void>;
};

function ReplyItem({ item, loadReplyList }: Props) {
    const { user } = useAuthStore();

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
    }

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
                        <Button color={"warning"} variant={"text"}>
                            수정
                        </Button>
                        <Button color={"error"} variant={"text"} onClick={handleDelete}>
                            삭제
                        </Button>
                    </div>
                )}
            </ReplyHeader>
            <ReplyContent>{item.content}</ReplyContent>
        </StyledReplyItem>
    );
}

export default ReplyItem;