import { useNavigate, useParams } from "react-router";
import { useCallback, useEffect, useState } from "react";
import type { Post, Vote } from "../../../types/post.type.ts";
import postApi from "../../../api/user/postApi.ts";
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
import { useAuthStore } from "../../../stores/authStore.ts";
import PostVote from "../../../components/post/PostVote.tsx";
import PostReply from "../../../components/post/PostReply.tsx";

function PostDetailPage() {
    // 글 상세 화면
    const { id } = useParams<{ id: string }>();
    const { user } = useAuthStore();
    const navigate = useNavigate();

    const [post, setPost] = useState<Post | null>(null);
    const [vote, setVote] = useState<Vote | null>(null);

    const loadPost = useCallback(async () => {
        const parseId = Number(id);
        if (isNaN(parseId)) return;
        try {
            const result = await postApi.fetchPostById(parseId);
            setPost(result.post);
            setVote(result.vote);
        } catch (error) {
            console.error(error);
            alert("게시글을 불러오는데 실패했습니다.");
        }
    }, [id]);

    useEffect(() => {
        loadPost().then(() => {});
    }, [id]);

    if (!post) return null;

    const onDelete = async () => {
        if (!confirm("이 게시글을 정말로 지우시겠습니까?")) return;

        try {
            await postApi.deletePost(Number(id));
            navigate(`/category/${post.categoryId}`);
        } catch (error) {
            console.error(error);
            alert("게시글 삭제가 실패되었습니다.");
        }
    };

    return (
        <PostContainer>
            <DetailWrapper>
                <DetailHeader>
                    <PostTitle>{post.title}</PostTitle>
                    <PostInfo>
                        <div className={"left-info"}>
                            <span>
                                <b>작성자명 : {post.user?.nickname}</b>
                            </span>
                            <span>
                                작성날짜 :{" "}
                                {new Date(post.createdAt).toLocaleString("ko-KR", {
                                    year: "numeric",
                                    month: "2-digit",
                                    day: "2-digit",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                })}
                            </span>
                        </div>
                        <div className={"right-info"}>
                            <span>조회수 : {post.views}</span>
                        </div>
                    </PostInfo>
                </DetailHeader>
                <DetailContent>{post.content}</DetailContent>

                {post.option1Text && <PostVote post={post} vote={vote} loadPost={loadPost} />}

                <AdminButtonGroup $align={"right"}>
                    <Button
                        color={"secondary"}
                        variant={"contained"}
                        onClick={() => navigate(`/category/${post.categoryId}`)}>
                        목록으로
                    </Button>
                    {user?.id === post.userId && (
                        <>
                            <Button
                                color={"warning"}
                                variant={"contained"}
                                onClick={() => navigate(`/post/update/${post.id}`)}>
                                수정
                            </Button>
                            <Button color={"error"} variant={"contained"} onClick={onDelete}>
                                삭제
                            </Button>
                        </>
                    )}
                </AdminButtonGroup>

                <PostReply postId={post.id}/>
            </DetailWrapper>
        </PostContainer>
    );
}

export default PostDetailPage;
