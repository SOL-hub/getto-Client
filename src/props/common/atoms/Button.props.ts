export default interface ButtonProps {
  status?: string;
  bold?: "400" | "500" | "700";
  size?: "sm" | "md" | "lg";
  textColor?: string;
  bgColor?: string;
  isIcon?: boolean;
  isSticky?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}
