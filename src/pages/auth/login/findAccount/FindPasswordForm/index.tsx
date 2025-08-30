import Button from "@/components/common/Button";
import TextField from "@/components/common/TextField";
import React from "react";

const FindPasswordForm: React.FC = () => {
  return (
    <>
      <p>비밀번호를 찾으려는 아이디</p>

      <TextField
        label="비밀번호를 찾으려는 아이디"
        placeholder="아이디를 입력해주세요."
      />

      <Button status="primary" size="lg" onClick={() => {}}>
        다음
      </Button>
    </>
  );
};
export default FindPasswordForm;
