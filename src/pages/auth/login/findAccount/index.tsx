import React, { useState } from "react";
import FindIdForm from "./FindIdForm";

type FindAccountTabsProps ={
  findId: boolean;
  findPassword: boolean;
}

const FindAccount: React.FC = () => {
  const [activeTabs, setActiveTabs] = useState<FindAccountTabsProps>({
    findId: true,
    findPassword: false,
  });

  const tabs = [{ currentTab: "아이디 찾기" value: 'findId' }, { currentTab: "비밀번호 찾기" value: 'findPassword' }];

  const handleTabChange = () => {};
  return (
    <>
    <HeaderNavigation />
      <Tabs tabs={tabs} activeTab={activeTabs}>
      <FindIdForm />
      <FindPasswordForm />
      </Tabs>
    </>
  );
};

export default FindAccount;
