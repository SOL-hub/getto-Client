import { HelpTextProps } from "@/props/common";

export default interface ButtonProps extends Partial<HelpTextProps> {
  status?: string;
  bold?: "400" | "500" | "700";
  size?: "sm" | "md" | "lg";
  textColor?: string;
  bgColor?: string;
  isIcon?: boolean;
  isSticky?: boolean;
  isHelpText?: boolean;
  isHelpTextContent?: string;
  onClick: () => void;
  children: React.ReactNode;
}
