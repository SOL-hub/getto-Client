import HeaderNavigation from "@/components/common/HeaderNavigation";
import Tabs from "@/components/common/Tabs";

import MyInterestGames from "@/pages/myGameActive/MyInterestGames";
import MySalesGames from "@/pages/myGameActive/MySalesGames";

const MyGameActive = () => {
  const tabs = [
    { id: 0, label: "판매 게임", value: "salesGames" },
    { id: 0, label: "관심 게임", value: "interestGames" },
  ];

  return (
    <>
      <HeaderNavigation title="게임활동 관리" isClose />

      <Tabs tabs={tabs}>
        <MySalesGames />
        <MyInterestGames />
      </Tabs>
    </>
  );
};

export default MyGameActive;
