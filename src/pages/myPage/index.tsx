import Badge from "@/components/common/Badge";
import BottomBar from "@/components/common/BottomBar";
import MannerTemperature from "@/components/common/MannerTemperature";
import Profile from "@/components/common/molecules/Profile";
import Tag from "@/components/common/Tag";
import { useNavigate } from "react-router-dom";
// import FlexBox from "@/styles/common/atoms/FlexBox.style";

const MyPage: React.FC = () => {
  const navigate = useNavigate();

  const handleGoProfileEdit = () => {
    navigate("/auth/mypage/profileEdit");
  };

  const handleGoMyGameActive = () => {
    navigate("/myGameActive/mySalesGames");
  };
  return (
    <>
      <div>
        {/* <FlexBox> */}
        <div>
          <Profile />
          {/* 솔 */}
          <Badge label="본인인증완료" />
        </div>

        <div>
          <MannerTemperature score={0} />
          <Tag label="난 게임 속 어떤 캐릭터일까?" />
          {/* idea: mbti 대신 보드게임 속 인기 캐릭터로 성향을 보여주면 어떨까? */}
        </div>

        <div
          style={{
            borderRadius: "6",
            borderWidth: "1px",
            borderColor: "gray",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div>
            <span>100+</span>
            <Tag label="판매 게임" />
          </div>
          <div>
            <span>8</span>
            <Tag label="관심 게임" />
          </div>
        </div>

        {/* 나의 프로필 수정하기 */}
        <ul>
          <li>
            <button onClick={handleGoProfileEdit}>나의 프로필</button>
          </li>
          <li>
            <button onClick={handleGoMyGameActive}>게임 활동 관리</button>
          </li>
        </ul>

        {/* <SectionLine thin="extraBold" /> */}

        <ul>
          <li>로그아웃</li>
          <li>공지사항</li>
          <li>문의 및 피드백</li>
        </ul>
        {/* </FlexBox> */}
      </div>

      <BottomBar />
    </>
  );
};

export default MyPage;
