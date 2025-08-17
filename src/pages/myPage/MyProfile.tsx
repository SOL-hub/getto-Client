import { useNavigate } from "react-router-dom";
import Badge from "@/components/common/Badge";
import Chip from "@/components/common/Chip";
import { FlexBox } from "@/components/common/FlexBox";
import HeaderNavigation from "@/components/common/HeaderNavigation";
import Profile from "@/components/common/molecules/Profile";
import SectionLine from "@/components/common/SectionLine";

type Category = { id: number; title: string; isSelect: "true" | "false" };

const MyProfile: React.FC = () => {
  const navigate = useNavigate();

  const gameCategoryList: Category[] = [
    { id: 0, title: "공포", isSelect: "false" },
    { id: 1, title: "가족", isSelect: "false" },
    { id: 2, title: "힐링", isSelect: "false" },
    { id: 3, title: "모험", isSelect: "true" },
    { id: 4, title: "판타지", isSelect: "false" },
    { id: 5, title: "코믹", isSelect: "false" },
    { id: 6, title: "정글", isSelect: "false" },
    { id: 7, title: "전략", isSelect: "true" },
    { id: 8, title: "역할", isSelect: "false" },
    { id: 9, title: "전쟁", isSelect: "true" },
    { id: 10, title: "시대", isSelect: "true" },
    { id: 11, title: "파티", isSelect: "false" },
    { id: 12, title: "전통", isSelect: "false" },
    { id: 13, title: "어린이", isSelect: "false" },
    { id: 14, title: "순발력", isSelect: "false" },
    { id: 15, title: "경쟁", isSelect: "true" },
  ];

  const handleGoProfileEdit = () => navigate("/auth/mypage/ProfileEdit");

  return (
    <div>
      <HeaderNavigation
        title="나의 프로필"
        isGoBack
        onClick={handleGoProfileEdit}
      />

      {/* 상단 프로필 영역 */}
      <FlexBox direction="column" gap={8}>
        <Profile />
        <FlexBox gap={8} alignItems="center">
          <span style={{ fontWeight: 600 }}>하마</span>
          <Badge label="본인인증완료" />
        </FlexBox>
      </FlexBox>

      <SectionLine />

      {/* 활동 지역 */}
      <FlexBox direction="column" gap={8}>
        <h2>활동 지역</h2>
        <span>지역인증 안함</span>
      </FlexBox>

      <SectionLine />

      {/* 프로필 소개 */}
      <FlexBox direction="column" gap={8}>
        <h2>프로필 소개</h2>
        <span>입력된 프로필 소개가 없어요.</span>
      </FlexBox>

      <SectionLine />

      {/* 활동 카테고리 */}
      <FlexBox direction="column" gap={12}>
        <h2>하마의 활동</h2>

        {gameCategoryList.length > 0 ? (
          <FlexBox
            as="ul"
            gap={8}
            style={{ flexWrap: "wrap", listStyle: "none", padding: 0 }}
          >
            {gameCategoryList.map((gameCategory) => (
              <li key={gameCategory.id}>
                <Chip onClick={() => {}}>{gameCategory.title}</Chip>
              </li>
            ))}
          </FlexBox>
        ) : (
          <span>활동한 게임이 없어요.</span>
        )}
      </FlexBox>
    </div>
  );
};

export default MyProfile;
