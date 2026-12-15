/**
 * Rosé Pine (Dawn + Moon) for the DSH Web GUI.
 *
 * The Web UI resolves every color through the `--dsw-*` custom properties that
 * `@deepseek-ai/dsh-client-ui-theme` declares on `body` (light) and
 * `body[data-ds-dark-theme]` (dark). This module appends one owned stylesheet
 * that remaps those properties to the Rosé Pine palettes Ghostty uses:
 * Rosé Pine Dawn while the app is light, Rosé Pine Moon while it is dark.
 *
 * The app's light/dark/system preference keeps working — it selects `body` vs
 * `body[data-ds-dark-theme]`, and each scope carries its own palette. Disabling
 * the plugin removes the stylesheet and the stock palettes return.
 */

/** Stylesheet identity used for the data attributes and duplicate removal. */
const STYLE_ID = '@local/dsh-theme-rose-pine-moon/palette.css'

/**
 * Rosé Pine Dawn — the light palette.
 * https://rosepinetheme.com/palette
 */
const DAWN = {
  mode: 'light',
  base: '#faf4ed',
  surface: '#fffaf3',
  overlay: '#f2e9e1',
  highlightMed: '#dfdad9',
  highlightHigh: '#cecacd',
  muted: '#9893a5',
  subtle: '#797593',
  text: '#575279',
  love: '#b4637a',
  gold: '#ea9d34',
  rose: '#d7827e',
  pine: '#286983',
  foam: '#56949f',
  iris: '#907aa9',
}

/** Rosé Pine Moon — the dark palette. */
const MOON = {
  mode: 'dark',
  base: '#232136',
  surface: '#2a273f',
  overlay: '#393552',
  highlightMed: '#44415a',
  highlightHigh: '#56526e',
  muted: '#6e6a86',
  subtle: '#908caa',
  text: '#e0def4',
  love: '#eb6f92',
  gold: '#f6c177',
  rose: '#ea9a97',
  pine: '#3e8fb0',
  foam: '#9ccfd8',
  iris: '#c4a7e7',
}

