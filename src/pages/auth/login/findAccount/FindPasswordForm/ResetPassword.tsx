import Button from "@/components/common/Button";
import HeaderNavigation from "@/components/common/HeaderNavigation";
import TextField from "@/components/common/TextField";
import React from "react";

const ResetPassword: React.FC = () => {
  return (
    <>
      <HeaderNavigation title="비밀번호 재설정" />
      <h1>새로운 비밀번호를 입력해주세요.</h1>
      <p>아이디:</p>
      <TextField placeholder="새 비밀번호" />
      <TextField placeholder="새 비밀번호 확인" />

      <Button status="primary" size="lg" onClick={() => {}}>
        비밀번호 재설정하기
      </Button>
    </>
  );
};
export default ResetPassword;
