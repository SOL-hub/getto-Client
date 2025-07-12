import HeaderNavigation from "@/components/common/HeaderNavigation";
import Tabs from "@/components/common/Tabs";

const MySalesGames = () => {
  const handleTabChange = () => {};
  const tabs = [
    { id: 0, title: "판매중", value: "onSale" },
    { id: 1, title: "판매 완료", value: "soldOut" },
    { id: 2, title: "비공개", value: "private" },
    { id: 3, title: "임시저장", value: "draft" },
  ];

  return (
    <>
      <HeaderNavigation title="게임활동 관리" isClose />

      <Tabs value={tabValue} onChange={handleTabChange}>
        <Tab label="판매중" value="onSale" />
        <Tab label="판매 완료" value="soldOut" />
      </Tabs>

      <TabPanel value={tabValue} index="onSale">
        판매중인 상품 리스트 컴포넌트
      </TabPanel>

      <TabPanel value={tabValue} index="soldOut">
        판매 완료된 상품 리스트 컴포넌트
      </TabPanel>
    </>
  );
};

export default MySalesGames;