/** One palette's CSS value for every remapped token. */
function palette(p) {
  return {
    /* ---- surfaces ---- */
    '--dsw-alias-bg-base': p.base,
    '--dsw-alias-bg-layer-1': p.surface,
    '--dsw-alias-bg-layer-2': p.surface,
    '--dsw-alias-bg-layer-3': p.overlay,
    // Undeclared by the stock sheets but read by the sidebar terminal's
    // status row and error panel; defining it keeps those on the palette.
    '--dsw-alias-bg-l2': p.overlay,
    '--dsw-alias-bg-overlay': p.overlay,
    '--dsw-alias-bg-module-platform': p.surface,
    '--dsw-alias-bg-multi-select': p.overlay,
    '--dsw-alias-bg-document-preview': p.base,
    '--dsw-alias-bg-document-selection': `color-mix(in srgb, ${p.iris} 35%, transparent)`,
    '--dsw-alias-bg-skeleton': `color-mix(in srgb, ${p.text} 8%, transparent)`,
    '--dsw-alias-bg-mask-drop': `color-mix(in srgb, ${p.base} 70%, transparent)`,

    /* ---- borders ---- */
    '--dsw-alias-border-l1': `color-mix(in srgb, ${p.muted} 28%, transparent)`,
    '--dsw-alias-border-l2': `color-mix(in srgb, ${p.muted} 45%, transparent)`,
    '--dsw-alias-border-l2-darkmode-thin': `color-mix(in srgb, ${p.muted} 28%, transparent)`,
    '--dsw-alias-border-l3': p.overlay,
    '--dsw-alias-border-l4': p.highlightMed,
    '--dsw-alias-border-selected': p.iris,

    /* ---- labels ---- */
    '--dsw-alias-label-primary': p.text,
    '--dsw-alias-label-secondary': p.subtle,
    '--dsw-alias-label-tertiary': p.muted,
    '--dsw-alias-label-caption': p.muted,
    '--dsw-alias-label-dimmed': p.highlightHigh,
    '--dsw-alias-label-primary-dimmed': p.subtle,
    '--dsw-alias-label-primary-foreground': p.base,
    '--dsw-alias-label-on-color': p.base,
    '--dsw-alias-label-primary-inverted': p.base,
    '--dsw-alias-label-shimmer': `color-mix(in srgb, ${p.text} 45%, transparent)`,
    '--dsw-alias-label-document-preview': p.subtle,
    '--dsw-alias-label-deep-diving': p.foam,
    '--dsw-alias-label-deep-diving-shimmer': `color-mix(in srgb, ${p.foam} 45%, ${p.surface})`,

    /* ---- brand and buttons ---- */
    '--dsw-alias-brand-primary': p.iris,
    '--dsw-alias-brand-primary-invert': p.iris,
    '--dsw-alias-brand-text': p.text,
    '--dsw-alias-brand-primary-new-colorprimary-new-color': p.love,
    '--dsw-alias-border-inverted': `color-mix(in srgb, ${p.text} 6%, transparent)`,
    '--dsw-alias-border-inverted2': `color-mix(in srgb, ${p.text} 8%, transparent)`,
    '--dsw-alias-button-primary-fill': p.iris,
    '--dsw-alias-button-primary-hover': p.subtle,
    '--dsw-alias-button-primary-dimmed': p.overlay,
    '--dsw-alias-button-contrast-fill': p.text,
    '--dsw-alias-button-elevated-fill': p.surface,
    '--dsw-alias-button-floating-fill': p.overlay,
    '--dsw-alias-button-floating-hover': p.highlightMed,
    '--dsw-alias-button-info-fill': p.pine,
    '--dsw-alias-button-info-hover': p.foam,
    '--dsw-alias-button-ghost-active-fill': p.overlay,
    '--dsw-alias-button-ghost-active-hover': p.highlightMed,
    '--dsw-alias-button-ghost-active-border': p.highlightHigh,

    /* ---- interaction ---- */
    '--dsw-alias-interactive-bg-hover': `color-mix(in srgb, ${p.text} 6%, transparent)`,
    '--dsw-alias-interactive-bg-active': `color-mix(in srgb, ${p.text} 10%, transparent)`,
    '--dsw-alias-interactive-bg-hover-accent': `color-mix(in srgb, ${p.text} 14%, transparent)`,
    '--dsw-alias-interactive-bg-hover-solid': p.overlay,
    '--dsw-alias-interactive-bg-hover-danger': `color-mix(in srgb, ${p.love} 14%, transparent)`,

    /* ---- state ---- */
    '--dsw-alias-state-error-primary': p.love,
    '--dsw-alias-state-error-secondary': `color-mix(in srgb, ${p.love} 45%, transparent)`,
    '--dsw-alias-state-success-primary': p.foam,
    '--dsw-alias-state-success-secondary': `color-mix(in srgb, ${p.foam} 45%, transparent)`,
    '--dsw-alias-state-success-tertiary': `color-mix(in srgb, ${p.foam} 18%, transparent)`,
    '--dsw-alias-state-warn-primary': p.gold,
    '--dsw-alias-state-warn-secondary': `color-mix(in srgb, ${p.gold} 45%, transparent)`,
    '--dsw-alias-state-warn-tertiary': `color-mix(in srgb, ${p.gold} 18%, transparent)`,
    '--dsw-alias-state-warn-label': p.gold,
    '--dsw-alias-state-idle-primary': p.muted,
    '--dsw-alias-state-business-primary': p.pine,
    '--dsw-alias-state-business-tertiary': `color-mix(in srgb, ${p.pine} 18%, transparent)`,
    '--dsw-alias-state-done-primary': p.iris,

    /* ---- markdown and code ---- */
    '--dsw-alias-markdown-citation': p.overlay,
    '--dsw-alias-markdown-code-block': p.surface,
    '--dsw-alias-markdown-code-block-banner': p.base,
    '--dsw-alias-markdown-code-segment-selected': p.overlay,
    '--dsw-alias-markdown-inline-code': `color-mix(in srgb, ${p.iris} 16%, transparent)`,
    '--dsw-alias-markdown-placeholder': `color-mix(in srgb, ${p.muted} 24%, transparent)`,
    '--dsw-alias-markdown-tag': `color-mix(in srgb, ${p.foam} 18%, transparent)`,
    '--dsw-alias-code-diff-added': `color-mix(in srgb, ${p.foam} 12%, transparent)`,
    '--dsw-alias-code-diff-deleted': `color-mix(in srgb, ${p.love} 12%, transparent)`,
    '--dsw-alias-file-diff-added-bg': `color-mix(in srgb, ${p.foam} 12%, ${p.base})`,
    '--dsw-alias-file-diff-added-gutter': `color-mix(in srgb, ${p.foam} 7%, ${p.base})`,
    '--dsw-alias-file-diff-added-marker': p.foam,
    '--dsw-alias-file-diff-deleted-bg': `color-mix(in srgb, ${p.love} 14%, ${p.base})`,
    '--dsw-alias-file-diff-deleted-gutter': `color-mix(in srgb, ${p.love} 8%, ${p.base})`,
    '--dsw-alias-file-diff-deleted-marker': p.love,

    /* ---- cards, menus, popovers ---- */
    '--dsw-alias-card-fill': p.surface,
    '--dsw-alias-card-fill-hover': p.overlay,
    '--dsw-alias-card-tile-fill': `color-mix(in srgb, ${p.surface} 60%, transparent)`,
    '--dsw-alias-menu-group-header-fill': `color-mix(in srgb, ${p.surface} 94%, transparent)`,
    '--dsw-alias-menu-icon': p.subtle,
    // Shared menus and popovers blur this fill in MenuSurface; the stock light
    // value is near-white, which is the grey panel the dark UI showed before.
    '--dsw-menu-surface-fill': `color-mix(in srgb, ${p.surface} 88%, transparent)`,
    '--dsw-elevation-stroke-color': p.highlightMed,
    '--dsw-alias-tooltip-bg': p.overlay,
    '--dsw-alias-tooltip-label': p.text,
    '--dsw-alias-tooltip-key-bg': p.highlightMed,
    '--dsw-alias-toast-bg': p.overlay,
    '--dsw-alias-toast-label': p.text,
    '--dsw-alias-toast-action': p.iris,
    '--dsw-alias-switch-thumb': p.text,
    '--dsw-alias-turn-trigger-bg': p.surface,
    '--dsw-alias-turn-trigger-bg-hover': p.overlay,
    '--dsw-alias-trajectory-accent': p.iris,
    '--dsw-alias-hovercard-bg': p.surface,
    '--dsw-alias-hovercard-label-primary': p.text,
    '--dsw-alias-hovercard-label-secondary': p.subtle,
    '--dsw-alias-hovercard-label-tertiary': p.muted,

    /* ---- scrollbars ---- */
    '--dsw-alias-scrollbar-bg-l1': `color-mix(in srgb, ${p.muted} 32%, transparent)`,
    '--dsw-alias-scrollbar-bg-l2': `color-mix(in srgb, ${p.muted} 20%, transparent)`,
    '--dsw-alias-scrollbar-hover-l1': `color-mix(in srgb, ${p.subtle} 55%, transparent)`,
    '--dsw-alias-scrollbar-hover-l2': `color-mix(in srgb, ${p.subtle} 40%, transparent)`,

    /* ---- charts and json tree ---- */
    '--dsw-alias-chart-messages': p.pine,
    '--dsw-alias-chart-system': p.muted,
    '--dsw-alias-chart-tools': p.iris,
    '--dsw-alias-json-tree-hover': `color-mix(in srgb, ${p.text} 5%, transparent)`,
    '--dsw-alias-json-tree-icon': p.muted,
    '--dsw-alias-json-tree-keyword': p.iris,
    '--dsw-alias-json-tree-number': p.iris,
    '--dsw-alias-json-tree-property': p.pine,
    '--dsw-alias-json-tree-punctuation': p.text,
    '--dsw-alias-json-tree-string': p.love,
    '--dsw-alias-link': p.pine,

    /* ---- sidebar, composer, onboarding gradients ---- */
    '--dsw-specific-sidebar-fill': p.base,
    '--dsw-specific-menu': `color-mix(in srgb, ${p.surface} 94%, transparent)`,
    '--dsw-specific-selector': p.overlay,
    '--dsw-specific-tip': p.surface,
    '--dsw-specific-input-major': p.surface,
    '--dsw-specific-login-input': p.base,
    '--dsw-specific-bubble': p.overlay,
    '--dsw-specific-bubble-highlight': p.highlightMed,
    '--dsw-specific-guide-hero': p.overlay,
    '--dsw-specific-sidebar-nav-item-active': p.overlay,
    '--dsw-specific-sidebar-nav-item-active-accent': p.highlightMed,
    '--dsw-specific-sidebar-right-flash': p.iris,
    '--dsw-specific-sidebar-tint': `color-mix(in srgb, ${p.surface} 60%, transparent)`,
    '--dsw-specific-sidebar-glass-fill': `color-mix(in srgb, ${p.surface} 55%, transparent)`,
    '--dsw-specific-sidebar-glass-hover': `color-mix(in srgb, ${p.surface} 75%, transparent)`,
    '--dsw-specific-sidebar-glass-collapsed-fill': 'transparent',
    '--dsw-specific-sidebar-glass-collapsed-hover': `color-mix(in srgb, ${p.surface} 50%, transparent)`,
    '--dsw-specific-sidebar-wash-top': `color-mix(in srgb, ${p.iris} 10%, transparent)`,
    '--dsw-specific-sidebar-wash-top-clear': `color-mix(in srgb, ${p.iris} 0%, transparent)`,
    '--dsw-specific-sidebar-wash-bottom': `color-mix(in srgb, ${p.rose} 9%, transparent)`,
    '--dsw-specific-sidebar-wash-bottom-clear': `color-mix(in srgb, ${p.rose} 0%, transparent)`,
    '--dsw-linear-gradient-think': `linear-gradient(180deg, ${p.base} 20.19%, transparent 100%)`,
    '--dsw-linear-think-select': `linear-gradient(180deg, ${p.overlay} 20.19%, transparent 100%)`,

    /* ---- masks, toolbar chips, illustrations, misc ---- */
    '--dsw-alias-bg-mask-1': p.mode === 'dark' ? 'rgba(0, 0, 0, 0.5)' : 'rgba(0, 0, 0, 0.24)',
    '--dsw-alias-bg-mask-2': p.mode === 'dark' ? 'rgba(0, 0, 0, 0.2)' : 'rgba(0, 0, 0, 0.12)',
    '--dsw-alias-bg-mask-3': 'rgba(0, 0, 0, 0.48)',
    '--dsw-alias-bg-mask-photo': 'rgba(0, 0, 0, 0.88)',
    '--dsw-alias-button-tool-bar-fill': `color-mix(in srgb, ${p.text} ${p.mode === 'dark' ? '9%' : '11%'}, transparent)`,
    '--dsw-alias-button-tool-bar-fill-invisible': `color-mix(in srgb, ${p.text} 5%, transparent)`,
    '--dsw-alias-button-tool-bar-hover': `color-mix(in srgb, ${p.text} ${p.mode === 'dark' ? '15%' : '17%'}, transparent)`,
    '--dsw-alias-hovercard-state-done': p.iris,
    '--dsw-alias-hovercard-state-error': p.love,
    '--dsw-alias-illustration-background': p.mode === 'dark' ? p.surface : p.overlay,
    '--dsw-alias-illustration-backing': p.mode === 'dark' ? p.overlay : p.highlightMed,
    '--dsw-alias-illustration-detail': p.mode === 'dark' ? p.highlightMed : p.highlightHigh,
    '--dsw-alias-illustration-inset': p.mode === 'dark' ? p.overlay : p.highlightMed,
    '--dsw-alias-illustration-shadow': p.mode === 'dark' ? p.overlay : p.highlightMed,
    '--dsw-alias-illustration-surface': p.overlay,
    '--dsw-alias-label-primary-bluish': p.text,
    '--dsw-alias-markdown-code-segment-unselected': `color-mix(in srgb, ${p.muted} 10%, transparent)`,
    '--dsw-specific-file-upload-track': p.overlay,

    /* ---- syntax highlighting (shiki css-variables theme) ---- */
    '--shiki-foreground': p.text,
    '--shiki-background': p.surface,
    '--shiki-token-constant': p.iris,
    '--shiki-token-string': p.gold,
    '--shiki-token-string-expression': p.foam,
    '--shiki-token-comment': p.muted,
    '--shiki-token-keyword': p.love,
    '--shiki-token-parameter': p.rose,
    '--shiki-token-function': p.foam,
    '--shiki-token-punctuation': p.subtle,
    '--shiki-token-link': p.pine,
  }
}

