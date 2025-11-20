import BottomBar from "@/components/common/BottomBar";
import { FlexBox } from "@/components/common/FlexBox";
import { useLanguage } from "@/contexts/LanguageProvider";
import Button from "@/styles/components/atoms/Button";
import { useTranslation } from "react-i18next";

export const Home = () => {
  const { t } = useTranslation();
  const { language, changeLanguage } = useLanguage();

  const handleChangeLanguage = () => {
    const nextLang = language === "ko" ? "ja" : "ko";
    changeLanguage(nextLang);
  };

  return (
    <>
      <Button onClick={handleChangeLanguage}>
        {language === "ko" ? "일본어" : "한국어"}
      </Button>

      <FlexBox direction="column" gap={16}>
        <img src="/images/main/main_logo.png" alt="main logo image" />
        <p style={{ color: "#FF3E3E", fontWeight: "bold", fontSize: 32 }}>
          {t("common.boardGetto")}
        </p>
        <p style={{ color: "#FF3E3E" }}>{t("home.boardGameMarket")}</p>
      </FlexBox>

      <BottomBar />
    </>
  );
};

export default Home;
