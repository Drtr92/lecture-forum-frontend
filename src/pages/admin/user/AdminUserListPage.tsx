import { useEffect, useState } from "react";
import { RoleType, type User } from "../../../types/user.type.ts";
import adminUserApi from "../../../api/admin/adminUserApi.ts";
import {
    AdminButtonGroup,
    AdminContainer,
    AdminLoadingText,
    AdminPageHeader,
    AdminTable,
    AdminTd,
    AdminTh,
    AdminTitle,
} from "../../../styles/AdminStyles.tsx";
import Button from "../../../components/common/button/Button.tsx";
import { Link, useSearchParams } from "react-router";
import Card from "../../../components/common/card/Card.tsx";
import Badge from "../../../components/common/badge/Badge.tsx";
import Pagination from "../../../components/common/pagination/Pagination.tsx";
import { FiEdit, FiTrash } from "react-icons/fi";

function AdminUserListPage() {
    // 목록을 출력해야되는 임무
    // 백엔드에게 받아오는 axios부터 등록하고 가야겠다
    const [list, setList] = useState<User[]>([]);
    const [total, setTotal] = useState<number>(0);
    const [loading, setLoading] = useState<boolean>(true);

    // 같은 컴포넌트 내에서 state값을 바꿔서 처리하는건 크롬의 입장에서 '같은 페이지 내부'의 일이라고 판단
    // 히스토리 관리에 포함시키지 않음 (뒤로가기 시 히스토리에 포함되지 않음)
    // 히스토리에 포함시키기 위해서는 주소가 달라져야 되는데,
    // 같은 컴포넌트인데? 라우터에 매칭되어서 나오는 조건인 경로는 건들 수 없음. => 쿼리스트링을 써서 덧붙임

    const [searchParams, setSearchParams] = useSearchParams(); // 이 searchParams는 state임

    // 프론트엔드에서의 page는
    // /admin/user 라는 주소로 최초 진입할 수 있으니까 그 때엔 쿼리스트링에 page가 없으니 1을 기본값으로 써줘야 함

    // 백엔드에서의 page는
    // /admin/user 라는 주소로 "우리가 만드는 프론트엔드"가 아닌 다른 그지깽깽이들로부터 요청이 올 수 있으니
    // 1을 기본값으로 컨트롤 하는 것에 가까움

    const page = Number(searchParams.get("page")) || 1;

    // page는 변경이 가능한 값으로 하기 위해 쿼리스트링에 포함시켰는데,
    // size는 안 바꿀 예정 => 상수(고정값)이라는 것 을 표현하기 위해 "대문자"로 적은 것
    const SIZE = 20;
    const totalPage = Math.ceil(total / SIZE);

    const loadList = async () => {
        try {
            const result = await adminUserApi.fetchUserList(page, SIZE);
            setList(result.list);
            setTotal(result.total);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        // page가 바뀜으로 인해, table 표를 다시 그렸는데, 스크롤바가 안 올라간다
        // 사용자의 스크롤을 이동시키는 명령 => 브라우저에게 명령을 내리는건 window에 들어있음
        window.scrollTo({ top: 0, behavior: "smooth" });
        // eslint-disable-next-line
        void loadList();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [page]);

    // 페이지 번호(매개변수)를 통해 page 라는 쿼리스트링 값을 변화시키는 핸들러
    const handlePageChange = (page: number) => {
        searchParams.set("page", page.toString()); // React가 관리 중인 searchParams라는 state의 값을 업데이트
        setSearchParams(searchParams); // 실제 주소를 그 state의 값으로 업데이트;
    };

    const handleDelete = async (id: number) => {
        if (!confirm("정말 이 유저를 삭제(탈퇴) 처리 하시겠습니까?")) {
            return;
        }

        try {
            // 이 사람을 탈퇴시켜달라고 백엔드에 요청
            await adminUserApi.deleteUser(Number(id));
            alert("사용자 정보가 성공적으로 삭제되었습니다.");

            // 화면 갱신을 해주기 위한 방법이 AdminCategoryListPage에 있는 것 처럼 두 가지 방법이 있음
            // 화면 갱신을 위해 백앤드에게 다시 목록을 요청하고 그려줄 것
            loadList().then(() => {});
        } catch (error) {
            console.log(error);
            alert("사용자 탈퇴가 정상적으로 이루어지지 않았습니다.");
        }
    };

    return (
        <AdminContainer>
            <AdminPageHeader>
                <AdminTitle>사용자 관리</AdminTitle>
                <Button color={"primary"} variant={"contained"} as={Link} to={"/admin/user/create"}>
                    + 사용자 추가
                </Button>
            </AdminPageHeader>

            <Card>
                {loading ? (
                    <AdminLoadingText>불러오는 중...</AdminLoadingText>
                ) : (
                    <AdminTable>
                        <thead>
                            <tr>
                                <AdminTh $width={"5%"}>ID</AdminTh>
                                <AdminTh $width={"15%"}>아이디</AdminTh>
                                <AdminTh $width={"15%"}>닉네임</AdminTh>
                                <AdminTh $width={"20%"}>이메일</AdminTh>
                                <AdminTh $width={"10%"}>권한</AdminTh>
                                <AdminTh $width={"10%"}>상태</AdminTh>
                                <AdminTh $width={"15%"}>가입일</AdminTh>
                                <AdminTh $width={"10%"}>관리</AdminTh>
                            </tr>
                        </thead>
                        <tbody>
                            {list.length === 0 && (
                                <tr>
                                    <AdminTd colSpan={8}>등록된 유저가 없습니다.</AdminTd>
                                </tr>
                            )}
                            {list.map(item => (
                                <tr key={item.id}>
                                    <AdminTd>{item.id}</AdminTd>
                                    <AdminTd>{item.username}</AdminTd>
                                    <AdminTd>{item.nickname}</AdminTd>
                                    <AdminTd>{item.email}</AdminTd>
                                    <AdminTd>
                                        <Badge
                                            color={
                                                item.role === RoleType.ADMIN ? "error" : "primary"
                                            }>
                                            {item.role === RoleType.ADMIN ? "관리자" : "일반"}
                                        </Badge>
                                    </AdminTd>
                                    <AdminTd>
                                        <Badge color={item.deletedAt ? "default" : "success"}>
                                            {item.deletedAt ? "탈퇴" : "정상"}
                                        </Badge>
                                    </AdminTd>
                                    <AdminTd>
                                        {new Date(item.createdAt).toLocaleDateString()}
                                    </AdminTd>
                                    <AdminTd>
                                        <AdminButtonGroup $align={"center"}>
                                            <Button
                                                color={"primary"}
                                                variant={"icon"}
                                                as={Link}
                                                to={`/admin/user/${item.id}`}>
                                                <FiEdit size={18} />
                                            </Button>
                                            {!item.deletedAt && (
                                                <Button
                                                    color={"error"}
                                                    variant={"icon"}
                                                    onClick={() => {
                                                        handleDelete(item.id);
                                                    }}>
                                                    <FiTrash size={18} />
                                                </Button>
                                            )}
                                        </AdminButtonGroup>
                                    </AdminTd>
                                </tr>
                            ))}
                        </tbody>
                    </AdminTable>
                )}
            </Card>
            <Pagination
                currentPage={page}
                totalPage={totalPage}
                maxVisiblePages={11}
                onPageChange={handlePageChange}
            />
        </AdminContainer>
    );
}

export default AdminUserListPage;
