import { createRoot } from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import GlobalStyle from "./styles/GlobalStyle";
import "./locales/i18n";
import { LanguageProvider } from "./contexts/LanguageProvider";

const container = document.getElementById("root");
const root = createRoot(container!);
root.render(
  <BrowserRouter>
    <LanguageProvider>
      <GlobalStyle />
      <App />
    </LanguageProvider>
  </BrowserRouter>
);
