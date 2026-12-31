# logo-cloud-inline

Dark Linear-style 2-line infinite auto-scrolling horizontal **Logo Cloud Inline** organism built for the [Boodoo Component Registry](https://boodooframework.com/registry/) using native Boodoo components, `var(--boodoo-*)` tokens, and `haticons`.

## Installation

```bash
npx create-boodoo add logo-cloud-inline
npx create-boodoo add logo-cloud-inline --stack react
npx create-boodoo add logo-cloud-inline --stack vue
npx create-boodoo add logo-cloud-inline --stack react-native
```

## Included Stacks

- `html/logo-cloud-inline.html` + `html/logo-cloud-inline.css` — Complete HTML document with Boodoo CDN links, slow opposite-direction CSS marquee with pause-on-hover and reduced-motion support, and `haticons`
- `js/logo-cloud-inline.js` — Zero-dependency script dispatching `boodoo:logo-inline-click`
- `react/LogoCloudInline.tsx` — Typed React component
- `vue/LogoCloudInline.vue` — Vue 3 `<script setup lang="ts">` component
- `react-native/LogoCloudInline.tsx` — React Native component using `StyleSheet.create`
- `preview/index.html` — Standalone live preview
