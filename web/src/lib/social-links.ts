export interface SocialLink {
  name: string;
  url: string;
  iconPath: string;
  hasBorder: boolean;
}

// みらい議会＠熊谷市（非公式運営）では本家のSNSリンクを表示しない。
export const SOCIAL_LINKS: Record<string, SocialLink> = {};

export const getSocialLinksArray = (): Array<SocialLink & { key: string }> =>
  Object.entries(SOCIAL_LINKS).map(([key, link]) => ({
    ...link,
    key,
  }));
