import BottomBar from "@/components/common/BottomBar";
import { FlexBox } from "@/components/common/FlexBox";
import Button from "@/styles/components/atoms/Button";

export const Home = () => {
  return (
    <>
      <FlexBox direction="column" gap={16}>
        <img src="/images/main/main_logo.png" alt="main logo image" />
        <p style={{ color: "#FF3E3E", fontWeight: "bold", fontSize: 32 }}>
          보드겟또
        </p>
        <p style={{ color: "#FF3E3E" }}>보드게임 중고거래 플랫폼</p>
        {/* <SearchTextField placeholder="보드게임을 검색해보세요!" /> */}
      </FlexBox>
      <BottomBar />
    </>
  );
};

export default Home;
