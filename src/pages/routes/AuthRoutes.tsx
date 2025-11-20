import { Navigate, Route, Routes } from "react-router-dom";
import Login from "@/pages/auth/login/index";
import SignUp from "../auth/SignUp";
import ProfileEdit from "../myPage/ProfileEdit";
import MyPage from "../myPage";
import FindAccount from "../auth/login/findAccount";
import { LocalLogin } from "../auth/login/localLogin";

const AuthRoutes = () => {
  return (
    <Routes>
      {/* <Route path="*" element={<Navigate to="/" replace />}> */}
      <Route path="login">
        <Route index element={<Login />} />
      </Route>

      <Route path="findAccount/*" element={<FindAccount />} />

      <Route path="signup" element={<SignUp />} />

      {/* <Route path="myPage"> */}
      <Route path="/mypage" element={<MyPage />} />

      <Route path="/mypage/profileEdit" element={<ProfileEdit />} />

      <Route path="/login/localLogin" element={<LocalLogin />} />

      <Route path="/" element={<Navigate to="/auth/login" replace />} />

      {/* <Route index element={<ProfileEdit />} /> */}
      {/* </Route> */}
      {/* </Route> */}
    </Routes>
  );
};

export default AuthRoutes;
