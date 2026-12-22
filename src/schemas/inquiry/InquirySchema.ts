import { z } from "zod";

export const InquirySchema = z.object({
    title: z.string().min(1, "제목은 필수 입력값 입니다."),
    content: z.string().min(1, "내용은 필수 입력값 입니다."),
});

export type InquiryInputType = z.infer<typeof InquirySchema>;