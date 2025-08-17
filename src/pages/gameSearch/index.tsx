import Button from "@/components/common/Button";
import { FlexBox } from "@/components/common/FlexBox";
import HeaderNavigation from "@/components/common/HeaderNavigation";
import { useNavigate } from "react-router-dom";

const GameSearch = () => {
  const navigate = useNavigate();
  const handleSearchGategoryGames = () => {
    navigate("/gameCategorySearch");
  };

  const searchResults = [
    { id: 1, name: "테라포밍 마스" },
    { id: 2, name: "카탄" },
    { id: 3, name: "티켓 투 라이드" },
    { id: 4, name: "팬데믹" },
    { id: 5, name: "스플렌더" },
    { id: 6, name: "아그리콜라" },
  ];

  const recommendedSearchItems = [
    {
      id: 1,
      name: "방탈출",
    },
    {
      id: 2,
      name: "할로윈",
    },
    {
      id: 3,
      name: "파티",
    },
    {
      id: 4,
      name: "커플 게임",
    },
    {
      id: 5,
      name: "빙고",
    },
    {
      id: 6,
      name: "전략 게임",
    },
    {
      id: 7,
      name: "파티 게임",
    },
  ];
  return (
    <div>
      <HeaderNavigation title="보드게임 검색하기" isClose isSearch isGoBack />
      {/* 
        black300: "#878585",
      */}

      <p style={{ color: "#878585", fontWeight: 400, fontSize: 16 }}>
        최근 검색어
      </p>
      {searchResults.map((result, index) => (
        <FlexBox key={result.id} justifyContent="space-between">
          <span>{result.name}</span>

          <img src="svgs/common/close.svg" alt="main logo image" />

          {/* <CloseButtonIcon size="sm" onClick={() => {}} /> */}
        </FlexBox>
      ))}
      {/* 2 */}
      <p style={{ color: "#878585", fontWeight: 400, fontSize: 16 }}>
        추천 검색어
      </p>
      {/* {recommendedSearchItems.map((item, index) => (
        <span>{item}</span>
      ))} */}
      {/* 3 */}

      <p style={{ color: "#878585", fontWeight: 400, fontSize: 16 }}>
        상세하게 원하는 게임을 찾고 싶다면?
      </p>
      {/* <Button size="lg" status="primary" onClick={() => {}}> */}
      <button onClick={handleSearchGategoryGames}>카테고리 검색하기</button>
      {/* </Button> */}
    </div>
  );
};

export default GameSearch;
