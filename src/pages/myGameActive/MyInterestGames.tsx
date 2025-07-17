import Button from "@/components/common/Button";
import Card from "@/components/common/Card";
import SectionLine from "@/components/common/SectionLine";

const MyInterestGames = () => {
  const statusList = [
    { id: 0, title: "판매중", value: "onSale" },
    { id: 1, title: "판매 완료", value: "soldOut" },
    { id: 2, title: "비공개", value: "private" },
    { id: 3, title: "임시저장", value: "draft" },
  ];

  return (
    <>
      <div>
        <Card />

        <SectionLine />
      </div>
      <Button
        isSticky
        isHelpText
        isHelpTextContent="본인인증을 하면 카카오톡 알림을 받을 수 있어요!"
        onClick={() => {}}
      >
        본인인증 하러가기
      </Button>
    </>
  );
};

export default MyInterestGames;
