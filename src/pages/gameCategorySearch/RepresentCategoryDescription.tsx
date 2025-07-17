import HeaderNavigation from "@/components/common/HeaderNavigation";

const gameCategorySearch = () => {
  const gameCateGoryList = [
    {
      id: 0,
      name: "전략 게임",
      subContent: "머리를 써서 추리하거나 전략을 짜는 게임입니다.",
      description:
        "머리를 써서 추리하거나 전략을 짜서 상대방을 이기는 게임입니다. 비교적 규칙이 복잡하고, 상대방의 수를 읽고 생각을 필요로 합니다. 게임시간이 다른 종류의 게임에 비해 다소 긴 편이며, 난이도가 높습니다.",
    },
    {
      id: 1,
      name: "가족 게임",
      description: "다양한 연령대와 구성원들이 즐길 수 있어요.",
    },
    {
      id: 2,
      name: "파티 게임",
      description:
        "가볍지만 즐겁게 아이스브레이킹용으로 플레이를 할 수 있어요.",
    },
    {
      id: 3,
      name: "테마 게임",
      description: "문제를 해결하고 논리적 사고를 요구하는 게임입니다.",
    },
    {
      id: 4,
      name: "전쟁 게임",
      description: "문제를 해결하고 논리적 사고를 요구하는 게임입니다.",
    },
    {
      id: 5,
      name: "수집 게임",
      description: "문제를 해결하고 논리적 사고를 요구하는 게임입니다.",
    },
    {
      id: 6,
      name: "추상 게임",
      description: "문제를 해결하고 논리적 사고를 요구하는 게임입니다.",
    },
  ];
  return (
    <div>
      <HeaderNavigation title="대표 카테고리 설명" />

      {gameCateGoryList.map((category) => (
        <div key={category.id}>
          {/* <FlexBox>
            <h2>{category.name}</h2>
            <ToggleOpenIcon />
            <ToggleCloseIcon />
          </FlexBox> */}
          <p>{category.description}</p>
        </div>
      ))}
    </div>
  );
};

export default gameCategorySearch;
