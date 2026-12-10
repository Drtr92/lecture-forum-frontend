import {
    type CreatePostInputType,
    createPostSchema,
} from "../../../schemas/post/createPostSchema.ts";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams } from "react-router";
import { useEffect } from "react";
import { PostContainer, PostPageHeader, PostTitle } from "../../../styles/PostStyles.tsx";

function PostCreatePage() {
    // 이 게시판을 통해 사용자가 글을 남기면 자동으로 '경제(id:1)'라는 카테고리에 등록된 게시글이 되어야 함
    const { categoryId } = useParams<{ categoryId: string }>();
    // 주소에 존재하는 categoryId의 값을 꺼내오는 타이밍이 존재

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors, isSubmitting },
    } = useForm<CreatePostInputType>({
        resolver: zodResolver(createPostSchema),
        mode: "onBlur",
    });

    // 초기 렌더링이 끝난 후에 주소에서 가져온 categoryId 값을 react-hook-form에게 넣어주도록 함
    useEffect(() => {
        if (categoryId) {
            setValue("categoryId", Number(categoryId));
        }
    }, [categoryId]);

    return (
        <PostContainer>
            <PostPageHeader>
                <PostTitle>
                    톡톡 등록 <small>새로운 톡톡 주제 던지기</small>
                </PostTitle>
            </PostPageHeader>
        </PostContainer>
    );
}

export default PostCreatePage;
