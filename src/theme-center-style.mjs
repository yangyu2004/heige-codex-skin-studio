export const THEME_CENTER_STYLE = String.raw`
:root[data-heige-modal-open="true"],
:root[data-heige-modal-open="true"] body {
  overflow: hidden !important;
  overscroll-behavior: none;
}
#heige-codex-skin-menu {
  --ease-silky: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-press: cubic-bezier(0.2, 0, 0, 1);
  position: fixed;
  inset: 0;
  z-index: 2147483000;
  pointer-events: none;
  color: #17344f;
  font: 500 13px/1.4 ui-rounded, "SF Pro Rounded", system-ui, sans-serif;
  user-select: none;
}
#heige-codex-skin-menu [hidden]:not([data-heige-role="theme-center-backdrop"]):not([data-heige-role="theme-check"]):not([data-heige-role="persistence-alert"]):not([data-heige-role="persistence-confirmation"]):not([data-heige-role="upload-alert"]) {
  display: none !important;
}
#heige-codex-skin-menu button { font: inherit; }
#heige-codex-skin-menu button:focus-visible {
  outline: 2px solid color-mix(in srgb, var(--heige-accent, #19c9e5) 78%, #17344f);
  outline-offset: 2px;
}
[data-heige-role="menu-trigger"] {
  pointer-events: auto;
  position: fixed;
  top: 9px;
  left: 50%;
  transform: translateX(-50%) scale(1);
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 30px;
  height: 30px;
  padding: 0 10px 0 5px;
  border: 1px solid color-mix(in srgb, var(--heige-accent, #19c9e5) 25%, transparent);
  border-radius: 999px;
  background: rgba(255,255,255,.78);
  box-shadow: 0 6px 22px rgba(26,111,126,.16);
  backdrop-filter: blur(18px) saturate(1.06);
  color: #17344f;
  cursor: pointer;
  -webkit-app-region: no-drag;
  transition:
    transform 180ms var(--ease-silky),
    border-color 180ms var(--ease-silky),
    background-color 180ms var(--ease-silky),
    box-shadow 180ms var(--ease-silky);
}
[data-heige-role="menu-trigger"]:hover {
  border-color: color-mix(in srgb, var(--heige-accent, #19c9e5) 52%, transparent);
  background: rgba(255,255,255,.9);
  box-shadow: 0 8px 26px rgba(26,111,126,.21);
}
[data-heige-role="menu-trigger"]:active {
  transform: translateX(-50%) scale(0.97);
  transition:
    transform 80ms var(--ease-press),
    border-color 120ms var(--ease-silky),
    background-color 120ms var(--ease-silky),
    box-shadow 120ms var(--ease-silky);
}
[data-heige-role="menu-trigger"][data-hidden="true"] {
  display: block;
  border: 0;
}
[data-heige-role="menu-trigger-preview"] {
  width: 19px;
  height: 19px;
  flex: none;
  border-radius: 50%;
  background-position: center;
  background-size: cover;
  box-shadow: 0 0 0 2px rgba(255,255,255,.82);
  transition:
    transform 180ms var(--ease-silky),
    opacity 180ms var(--ease-silky),
    box-shadow 180ms var(--ease-silky);
}
[data-heige-role="theme-center-backdrop"] {
  pointer-events: auto;
  position: fixed;
  inset: 0;
  display: grid;
  place-items: center;
  overflow: hidden;
  overscroll-behavior: contain;
  padding: 48px 16px 16px;
  background: rgba(17,35,47,.22);
  backdrop-filter: blur(7px) saturate(.94);
  opacity: 1;
  -webkit-app-region: no-drag;
  transition:
    opacity 220ms var(--ease-expo),
    display 220ms allow-discrete;
}
#heige-codex-skin-menu [data-heige-role="theme-center-backdrop"][hidden],
[data-heige-role="theme-center-backdrop"][data-open="false"] {
  display: none;
  opacity: 0;
  pointer-events: none;
}
@starting-style {
  [data-heige-role="theme-center-backdrop"][data-open="true"] {
    opacity: 0;
  }
}
[data-heige-role="theme-center"] {
  width: min(70vw,1100px);
  min-width: min(760px,calc(100vw - 32px));
  height: min(760px,calc(100vh - 72px));
  display: grid;
  grid-template-rows: 76px minmax(0,1fr) auto;
  overflow: hidden;
  border: 1px solid rgba(255,255,255,.82);
  border-radius: 26px;
  background:
    radial-gradient(circle at 94% 0,rgba(23,206,210,.15),transparent 29%),
    radial-gradient(circle at 2% 100%,rgba(238,108,187,.11),transparent 28%),
    rgba(246,251,251,.9);
  box-shadow: 0 30px 80px rgba(27,76,97,.25);
  backdrop-filter: blur(32px) saturate(1.08);
  opacity: 1;
  transform: scale(1) translateY(0);
  transform-origin: 50% 0%;
  will-change: transform, opacity;
  transition:
    transform 220ms var(--ease-expo),
    opacity 180ms var(--ease-silky),
    display 220ms allow-discrete;
}
[data-heige-role="theme-center"][data-open="false"] {
  opacity: 0;
  transform: scale(0.96) translateY(6px);
  pointer-events: none;
}
@starting-style {
  [data-heige-role="theme-center"][data-open="true"] {
    opacity: 0;
    transform: scale(0.96) translateY(6px);
  }
}
[data-heige-role="theme-center-header"],
[data-heige-role="theme-center-footer"] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 0 24px;
  background: rgba(248,252,255,.64);
}
[data-heige-role="theme-center-header"] {
  border-bottom: 1px solid rgba(23,77,102,.1);
}
[data-heige-role="theme-center-close"] {
  transform: scale(1);
  transition:
    transform 160ms var(--ease-silky),
    background-color 160ms var(--ease-silky),
    border-color 160ms var(--ease-silky),
    box-shadow 160ms var(--ease-silky);
}
[data-heige-role="theme-center-close"]:hover {
  background: rgba(255,255,255,.94) !important;
  border-color: rgba(23,77,102,.24) !important;
}
[data-heige-role="theme-center-close"]:active {
  transform: scale(0.97);
  transition:
    transform 80ms var(--ease-press),
    background-color 120ms var(--ease-silky),
    border-color 120ms var(--ease-silky);
}
[data-heige-role="theme-center-footer"] {
  position: relative;
  flex-wrap: wrap;
  gap: 10px 16px;
  padding-top: 10px;
  padding-bottom: 10px;
  border-top: 1px solid rgba(23,77,102,.1);
}
[data-heige-role="transparency-section"] {
  display: grid;
  grid-template-columns: auto minmax(0,1fr) 76px;
  align-items: center;
  gap: 4px 12px;
  flex: 1 0 100%;
  min-width: 0;
  color: #17344f;
  font-weight: 750;
}
[data-heige-role="transparency-slider"] {
  width: 100%;
  min-width: 0;
  margin: 0;
  accent-color: #087d8a;
  cursor: pointer;
  -webkit-app-region: no-drag;
}
[data-heige-role="transparency-slider"]:focus-visible {
  outline: 2px solid #087d8a;
  outline-offset: 3px;
  border-radius: 4px;
}
[data-heige-role="transparency-value"] {
  text-align: right;
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  font-feature-settings: "tnum" 1;
  overflow: hidden;
  transition: color 160ms var(--ease-silky), opacity 160ms var(--ease-silky);
}
[data-heige-role="transparency-value"][data-default="false"] {
  color: #0b6573;
}
[data-heige-role="transparency-value-label"] {
  display: inline-block;
  font-variant-numeric: tabular-nums;
  font-feature-settings: "tnum" 1;
  transform: translate3d(0, 0, 0);
  opacity: 1;
  transition:
    transform 140ms var(--ease-silky),
    opacity 140ms var(--ease-silky);
}
[data-heige-role="transparency-value-label"][data-tick="up"] {
  transform: translate3d(0, 3px, 0);
  opacity: .55;
  transition: none !important;
}
[data-heige-role="transparency-value-label"][data-tick="down"] {
  transform: translate3d(0, -3px, 0);
  opacity: .55;
  transition: none !important;
}
[data-heige-role="transparency-help"] {
  grid-column: 1 / -1;
  font-size: 11px;
  font-weight: 400;
  color: rgba(23,52,79,.78);
}
[data-heige-role="readability-section"] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: 0 1 260px;
  min-width: 190px;
  gap: 14px;
  padding-right: 16px;
  border-right: 1px solid rgba(23,77,102,.1);
}
[data-heige-role="readability-switch"],
[data-heige-role="persistence-switch"] {
  transform: scale(1);
  transition:
    transform 160ms var(--ease-silky),
    background-color 180ms var(--ease-silky),
    border-color 180ms var(--ease-silky),
    opacity 160ms var(--ease-silky);
}
[data-heige-role="readability-switch"]:active:not(:disabled),
[data-heige-role="persistence-switch"]:active:not(:disabled) {
  transform: scale(0.97);
  transition:
    transform 80ms var(--ease-press),
    background-color 120ms var(--ease-silky),
    border-color 120ms var(--ease-silky),
    opacity 120ms var(--ease-silky);
}
[data-heige-role="switch-knob"] {
  will-change: transform;
  transition: transform 200ms var(--ease-expo);
}
[data-heige-role="theme-center-scroll"] {
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  overscroll-behavior: contain;
  scrollbar-gutter: stable;
  padding: 20px 24px 24px;
}
[data-heige-role="current-theme-hero"] {
  min-height: 112px;
  display: flex;
  align-items: end;
  justify-content: space-between;
  padding: 18px;
  border-radius: 18px;
  background-position: center;
  background-size: cover;
  box-shadow: 0 15px 35px rgba(29,97,120,.2);
  color: #fff;
  transition: box-shadow 200ms var(--ease-silky);
}
[data-heige-role="update-bar"] {
  min-height: 42px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: 10px 0 0;
  padding: 7px 8px 7px 13px;
  border: 1px solid rgba(25,122,139,.12);
  border-radius: 13px;
  background: rgba(255,255,255,.58);
  box-shadow: 0 6px 18px rgba(33,128,142,.05);
}
[data-heige-role="update-version"] {
  min-width: 0;
  color: rgba(23,52,79,.76);
  font-size: 11px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  font-feature-settings: "tnum" 1;
}
[data-heige-role="update-check"] {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 88px;
  min-height: 28px;
  padding: 4px 10px;
  border: 1px solid color-mix(in srgb, var(--heige-accent, #19c9e5) 25%, transparent);
  border-radius: 9px;
  background: rgba(255,255,255,.76);
  color: #135d70;
  cursor: pointer;
  font-size: 10px;
  font-weight: 750;
  transform: scale(1);
  transition:
    transform 160ms var(--ease-silky),
    border-color 160ms var(--ease-silky),
    background-color 160ms var(--ease-silky),
    color 160ms var(--ease-silky),
    opacity 160ms var(--ease-silky);
}
[data-heige-role="update-check"]:hover:not(:disabled) {
  border-color: color-mix(in srgb, var(--heige-accent, #19c9e5) 52%, transparent);
  background: rgba(255,255,255,.96);
}
[data-heige-role="update-check"]:active:not(:disabled) {
  transform: scale(0.97);
  transition:
    transform 80ms var(--ease-press),
    border-color 120ms var(--ease-silky),
    background-color 120ms var(--ease-silky);
}
[data-heige-role="update-check"][data-copied="true"] {
  border-color: rgba(19,174,182,.48);
  background: rgba(230,250,249,.95);
  color: #0b6663;
}
[data-heige-role="update-check"]:disabled {
  cursor: default;
  opacity: .62;
}
[data-heige-role="update-check-label"],
[data-heige-role="save-state-label"],
[data-heige-role="theme-count-label"] {
  display: inline-block;
  transform: scale(1);
  filter: blur(0);
  opacity: 1;
  transition:
    transform 150ms var(--ease-silky),
    filter 150ms var(--ease-silky),
    opacity 150ms var(--ease-silky);
}
[data-heige-role="update-check-label"][data-morph="from"],
[data-heige-role="save-state-label"][data-morph="from"],
[data-heige-role="theme-count-label"][data-morph="from"] {
  transform: scale(0.88);
  filter: blur(2px);
  opacity: .36;
  transition: none !important;
}
[data-heige-role="quick-actions"] {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin: 10px 0 20px;
}
[data-heige-role="appearance-help"] {
  margin: 10px 0 0;
  padding: 9px 12px;
  border: 1px solid rgba(25,122,139,.12);
  border-radius: 12px;
  background: rgba(255,255,255,.48);
  color: rgba(23,52,79,.7);
  font-size: 10px;
  line-height: 1.55;
}
[data-heige-role="theme-section-header"] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 12px;
  margin: 0 0 10px;
}
[data-heige-role="theme-section-title"] {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}
[data-heige-role="theme-count"] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 26px;
  height: 20px;
  padding: 0 7px;
  border-radius: 999px;
  background: rgba(8,125,138,.11);
  color: #0d5866;
  font-size: 11px;
  font-weight: 750;
  font-variant-numeric: tabular-nums;
  font-feature-settings: "tnum" 1;
}
[data-heige-role="theme-filter"] {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border: 1px solid rgba(25,122,139,.14);
  border-radius: 999px;
  background: rgba(232,243,246,.82);
  -webkit-app-region: no-drag;
}
[data-heige-role="theme-filter-pill"] {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 0;
  border-radius: 999px;
  background: rgba(255,255,255,.96);
  box-shadow: 0 2px 8px rgba(23,77,102,.12), 0 0 0 1px rgba(25,122,139,.08);
  pointer-events: none;
  will-change: transform, width, height;
  transition:
    transform 220ms var(--ease-expo),
    width 220ms var(--ease-expo),
    height 220ms var(--ease-expo),
    opacity 160ms var(--ease-silky);
}
[data-heige-role="theme-filter-pill"][data-ready="false"] {
  transition: none !important;
}
[data-heige-role="theme-filter"]:not([data-pill-measured="true"]) [data-heige-role="theme-filter-pill"] {
  opacity: 0;
}
[data-heige-role="theme-filter"]:not([data-pill-measured="true"]) [data-heige-role="theme-filter-option"][aria-pressed="true"] {
  background: rgba(255,255,255,.96);
  box-shadow: 0 2px 8px rgba(23,77,102,.12);
}
[data-heige-role="theme-filter-option"] {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  min-width: 54px;
  height: 26px;
  padding: 0 11px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: #2b4861;
  font-size: 11px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  font-feature-settings: "tnum" 1;
  cursor: pointer;
  transform: scale(1);
  transition:
    color 160ms var(--ease-silky),
    transform 160ms var(--ease-silky);
}
[data-heige-role="theme-filter-option"]:hover {
  color: #122f47;
}
[data-heige-role="theme-filter-option"][aria-pressed="true"] {
  color: #0b4a58;
}
[data-heige-role="theme-filter-option"]:active {
  transform: scale(0.97);
  transition:
    transform 80ms var(--ease-press),
    color 120ms var(--ease-silky);
}
[data-heige-role="theme-filter-count"] {
  font-size: 10px;
  font-weight: 700;
  opacity: .76;
  font-variant-numeric: tabular-nums;
  font-feature-settings: "tnum" 1;
}
[data-heige-role="theme-filter-empty"] {
  padding: 18px 14px;
  border: 1px dashed rgba(25,122,139,.2);
  border-radius: 14px;
  background: rgba(255,255,255,.5);
  color: #2b4861;
  font-size: 12px;
  text-align: center;
}
[data-heige-role="theme-grid"] {
  display: grid;
  grid-template-columns:repeat(3,minmax(0,1fr));
  gap: 10px;
}
[data-heige-role="theme-option"],
[data-heige-role="native-option"],
[data-heige-role="upload-trigger"] {
  min-width: 0;
  border: 1px solid rgba(25,122,139,.13);
  border-radius: 15px;
  background: rgba(255,255,255,.62);
  color: inherit;
  cursor: pointer;
  transform: scale(1);
  transition:
    transform 180ms var(--ease-silky),
    border-color 180ms var(--ease-silky),
    background-color 180ms var(--ease-silky),
    box-shadow 180ms var(--ease-silky),
    opacity 160ms var(--ease-silky);
}
[data-heige-role="native-option"],
[data-heige-role="upload-trigger"] {
  justify-content: flex-start;
  padding: 11px 14px !important;
  box-shadow: 0 8px 20px rgba(33,128,142,.07);
}
[data-heige-role="native-option"][aria-pressed="true"] {
  border-color: #13b7bd;
  background: rgba(255,255,255,.88);
  box-shadow: 0 0 0 3px rgba(19,183,189,.15), 0 10px 22px rgba(33,128,142,.1);
}
[data-heige-role="native-option"]:hover:not(:disabled),
[data-heige-role="upload-trigger"]:hover:not(:disabled),
[data-heige-role="theme-option"]:hover:not(:disabled) {
  border-color: color-mix(in srgb, var(--heige-accent, #19c9e5) 44%, transparent);
  background: rgba(255,255,255,.88);
  box-shadow: 0 10px 22px rgba(33,128,142,.095);
}
[data-heige-role="native-option"]:active:not(:disabled),
[data-heige-role="upload-trigger"]:active:not(:disabled) {
  transform: scale(0.985);
  transition:
    transform 80ms var(--ease-press),
    border-color 120ms var(--ease-silky),
    background-color 120ms var(--ease-silky),
    box-shadow 120ms var(--ease-silky);
}
[data-heige-role="theme-option"] {
  position: relative;
  overflow: hidden;
  display: grid;
  grid-template-columns: 92px minmax(0,1fr) 20px;
  gap: 10px;
  padding: 7px;
  text-align: left;
  box-shadow: 0 8px 18px rgba(33,128,142,.055);
}
[data-heige-role="theme-option"]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(
    115deg,
    transparent 20%,
    rgba(255,255,255,.5) 46%,
    rgba(255,255,255,.14) 58%,
    transparent 76%
  );
  opacity: 0;
  transform: translate3d(-42%, 0, 0);
  pointer-events: none;
  transition:
    transform 240ms var(--ease-expo),
    opacity 180ms var(--ease-silky);
}
[data-heige-role="theme-option"]:hover:not(:disabled)::after {
  opacity: 1;
  transform: translate3d(32%, 0, 0);
}
[data-heige-role="theme-option"]:active:not(:disabled) {
  transform: scale(0.975);
  transition:
    transform 80ms var(--ease-press),
    border-color 120ms var(--ease-silky),
    background-color 120ms var(--ease-silky),
    box-shadow 120ms var(--ease-silky);
}
[data-heige-role="theme-option"][aria-pressed="true"] {
  border-color: #13b7bd;
  box-shadow: 0 0 0 3px rgba(237,110,193,.16),0 10px 24px rgba(33,128,142,.12);
}
[data-heige-role="theme-option"]:disabled,
[data-heige-role="native-option"]:disabled {
  opacity: .58;
  cursor: wait;
  filter: grayscale(.12);
}
[data-heige-role="theme-preview"] {
  width: 92px;
  height: 62px;
  border-radius: 11px;
  background-position: center;
  background-size: cover;
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.24);
  transition: transform 200ms var(--ease-silky);
}
[data-heige-role="theme-option"]:hover:not(:disabled) [data-heige-role="theme-preview"] {
  transform: scale(1.015);
}
[data-heige-role="theme-check"] {
  align-self: center;
  display: grid;
  place-items: center;
  width: 19px;
  height: 19px;
  border-radius: 50%;
  background: #13aeb6;
  color: #fff;
  font-size: 11px;
  box-shadow: 0 4px 10px rgba(19,174,182,.24);
  opacity: 1;
  transform: scale(1);
  filter: blur(0);
  visibility: visible;
  transition:
    transform 180ms var(--ease-silky),
    opacity 160ms var(--ease-silky),
    filter 160ms var(--ease-silky),
    visibility 180ms allow-discrete;
}
#heige-codex-skin-menu [data-heige-role="theme-check"][hidden] {
  display: grid !important;
  opacity: 0;
  transform: scale(0.68);
  filter: blur(2px);
  pointer-events: none;
  visibility: hidden;
  transition:
    transform 150ms var(--ease-silky),
    opacity 140ms var(--ease-silky),
    filter 140ms var(--ease-silky),
    visibility 150ms allow-discrete;
}
[data-heige-role="custom-theme-grid"] [data-heige-role="theme-option"] {
  max-width: 350px;
}
[data-heige-role="custom-delete"],
[data-heige-role="user-theme-delete"] {
  transform: scale(1);
  transition:
    transform 160ms var(--ease-silky),
    background-color 160ms var(--ease-silky),
    color 160ms var(--ease-silky);
}
[data-heige-role="custom-delete"] {
  border: 1px solid rgba(113,58,49,.12) !important;
  background: rgba(255,255,255,.6) !important;
}
[data-heige-role="custom-delete"]:active,
[data-heige-role="user-theme-delete"]:active {
  transform: scale(0.97);
  transition:
    transform 80ms var(--ease-press),
    background-color 120ms var(--ease-silky),
    color 120ms var(--ease-silky);
}
[data-heige-role="persistence-section"] {
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 0;
}
[data-heige-role="persistence-helper"] {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
[data-heige-role="persistence-confirmation"],
[data-heige-role="persistence-alert"] {
  position: absolute;
  right: 24px;
  bottom: 68px;
  z-index: 2;
  width: min(360px,calc(100vw - 48px));
  border: 1px solid rgba(25,122,139,.16);
  border-radius: 16px;
  box-shadow: 0 16px 42px rgba(27,76,97,.22);
  backdrop-filter: blur(18px) saturate(1.06);
  opacity: 1;
  transform: translate3d(0, 0, 0) scale(1);
  transition:
    transform 200ms var(--ease-expo),
    opacity 160ms var(--ease-silky),
    display 200ms allow-discrete;
}
[data-heige-role="upload-alert"] {
  border: 1px solid rgba(25,122,139,.14);
  border-radius: 14px;
  opacity: 1;
  transform: translate3d(0, 0, 0) scale(1);
  transition:
    transform 200ms var(--ease-expo),
    opacity 160ms var(--ease-silky),
    display 200ms allow-discrete;
}
#heige-codex-skin-menu [data-heige-role="persistence-confirmation"][hidden],
#heige-codex-skin-menu [data-heige-role="persistence-alert"][hidden],
#heige-codex-skin-menu [data-heige-role="upload-alert"][hidden] {
  display: none;
  opacity: 0;
  transform: translate3d(0, 8px, 0) scale(0.97);
  pointer-events: none;
}
@starting-style {
  [data-heige-role="persistence-confirmation"]:not([hidden]),
  [data-heige-role="persistence-alert"]:not([hidden]),
  [data-heige-role="upload-alert"]:not([hidden]) {
    opacity: 0;
    transform: translate3d(0, 8px, 0) scale(0.97);
  }
}
[data-heige-role="persistence-cancel"],
[data-heige-role="persistence-confirm"] {
  transform: scale(1);
  transition:
    transform 160ms var(--ease-silky),
    background-color 160ms var(--ease-silky),
    border-color 160ms var(--ease-silky),
    opacity 160ms var(--ease-silky);
}
[data-heige-role="persistence-cancel"]:active,
[data-heige-role="persistence-confirm"]:active {
  transform: scale(0.97);
  transition:
    transform 80ms var(--ease-press),
    background-color 120ms var(--ease-silky);
}
[data-heige-role="hide-trigger"] {
  flex: none;
  width: auto !important;
  min-width: 92px;
  min-height: 34px !important;
  justify-content: center;
  padding: 6px 10px !important;
  border: 1px solid rgba(23,77,102,.1) !important;
  border-radius: 10px;
  background: rgba(255,255,255,.54);
  transform: scale(1);
  transition:
    transform 160ms var(--ease-silky),
    background-color 160ms var(--ease-silky),
    border-color 160ms var(--ease-silky);
}
[data-heige-role="hide-trigger"]:hover {
  background: rgba(255,255,255,.86);
  border-color: rgba(23,77,102,.22) !important;
}
[data-heige-role="hide-trigger"]:active {
  transform: scale(0.97);
  transition:
    transform 80ms var(--ease-press),
    background-color 120ms var(--ease-silky);
}
[data-heige-role="hide-trigger"] span:first-child {
  display: none;
}
[data-heige-role="save-state"] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 68px;
  border-radius: 999px;
  padding: 6px 10px;
  font-size: 11px;
  font-weight: 750;
  text-align: center;
  transition:
    background-color 180ms var(--ease-silky),
    color 180ms var(--ease-silky);
}
[data-heige-role="save-state"][data-state="saved"] {
  background: rgba(17,173,171,.1);
  color: #087875;
}
[data-heige-role="save-state"][data-state="saving"] {
  background: rgba(224,170,62,.12);
  color: #7a5a12;
}
[data-heige-role="save-state"][data-state="local"] {
  background: rgba(23,52,79,.08);
  color: #3d556b;
}
[data-heige-role="save-state"][data-state="error"] {
  background: rgba(187,72,50,.1);
  color: #713a31;
}
@media (max-width:979px) {
  [data-heige-role="theme-center"] { width: calc(100vw - 32px); min-width: 0; }
  [data-heige-role="theme-grid"] { grid-template-columns: repeat(2,minmax(0,1fr)); }
}
@media (max-width:679px) {
  [data-heige-role="theme-center-backdrop"] { padding: 42px 8px 8px; }
  [data-heige-role="theme-center"] { width: 100%; min-width: 0; height: 100%; border-radius: 18px; }
  [data-heige-role="theme-grid"],
  [data-heige-role="quick-actions"] { grid-template-columns: 1fr; }
  [data-heige-role="theme-center-header"],
  [data-heige-role="theme-center-footer"] { padding-right: 14px; padding-left: 14px; }
  [data-heige-role="readability-section"] { flex: 1 0 100%; min-width: 0; padding-right: 0; border-right: 0; }
  [data-heige-role="persistence-section"] { flex: 1 1 180px; }
  [data-heige-role="theme-center-scroll"] { padding: 14px; }
  [data-heige-role="hide-trigger"] { min-width: 72px; }
  [data-heige-role="hide-trigger"] span:last-child { font-size: 0; }
  [data-heige-role="hide-trigger"] span:last-child::after { content: "隐藏入口"; font-size: 11px; }
}
@media (prefers-reduced-motion: reduce) {
  #heige-codex-skin-menu,
  #heige-codex-skin-menu *,
  #heige-codex-skin-menu *::before,
  #heige-codex-skin-menu *::after {
    transition-duration: 0.01ms !important;
    transition-delay: 0ms !important;
  }
  [data-heige-role="theme-center"],
  [data-heige-role="theme-center"][data-open="false"],
  [data-heige-role="persistence-confirmation"],
  [data-heige-role="persistence-alert"],
  [data-heige-role="upload-alert"],
  [data-heige-role="theme-check"],
  #heige-codex-skin-menu [data-heige-role="theme-check"][hidden],
  [data-heige-role="update-check-label"],
  [data-heige-role="save-state-label"],
  [data-heige-role="theme-count-label"],
  [data-heige-role="transparency-value-label"],
  [data-heige-role="theme-option"]:hover:not(:disabled) [data-heige-role="theme-preview"] {
    transform: none !important;
    filter: none !important;
  }
  [data-heige-role="theme-option"]::after {
    display: none !important;
  }
}
@media print {
  #heige-codex-skin-menu,
  #heige-codex-skin-menu *,
  #heige-codex-skin-menu *::before,
  #heige-codex-skin-menu *::after {
    transition: none !important;
    filter: none !important;
  }
  [data-heige-role="theme-center"] {
    height: auto !important;
    overflow: visible !important;
    transform: none !important;
    box-shadow: none !important;
  }
  [data-heige-role="theme-center-scroll"] {
    overflow: visible !important;
  }
}
`;
