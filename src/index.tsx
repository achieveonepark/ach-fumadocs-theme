import type { ReactNode } from 'react';
import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { Logo } from './logo';

export { Logo };
export { i18n, i18nProvider } from './i18n';
export { Badge, mdxComponents } from './mdx';

export interface AchDocsOptions {
  /** 사이트(패키지) 표시 이름. 예: "LiteDB" */
  title: string;
  /** GitHub 저장소 URL. 우상단 GitHub 링크에 사용. */
  githubUrl?: string;
}

/**
 * 모든 Achieveone 문서 사이트가 공유하는 Fumadocs baseOptions.
 * nav 로고/타이틀, GitHub 링크 등 통일 요소를 제공한다.
 */
export function createBaseOptions(options: AchDocsOptions): BaseLayoutProps {
  return {
    nav: {
      title: (
        <>
          <Logo />
          <span style={{ fontWeight: 600 }}>{options.title}</span>
        </>
      ) as ReactNode,
      transparentMode: 'top',
    },
    githubUrl: options.githubUrl,
    // 언어 스위처 표시
    i18n: true,
  };
}

/** 정적 export 환경에서 검색 다이얼로그가 basePath 를 인식하도록 하는 옵션. */
export const staticSearchOptions = {
  type: 'static' as const,
};
