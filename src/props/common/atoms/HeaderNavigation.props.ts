import { HelpTextProps } from "@/props/common";

export default interface HeaderNavigationProps extends Partial<HelpTextProps> {
  title: string;
  isSkip?: boolean;
  isGoBack?: boolean;
  isClose?: boolean;
  isSearch?: boolean;
  onClick?: () => void;
}
