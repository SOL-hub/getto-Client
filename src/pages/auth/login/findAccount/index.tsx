import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import HeaderNavigation from "@/components/common/HeaderNavigation";
import Tabs from "@/components/common/Tabs";
import FindIdForm from "./FindIdForm";
import FindPasswordForm from "./FindPasswordForm";

const FindAccount: React.FC = () => {
  const { tab } = useParams<{ tab: "findId" | "findPassword" }>();
  const [isFindId, setIsFindId] = useState(true);

  useEffect(() => {
    if (tab === "findPassword") {
      setIsFindId(false);
    } else {
      setIsFindId(true);
    }
  }, [tab]);

  return (
    <>
      <HeaderNavigation title={isFindId ? "아이디 찾기" : "비밀번호 찾기"} />
      <div style={{ maxWidth: 420, margin: "0 auto", padding: 16 }}>
        <Tabs
          activeKey={isFindId}
          onChange={setIsFindId}
          firstLabel="아이디 찾기"
          secondLabel="비밀번호 찾기"
          firstContent={<FindIdForm />}
          secondContent={<FindPasswordForm />}
        />
      </div>
    </>
  );
};

export default FindAccount;
