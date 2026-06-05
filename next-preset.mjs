// @ts-check
// Achieveone 문서 사이트 공통 Next.js 설정 (GitHub Pages 정적 export).
// 소비 측 next.config.mjs 에서 createMDX 로 감싸 사용한다.

/**
 * @param {{ repo: string, basePath?: string }} options
 *   repo      - GitHub 저장소 이름. 기본 basePath = `/${repo}` (project pages 경로).
 *   basePath  - 직접 지정하고 싶을 때. 빈 문자열이면 루트 배포.
 * @returns {import('next').NextConfig}
 */
export function achNextConfig({ repo, basePath }) {
  const resolvedBasePath = basePath ?? `/${repo}`;

  return {
    output: 'export',
    basePath: resolvedBasePath || undefined,
    trailingSlash: true,
    reactStrictMode: true,
    images: { unoptimized: true },
    // 공통 테마 패키지는 소스(tsx)를 그대로 배포하므로 트랜스파일 대상에 포함.
    transpilePackages: ['ach-fumadocs-theme'],
    env: {
      NEXT_PUBLIC_BASE_PATH: resolvedBasePath,
    },
  };
}
