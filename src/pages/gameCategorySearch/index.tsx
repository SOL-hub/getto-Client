import Button from "@/components/common/Button";
import Chip from "@/components/common/Chip";
import HeaderNavigation from "@/components/common/HeaderNavigation";
import { useNavigate } from "react-router-dom";

const gameCategorySearch = () => {
  const navigate = useNavigate();

  const handleShowExplainGameCategory = () => {
    navigate("/gameCategorySearch/RepresentCategoryDescription");
  };
  const gameCateGoryList = [
    {
      id: 0,
      name: "전략",
      isSelected: false,
    },
    {
      id: 1,
      name: "가족",
      isSelected: true,
    },
    {
      id: 2,
      name: "테마",
      isSelected: false,
    },
    {
      id: 3,
      name: "파티",
      isSelected: true,
    },
    {
      id: 4,
      name: "파티",
      isSelected: true,
    },
    {
      id: 5,
      name: "전쟁",
      isSelected: false,
    },
    {
      id: 6,
      name: "수집",
      isSelected: false,
    },
    {
      id: 7,
      name: "추상",
      isSelected: false,
    },
  ];

  const gameLevelList = [
    {
      id: 0,
      name: "최상",
      isCheck: false,
    },
    {
      id: 1,
      name: "상",
      isCheck: true,
    },
    {
      id: 2,
      name: "중",
      isCheck: false,
    },
    {
      id: 3,
      name: "하",
      isCheck: false,
    },
  ];

  const playTime = [
    {
      id: 0,
      name: "15분 이하",
      isCheck: false,
    },
    {
      id: 1,
      name: "15 ~ 30분",
      isCheck: true,
    },
    {
      id: 2,
      name: "30 ~ 60분",
      isCheck: false,
    },
    {
      id: 3,
      name: "60분 이상",
      isCheck: false,
    },
  ];

  const handleSearchInit = () => {};

  const handleSearchGame = () => {
    navigate("/gameSearch/gameSearchResult");
  };
  return (
    <>
      <div>
        <HeaderNavigation title="카테고리 검색" isClose />

        {/* 1 */}
        {/* <FlexBox> */}
        <h1>좋아하는 게임</h1>
        <button onClick={handleShowExplainGameCategory}>
          <span>설명보기</span>
        </button>
        {/* </FlexBox> */}

        {gameCateGoryList.map((category) => (
          <div key={category.id}>
            <Chip onClick={() => {}}>{category.name}</Chip>
          </div>
        ))}

        {/* 2 */}
        <h1>게임의 난이도는 어떤가요?</h1>
        {/* {gameLevelList.map((level) => (
          <CheckBox key={level.id}>{level.name}</CheckBox>
        ))} */}

        {/* 3 */}
        {/* <FlexBox>
          <h1>필요인원</h1>
          <span> 최소 3명이 플레이 할 수 있는 게임을 찾을거예요.</span>
        </FlexBox>
        <DropDown
          label="기본 2명"
          options={["1인", "2인", "3인", "4인", "5인 이상"]}
        /> */}

        {/* 4 */}
        <h1>게임 플레이 시간은 어떤가요?</h1>
        {/* {playTime.map((time) => (
          <CheckBox key={time.id}>{time.name}</CheckBox>
        ))} */}

        {/* 5 */}
        <h1>가격</h1>
        {/* <RangeSlider
          min={0}
          max={100000}
          step={1000}
          defaultValue={[10000, 50000]}
          label="가격 범위"
        /> */}
      </div>

      {/* <div isSticky> */}
      {/* <Button size="lg" onClick={handleSearchInit}> */}
      <button onClick={handleSearchInit}>초기화</button>
      {/* </Button> */}
      {/* <Button size="lg" status="primary" onClick={() => {}}> */}
      <button onClick={handleSearchGame}>검색하기</button>
      {/* </Button> */}
      {/* </div> */}
    </>
  );
};

export default gameCategorySearch;
