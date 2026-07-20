import React from "react";
import { NextIntlClientProvider } from "next-intl";
import { ThemeProvider } from "next-themes";

import type { Preview } from "@storybook/nextjs-vite";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { NuqsAdapter } from "nuqs/adapters/next/app";

import { clientsLocales } from "../src/modules/clients/locales";
import { errorsLocales } from "../src/shared/errors/locales";
import { commonLocales } from "../src/shared/i18n/locales";
import {
  GlobalLoadingOverlay,
  GlobalLoadingProvider,
} from "../src/shared/loading";

import "../src/shared/theme/globals.css";

const STORYBOOK_LOCALE = "pt-BR" as const;

const messages = {
  common: commonLocales[STORYBOOK_LOCALE],
  errors: errorsLocales[STORYBOOK_LOCALE],
  clients: clientsLocales[STORYBOOK_LOCALE],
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
    ),
  ],
};

export default preview;
