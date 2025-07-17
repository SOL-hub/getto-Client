import Button from "@/components/common/Button";
import HeaderNavigation from "@/components/common/HeaderNavigation";
import Textarea from "@/components/common/Textarea";
import TextField from "@/components/common/TextField";
import React from "react";

const CustomerService: React.FC = () => {
  return (
    <>
      <HeaderNavigation title={""} />
      <h1>무엇을 도와드릴까요?</h1>

      <TextField
        label="이메일"
        placeholder="답변받을 이메일을 입력해주세
      요."
      />

      <TextField label="제목" placeholder="제목을 입력해주세요(30자이내)" />

      <Textarea label="문의내용" placeholder="문의 내용을 입력해주세요." />

      {/* TODO: fullWidth or fitContent */}
      <Button size="lg" status="primary" onClick={() => {}}>
        문의 하기
      </Button>
    </>
  );
};
