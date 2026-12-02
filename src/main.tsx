import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { getRouter } from "./router";
import { getLanguageFromPathname } from "./services/localeUrl";
import { ensureLocaleLoaded } from "./services/localeBundles/loader";
import "./styles.css";

async function bootstrap() {
  const initialLang = getLanguageFromPathname(window.location.pathname);
  await ensureLocaleLoaded(initialLang);

  const router = getRouter();
  const rootElement = document.getElementById("root");
  if (rootElement) {
    ReactDOM.createRoot(rootElement).render(
      <React.StrictMode>
        <RouterProvider router={router} />
      </React.StrictMode>
    );
  }
}

void bootstrap();