/**
 * Render one selector block. Every declaration is `!important` because the
 * stock sheets are authored at the same specificity and the client module
 * system may append them after this module in a later boot ordering.
 */
function block(selector, p, colorScheme) {
  const declarations = Object.entries(palette(p))
    .map(([name, value]) => `  ${name}: ${value} !important;`)
    .join('\n')
  return `${selector} {
  color-scheme: ${colorScheme} !important;
${declarations}
  background-color: ${p.base} !important;
  color: ${p.text} !important;
}`
}

/** Nerd Font Symbols fallback for terminal icons (PUA ranges only). */
const NERD_FONT_URL =
  'https://cdn.jsdelivr.net/gh/ryanoasis/nerd-fonts@v3.3.0/patched-fonts/NerdFontsSymbolsOnly/SymbolsNerdFontMono-Regular.ttf'

function nerdFontFaces() {
  const families = ['Menlo', 'Monaco', 'Consolas', 'Courier New', 'JetBrains Mono', 'SF Mono', 'monospace']
  return families
    .map(
      family => `@font-face {
  font-family: '${family}';
  src: url('${NERD_FONT_URL}') format('truetype');
  unicode-range: U+E000-F8FF, U+F0000-FFFFD, U+100000-10FFFD;
  font-display: swap;
}`,
    )
    .join('\n')
}

/** The complete stylesheet for both palettes. */
function stylesheet() {
  return `/* Rosé Pine Dawn + Moon — @local/dsh-theme-rose-pine-moon */
${nerdFontFaces()}
html { background-color: ${DAWN.base} !important; }
html:has(body[data-ds-dark-theme]) { background-color: ${MOON.base} !important; }
${block('body', DAWN, 'light')}
${block('body[data-ds-dark-theme]', MOON, 'dark')}
`
}

/**
 * Inject the palettes as an owned effect; disposal removes the style element.
 * @param ctx - Client root context.
 */
function apply(ctx) {
  ctx.effect(() => {
    if (typeof document === 'undefined' || !document.head) return () => {}
    document.querySelector(`style[data-plugin-css="${STYLE_ID}"]`)?.remove()
    const style = document.createElement('style')
    style.dataset.plugin = '@local/dsh-theme-rose-pine-moon'
    style.dataset.pluginCss = STYLE_ID
    style.textContent = stylesheet()
    document.head.appendChild(style)
    return () => style.remove()
  }, 'theme-rose-pine-moon: palette')
}

window.__ModuleLoader__.load({
  id: '@local/dsh-theme-rose-pine-moon',
  factory() {
    return { apply }
  },
})
