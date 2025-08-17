import { Route, Routes } from "react-router-dom";
import Home from "../Home";
import AuthRoutes from "./AuthRoutes";
import GameSearch from "../gameSearch";
import GameSale from "../GameSale";
import RepresentCategoryDescription from "../gameCategorySearch/RepresentCategoryDescription";
import GameCategorySearch from "../gameCategorySearch";
import GameDetail from "../gameSearch/GameDetail";
import MySalesGames from "../myGameActive/MySalesGames";
import MyInterestGames from "../myGameActive/MyInterestGames";
import GameSearchResult from "../gameSearch/GameSearchResult";

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/gameSearch" element={<GameSearch />} />
      <Route
        path="/gameSearch/gameSearchResult"
        element={<GameSearchResult />}
      />
      <Route path="/gameSearch/gameSearchResult/:id" element={<GameDetail />} />
      <Route path="/gameCategorySearch" element={<GameCategorySearch />} />
      <Route
        path="/gameCategorySearch/RepresentCategoryDescription"
        element={<RepresentCategoryDescription />}
      />
      <Route path="/myGameActive/mySalesGames" element={<MySalesGames />} />
      <Route
        path="/myGameActive/MyInterestGames"
        element={<MyInterestGames />}
      />

      <Route path="/gameSale" element={<GameSale />} />
      {/* auth */}
      <Route path="/auth/*" element={<AuthRoutes />} />
    </Routes>
  );
};

export default AppRoutes;
