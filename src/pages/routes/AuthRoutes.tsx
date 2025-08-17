import { Navigate, Route, Routes } from "react-router-dom";
import Login from "@/pages/auth/login/index";
import SignUp from "../auth/SignUp";
import ProfileEdit from "../myPage/ProfileEdit";
import MyPage from "../myPage";

const AuthRoutes = () => {
  return (
    <Routes>
      {/* <Route path="*" element={<Navigate to="/" replace />}> */}
      <Route path="login">
        <Route index element={<Login />} />
      </Route>
      <Route path="signup" element={<SignUp />} />

      {/* <Route path="myPage"> */}
      <Route path="/mypage" element={<MyPage />} />

      <Route path="/mypage/profileEdit" element={<ProfileEdit />} />

      {/* <Route index element={<ProfileEdit />} /> */}
      {/* </Route> */}
      {/* </Route> */}
    </Routes>
  );
};

export default AuthRoutes;
