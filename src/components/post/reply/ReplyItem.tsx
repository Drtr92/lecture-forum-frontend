import type { Reply } from "../../../types/reply.type.ts";
import { ReplyContent, ReplyHeader, StyledReplyItem } from "../../../styles/replyStyles.tsx";

type Props = {
    item: Reply;
}

function Replyitem({ item }: Props) {
    return (
        <StyledReplyItem>
            <ReplyHeader>
                <div className={"author-info"}>
                    <strong>{item.user.nickname}</strong>
                    <span className={"date"}>
                        {new Date(item.createdAt).toLocaleString("ko-KR",{
                            year: "numeric",
                            month: "2-digit",
                            day: "2-digit",
                            hour: "2-digit",
                            minute: "2-digit",
                        })}
                    </span>
                </div>
            </ReplyHeader>
            <ReplyContent>{item.content}</ReplyContent>
        </StyledReplyItem>
    )
}

export default Replyitem;