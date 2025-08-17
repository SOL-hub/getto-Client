import Button from "@/components/common/Button";
import Chip from "@/components/common/Chip";
import { FlexBox } from "@/components/common/FlexBox";
import HeaderNavigation from "@/components/common/HeaderNavigation";
import Profile from "@/components/common/molecules/Profile";
import SectionLine from "@/components/common/SectionLine";
import Textarea from "@/components/common/Textarea";
import TextField from "@/components/common/TextField";
import { useNavigate } from "react-router-dom";
// import FlexBox from "@/styles/common/atoms/FlexBox.style";

const SignUp: React.FC = () => {
  const navigate = useNavigate();
  const handleProfileSave = () => {
    navigate("/auth/mypage");
  };

  const gameCategoryList = [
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

  return (
    <div>
      <div>
        <HeaderNavigation
          title="프로필 작성하기"
          isSkip
          isHelpText
          HelpTextContent="프로필은 다음에 입력할래요."
        />

        <FlexBox>
          <Profile />
          <TextField placeholder="프로필명 입력" isFitContent />
        </FlexBox>

        <SectionLine />

        <h2>나의 활동</h2>

        <Button
          textColor="primary"
          bold="700"
          size="md"
          bgColor="sub"
          isIcon
          onClick={() => {}}
        >
          {/* <MapPin /> */}
          활동 주소 입력하기
        </Button>

        <h2>프로필 소개</h2>
        <Textarea placeholder="프로필명 입력" />

        <h2>좋아하는 게임</h2>
        {gameCategoryList.map((gameCategory) => (
          <div key={gameCategory.id}>
            <Chip onClick={() => {}}>{gameCategory.title} </Chip>
          </div>
        ))}
      </div>
      {/* <Button isSticky onClick={handleProfileSave}> */}
      <button onClick={handleProfileSave}>저장하기</button>
      {/* </Button> */}
    </div>
  );
};

export default SignUp;
