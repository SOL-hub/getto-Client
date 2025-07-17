import Button from "@/components/common/Button";
import HeaderNavigation from "@/components/common/HeaderNavigation";

const SearchFilter = () => {
  const productStatusList = [
    { id: 1, name: "새제품" },
    { id: 2, name: "사용감 있음" },
    { id: 3, name: "중고" },
    { id: 4, name: "파손" },
  ];

  const sellerPolicy = [
    {
      negotiable: false, // 거래 협의 가능
      directDeal: true, // 직거래 가능
      delivery: true, // 택배 가능
    },
    {
      negotiable: false, // 거래 협의 가능
      directDeal: true, // 직거래 가능
      delivery: true, // 택배 가능
    },
  ];

  return (
    <div>
      <HeaderNavigation title="검색 필터" isClose />

      {/* 1 */}
      <h1>제품 상태</h1>
      {/* {productStatusList.map((status) => (
        // <Checkbox key={status.id} label={status.name} />
      ))} */}

      {/* 2 */}
      <h1>판매자 정책</h1>
      {sellerPolicy.map((policy, index) => (
        <div key={index}>
          {/* <Checkbox label="거래 협의 가능" checked={policy.negotiable} />
          <Checkbox label="직거래 가능" checked={policy.directDeal} />
          <Checkbox label="택배 가능" checked={policy.delivery} /> */}
        </div>
      ))}

      {/* 3 */}
      <h1>난이도</h1>
      {/* 3 */}
      <h1>가격</h1>

      <div>
        <Button size="lg" onClick={() => {}}>
          초기화
        </Button>
        <Button size="lg" status="primary" onClick={() => {}}>
          필터 적용하기
        </Button>
      </div>
    </div>
  );
};
export default SearchFilter;
