import Button from "@/components/common/Button";
import HeaderNavigation from "@/components/common/HeaderNavigation";
import Textarea from "@/components/common/Textarea";
import TextField from "@/components/common/TextField";
import React from "react";

const EmailContacts: React.FC = () => {
  return (
    <>
      <HeaderNavigation title="이메일 문의하기" />
      <h1>이메일 문의하기</h1>

      {/* <DropDown
        label="문의 유형"
        options={[
          "회원정보 문의",
          "쿠폰/포인트 문의",
          "시스템 오류 제보",
          "서비스 개선 제안",
          "기타",
        ]}
      /> */}

      <TextField label="이름" placeholder="이름" />

      <TextField label="제목" placeholder="제목을 입력해주세요(30자이내)" />

      <Textarea label="문의내용" placeholder="문의 내용을 입력해주세요." />

      {/* TODO: fullWidth or fitContent */}
      <Button size="lg" onClick={() => {}}>
        문의 하기
      </Button>
    </>
  );
};

export default EmailContacts;
