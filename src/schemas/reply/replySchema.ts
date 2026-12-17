import z from "zod";


export const replySchema = z.object({
    content: z.string().min(1, "댓글 내용은 최소한 한글자 이상 입력되어야 합니다.")
});

export type ReplyInputType = z.infer<typeof replySchema>;