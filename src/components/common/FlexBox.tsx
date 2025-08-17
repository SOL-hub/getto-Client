// src/components/atoms/FlexBox.tsx
import styled from "@emotion/styled";
import isPropValid from "@emotion/is-prop-valid";
import { FlexBoxProps } from "@/props/common/atoms/FlexBox.props";

export const FlexBox = styled("div", {
  // 유효한 DOM 속성만 전달되도록
  shouldForwardProp: (prop) => isPropValid(prop),
})<FlexBoxProps>(
  ({
    direction = "row",
    alignItems = "center",
    justifyContent = "center",
    gap = 0,
    position = "static",
    margin,
    padding,
  }) => ({
    display: "flex",
    flexDirection: direction,
    alignItems,
    justifyContent,
    gap: typeof gap === "number" ? `${gap}px` : gap || 0,
    position,
    margin: margin ?? 0,
    padding: padding ?? 0,
  })
);
