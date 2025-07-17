import Button from "@/components/common/Button";
import HeaderNavigation from "@/components/common/HeaderNavigation";

const GameSearch = () => {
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
      {/* 1 */}
      <h1>최근 검색어</h1>
      {searchResults.map((result, index) => (
        // <FlexBox key={result.id}>
        <span>{result.name}</span>
        // <CloseButtonIcon size="sm" onClick={() => {}} />
        // </FlexBox>
      ))}
      {/* 2 */}
      <h1>추천 검색어</h1>
      {/* {recommendedSearchItems.map((item, index) => (
        <span>{item}</span>
      ))} */}
      {/* 3 */}
      <h1>상세하게 원하는 게임을 찾고 싶다면?</h1>
      <Button size="lg" status="primary" onClick={() => {}}>
        카테고리 검색하기
      </Button>
    </div>
  );
};

export default GameSearch;
