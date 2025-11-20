import { FlexBox } from "@/components/common/FlexBox";
import HeaderNavigation from "@/components/common/HeaderNavigation";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    // navigate("/auth/signUp");
    navigate("signUp");
  };

  const handleLocalLogin = () => {
    navigate("/auth/login/localLogin");
  };

  const handleFindId = () => {
    navigate("/auth/findAccount/findId");
  };

  const handleFindPassword = () => {
    navigate("/auth/findAccount?tab=findId");
  };

  return (
    <div>
      <FlexBox direction="column">
        <HeaderNavigation title="로그인하기" isClose />
        <p>간편하게 로그인하고 보드겟또를 이용해보세요!</p>
        <button onClick={handleLogin}>카카오톡으로 로그인</button>
        <button onClick={handleLogin}>네이버로 로그인</button>
        <button onClick={handleLogin}>구글로 로그인</button>
        <button onClick={handleLocalLogin}>일반 계정으로 로그인</button>
        <img src="/images/login_bottom.png" alt="main logo image" />
      </FlexBox>

      <div>
        <input type="checkbox" /> 자동 로그인
        <button onClick={handleFindId}>아이디 찾기</button>
        <button onClick={handleFindPassword}>비밀번호 찾기</button>
      </div>
    </div>
  );
};

export default Login;
