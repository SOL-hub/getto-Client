import Button from "@/components/common/Button";
import { EmptyContentStateProps } from "@/props/common/atoms/EmptyContentState.props";
// import FlexBox from "@/styles/common/atoms/FlexBox.style";

const EmptyContentState: React.FC<EmptyContentStateProps> = ({
  isContent,
  innerText,
  content,
}) => {
  return (
    <>
      {/* TODO <FlexCenter> */}
      {/* <FlexBox direction="column" gap={16}> */}
      <div>
        <p>판매 중인 게임이 없습니다.</p>
        {isContent && content}
        <p>판매 게임을 등록해 보시겠어요?</p>
      </div>

      <Button onClick={() => {}}>{innerText}</Button>
      {/* </FlexBox> */}
    </>
  );
};

export default EmptyContentState;
