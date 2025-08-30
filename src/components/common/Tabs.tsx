import React from "react";
import styled, { css } from "styled-components";

type TabsProps = {
  activeKey: boolean; // true = 첫 번째 탭, false = 두 번째 탭
  onChange: (key: boolean) => void;
  firstLabel: string;
  secondLabel: string;
  firstContent: React.ReactNode;
  secondContent: React.ReactNode;
};

const Tabs: React.FC<TabsProps> = ({
  activeKey,
  onChange,
  firstLabel,
  secondLabel,
  firstContent,
  secondContent,
}) => {
  return (
    <>
      <TabBar>
        <TabButton
          $active={activeKey}
          type="button"
          onClick={() => onChange(true)}
        >
          {firstLabel}
        </TabButton>
        <TabButton
          $active={!activeKey}
          type="button"
          onClick={() => onChange(false)}
        >
          {secondLabel}
        </TabButton>
      </TabBar>

      <TabContent>{activeKey ? firstContent : secondContent}</TabContent>
    </>
  );
};

export default Tabs;

const TabBar = styled.div`
  display: flex;
  border-bottom: 1px solid #eee;
`;

const TabButton = styled.button<{ $active: boolean }>`
  flex: 1;
  padding: 12px 8px;
  cursor: pointer;
  background: ${({ $active }) => ($active ? "#fff" : "#f5f5f5")};
  font-weight: ${({ $active }) => ($active ? 700 : 500)};
  border-bottom: ${({ $active }) =>
    $active ? "2px solid #FB4846" : "2px solid transparent"};
  transition: background 0.2s, border-bottom 0.2s;

  border: none;

  &:focus {
    outline: none;
  }
`;

const TabContent = styled.div`
  margin-top: 16px;
`;
