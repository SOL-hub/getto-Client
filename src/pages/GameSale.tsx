import Badge from "@/components/common/Badge";
import BottomBar from "@/components/common/BottomBar";
import HeaderNavigation from "@/components/common/HeaderNavigation";
import MannerTemperature from "@/components/common/MannerTemperature";
import Profile from "@/components/common/molecules/Profile";
import SectionLine from "@/components/common/SectionLine";
import Tag from "@/components/common/Tag";
import SearchFilter from "./gameCategorySearch/SearchFilter";

const GameSale: React.FC = () => {
  return (
    <>
      <HeaderNavigation
        title="보드게임 판매하기"
        isGoBack
        // 임시저장
      />

      <SectionLine />

      {/* black 500 */}
      <p style={{ color: "#302C2C", fontWeight: 700, fontSize: 16 }}>상품명</p>
      {/* <SearchTextField placeholder="판매할 보드게임의 이름을 입력해주세요." /> */}

      <BottomBar />
    </>
  );
};

export default GameSale;
