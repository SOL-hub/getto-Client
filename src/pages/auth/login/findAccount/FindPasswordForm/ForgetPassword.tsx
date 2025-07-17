import Button from "@/components/common/Button";
import HeaderNavigation from "@/components/common/HeaderNavigation";
import TextField from "@/components/common/TextField";
import React from "react";

const ForgetPassword: React.FC = () => {
  return (
    <>
      <HeaderNavigation title="비밀번호 찾기" />
      <h1>찾을 방법을 선택해주세요.</h1>
      <TextField
        label="비밀번호를 찾으려는 아이디"
        placeholder="아이디를 입력해주세요."
      />

      <Button status="primary" size="lg" onClick={() => {}}>
        비밀번호 찾기
      </Button>
    </>
  );
};
export default ForgetPassword;
