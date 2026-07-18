import React from "react";
import { SessionProvider } from "next-auth/react";
import { NextIntlClientProvider } from "next-intl";

import type { Preview } from "@storybook/nextjs-vite";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { NuqsAdapter } from "nuqs/adapters/next/app";

import { homeLocales } from "../src/modules/home/locales";
import { productsLocales } from "../src/modules/products/locales";
import { errorsLocales } from "../src/shared/errors/locales";
import { commonLocales } from "../src/shared/i18n/locales";
import {
  GlobalLoadingOverlay,
  GlobalLoadingProvider,
} from "../src/shared/loading";
import { ThemeProvider } from "../src/shared/theme";

import "../src/shared/theme/globals.css";

const STORYBOOK_LOCALE = "pt-BR" as const;

const messages = {
  common: commonLocales[STORYBOOK_LOCALE],
  errors: errorsLocales[STORYBOOK_LOCALE],
  home: homeLocales[STORYBOOK_LOCALE],
  products: productsLocales[STORYBOOK_LOCALE],
};

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: false, refetchOnWindowFocus: false },
    mutations: { retry: false },
  },
});

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: { test: "todo" },
    nextjs: {
      appDirectory: true,
    },
  },
  decorators: [
    (Story) => (
      <SessionProvider session={null}>
        <QueryClientProvider client={queryClient}>
          <NextIntlClientProvider
            locale={STORYBOOK_LOCALE}
            messages={messages}
            timeZone="America/Sao_Paulo"
          >
            <GlobalLoadingProvider>
              <GlobalLoadingOverlay />
              <NuqsAdapter>
                <ThemeProvider>
                  <div className="light bg-background text-foreground min-h-screen">
                    <Story />
                  </div>
                </ThemeProvider>
              </NuqsAdapter>
            </GlobalLoadingProvider>
          </NextIntlClientProvider>
        </QueryClientProvider>
      </SessionProvider>
    ),
  ],
};

export default preview;
