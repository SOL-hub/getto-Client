// src/types/component/atoms/FlexBox.props.ts
export type CSSAlignItems =
  | "stretch"
  | "flex-start"
  | "center"
  | "flex-end"
  | "baseline";

export type CSSJustifyContent =
  | "flex-start"
  | "center"
  | "flex-end"
  | "space-between"
  | "space-around"
  | "space-evenly";

export type CSSPosition =
  | "static"
  | "relative"
  | "absolute"
  | "fixed"
  | "sticky";

export interface FlexShadow {
  value?: string;
  borderRadius?: number | string;
}

export interface FlexBoxProps {
  direction?: "row" | "column" | "row-reverse" | "column-reverse";
  alignItems?: CSSAlignItems;
  justifyContent?: CSSJustifyContent;
  gap?: number | string;
  position?: CSSPosition;
  margin?: string;
  padding?: string;
  bgColor?: string;
  borderColor?: string;
  cursor?: string;
  shadow?: FlexShadow;
  className?: string;
}
