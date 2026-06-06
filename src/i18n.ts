import { defineI18n } from 'fumadocs-core/i18n';
import { defineI18nUI } from 'fumadocs-ui/i18n';

// 모든 Achieveone 문서 사이트가 공유하는 언어 설정.
// 정적 export(GitHub Pages)에는 미들웨어가 없으므로 기본 로케일도 URL prefix 를 유지한다.
// (hideLocale: 'never' → /ko, /en, /ja, /zh. 루트 '/' 는 기본 로케일로 리다이렉트)
export const i18n = defineI18n({
  defaultLanguage: 'ko',
  languages: ['ko', 'en', 'ja', 'zh'],
  hideLocale: 'never',
});

// 언어 스위처 라벨 + 기본 로케일(ko) UI 문구. en/ja/zh 는 번역 전이라 기본(영문) UI 로 폴백된다.
export const { provider: i18nProvider } = defineI18nUI(i18n, {
  translations: {
    ko: {
      displayName: '한국어',
      search: '검색',
      searchNoResult: '결과 없음',
      toc: '목차',
      lastUpdate: '마지막 수정',
      chooseLanguage: '언어 선택',
      nextPage: '다음',
      previousPage: '이전',
      chooseTheme: '테마',
      editOnGithub: 'GitHub에서 편집',
    },
    en: { displayName: 'English' },
    ja: { displayName: '日本語' },
    zh: { displayName: '中文' },
  },
});
