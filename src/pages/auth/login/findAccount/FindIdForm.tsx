import React from "react";

const FindIdForm: React.FC = () => {
  return (
    <>
      {/* 휴대전화 */}
      <label>
        <input type="radio" name="findOption" defaultChecked /> 휴대전화
      </label>
      <input type="text" placeholder="이름" />
      <input type="text" placeholder="휴대전화 번호(-없이 숫자만 입력)" />
      <button>인증요청</button>
      {/* 이메일 */}
      <label>
        <input type="radio" name="findOption" defaultChecked /> 이메일
      </label>
      <input type="text" placeholder="이름" />
      <button>인증요청</button>
      {/* 본인인증 */}
      본인 명의 휴대폰으로 찾는 방법입니다.(본인인증을 완료한 아이디만 가능)
      <button>아이디 찾기</button>
      {/* label="휴대전화" label="이메일" label="본인인증" */}
    </>
  );
};
export default FindIdForm;
