import { NavLink } from "react-router-dom";
import styled from "styled-components";
import { FlexBox } from "./FlexBox";
import { useTranslation } from "react-i18next";

type NavItem = {
  to: string;
  label: string;
  icon: string;
};

const StyledBarContainer = styled(FlexBox)`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  height: 64px;
  z-index: 10;
`;

const Item = styled(NavLink)`
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  color: #c4c4c4;

  &:hover {
    color: #fb4846;
  }

  &.active {
    color: #fb4846;
  }
`;

const Icon = styled.span<{ src: string }>`
  width: 24px;
  height: 24px;
  background-color: currentColor;
  mask: url(${(p) => p.src}) no-repeat center / contain;
  -webkit-mask: url(${(p) => p.src}) no-repeat center / contain;
`;

const Label = styled.span`
  font-size: 14px;
  font-weight: 400;
`;

const BottomBar = () => {
  const { t } = useTranslation();

  const NAV_ITEMS: NavItem[] = [
    {
      to: "/gameSearch",
      label: t("home.search"),
      icon: "/svgs/bottomBar/search.svg",
    },
    {
      to: "/gameSale",
      label: t("home.gameSales"),
      icon: "/svgs/bottomBar/plus.svg",
    },
    {
      to: "/auth/login",
      label: t("home.myPage"),
      icon: "/svgs/bottomBar/user.svg",
    },
  ];

  return (
    <StyledBarContainer justifyContent="space-around">
      {NAV_ITEMS.map((it) => (
        <Item
          key={it.to}
          to={it.to}
          className={({ isActive }) => (isActive ? "active" : undefined)}
        >
          <Icon src={it.icon} />
          <Label>{it.label}</Label>
        </Item>
      ))}
    </StyledBarContainer>
  );
};

export default BottomBar;
