import Button from "@/components/common/Button";

const CustomerCenter = () => {
  const customerHelpList = [
    {
      id: 1,
    },
  ];

  return (
    <>
      {/* <FlexBox> */}
      {/* left */}
      <section>
        <h2>무엇을 도와드릴까요?</h2>
        {/* {
          customerHelpList.map
          <QnAIcon />
        } */}
      </section>

      {/* right */}
      <section>
        <h2>고객센터 09:00 ~ 18:00</h2>
        <ul>
          <li>평일: 전체 문의 상담</li>
          <li>토요일, 공휴일: 오늘의집 직접배송 주문건 상담</li>
          <li>일요일: 휴무</li>
        </ul>
        <Button status="primary" onClick={() => {}}>
          1:1 카톡 상담하기
        </Button>
        {/* <FlexBox> */}
        <Button status="primary" onClick={() => {}}>
          이메일 문의하기
        </Button>
        <Button status="primary" onClick={() => {}}>
          이메일 주소 복사하기
        </Button>
        {/* </FlexBox> */}
      </section>
      {/* </FlexBox> */}

      {/* center (main content) */}
      <div></div>
    </>
  );
};

export default CustomerCenter;
