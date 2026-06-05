# ach-fumadocs-theme

Achieveone Unity 패키지 문서 사이트들이 **공유하는 Fumadocs + Next.js 테마**.
각 패키지 저장소의 `docs~/` 문서 사이트가 git 의존성으로 이 패키지를 가져와 동일한 디자인을 유지한다.

```jsonc
// 각 docs 사이트의 package.json
"dependencies": {
  "ach-fumadocs-theme": "github:achieveonepark/ach-fumadocs-theme"
}
```

## 제공하는 것

| export | 내용 |
| --- | --- |
| `ach-fumadocs-theme` | `createBaseOptions()`, `Logo`, `staticSearchOptions` |
| `ach-fumadocs-theme/theme.css` | 색상(블루/미드나잇)·타이포그래피 공통 CSS |
| `ach-fumadocs-theme/next` | `achNextConfig()` — GitHub Pages 정적 export 설정 |

## 소비 측 사용 예

```ts
// app/layout.config.tsx
import { createBaseOptions } from 'ach-fumadocs-theme';
export const baseOptions = createBaseOptions({
  title: 'LiteDB',
  githubUrl: 'https://github.com/achieveonepark/lite-db',
});
```

```css
/* app/global.css */
@import 'tailwindcss';
@import 'fumadocs-ui/css/neutral.css';
@import 'fumadocs-ui/css/preset.css';
@import 'ach-fumadocs-theme/theme.css';
```

```js
// next.config.mjs
import { createMDX } from 'fumadocs-mdx/next';
import { achNextConfig } from 'ach-fumadocs-theme/next';
const withMDX = createMDX();
export default withMDX(achNextConfig({ repo: 'lite-db' }));
```

테마를 한 곳에서 고치면 모든 문서 사이트가 다음 빌드에서 반영한다.
