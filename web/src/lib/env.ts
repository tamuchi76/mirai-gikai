/**
 * 環境変数の設定
 * アプリケーション全体で使用する環境変数を一元管理
 */

// みらい議会＠熊谷市では Supabase は使わず、Neon（DATABASE_URL）または
// 同梱JSONで動作する。旧本家機能向けの Supabase 環境変数は任意。

const chatDailyUserCostLimitUsdRaw =
  process.env.CHAT_DAILY_USER_COST_LIMIT_USD ||
  process.env.CHAT_DAILY_COST_LIMIT_USD ||
  "0.5";

const chatDailyUserCostLimitUsd = Number(chatDailyUserCostLimitUsdRaw);

if (Number.isNaN(chatDailyUserCostLimitUsd) || chatDailyUserCostLimitUsd <= 0) {
  throw new Error(
    "環境変数 CHAT_DAILY_USER_COST_LIMIT_USD は正の数値で指定してください"
  );
}

const chatDailyTotalCostLimitUsdRaw =
  process.env.CHAT_DAILY_TOTAL_COST_LIMIT_USD || "50";

const chatDailyTotalCostLimitUsd = Number(chatDailyTotalCostLimitUsdRaw);

if (
  Number.isNaN(chatDailyTotalCostLimitUsd) ||
  chatDailyTotalCostLimitUsd <= 0
) {
  throw new Error(
    "環境変数 CHAT_DAILY_TOTAL_COST_LIMIT_USD は正の数値で指定してください"
  );
}

const chatMonthlyTotalCostLimitUsdRaw =
  process.env.CHAT_MONTHLY_TOTAL_COST_LIMIT_USD || "1000";

const chatMonthlyTotalCostLimitUsd = Number(chatMonthlyTotalCostLimitUsdRaw);

if (
  Number.isNaN(chatMonthlyTotalCostLimitUsd) ||
  chatMonthlyTotalCostLimitUsd <= 0
) {
  throw new Error(
    "環境変数 CHAT_MONTHLY_TOTAL_COST_LIMIT_USD は正の数値で指定してください"
  );
}

export const env = {
  webUrl: process.env.NEXT_PUBLIC_WEB_URL || "http://localhost:3000",
  adminUrl: process.env.ADMIN_URL || "http://localhost:3001",
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  supabasePublishableKey: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "",
  databaseUrl: process.env.DATABASE_URL,
  revalidateSecret: process.env.REVALIDATE_SECRET,
  articleReportSlackWebhookUrl: process.env.ARTICLE_REPORT_SLACK_WEBHOOK_URL,
  analytics: {
    gaTrackingId: process.env.NEXT_PUBLIC_GA_TRACKING_ID,
  },
  langfuse: {
    publicKey: process.env.LANGFUSE_PUBLIC_KEY,
    secretKey: process.env.LANGFUSE_SECRET_KEY,
    baseUrl: process.env.LANGFUSE_BASE_URL || "https://cloud.langfuse.com",
    promptLabel: process.env.LANGFUSE_PROMPT_LABEL || "production",
  },
  chat: {
    dailyUserCostLimitUsd: chatDailyUserCostLimitUsd,
    dailyTotalCostLimitUsd: chatDailyTotalCostLimitUsd,
    monthlyTotalCostLimitUsd: chatMonthlyTotalCostLimitUsd,
  },
} as const;

// 型定義
export type Env = typeof env;
