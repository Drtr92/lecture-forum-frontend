import {
    BattleGround,
    BattleTitle,
    ResultBar,
    ResultBarWrapper,
    ResultSection,
    ResultText,
    RevoteButton,
    VoteCard,
    VoteSection,
} from "../../styles/PostStyles.tsx";
import { GiCrossedSwords } from "react-icons/gi";
import { LuDroplets, LuFlame, LuRotateCcw} from "react-icons/lu";
import type { Post, Vote } from "../../types/post.type.ts";
import postApi from "../../api/user/postApi.ts";

type Props = {
    post: Post;
    vote: Vote | null;
};

function PostVote({ post, vote }: Props) {
    if (!vote) return null;

    const onVote = async (option: 1 | 2) => {
        try {
            await postApi.votePost(post.id, option);
            // 투표가 끝났으니 재투표가 안되도록 투표 박스는 없앨거고,
            // 화면에 그래프로 갱신해줘야 함
        } catch (error) {
            alert("투표가 정상적으로 반영되지 못 했습니다. 다시 시도해주세요.");
            console.error(error);
        }
    };

    const option1Percent =
        vote.totalCount > 0 ? Math.round(vote.option1Count / vote.totalCount) * 100 : 50;
    const option2Percent =
        vote.totalCount > 0 ? Math.round(vote.option2Count / vote.totalCount) * 100 : 50;

    const onCancelVote = async() => {
        if (!confirm("투표를 취소하고 다시 선택하시겠습니까?")) return;

        try {
            await postApi.cancelVote(post.id);
            // 투표 취소가 완료됐으니, 그래프를 없애고 투표 박스를 다시 보여줘야 함.
        } catch (error) {
            console.log(error);
            alert("투표 처리 중 오류가 발생했습니다.");
        }
    }

    return (
        <BattleGround>
            <BattleTitle>
                <GiCrossedSwords size={24} color={"#EF4444"} />
                당신의 선택은?
            </BattleTitle>

            {vote?.hasVoted ? (
                <ResultSection>
                    <ResultBarWrapper>
                        <ResultBar $color={"#EF4444"} $width={`${option1Percent}`}>
                            <span className={"label"}>
                                <LuFlame /> {post.option1Text}
                            </span>
                            <span className={"percent"}>
                                {option1Percent}% ({vote.option1Count}명)
                            </span>
                        </ResultBar>
                        <ResultBar $color={"#3B82F6"} $width={`${option2Percent}`}>
                            <span className={"label"}>
                                <LuDroplets /> {post.option2Text}
                            </span>
                            <span className={"percent"}>
                                {option2Percent}% ({vote.option2Count}명)
                            </span>
                        </ResultBar>
                    </ResultBarWrapper>

                    <ResultText>소중한 한 표가 투표에 반영되었습니다.</ResultText>
                    <RevoteButton onClick={onCancelVote}>
                        <LuRotateCcw size={16}/> 다시 투표하기
                    </RevoteButton>
                </ResultSection>
            ) : (
                <VoteSection>
                    <VoteCard $color={"#EF4444"} onClick={() => onVote(1)}>
                        <LuFlame size={32} />
                        <h3>{post.option1Text}</h3>
                        <p>클릭하여 1번에 투표</p>
                    </VoteCard>
                    <VoteCard $color={"#3B82F6"} onClick={() => onVote(2)}>
                        <LuDroplets size={32} />
                        <h3>{post.option2Text}</h3>
                        <p>클릭하여 2번에 투표</p>
                    </VoteCard>
                </VoteSection>
            )}
        </BattleGround>
    );
}

export default PostVote;