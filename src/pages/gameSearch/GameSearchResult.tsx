import BottomBar from "@/components/common/BottomBar";
import Button from "@/components/common/Button";
import Card from "@/components/common/Card";
import { FlexBox } from "@/components/common/FlexBox";
import HeaderNavigation from "@/components/common/HeaderNavigation";
import SectionLine from "@/components/common/SectionLine";
import { useCallback } from "react";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const searchGameNameList = [
  { id: 1, name: "방탈출" },
  { id: 2, name: "할로윈" },
  { id: 3, name: "파티" },
  { id: 4, name: "커플 게임" },
  { id: 5, name: "빙고" },
  { id: 6, name: "전략 게임" },
  { id: 7, name: "파티 게임" },
];

const gameSearchResultList = [
  {
    id: 1,
    title: "등록한 게임이름",
    price: 3000,
    isLike: true,
    likeAccount: 78,
    person: "2명",

    address: "강남구 앞구정동",
    time: "2023-10-01",

    isNew: true,
    status: 1,
    tags: {
      tagTitle: "테라포밍 마스",
      tagId: 1,
      tagColor: "#FB4846",
      tagTextColor: "#FFFFFF",
    },
    name: "테라포밍 마스",
  },
  {
    id: 2,
    title: "등록한 게임이름",
    price: 3000,
    isLike: true,
    likeAccount: 78,
    person: "2명",

    address: "강남구 앞구정동",
    time: "2023-10-01",

    isNew: true,
    status: 1,
    tags: {
      tagTitle: "카탄",
      tagId: 2,
      tagColor: "#FB4846",
      tagTextColor: "#FFFFFF",
    },
    name: "카탄",
  },
  {
    id: 3,
    title: "등록한 게임이름",
    price: 3000,
    isLike: false,
    isNew: true,
    status: 1,
    tags: {},
    name: "티켓 투 라이드",
  },
  {
    id: 4,
    title: "등록한 게임이름",
    price: 3000,
    isLike: true,
    likeAccount: 78,
    person: "2명",

    address: "강남구 앞구정동",
    time: "2023-10-01",

    isNew: true,
    status: 1,
    tags: {},
    name: "팬데믹",
  },
  {
    id: 5,
    title: "등록한 게임이름",
    price: 3000,
    isLike: true,
    likeAccount: 78,
    person: "2명",

    address: "강남구 앞구정동",
    time: "2023-10-01",

    isNew: true,
    status: 1,
    tags: {},
    name: "스플렌더",
  },
  {
    id: 6,
    title: "등록한 게임이름",
    price: 3000,
    isLike: true,
    likeAccount: 78,
    person: "2명",

    address: "강남구 앞구정동",
    time: "2023-10-01",

    isNew: true,
    status: 1,
    tags: {},
    name: "아그리콜라",
  },
];

const SameGameList = [
  {
    id: 0,
    title: "판매자가 등록한 제목",
    name: "게임이름",
    image: "/images/gameSearch/game1.png",
  },
  {
    id: 1,
    title: "판매자가 등록한 제목",
    name: "게임이름",
    image: "/images/gameSearch/game1.png",
  },
  {
    id: 2,
    title: "판매자가 등록한 제목",
    name: "게임이름",
    image: "/images/gameSearch/game1.png",
  },
];

const GameSearchResult = () => {
  const navigate = useNavigate();

  const handleSelect = useCallback(
    (keyword: string) => {
      navigate(`/gameSearch?keyword=${encodeURIComponent(keyword)}`);
    },
    [navigate]
  );

  const handleShowMore = () => {};
  return (
    <div>
      {/* TODO: 검색바 별도 컴포넌트 구현 */}
      {/* <HeaderNavigation  /> */}
      <FlexBox gap={8}>
        <span style={{ color: "#FB4846", fontWeight: 600, fontSize: 14 }}>
          연관검색
        </span>

        {searchGameNameList.map((item) => (
          <div key={item.id} role="list">
            <button onClick={() => handleSelect(item.name)}>{item.name}</button>
          </div>
        ))}
      </FlexBox>
      <SectionLine />

      {/* Search Option Section */}
      <FlexBox gap={8}>
        <FlexBox gap={8}>
          {/* left start */}
          <FlexBox gap={10}>
            최신순
            <img src="/svgs/common/arrow_down.svg" alt="recent sort Icon" />
          </FlexBox>

          <FlexBox gap={10}>
            필터
            <img src="/svgs/common/filter.svg" alt="filter Icon" />
          </FlexBox>
        </FlexBox>
        {/* left end */}

        {/* right start */}
        <FlexBox gap={4}>
          <img src="/svgs/common/checkbox_off.svg" alt="filter Icon" />새 제품만
          보기
        </FlexBox>
        {/* right end */}
      </FlexBox>

      <SectionLine />

      {gameSearchResultList.map((game) => (
        <NavLink to={`/gameSearch/gameSearchResult/${game.id}`} key={game.id}>
          <div key={game.id}>{game.title}</div>
        </NavLink>
      ))}

      {/* {gameSearchResultList.map((game) => (
        <Card
          key={game.id}
          title={game.title}
          price={game.price}
          isLike={game.isLike}
          likeAccount={game.likeAccount}
          person={game.person}
          address={game.address}
          time={game.time}
          isNew={game.isNew}
          status={game.status}
          tags={game.tags}
          name={game.name}
        />
      ))} */}

      <BottomBar />

      <FlexBox justifyContent="space-between">
        {/* black500 */}
        <span style={{ color: "#302C2C", fontWeight: 700, fontSize: 20 }}>
          보드겟또와 비슷해요!
        </span>

        <button onClick={handleShowMore}>더보기</button>
      </FlexBox>

      <div>
        {SameGameList.map((sameGame) => (
          <div key={sameGame.id}>
            {/* <SameGameItem
              title={sameGame.title}
              name={sameGame.name}
              image={sameGame.image}
            /> */}
          </div>
        ))}
      </div>
    </div>
  );
};
export default GameSearchResult;
