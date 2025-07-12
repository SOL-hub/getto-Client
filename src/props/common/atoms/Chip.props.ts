export interface ChipProps {
  children: React.ReactNode;
  color?: string;
  size?: "sm" | "md";
  isOutline?: boolean;
  onClick: () => void;
}
