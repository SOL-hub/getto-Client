import Badge from "@/components/common/Badge";
import Tag from "@/components/common/Tag";
import ButtonProps from "@/props/common/atoms/Button.props";

const Button: React.FC<ButtonProps> = () => {
  const dataList = [
    {
      id: "0",
      title: "고전게임 체스",
      gameName: "체스",
      staus: "예약중",
      address: "서초구 양재동",
      createdAt: "16시간전",
    },
  ];
  return (
    <>Button</>
    // <div>
    //   <div>
    //     {/* 1 */}
    //     {/* TODO: atom 폴더 이동*/}
    //     <Badge staus={staus} />
    //     <GameImage />

    //     {/* TODO: atom 폴더 이동*/}
    //     <FlexBox justinContent="between">
    //       <span>{title}</span>
    //       <CloseButtonIcon />
    //     </FlexBox>

    //     {/* 2 */}
    //     <Tag label={gameName} />

    //     {/* 3 */}
    //     <FlexBox justinContent="between">
    //       <span>{price}원</span>

    //       {/* TODO: atom 폴더 이동*/}
    //       <div>
    //         <UserIcon />
    //         <span>{playerCount}</span>
    //       </div>
    //     </FlexBox>
    //   </div>
    //   <FlexBox justifyContent="space-between">
    //     <FlexBox gap="4">
    //       <LikeIcon />
    //       {likeCount}
    //     </FlexBox>
    //     <div>
    //       <span>{address}</span>
    //       <span>{createAt}</span>
    //     </div>
    //   </FlexBox>
    // </div>
  );
};

export default Button;
