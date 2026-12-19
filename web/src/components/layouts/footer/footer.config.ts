import { EXTERNAL_LINKS } from "@/config/external-links";
import { routes } from "@/lib/routes";

export type FooterLink = { label: string; href: string; external?: boolean };
export type FooterPolicyLink = {
  label: string;
  href: string;
  external?: boolean;
  file?: boolean;
};

export const primaryLinks: FooterLink[] = [
  { label: "TOP", href: routes.home() },
  { label: "議案一覧", href: routes.billsList() },
  {
    label: "誤りの報告（GitHub Issues・外部リンク）",
    href: EXTERNAL_LINKS.REPORT,
    external: true,
  },
];

export const policyLinks: FooterPolicyLink[] = [
  { label: "利用規約", href: routes.terms() },
  { label: "プライバシーポリシー", href: routes.privacy() },
  { label: "開発者向け", href: routes.developers() },
  {
    label: "ソースコード（GitHub・外部リンク）",
    href: EXTERNAL_LINKS.GITHUB_REPO,
    external: true,
  },
];
