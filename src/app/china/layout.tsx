import type { ReactNode } from "react";

export default function ChinaLayout({ children }: { children: ReactNode }) {
  return <div lang="zh-CN">{children}</div>;
}
