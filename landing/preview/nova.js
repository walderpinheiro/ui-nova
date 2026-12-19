import { ref as T, onMounted as De, onUnmounted as rt, watch as ce, onBeforeUnmount as xe, computed as g, getCurrentInstance as Yl, defineComponent as de, openBlock as d, createElementBlock as v, mergeProps as oe, unref as a, normalizeClass as ve, Fragment as X, renderList as le, normalizeStyle as be, createCommentVNode as m, createElementVNode as y, toDisplayString as A, renderSlot as F, useSlots as Ue, createTextVNode as re, createVNode as L, Comment as Xl, Text as Ql, createBlock as U, resolveDynamicComponent as Ye, withCtx as N, Transition as Ie, useId as Me, normalizeProps as pe, guardReactiveProps as _e, nextTick as Ce, withModifiers as Ne, provide as jt, inject as Gt, toValue as ft, getCurrentScope as zo, onScopeDispose as Io, Teleport as tt, withDirectives as Jl, vShow as ei, resolveComponent as xo, createSlots as ja, shallowRef as An, TransitionGroup as Mt, useAttrs as ti, withKeys as bn, toRef as Lo, h as So, reactive as Ao } from "./vue.js";
const pn = /* @__PURE__ */ new Set();
function Mn() {
  return typeof document < "u" ? document.documentElement : null;
}
const yC = [
  "--v-appshell-rail-width",
  "--v-appshell-rail-width-sm",
  "--v-appshell-search-max-width",
  "--v-appshell-sidebar-width-collapsed",
  "--v-avatar-badge-md",
  "--v-avatar-badge-sm",
  "--v-avatar-border",
  "--v-avatar-fallback-bg",
  "--v-avatar-group-ring",
  "--v-avatar-icon-bg",
  "--v-avatar-initials-bg",
  "--v-avatar-initials-color",
  "--v-avatar-size-lg",
  "--v-avatar-size-md",
  "--v-avatar-size-sm",
  "--v-avatar-size-xl",
  "--v-avatar-size-xs",
  "--v-avatar-status-dot-md",
  "--v-avatar-status-dot-sm",
  "--v-border-width",
  "--v-border-width-focus",
  "--v-breadcrumb-current-color",
  "--v-breadcrumb-font-size-lg",
  "--v-breadcrumb-font-size-md",
  "--v-breadcrumb-font-size-sm",
  "--v-breadcrumb-gap",
  "--v-breadcrumb-gap-lg",
  "--v-breadcrumb-gap-sm",
  "--v-breadcrumb-icon-size",
  "--v-breadcrumb-item-active-color",
  "--v-breadcrumb-item-color",
  "--v-breadcrumb-item-hover-bg",
  "--v-breadcrumb-item-hover-color",
  "--v-breadcrumb-item-padding-x",
  "--v-breadcrumb-item-padding-y",
  "--v-breadcrumb-item-pressed-bg",
  "--v-breadcrumb-item-radius",
  "--v-breadcrumb-label-max-width",
  "--v-breadcrumb-motion",
  "--v-breadcrumb-overflow-bg",
  "--v-breadcrumb-overflow-border",
  "--v-breadcrumb-overflow-min-width",
  "--v-breadcrumb-overflow-shadow",
  "--v-breadcrumb-separator-color",
  "--v-breakpoint-2xl",
  "--v-breakpoint-lg",
  "--v-breakpoint-md",
  "--v-breakpoint-sm",
  "--v-breakpoint-xl",
  "--v-breakpoint-xs",
  "--v-button-bg",
  "--v-button-disabled-opacity",
  "--v-button-focus-ring",
  "--v-button-fuse-height",
  "--v-button-loader-duration",
  "--v-button-min-target",
  "--v-button-padding-x",
  "--v-button-padding-y",
  "--v-button-radius",
  "--v-button-shadow",
  "--v-button-text",
  "--v-card-accent-height",
  "--v-card-bg",
  "--v-card-border",
  "--v-card-flip-perspective",
  "--v-card-gap",
  "--v-card-hover-shadow",
  "--v-card-padding",
  "--v-card-radius",
  "--v-card-shadow",
  "--v-card-shadow-hover",
  "--v-checkbox-align-offset",
  "--v-checkbox-border-width",
  "--v-checkbox-gap",
  "--v-checkbox-link-focus-radius",
  "--v-checkbox-link-underline-offset",
  "--v-checkbox-min-target",
  "--v-checkbox-size-lg",
  "--v-checkbox-size-md",
  "--v-checkbox-size-sm",
  "--v-checkbox-strike-height",
  "--v-chip-focus-offset",
  "--v-chip-font-size-lg",
  "--v-chip-font-size-md",
  "--v-chip-font-size-sm",
  "--v-chip-font-size-xs",
  "--v-chip-gap",
  "--v-chip-height-lg",
  "--v-chip-height-md",
  "--v-chip-height-sm",
  "--v-chip-height-xs",
  "--v-chip-leaving-duration",
  "--v-chip-leaving-scale",
  "--v-chip-line-height",
  "--v-chip-padding-inline-end-removable",
  "--v-chip-padding-inline-end-removable-lg",
  "--v-chip-padding-inline-lg",
  "--v-chip-padding-inline-md",
  "--v-chip-padding-inline-sm",
  "--v-chip-press-scale",
  "--v-chip-radius",
  "--v-chip-remove-size",
  "--v-chip-soft-bg-mix",
  "--v-chip-soft-hover-mix",
  "--v-color-bg",
  "--v-color-border",
  "--v-color-border-disabled",
  "--v-color-border-strong",
  "--v-color-divider",
  "--v-color-elevated",
  "--v-color-error-base",
  "--v-color-error-contrast",
  "--v-color-error-soft",
  "--v-color-error-strong",
  "--v-color-focus",
  "--v-color-indigo-base",
  "--v-color-indigo-dark",
  "--v-color-indigo-light",
  "--v-color-info-base",
  "--v-color-info-contrast",
  "--v-color-info-soft",
  "--v-color-info-strong",
  "--v-color-lime-base",
  "--v-color-lime-dark",
  "--v-color-lime-light",
  "--v-color-neutral-100",
  "--v-color-neutral-200",
  "--v-color-neutral-300",
  "--v-color-neutral-400",
  "--v-color-neutral-50",
  "--v-color-neutral-500",
  "--v-color-neutral-600",
  "--v-color-neutral-700",
  "--v-color-neutral-800",
  "--v-color-neutral-900",
  "--v-color-on-primary",
  "--v-color-orange-base",
  "--v-color-orange-dark",
  "--v-color-orange-light",
  "--v-color-overlay",
  "--v-color-picker-black",
  "--v-color-picker-chip-size",
  "--v-color-picker-chip-size-sm",
  "--v-color-picker-handle-size",
  "--v-color-picker-hue-spectrum",
  "--v-color-picker-input-height",
  "--v-color-picker-input-min-width",
  "--v-color-picker-panel-width",
  "--v-color-picker-surface-height",
  "--v-color-picker-white",
  "--v-color-pink-base",
  "--v-color-pink-dark",
  "--v-color-pink-light",
  "--v-color-primary",
  "--v-color-primary-100",
  "--v-color-primary-200",
  "--v-color-primary-300",
  "--v-color-primary-400",
  "--v-color-primary-50",
  "--v-color-primary-500",
  "--v-color-primary-600",
  "--v-color-primary-700",
  "--v-color-primary-800",
  "--v-color-primary-900",
  "--v-color-primary-hover",
  "--v-color-primary-text",
  "--v-color-purple-base",
  "--v-color-purple-dark",
  "--v-color-purple-light",
  "--v-color-static-chip",
  "--v-color-static-ink",
  "--v-color-static-ink-muted",
  "--v-color-success-base",
  "--v-color-success-contrast",
  "--v-color-success-soft",
  "--v-color-success-strong",
  "--v-color-surface",
  "--v-color-surface-muted",
  "--v-color-teal-base",
  "--v-color-teal-dark",
  "--v-color-teal-light",
  "--v-color-text",
  "--v-color-text-muted",
  "--v-color-warning-base",
  "--v-color-warning-contrast",
  "--v-color-warning-soft",
  "--v-color-warning-strong",
  "--v-color-white",
  "--v-dashboard-widget-handle-radius",
  "--v-date-picker-day-size",
  "--v-date-picker-dot-offset",
  "--v-date-picker-dot-size",
  "--v-date-picker-height-lg",
  "--v-date-picker-height-md",
  "--v-date-picker-height-sm",
  "--v-date-picker-max-width",
  "--v-date-picker-nav-size",
  "--v-date-picker-panel-width",
  "--v-date-range-picker-max-width",
  "--v-date-range-picker-preset-min-width",
  "--v-dropdown-destructive-bg",
  "--v-dropdown-destructive-text",
  "--v-dropdown-divider-width",
  "--v-dropdown-height-lg",
  "--v-dropdown-height-md",
  "--v-dropdown-height-sm",
  "--v-dropdown-hover-bg",
  "--v-dropdown-item-gap",
  "--v-dropdown-item-height",
  "--v-dropdown-item-icon-size",
  "--v-dropdown-item-padding-x",
  "--v-dropdown-item-selected-bg",
  "--v-dropdown-menu-min-width",
  "--v-dropdown-menu-radius",
  "--v-dropdown-menu-shadow",
  "--v-dropdown-motion-close",
  "--v-dropdown-motion-hover",
  "--v-dropdown-motion-open",
  "--v-dropdown-motion-press",
  "--v-dropdown-trigger-padding-x",
  "--v-dropdown-trigger-radius",
  "--v-ease-in",
  "--v-ease-in-out",
  "--v-ease-out",
  "--v-ease-spring",
  "--v-ease-standard",
  "--v-field-border-width-strong",
  "--v-field-focus-halo-mix",
  "--v-field-focus-outline-offset",
  "--v-field-focus-outline-width",
  "--v-field-focus-spread",
  "--v-field-gap-tight",
  "--v-field-height-lg",
  "--v-field-height-md",
  "--v-field-height-sm",
  "--v-field-min-target",
  "--v-file-upload-border-width",
  "--v-file-upload-drop-min-height",
  "--v-file-upload-drop-min-height-compact",
  "--v-file-upload-drop-min-height-large",
  "--v-file-upload-thumb-size",
  "--v-filter-bar-chip-min-height",
  "--v-flex-gap-lg",
  "--v-flex-gap-md",
  "--v-flex-gap-sm",
  "--v-flex-gap-xl",
  "--v-focus-ring-offset",
  "--v-focus-ring-width",
  "--v-font-family-mono",
  "--v-font-family-sans",
  "--v-font-size-caption",
  "--v-font-size-display-1",
  "--v-font-size-display-2",
  "--v-font-size-h1",
  "--v-font-size-h2",
  "--v-font-size-h3",
  "--v-font-size-h4",
  "--v-font-size-h5",
  "--v-font-size-text-large",
  "--v-font-size-text-medium",
  "--v-font-size-text-small",
  "--v-font-weight-bold",
  "--v-font-weight-medium",
  "--v-font-weight-regular",
  "--v-font-weight-semibold",
  "--v-gallery-border-width",
  "--v-gallery-filmstrip-height",
  "--v-gallery-filmstrip-width",
  "--v-gallery-focus-ring",
  "--v-gallery-gap",
  "--v-gallery-lightbox-bg",
  "--v-gallery-lightbox-min-height",
  "--v-gallery-nav-size",
  "--v-gallery-overlay-bg",
  "--v-gallery-overlay-color",
  "--v-gallery-radius",
  "--v-gallery-selected-bg",
  "--v-gallery-selected-border",
  "--v-gallery-thumb-lg",
  "--v-gallery-thumb-md",
  "--v-gallery-thumb-sm",
  "--v-gallery-transition",
  "--v-gesture-flick-velocity",
  "--v-gesture-swipe-threshold",
  "--v-grid-columns",
  "--v-grid-demo-border-width",
  "--v-grid-demo-card-min-height",
  "--v-grid-demo-masonry-min-height",
  "--v-grid-demo-masonry-skeleton-height",
  "--v-grid-gutter",
  "--v-grid-margins",
  "--v-grid-max-width",
  "--v-icon-size-lg",
  "--v-icon-size-md",
  "--v-icon-size-sm",
  "--v-inspector-accent",
  "--v-inspector-bg",
  "--v-inspector-border",
  "--v-inspector-divider",
  "--v-inspector-header-height",
  "--v-inspector-muted",
  "--v-inspector-shadow",
  "--v-inspector-tab-height",
  "--v-inspector-text",
  "--v-inspector-width-compact",
  "--v-inspector-width-default",
  "--v-inspector-width-wide",
  "--v-line-height-caption",
  "--v-line-height-display-1",
  "--v-line-height-display-2",
  "--v-line-height-h1",
  "--v-line-height-h2",
  "--v-line-height-h3",
  "--v-line-height-h4",
  "--v-line-height-h5",
  "--v-line-height-text-large",
  "--v-line-height-text-medium",
  "--v-line-height-text-small",
  "--v-loader-border-width",
  "--v-loader-size",
  "--v-motion-ambient",
  "--v-motion-card-hover",
  "--v-motion-emphasis",
  "--v-motion-enter",
  "--v-motion-exit",
  "--v-motion-fast",
  "--v-motion-feedback",
  "--v-motion-hover",
  "--v-motion-layout",
  "--v-motion-normal",
  "--v-motion-press",
  "--v-motion-slow",
  "--v-motion-spin-duration",
  "--v-motion-spring-bounce",
  "--v-motion-spring-duration",
  "--v-motion-stagger-normal",
  "--v-motion-stagger-tight",
  "--v-notification-badge-border-width",
  "--v-notification-tab-indicator-width",
  "--v-number-input-focus-spread",
  "--v-number-input-height-lg",
  "--v-number-input-height-md",
  "--v-number-input-height-sm",
  "--v-number-input-stepper-size-lg",
  "--v-number-input-stepper-size-md",
  "--v-number-input-stepper-size-sm",
  "--v-otp-slot-size-lg",
  "--v-otp-slot-size-md",
  "--v-otp-slot-size-sm",
  "--v-overlay-inset",
  "--v-overlay-item-radius",
  "--v-overlay-motion-close",
  "--v-overlay-motion-open",
  "--v-overlay-offset",
  "--v-overlay-radius",
  "--v-overlay-scale-from",
  "--v-overlay-shadow",
  "--v-overlay-z-index",
  "--v-panel-bg",
  "--v-panel-border",
  "--v-panel-divider",
  "--v-panel-filled-bg",
  "--v-panel-footer-bg",
  "--v-panel-header-gap",
  "--v-panel-hover-bg",
  "--v-panel-motion-enter",
  "--v-panel-motion-exit",
  "--v-panel-padding-lg",
  "--v-panel-padding-md",
  "--v-panel-padding-sm",
  "--v-panel-radius",
  "--v-panel-shadow",
  "--v-panel-surface",
  "--v-panel-text-color",
  "--v-panel-title-color",
  "--v-password-input-focus-spread",
  "--v-password-input-height-lg",
  "--v-password-input-height-md",
  "--v-password-input-height-sm",
  "--v-password-meter-segment-height",
  "--v-popover-arrow-size",
  "--v-popover-bg",
  "--v-popover-border",
  "--v-popover-gap",
  "--v-popover-max-width-lg",
  "--v-popover-max-width-md",
  "--v-popover-max-width-sm",
  "--v-popover-padding-lg",
  "--v-popover-padding-md",
  "--v-popover-padding-sm",
  "--v-popover-radius",
  "--v-popover-shadow",
  "--v-popover-transition",
  "--v-popover-z-index",
  "--v-pressed-bg",
  "--v-pressed-scale",
  "--v-progress-ring-width-lg",
  "--v-progress-ring-width-md",
  "--v-progress-ring-width-sm",
  "--v-prompt-bar-wave-bar-width",
  "--v-prompt-bar-wave-height",
  "--v-radiogroup-border-width",
  "--v-radiogroup-control-size-lg",
  "--v-radiogroup-control-size-md",
  "--v-radiogroup-control-size-sm",
  "--v-radiogroup-dot-size-lg",
  "--v-radiogroup-dot-size-md",
  "--v-radiogroup-dot-size-sm",
  "--v-radiogroup-label-size-lg",
  "--v-radiogroup-label-size-md",
  "--v-radiogroup-label-size-sm",
  "--v-radius-0",
  "--v-radius-12",
  "--v-radius-16",
  "--v-radius-24",
  "--v-radius-4",
  "--v-radius-8",
  "--v-radius-circle",
  "--v-radius-full",
  "--v-radius-lg",
  "--v-radius-md",
  "--v-radius-pill",
  "--v-radius-sm",
  "--v-radius-xl",
  "--v-searchfield-focus-spread",
  "--v-searchfield-height-lg",
  "--v-searchfield-height-md",
  "--v-searchfield-height-sm",
  "--v-searchfield-panel-min-height",
  "--v-searchfield-suggestion-min-height",
  "--v-section-bg",
  "--v-section-bg-tinted",
  "--v-section-border",
  "--v-section-footer-border",
  "--v-section-header-gap",
  "--v-section-hover-bg",
  "--v-section-padding",
  "--v-section-padding-lg",
  "--v-section-padding-sm",
  "--v-section-radius",
  "--v-section-shadow",
  "--v-section-transition",
  "--v-segmented-bg",
  "--v-segmented-border",
  "--v-segmented-divider",
  "--v-segmented-gap",
  "--v-segmented-height-lg",
  "--v-segmented-height-md",
  "--v-segmented-height-sm",
  "--v-segmented-hover-bg",
  "--v-segmented-indicator-bg",
  "--v-segmented-indicator-border",
  "--v-segmented-motion",
  "--v-segmented-padding-x",
  "--v-segmented-padding-y",
  "--v-segmented-pressed-bg",
  "--v-segmented-radius",
  "--v-segmented-text",
  "--v-segmented-text-active",
  "--v-segmented-text-disabled",
  "--v-segmented-text-hover",
  "--v-select-focus-spread",
  "--v-select-panel-max-height",
  "--v-shadow-lg",
  "--v-shadow-md",
  "--v-shadow-sm",
  "--v-shadow-xl",
  "--v-sidebar-accent",
  "--v-sidebar-avatar-size",
  "--v-sidebar-bg",
  "--v-sidebar-border",
  "--v-sidebar-brand-gap",
  "--v-sidebar-brand-logo-size",
  "--v-sidebar-brand-size",
  "--v-sidebar-caption-color",
  "--v-sidebar-caption-gap-above",
  "--v-sidebar-caption-line-height",
  "--v-sidebar-caption-size",
  "--v-sidebar-caption-tracking",
  "--v-sidebar-caption-weight",
  "--v-sidebar-chevron-bg",
  "--v-sidebar-count-size",
  "--v-sidebar-disabled-opacity",
  "--v-sidebar-fade-size",
  "--v-sidebar-group-divider-gap",
  "--v-sidebar-guide",
  "--v-sidebar-icon-color",
  "--v-sidebar-icon-size",
  "--v-sidebar-item-active-bg",
  "--v-sidebar-item-active-color",
  "--v-sidebar-item-color",
  "--v-sidebar-item-gap",
  "--v-sidebar-item-height",
  "--v-sidebar-item-hover-bg",
  "--v-sidebar-item-icon-gap",
  "--v-sidebar-item-nested-indent",
  "--v-sidebar-item-padding-x",
  "--v-sidebar-item-radius",
  "--v-sidebar-kbd-size",
  "--v-sidebar-label-line-height",
  "--v-sidebar-label-size",
  "--v-sidebar-label-weight",
  "--v-sidebar-motion-collapse",
  "--v-sidebar-neutral-100",
  "--v-sidebar-padding-x",
  "--v-sidebar-padding-y",
  "--v-sidebar-scrollbar-thumb",
  "--v-sidebar-search-bg",
  "--v-sidebar-search-height",
  "--v-sidebar-section-spacing",
  "--v-sidebar-tag-size",
  "--v-sidebar-user-border",
  "--v-sidebar-width-lg",
  "--v-sidebar-width-md",
  "--v-sidebar-width-rail",
  "--v-skeleton-bg",
  "--v-skeleton-duration",
  "--v-skeleton-highlight",
  "--v-slider-focus-ring-width",
  "--v-slider-mark-size",
  "--v-slider-thumb-hit-size",
  "--v-slider-thumb-size-lg",
  "--v-slider-thumb-size-md",
  "--v-slider-thumb-size-sm",
  "--v-slider-track-size-lg",
  "--v-slider-track-size-md",
  "--v-slider-track-size-sm",
  "--v-slider-vertical-height",
  "--v-slider-vertical-min-height",
  "--v-slider-wake-bar-width",
  "--v-space-0",
  "--v-space-1",
  "--v-space-12",
  "--v-space-16",
  "--v-space-2",
  "--v-space-24",
  "--v-space-3",
  "--v-space-4",
  "--v-space-6",
  "--v-space-8",
  "--v-spinner-size-xs",
  "--v-spinner-track-width-lg",
  "--v-spinner-track-width-md",
  "--v-spinner-track-width-sm",
  "--v-split-transition-duration",
  "--v-sr-only-size",
  "--v-stack-gap-lg",
  "--v-stack-gap-md",
  "--v-stack-gap-sm",
  "--v-state-disabled-opacity",
  "--v-state-enter-scale",
  "--v-state-hover-mix",
  "--v-state-loading-opacity",
  "--v-state-press-scale",
  "--v-state-press-scale-spring",
  "--v-state-pressed-mix",
  "--v-swipe-row-action-min-width",
  "--v-switch-icon-size",
  "--v-switch-label-offset",
  "--v-switch-padding",
  "--v-switch-thumb-size-lg",
  "--v-switch-thumb-size-md",
  "--v-switch-thumb-size-sm",
  "--v-switch-track-height-lg",
  "--v-switch-track-height-md",
  "--v-switch-track-height-sm",
  "--v-switch-track-width-lg",
  "--v-switch-track-width-md",
  "--v-switch-track-width-sm",
  "--v-table-action-min-size",
  "--v-table-badge-height",
  "--v-table-badge-min-width",
  "--v-table-border",
  "--v-table-cell-padding-x",
  "--v-table-cell-padding-y",
  "--v-table-checkbox-col-width",
  "--v-table-expand-col-width",
  "--v-table-grid-min-width",
  "--v-table-header-height-lg",
  "--v-table-header-height-md",
  "--v-table-header-height-sm",
  "--v-table-radius",
  "--v-table-row-height-lg",
  "--v-table-row-height-md",
  "--v-table-row-height-sm",
  "--v-table-row-hover-bg",
  "--v-table-row-selected-bg",
  "--v-table-search-min-width",
  "--v-table-sort-active-color",
  "--v-table-sort-disabled-color",
  "--v-table-sort-focus-ring",
  "--v-table-sort-hover-bg",
  "--v-table-sorted-column-bg",
  "--v-tabs-divider-width",
  "--v-tabs-height-lg",
  "--v-tabs-height-md",
  "--v-tabs-height-sm",
  "--v-tabs-hit-min-height",
  "--v-tabs-hit-min-width",
  "--v-tabs-hover-bg",
  "--v-tabs-icon-size",
  "--v-tabs-indicator-ease",
  "--v-tabs-indicator-height",
  "--v-tabs-item-gap",
  "--v-tabs-label-size",
  "--v-tabs-label-weight",
  "--v-tabs-motion-focus",
  "--v-tabs-motion-hover",
  "--v-tabs-motion-indicator",
  "--v-tabs-motion-item",
  "--v-tabs-motion-overflow",
  "--v-tabs-motion-panel",
  "--v-tabs-padding-x",
  "--v-tabs-pill-radius",
  "--v-tag-focus-offset",
  "--v-tag-font-size-md",
  "--v-tag-font-size-sm",
  "--v-tag-gap",
  "--v-tag-height-lg",
  "--v-tag-height-md",
  "--v-tag-height-sm",
  "--v-tag-input-field-min-width",
  "--v-tag-input-min-height-lg",
  "--v-tag-input-min-height-md",
  "--v-tag-input-min-height-sm",
  "--v-tag-leaving-duration",
  "--v-tag-leaving-scale",
  "--v-tag-line-height",
  "--v-tag-overlay-height",
  "--v-tag-overlay-padding-inline",
  "--v-tag-padding-inline-md",
  "--v-tag-padding-inline-sm",
  "--v-tag-press-scale",
  "--v-tag-radius",
  "--v-tag-remove-radius",
  "--v-tag-soft-bg-mix",
  "--v-tag-soft-hover-mix",
  "--v-text-input-focus-spread",
  "--v-text-input-height-lg",
  "--v-text-input-height-md",
  "--v-text-input-height-sm",
  "--v-textarea-focus-spread",
  "--v-textarea-min-height-lg",
  "--v-textarea-min-height-md",
  "--v-textarea-min-height-sm",
  "--v-thought-line-rail-height",
  "--v-toast-height-lg",
  "--v-toast-height-md",
  "--v-toast-height-sm",
  "--v-toast-progress-height",
  "--v-toolbar-bg",
  "--v-toolbar-border",
  "--v-toolbar-button-radius",
  "--v-toolbar-divider",
  "--v-toolbar-gap",
  "--v-toolbar-gap-compact",
  "--v-toolbar-group-min-width",
  "--v-toolbar-height-lg",
  "--v-toolbar-height-md",
  "--v-toolbar-height-sm",
  "--v-toolbar-icon",
  "--v-toolbar-icon-active-bg",
  "--v-toolbar-icon-active-color",
  "--v-toolbar-icon-disabled",
  "--v-toolbar-icon-hover-bg",
  "--v-toolbar-motion-hover",
  "--v-toolbar-motion-press",
  "--v-toolbar-padding-x",
  "--v-toolbar-padding-x-compact",
  "--v-toolbar-primary-bg",
  "--v-toolbar-primary-hover",
  "--v-toolbar-primary-text",
  "--v-toolbar-radius",
  "--v-toolbar-shadow",
  "--v-tooltip-arrow-size",
  "--v-tooltip-max-width-lg",
  "--v-tooltip-max-width-md",
  "--v-tooltip-max-width-sm",
  "--v-tooltip-max-width-xl",
  "--v-tooltip-warm-cooldown",
  "--v-tooltip-warm-delay",
  "--v-tree-bg",
  "--v-tree-chevron-size",
  "--v-tree-count-bg",
  "--v-tree-count-color",
  "--v-tree-count-min-width",
  "--v-tree-count-padding-x",
  "--v-tree-count-padding-y",
  "--v-tree-focus-ring-color",
  "--v-tree-focus-ring-offset",
  "--v-tree-focus-ring-width",
  "--v-tree-guide",
  "--v-tree-icon-color",
  "--v-tree-icon-doc-color",
  "--v-tree-icon-folder-color",
  "--v-tree-icon-size",
  "--v-tree-indent-size",
  "--v-tree-indicator-color",
  "--v-tree-indicator-width",
  "--v-tree-item-active-bg",
  "--v-tree-item-disabled-opacity",
  "--v-tree-item-height-lg",
  "--v-tree-item-height-md",
  "--v-tree-item-height-sm",
  "--v-tree-item-hover-bg",
  "--v-tree-item-selected-bg",
  "--v-tree-node-gap",
  "--v-tree-node-padding-x",
  "--v-tree-text-color",
  "--v-tree-toggle-size",
  "--v-tree-transition",
  "--v-widget-bg",
  "--v-widget-border",
  "--v-widget-header-bg",
  "--v-window-lg-height",
  "--v-window-lg-width",
  "--v-window-md-height",
  "--v-window-md-width",
  "--v-window-sm-height",
  "--v-window-sm-width",
  "--v-z-index-base",
  "--v-z-index-drawer",
  "--v-z-index-dropdown",
  "--v-z-index-modal",
  "--v-z-index-popover",
  "--v-z-index-sticky",
  "--v-z-index-toast",
  "--v-z-index-tooltip"
];
function _C(e, l) {
  const t = Mn();
  t && (t.style.setProperty(e, l), pn.add(e));
}
function kC() {
  const e = Mn();
  if (e) {
    for (const l of pn) e.style.removeProperty(l);
    pn.clear();
  }
}
function wC() {
  const e = Mn();
  if (!e || typeof getComputedStyle > "u") return [];
  const l = getComputedStyle(e), t = [];
  for (let i = 0; i < l.length; i++) {
    const n = l[i];
    n.startsWith("--v-") && t.push({ name: n, value: l.getPropertyValue(n).trim() });
  }
  return t.sort((i, n) => i.name.localeCompare(n.name));
}
const Re = "expressive", $C = {
  snappy: { visualDuration: 0.16, bounce: 0.1 },
  bouncy: { visualDuration: 0.2, bounce: 0.35 },
  critical: { visualDuration: 0.24, bounce: 0 }
}, Yn = (e) => Math.min(1, Math.max(0, e));
function ai(e, l, t, i = 180, n = 18, o = 1 / 60) {
  const r = -i * (e - l) - n * t, s = t + r * o;
  return { value: e + s * o, velocity: s };
}
function Mo(e) {
  return e <= 0 ? 1 : -Math.log(e) / Math.sqrt(Math.PI ** 2 + Math.log(e) ** 2);
}
function Vo(e, l = 0.62, t = 0.12) {
  const i = Yn(e);
  return {
    fillScale: Math.max(e, 0),
    boxScale: 1 + 0.35 * Math.max(0, e - 1),
    tickOffset: 1 - i,
    wordOpacity: 1 - (1 - l) * i,
    ruleScale: Yn((i - t) / (0.84 - t))
  };
}
const yn = {
  swipeThreshold: 80,
  flickVelocity: 0.5,
  rubberBandFactor: 0.35
};
function ni(e, l, t, i = yn.rubberBandFactor) {
  return e < l ? l - (l - e) * i : e > t ? t + (e - t) * i : e;
}
function To(e, l, t = yn.swipeThreshold, i = yn.flickVelocity) {
  return e > t || l > i && e > t * 0.4;
}
const Eo = {
  /** Toque/press: scale .98 e volta. */
  press: 100,
  /** Hover, cor e borda. */
  hover: 150,
  /** Troca de estado em controles (switch, checkbox, campo). */
  ui: 200,
  /** Overlay entrando (dialog, popover, menu, toast). */
  enter: 220,
  /** Overlay saindo: sempre mais rápido que a entrada. */
  exit: 150,
  /** Mover o que já está na tela: indicador de abas, altura, reordenação. */
  layout: 250,
  /** Ênfase rara, como o número que rola num stat card. */
  emphasis: 300
}, CC = {
  out: "cubic-bezier(0.23, 1, 0.32, 1)",
  inOut: "cubic-bezier(0.65, 0, 0.35, 1)",
  in: "cubic-bezier(0.4, 0, 1, 1)",
  /** Mola suave, sem quique visível. */
  spring: "cubic-bezier(0.32, 1.06, 0.48, 1)"
}, zC = {
  /** Subida de overlays e conteúdo que aparece. */
  rise: 4,
  /** Escala inicial de overlays (dialog, menu, popover). Espelha `$v-overlay-scale-from`. */
  scaleFrom: 0.98,
  /** Escala do press. */
  pressScale: 0.98,
  /** Intervalo de cascata entre itens. */
  stagger: 40
};
function Vn() {
  return typeof window < "u" && typeof window.matchMedia == "function" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : !1;
}
function IC(e) {
  return Vn() ? 0 : Eo[e];
}
function Wt() {
  const e = T(!1);
  let l = null;
  const t = () => {
    e.value = l?.matches ?? !1;
  };
  return De(() => {
    typeof window > "u" || !window.matchMedia || (l = window.matchMedia("(prefers-reduced-motion: reduce)"), t(), l.addEventListener("change", t));
  }), rt(() => {
    l?.removeEventListener("change", t);
  }), e;
}
function Ga(e, l) {
  return e === "none" || l;
}
const ra = typeof window < "u" && typeof document < "u";
function Va(e, l = {}) {
  const t = T(e.value), i = T(0), n = Wt();
  let o = null;
  const r = () => {
    const u = ai(
      t.value,
      e.value,
      i.value,
      l.stiffness ?? 180,
      l.damping ?? 18
    );
    if (t.value = u.value, i.value = u.velocity, Math.abs(u.value - e.value) < 1e-3 && Math.abs(u.velocity) < 0.01) {
      t.value = e.value, i.value = 0, o = null;
      return;
    }
    o = requestAnimationFrame(r);
  }, s = () => {
    if (o && cancelAnimationFrame(o), !ra || n.value || l.immediate) {
      t.value = e.value, i.value = 0;
      return;
    }
    o = requestAnimationFrame(r);
  };
  return ce(e, s, { immediate: !0 }), xe(() => {
    o && cancelAnimationFrame(o);
  }), { value: t, jump: (u) => {
    o && cancelAnimationFrame(o), t.value = u, i.value = 0;
  }, start: s };
}
function li(e, l = {}) {
  const t = T(0), i = T(!1);
  let n = 0, o = 0, r = 0, s = 0, c = 0, u = null;
  const f = l.axis ?? "x", h = (k) => {
    if (k.button !== 0) return;
    const w = e.value;
    w && (u = k.pointerId, i.value = !0, n = k.clientX, o = k.clientY, r = f === "y" ? k.clientY : k.clientX, s = performance.now(), c = 0, w.setPointerCapture(k.pointerId));
  }, b = (k) => {
    if (!i.value || k.pointerId !== u) return;
    const w = performance.now(), z = f === "y" ? k.clientY : k.clientX, B = z - (f === "y" ? o : n), V = Math.max(1, w - s);
    c = (z - r) / V, r = z, s = w;
    let H = B;
    l.rubberBand && l.min !== void 0 && l.max !== void 0 && (H = ni(B, l.min, l.max)), t.value = H, l.onUpdate?.(H, c);
  }, _ = (k) => {
    if (!i.value || k.pointerId !== u) return;
    i.value = !1, u = null, l.onCommit?.(t.value, c);
    const w = e.value;
    w?.hasPointerCapture(k.pointerId) && w.releasePointerCapture(k.pointerId);
  }, $ = () => {
    t.value = 0, c = 0, i.value = !1;
  };
  return xe($), {
    offset: t,
    dragging: i,
    snapFromVelocity: To,
    onPointerDown: h,
    onPointerMove: b,
    onPointerUp: _,
    reset: $
  };
}
const Xn = 400, Qn = 300;
let ya = 0, Et = null;
function Jn() {
  const e = () => performance.now() < ya, l = () => {
    ya = performance.now() + Xn * 4, Et && clearTimeout(Et), Et = setTimeout(() => {
      ya = 0;
    }, Qn);
  };
  return { getShowDelay: (o = Xn) => e() ? 0 : o, onGroupEnter: () => l(), onGroupLeave: () => {
    Et && clearTimeout(Et), Et = setTimeout(() => {
      ya = 0;
    }, Qn);
  }, isWarm: e };
}
const Bo = (e) => e === "light" || e === "dark" || e === "system";
function xC(e = {}) {
  const l = e.storageKey === void 0 ? "v-theme" : e.storageKey, t = typeof window < "u";
  let i = e.default ?? "system";
  if (t && l)
    try {
      const _ = window.localStorage.getItem(l);
      Bo(_) && (i = _);
    } catch {
    }
  const n = T(i), o = T(!1);
  let r = null;
  const s = (_) => {
    o.value = _.matches;
  };
  t && typeof window.matchMedia == "function" && (r = window.matchMedia("(prefers-color-scheme: dark)"), o.value = r.matches, r.addEventListener?.("change", s));
  const c = g(
    () => n.value === "system" ? o.value ? "dark" : "light" : n.value
  ), u = () => {
    if (typeof document > "u") return null;
    const _ = e.target;
    return typeof _ == "function" ? _() : _ ?? document.documentElement;
  }, f = () => {
    u()?.setAttribute("data-theme", n.value);
  }, h = (_) => {
    if (n.value = _, f(), t && l)
      try {
        window.localStorage.setItem(l, _);
      } catch {
      }
  }, b = () => h(c.value === "dark" ? "light" : "dark");
  return f(), Yl() && rt(() => r?.removeEventListener?.("change", s)), { theme: n, resolvedTheme: c, setTheme: h, toggleTheme: b };
}
function Do() {
  return typeof window < "u" && typeof window.MediaRecorder < "u" && !!navigator.mediaDevices?.getUserMedia;
}
function LC(e = {}) {
  const l = e.sampleRate ?? 12, t = T("idle"), i = T(0), n = T(0), o = T([]), r = T(null), s = T(null);
  let c = null, u = null, f = null, h = null, b, _ = null, $ = null, k = [];
  function w() {
    if (!h) return;
    const O = new Uint8Array(h.fftSize);
    h.getByteTimeDomainData(O);
    let Y = 0;
    for (const te of O) Y += ((te - 128) / 128) ** 2;
    o.value = [...o.value, Math.min(1, Math.sqrt(Y / O.length) * 4)], i.value += 1 / l;
  }
  function z() {
    B(), b = setInterval(w, 1e3 / l);
  }
  function B() {
    b && clearInterval(b), b = void 0;
  }
  function V() {
    B(), c?.getTracks().forEach((O) => O.stop()), f?.close(), c = null, f = null, h = null;
  }
  async function H() {
    if (!Do()) {
      s.value = "Audio recording is not supported in this browser.";
      return;
    }
    M();
    try {
      c = await navigator.mediaDevices.getUserMedia({ audio: !0 });
    } catch (O) {
      s.value = O instanceof Error ? O.message : "Microphone permission denied.";
      return;
    }
    f = new AudioContext(), h = f.createAnalyser(), h.fftSize = 512, f.createMediaStreamSource(c).connect(h), u = new MediaRecorder(c, e.mimeType ? { mimeType: e.mimeType } : void 0), k = [], u.ondataavailable = (O) => {
      O.data.size && k.push(O.data);
    }, u.onstop = () => {
      r.value = new Blob(k, { type: u?.mimeType || "audio/webm" }), n.value = i.value, i.value = 0, t.value = "ready", V();
    }, u.start(), s.value = null, t.value = "recording", z();
  }
  function I() {
    t.value !== "recording" || !u || (u.pause(), B(), t.value = "paused");
  }
  function E() {
    t.value !== "paused" || !u || (u.resume(), z(), t.value = "recording");
  }
  function W() {
    u && (t.value === "recording" || t.value === "paused") && u.stop();
  }
  function x() {
    r.value && (_ || ($ = URL.createObjectURL(r.value), _ = new Audio($), _.ontimeupdate = () => {
      i.value = _?.currentTime ?? 0;
    }, _.onended = () => {
      i.value = 0, t.value = "ready";
    }), _.play(), t.value = "playing");
  }
  function S() {
    _?.pause(), t.value === "playing" && (t.value = "ready");
  }
  function M() {
    u && u.state !== "inactive" && (u.onstop = null, u.stop()), V(), _?.pause(), $ && URL.revokeObjectURL($), u = null, _ = null, $ = null, k = [], r.value = null, o.value = [], i.value = 0, n.value = 0, t.value = "idle";
  }
  return xe(M), { status: t, elapsed: i, duration: n, levels: o, blob: r, error: s, start: H, pause: I, resume: E, save: W, play: x, stop: S, discard: M };
}
const ii = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2 12H5L8 4L16 20L19 12H22"/>'
}, oi = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4L20 4C21.1046 4 22 4.8954 22 6L22 7C22 8.1046 21.1046 9 20 9L4 9C2.8954 9 2 8.1046 2 7L2 6C2 4.8954 2.8954 4 4 4ZM4 9L4 17C4 18.6569 5.3431 20 7 20L17 20C18.6569 20 20 18.6569 20 17L20 9M10 13L14 13"/>'
}, _t = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3C14.7614 3 17 5.23858 17 8C17 13 19 14 19 15C19 15.5523 18.5523 16 18 16H6C5.44772 16 5 15.5523 5 15C5 14 7 13 7 8C7 5.23858 9.23858 3 12 3ZM10.2679 20C10.6252 20.6188 11.2855 21 12 21C12.7145 21 13.3748 20.6188 13.7321 20"/>'
}, si = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 21V3H13C15.2091 3 17 4.7909 17 7C17 9.2091 15.2091 11 13 11M5 11H14C16.7614 11 19 13.2386 19 16C19 18.7614 16.7614 21 14 21H5"/>'
}, Ot = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4L8 4C10.2091 4 12 5.7909 12 8C12 5.7909 13.7909 4 16 4L20 4C21.1046 4 22 4.8954 22 6L22 15C22 16.1046 21.1046 17 20 17L15 17C13.3431 17 12 18.3431 12 20C12 18.3431 10.6569 17 9 17L4 17C2.8954 17 2 16.1046 2 15L2 6C2 4.8954 2.8954 4 4 4ZM12 8L12 20"/>'
}, da = {
  width: 24,
  height: 24,
  body: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M7 8L17 8C18.6569 8 20 9.3431 20 11L20 18C20 19.6569 18.6569 21 17 21L7 21C5.3431 21 4 19.6569 4 18L4 11C4 9.3431 5.3431 8 7 8ZM12 8L12 3.5M2 14.5L4 14.5M22 14.5L20 14.5M9 12L9 13M15 12L15 13M9 17L15 17"/><path fill="currentColor" d="M13.5 3.5C13.5 4.3284 12.8284 5 12 5C11.1716 5 10.5 4.3284 10.5 3.5C10.5 2.6716 11.1716 2 12 2C12.8284 2 13.5 2.6716 13.5 3.5Z" stroke="none"/></g>'
}, ri = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.25 6.5V6C8.25 4.3431 9.5931 3 11.25 3H12.75C14.4069 3 15.75 4.3431 15.75 6V6.5M2 10.5C6 12.75 18 12.75 22 10.5M9.5 12.1132V13.5C9.5 14.6046 10.3954 15.5 11.5 15.5H12.5C13.6046 15.5 14.5 14.6046 14.5 13.5V12.1132M5 6.5H19C20.6569 6.5 22 7.8431 22 9.5V18C22 19.6569 20.6569 21 19 21H5C3.3431 21 2 19.6569 2 18V9.5C2 7.8431 3.3431 6.5 5 6.5Z"/>'
}, Da = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 2H17C18.65685 2 20 3.34315 20 5V19C20 20.65685 18.65685 22 17 22H7C5.34315 22 4 20.65685 4 19V5C4 3.34315 5.34315 2 7 2ZM10 22V20C10 18.89543 10.89543 18 12 18C13.10457 18 14 18.89543 14 20V22M9 6V8M15 6V8M9 12V14M15 12V14"/>'
}, vt = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 5H18C19.6569 5 21 6.34315 21 8V18C21 19.6569 19.6569 21 18 21H6C4.34315 21 3 19.6569 3 18V8C3 6.34315 4.34315 5 6 5ZM7 11H17M8 3V7M16 3V7"/>'
}, it = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3L3 19C3 20.1046 3.8954 21 5 21L21 21M7 7L16 7M7 12L13 12M7 17L19 17"/>'
}, di = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3L3 19C3 20.1046 3.8954 21 5 21L21 21M7 17L8.7747 12.5633C8.9132 12.2171 9.2327 11.9767 9.6037 11.9396L18.3556 11.0644C18.7477 11.0252 19.0802 10.7594 19.2048 10.3856L21 5"/>'
}, Ra = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.268 10.4689L13.268 3.4689C17.1339 3.4689 20.268 6.6029 20.268 10.4689L13.268 10.4689ZM14.7321 14.4689L21.7321 14.4689C21.7321 16.9698 20.3979 19.2806 18.2321 20.5311L14.7321 14.4689ZM9.268 13.0048L12.768 19.067C11.7038 19.6814 10.4967 20.0048 9.268 20.0048C5.402 20.0048 2.268 16.8708 2.268 13.0048C2.268 9.1388 5.402 6.0048 9.2679 6.0048L9.268 13.0048Z"/>'
}, Se = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12L9.66667 17L19 7"/>'
}, Tn = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 9L12 4L17 9M7 15L12 20L17 15"/>'
}, Ut = {
  width: 24,
  height: 24,
  body: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2Z"/><path d="M9.6 9.4C9.6 8.0745 10.6745 7 12 7C13.3255 7 14.4 8.0745 14.4 9.4C14.4 10.3689 13.8174 11.2427 12.9231 11.6154C12.3641 11.8483 12 12.3944 12 13"/><path fill="currentColor" d="M13 17C13 17.5523 12.5523 18 12 18C11.4477 18 11 17.5523 11 17C11 16.4477 11.4477 16 12 16C12.5523 16 13 16.4477 13 17Z" stroke="none"/></g>'
}, ha = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6L12 12L17 12M12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2Z"/>'
}, ui = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 19L18 19C20.2091 19 22 17.2091 22 15C22 12.7909 20.2091 11 18 11C18 7.6863 15.3137 5 12 5C8.6863 5 6 7.6863 6 11C3.7909 11 2 12.7909 2 15C2 17.2091 3.7909 19 6 19Z"/>'
}, Wa = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.8284 4C15.4046 2.8015 14.2714 2 13 2H5C3.34315 2 2 3.34315 2 5V13C2 14.2714 2.8015 15.4046 4 15.8284M11 8H19C20.65684 8 22 9.34316 22 11V19C22 20.65684 20.65684 22 19 22H11C9.34316 22 8 20.65684 8 19V11C8 9.34316 9.34316 8 11 8Z"/>'
}, Pa = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 4L17 4C18.6569 4 20 5.3431 20 7L20 17C20 18.6569 18.6569 20 17 20L7 20C5.3431 20 4 18.6569 4 17L4 7C4 5.3431 5.3431 4 7 4ZM9 8L15 8C15.5523 8 16 8.4477 16 9L16 15C16 15.5523 15.5523 16 15 16L9 16C8.4477 16 8 15.5523 8 15L8 9C8 8.4477 8.4477 8 9 8ZM9 4L9 2M9 20L9 22M4 9L2 9M20 9L22 9M15 4L15 2M15 20L15 22M4 15L2 15M20 15L22 15"/>'
}, ci = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2 9H22M2 7C2 5.3431 3.3431 4 5 4H19C20.6569 4 22 5.3431 22 7V17C22 18.6569 20.6569 20 19 20H5C3.3431 20 2 18.6569 2 17V7Z"/>'
}, qa = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.2726 18.2591L2.0092 8.5876C1.8904 7.6784 2.9559 7.102 3.6518 7.699L6.5724 10.2043C7.052 10.6157 7.7881 10.4848 8.0964 9.9333L11.1271 4.512C11.5088 3.8293 12.4912 3.8293 12.8729 4.512L15.9036 9.9333C16.2119 10.4848 16.948 10.6157 17.4276 10.2043L20.3482 7.699C21.0441 7.102 22.1096 7.6784 21.9908 8.5876L20.7274 18.2591C20.5973 19.255 19.7487 20 18.7443 20L5.2557 20C4.2513 20 3.4027 19.255 3.2726 18.2591ZM2.8468 15L21.1532 15"/>'
}, vi = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 4C20 5.1046 16.4184 6 12 6C7.5816 6 4 5.1046 4 4C4 2.8954 7.5816 2 12 2C16.4184 2 20 2.8954 20 4ZM4 4L4 20C4 21.1046 7.5816 22 12 22C16.4184 22 20 21.1046 20 20L20 4M4 12C4 13.1046 7.5816 14 12 14C16.4184 14 20 13.1046 20 12"/>'
}, Zt = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.264 11.323L8.4058 4.646C8.7845 4.2343 9.3183 4 9.8778 4L19 4C20.6569 4 22 5.3431 22 7L22 17C22 18.6569 20.6569 20 19 20L9.8778 20C9.3183 20 8.7845 19.7657 8.4058 19.354L2.264 12.677C1.912 12.2943 1.912 11.7057 2.264 11.323ZM11 9L17 15M17 9L11 15"/>'
}, Oa = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 2L12 22M16 4L10 4C7.7909 4 6 5.7909 6 8C6 10.2091 7.7909 12 10 12L14 12C16.2091 12 18 13.7909 18 16C18 18.2091 16.2091 20 14 20L8 20"/>'
}, Nt = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6.7201 3.79L12.7201 2.0406C13.3601 1.854 14 2.3339 14 3.0006L14 22L6.7215 19.8892C6.2941 19.7653 6 19.3738 6 18.9288L6 4.7501C6 4.3056 6.2934 3.9145 6.7201 3.79ZM18 21L18 4C18 3.4477 17.5523 3 17 3L14 3M2 21L10.5517 21M14 21L22 21M11 11L11 13"/>'
}, En = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3V14M8 10L12 14L16 10M4 18V19C4 20.1046 4.89543 21 6 21H18C19.1046 21 20 20.1046 20 19V18"/>'
}, Ya = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2 12C3.0523 7.3229 7.206 4 12 4C16.794 4 20.9477 7.3229 22 12C20.9477 16.6771 16.794 20 12 20C7.206 20 3.0523 16.6771 2 12ZM15 12C15 13.6569 13.6569 15 12 15C10.3431 15 9 13.6569 9 12C9 10.3431 10.3431 9 12 9C13.6569 9 15 10.3431 15 12Z"/>'
}, Ee = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 2H8C5.79086 2 4 3.79086 4 6V18C4 20.2091 5.79086 22 8 22H16C18.2091 22 20 20.2091 20 18V8L14 2ZM14 2V5C14 6.65685 15.3431 8 17 8H20M8 13H12M8 17H16"/>'
}, fi = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 13.3739C4 13.7715 4.2356 14.1313 4.6 14.2904C5.6724 14.7584 6.8299 15 8 15C9.3952 15 10.7689 14.6566 12 14C13.2311 13.3434 14.6048 13 16 13C16.9123 13 17.8186 13.1469 18.6842 13.435C18.786 13.4688 18.8927 13.4861 19 13.4861C19.5523 13.4861 20 13.0384 20 12.4861L20 3.6261C20 3.2285 19.7644 2.8687 19.4 2.7096C18.3276 2.2416 17.1701 2 16 2C14.6048 2 13.2311 2.3434 12 3C10.7689 3.6566 9.3952 4 8 4C6.6048 4 5.2311 3.6566 4 3L4 22"/>'
}, Pe = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7C3 5.3431 4.3431 4 6 4L8.6716 4C9.202 4 9.7107 4.2107 10.0858 4.5858L11.4142 5.9142C11.7893 6.2893 12.298 6.5 12.8284 6.5L18 6.5C19.6569 6.5 21 7.8431 21 9.5L21 17C21 18.6569 19.6569 20 18 20L6 20C4.3431 20 3 18.6569 3 17Z"/>'
}, _n = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 15L7.4472 12.1056C7.786 11.428 8.4785 11 9.2361 11L19.9978 11C21.4451 11 22.4132 12.4897 21.8254 13.8123L19.6032 18.8123C19.2822 19.5345 18.5659 20 17.7756 20L4 20C2.8954 20 2 19.1046 2 18L2 6C2 4.8954 2.8954 4 4 4L7.3787 4C7.7765 4 8.158 4.158 8.4393 4.4393L9.5607 5.5607C9.842 5.842 10.2235 6 10.6213 6L17 6C18.1046 6 19 6.8954 19 8L19 11"/>'
}, gi = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 21V9C6.16667 12 8.2 18 15 18M6 9C7.65685 9 9 7.65685 9 6C9 4.34315 7.65685 3 6 3C4.34315 3 3 4.34315 3 6C3 7.65685 4.34315 9 6 9ZM18 21C19.6569 21 21 19.6569 21 18C21 16.3431 19.6569 15 18 15C16.3431 15 15 16.3431 15 18C15 19.6569 16.3431 21 18 21Z"/>'
}, hi = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12ZM2 12H22M12 2C14.6667 5 16 8.5 16 12C16 15.5 14.6667 19 12 22C9.33333 19 8 15.5 8 12C8 8.5 9.33333 5 12 2Z"/>'
}, Bn = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 3H18C19.65685 3 21 4.34315 21 6V18C21 19.65685 19.65685 21 18 21H6C4.34315 21 3 19.65685 3 18V6C3 4.34315 4.34315 3 6 3ZM12 3V21M3 12H21"/>'
}, mi = {
  width: 24,
  height: 24,
  body: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M5 11L19 11C20.6569 11 22 12.3431 22 14L22 17C22 18.6569 20.6569 20 19 20L5 20C3.3431 20 2 18.6569 2 17L2 14C2 12.3431 3.3431 11 5 11ZM2.4954 12.3486L4.1448 6.8506C4.6524 5.1587 6.2097 4 7.9761 4L16.0239 4C17.7903 4 19.3476 5.1587 19.8552 6.8506L21.5046 12.3486"/><path fill="currentColor" d="M19 15.5C19 16.3284 18.3284 17 17.5 17C16.6716 17 16 16.3284 16 15.5C16 14.6716 16.6716 14 17.5 14C18.3284 14 19 14.6716 19 15.5Z" stroke="none"/></g>'
}, Dn = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 21C7.4376 17.1033 2 13.75 2 8.75C2 5.5743 4.6862 3 8 3C9.5 3 10.8426 3.5459 12 4.5C13.1574 3.5459 14.5 3 16 3C19.3138 3 22 5.5743 22 8.75C22 13.75 16.5624 17.1033 12 21Z"/>'
}, Je = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.2928 9.4009L13.2928 3.4703C12.5468 2.8383 11.4532 2.8383 10.7072 3.4703L3.7072 9.4009C3.2586 9.7809 3 10.339 3 10.9268L3 19C3 20.1046 3.8954 21 5 21L19 21C20.1046 21 21 20.1046 21 19L21 10.9268C21 10.339 20.7414 9.7809 20.2928 9.4009ZM9 21V14H15V21"/>'
}, Na = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 4L19 4C20.6569 4 22 5.3431 22 7L22 17C22 18.6569 20.6569 20 19 20L5 20C3.3431 20 2 18.6569 2 17L2 7C2 5.3431 3.3431 4 5 4ZM11 10C11 11.1046 10.1046 12 9 12C7.8954 12 7 11.1046 7 10C7 8.8954 7.8954 8 9 8C10.1046 8 11 8.8954 11 10ZM5 20C5 17.7909 6.7909 16 9 16C11.2091 16 13 17.7909 13 20M15 10L18 10M15 14L18 14"/>'
}, qt = {
  width: 24,
  height: 24,
  body: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M6 3L18 3C19.6569 3 21 4.3431 21 6L21 18C21 19.6569 19.6569 21 18 21L6 21C4.3431 21 3 19.6569 3 18L3 6C3 4.3431 4.3431 3 6 3ZM3 18L7.9393 13.0607C8.5251 12.4749 9.4749 12.4749 10.0607 13.0607L12.0801 15.0801C12.6079 15.6079 13.4436 15.6673 14.0408 15.2194L15.9592 13.7806C16.5564 13.3327 17.3921 13.3921 17.9199 13.9199L21 17"/><path fill="currentColor" d="M9.5 7.5C9.5 8.3284 8.8284 9 8 9C7.1716 9 6.5 8.3284 6.5 7.5C6.5 6.6716 7.1716 6 8 6C8.8284 6 9.5 6.6716 9.5 7.5Z" stroke="none"/></g>'
}, bi = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.6794 4L15.3206 4C16.364 4 17.3325 4.5422 17.878 5.4317L21.5574 11.4317C21.8468 11.9036 22 12.4464 22 13L22 17C22 18.6569 20.6569 20 19 20L5 20C3.3431 20 2 18.6569 2 17L2 13C2 12.4464 2.1532 11.9036 2.4426 11.4317L6.122 5.4317C6.6675 4.5422 7.636 4 8.6794 4ZM2 13L8 13L10 16L14 16L16 13L22 13"/>'
}, Xe = {
  width: 24,
  height: 24,
  body: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2Z"/><path d="M12 12V16"/><path fill="currentColor" d="M13 8C13 8.5523 12.5523 9 12 9C11.4477 9 11 8.5523 11 8C11 7.4477 11.4477 7 12 7C12.5523 7 13 7.4477 13 8Z" stroke="none"/></g>'
}, pi = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 3H21M3 21H14M16 3L9 21"/>'
}, yi = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 12C10 14.2091 8.2091 16 6 16C3.7909 16 2 14.2091 2 12C2 9.7909 3.7909 8 6 8C8.2091 8 10 9.7909 10 12ZM10 12L22 12M17 12L17 16M21 12L21 16"/>'
}, _i = {
  width: 24,
  height: 24,
  body: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M5 4L19 4C20.6569 4 22 5.3431 22 7L22 17C22 18.6569 20.6569 20 19 20L5 20C3.3431 20 2 18.6569 2 17L2 7C2 5.3431 3.3431 4 5 4ZM8 16L16 16"/><path fill="currentColor" d="M5.5 7L6.5 7C6.7761 7 7 7.2239 7 7.5L7 8.5C7 8.7761 6.7761 9 6.5 9L5.5 9C5.2239 9 5 8.7761 5 8.5L5 7.5C5 7.2239 5.2239 7 5.5 7ZM9.5 7L10.5 7C10.7761 7 11 7.2239 11 7.5L11 8.5C11 8.7761 10.7761 9 10.5 9L9.5 9C9.2239 9 9 8.7761 9 8.5L9 7.5C9 7.2239 9.2239 7 9.5 7ZM13.5 7L14.5 7C14.7761 7 15 7.2239 15 7.5L15 8.5C15 8.7761 14.7761 9 14.5 9L13.5 9C13.2239 9 13 8.7761 13 8.5L13 7.5C13 7.2239 13.2239 7 13.5 7ZM17.5 7L18.5 7C18.7761 7 19 7.2239 19 7.5L19 8.5C19 8.7761 18.7761 9 18.5 9L17.5 9C17.2239 9 17 8.7761 17 8.5L17 7.5C17 7.2239 17.2239 7 17.5 7ZM5.5 11L6.5 11C6.7761 11 7 11.2239 7 11.5L7 12.5C7 12.7761 6.7761 13 6.5 13L5.5 13C5.2239 13 5 12.7761 5 12.5L5 11.5C5 11.2239 5.2239 11 5.5 11ZM9.5 11L10.5 11C10.7761 11 11 11.2239 11 11.5L11 12.5C11 12.7761 10.7761 13 10.5 13L9.5 13C9.2239 13 9 12.7761 9 12.5L9 11.5C9 11.2239 9.2239 11 9.5 11ZM13.5 11L14.5 11C14.7761 11 15 11.2239 15 11.5L15 12.5C15 12.7761 14.7761 13 14.5 13L13.5 13C13.2239 13 13 12.7761 13 12.5L13 11.5C13 11.2239 13.2239 11 13.5 11ZM17.5 11L18.5 11C18.7761 11 19 11.2239 19 11.5L19 12.5C19 12.7761 18.7761 13 18.5 13L17.5 13C17.2239 13 17 12.7761 17 12.5L17 11.5C17 11.2239 17.2239 11 17.5 11Z" stroke="none"/></g>'
}, Ht = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12.4382 2.1011L21.4382 6.4886C22.1873 6.8538 22.1873 7.9212 21.4382 8.2864L12.4382 12.6739C12.1616 12.8087 11.8384 12.8087 11.5618 12.6739L2.5618 8.2864C1.8127 7.9212 1.8127 6.8538 2.5618 6.4886L11.5618 2.1011C11.8384 1.9663 12.1616 1.9663 12.4382 2.1011ZM2 12.625L11.5618 17.2864C11.8384 17.4212 12.1616 17.4212 12.4382 17.2864L22 12.625M2 17.2375L11.5618 21.8989C11.8384 22.0337 12.1616 22.0337 12.4382 21.8989L22 17.2375"/>'
}, lt = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 3H9C9.55228 3 10 3.44772 10 4V11C10 11.55228 9.55228 12 9 12H4C3.44772 12 3 11.55228 3 11V4C3 3.44772 3.44772 3 4 3ZM4 16H9C9.55228 16 10 16.44772 10 17V20C10 20.55228 9.55228 21 9 21H4C3.44772 21 3 20.55228 3 20V17C3 16.44772 3.44772 16 4 16ZM15 3H20C20.55228 3 21 3.44772 21 4V7C21 7.55228 20.55228 8 20 8H15C14.44772 8 14 7.55228 14 7V4C14 3.44772 14.44772 3 15 3ZM15 12H20C20.55228 12 21 12.44772 21 13V20C21 20.55228 20.55228 21 20 21H15C14.44772 21 14 20.55228 14 20V13C14 12.44772 14.44772 12 15 12Z"/>'
}, Xa = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.1883 18.4383C7.5084 19.1181 6.5864 19.5 5.625 19.5C4.6636 19.5 3.7416 19.1181 3.0617 18.4383C2.3819 17.7584 2 16.8364 2 15.875C2 14.9136 2.3819 13.9916 3.0617 13.3117L8.1867 8.1867C8.8666 7.5069 9.7886 7.125 10.75 7.125C11.7114 7.125 12.6334 7.5069 13.3133 8.1867C13.9931 8.8666 14.375 9.7886 14.375 10.75C14.375 11.7114 13.9931 12.6334 13.3133 13.3133M15.8117 5.5617C16.4916 4.8819 17.4136 4.5 18.375 4.5C19.3364 4.5 20.2584 4.8819 20.9383 5.5617C21.6181 6.2416 22 7.1636 22 8.125C22 9.0864 21.6181 10.0084 20.9383 10.6883L15.8133 15.8133C15.1334 16.4931 14.2114 16.875 13.25 16.875C12.2886 16.875 11.3666 16.4931 10.6867 15.8133C10.0069 15.1334 9.625 14.2114 9.625 13.25C9.625 12.2886 10.0069 11.3666 10.6867 10.6867"/>'
}, Qa = {
  width: 24,
  height: 24,
  body: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path fill="currentColor" d="M5 5C5 5.8284 4.3284 6.5 3.5 6.5C2.6716 6.5 2 5.8284 2 5C2 4.1716 2.6716 3.5 3.5 3.5C4.3284 3.5 5 4.1716 5 5ZM5 12C5 12.8284 4.3284 13.5 3.5 13.5C2.6716 13.5 2 12.8284 2 12C2 11.1716 2.6716 10.5 3.5 10.5C4.3284 10.5 5 11.1716 5 12ZM5 19C5 19.8284 4.3284 20.5 3.5 20.5C2.6716 20.5 2 19.8284 2 19C2 18.1716 2.6716 17.5 3.5 17.5C4.3284 17.5 5 18.1716 5 19Z" stroke="none"/><path d="M8 5H21M8 12H21M8 19H21"/></g>'
}, Rn = {
  width: 24,
  height: 24,
  body: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M7.5 10V6.5C7.5 4.01472 9.51472 2 12 2C14.4853 2 16.5 4.01472 16.5 6.5V10M4 13V19C4 20.6569 5.34315 22 7 22H17C18.6569 22 20 20.6569 20 19V13C20 11.3431 18.6569 10 17 10H7C5.34315 10 4 11.3431 4 13Z"/><path fill="currentColor" d="M13.5 16C13.5 16.8284 12.8284 17.5 12 17.5C11.1716 17.5 10.5 16.8284 10.5 16C10.5 15.1716 11.1716 14.5 12 14.5C12.8284 14.5 13.5 15.1716 13.5 16Z" stroke="none"/></g>'
}, Lt = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 4H19C20.6569 4 22 5.34315 22 7V17C22 18.6569 20.6569 20 19 20H5C3.34315 20 2 18.6569 2 17V7C2 5.34315 3.34315 4 5 4ZM2 7L11.2929 11C11.7154 11.2817 12.2846 11.2817 12.7071 11L22 7"/>'
}, St = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.5686 16.353 C2.915 14.8839 2 12.9769 2 11 C2 6.5817 6.4772 3 12 3 C17.5228 3 22 6.5817 22 11 C22 15.4183 17.5228 19 12 19 C11.1845 19 10.3721 18.9202 9.5808 18.7624 L5 21 L4.5686 16.353 Z"/>'
}, ki = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 4H19C20.65685 4 22 5.34315 22 7V13C22 14.65685 20.65685 16 19 16H5C3.34315 16 2 14.65685 2 13V7C2 5.34315 3.34315 4 5 4ZM12 16V20M8 20H16"/>'
}, ma = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12C21 16.9706 16.9706 21 12 21C7.0294 21 3 16.9706 3 12C3 7.0294 7.0294 3 12 3C9.9618 5.5477 10.1652 9.2206 12.4723 11.5277C14.7794 13.8348 18.4523 14.0382 21 12Z"/>'
}, qe = {
  width: 24,
  height: 24,
  body: '<path fill="currentColor" d="M7 12C7 13.1045 6.1045 14 5 14C3.8955 14 3 13.1045 3 12C3 10.8955 3.8955 10 5 10C6.1045 10 7 10.8955 7 12ZM14 12C14 13.1045 13.1045 14 12 14C10.8955 14 10 13.1045 10 12C10 10.8955 10.8955 10 12 10C13.1045 10 14 10.8955 14 12ZM21 12C21 13.1045 20.1045 14 19 14C17.8955 14 17 13.1045 17 12C17 10.8955 17.8955 10 19 10C20.1045 10 21 10.8955 21 12Z"/>'
}, Kt = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12L2 12M5 15L2 12L5 9M15 12L22 12M19 9L22 12L19 15M12 9L12 2M9 5L12 2L15 5M12 15L12 22M15 19L12 22L9 19"/>'
}, wi = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21.0237 7.6904L9.8567 18.8573L2 22L5.1427 14.1433L16.3096 2.9763C16.9348 2.3512 17.7826 2 18.6667 2C19.5507 2 20.3986 2.3512 21.0237 2.9763C21.6488 3.6014 22 4.4493 22 5.3333C22 6.2174 21.6488 7.0652 21.0237 7.6904ZM15.0638 4.2222L19.7778 8.9362M13.1111 22L22 22"/>'
}, Pn = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 6C6 5.2291 6.4431 4.5268 7.1389 4.1949C7.8347 3.8629 8.6593 3.9605 9.2585 4.4456L17.6292 11.2228C17.8638 11.4127 18 11.6983 18 12C18 12.3017 17.8638 12.5873 17.6292 12.7772L9.2585 19.5544C8.6593 20.0395 7.8347 20.1371 7.1389 19.8051C6.4431 19.4732 6 18.7709 6 18Z"/>'
}, Ha = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7L16 7C17.6569 7 19 8.3431 19 10L19 11C19 14.866 15.866 18 12 18C8.134 18 5 14.866 5 11L5 10C5 8.3431 6.3431 7 8 7ZM9 2L9 7M15 2L15 7M12 18L12 22"/>'
}, Oe = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12H19M11.995 19.005V5.005"/>'
}, Ka = {
  width: 24,
  height: 24,
  body: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M21.3092 8.3477C21.7657 9.5113 22 10.7501 22 12C22 17.5228 17.5228 22 12 22C6.4772 22 2 17.5228 2 12C2 6.4772 6.4772 2 12 2C14.6522 2 17.1957 3.0536 19.0711 4.9289L12 12M16.2426 7.7574C15.1174 6.6321 13.5913 6 12 6C8.6863 6 6 8.6863 6 12C6 15.3137 8.6863 18 12 18C15.3137 18 18 15.3137 18 12C18 11.8887 17.9969 11.7773 17.9907 11.6661"/><path fill="currentColor" d="M13.5 12C13.5 12.8284 12.8284 13.5 12 13.5C11.1716 13.5 10.5 12.8284 10.5 12C10.5 11.1716 11.1716 10.5 12 10.5C12.8284 10.5 13.5 11.1716 13.5 12Z" stroke="none"/></g>'
}, $i = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9H12M8 13H16M4 5C4 3.34315 5.34315 2 7 2H17C18.6569 2 20 3.34315 20 5V20L16 22L12 20L8 22L4 20V5Z"/>'
}, Ci = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6.8103 13.5269L10.4731 17.1897L10.4731 18.5061C10.4731 19.0584 10.9208 19.5061 11.4731 19.5061C11.5903 19.5061 11.7066 19.4855 11.8167 19.4452L16.0739 17.8877C16.4681 17.7434 16.7303 17.3683 16.7303 16.9486L16.7303 12.7638C19.9046 10.5186 21.8524 6.9232 21.9992 3.0378C21.9997 3.0252 21.9999 3.0126 21.9999 3.0001C21.9999 2.4478 21.5522 2.0001 20.9999 2.0001C20.9874 2.0001 20.9748 2.0003 20.9622 2.0008C17.0768 2.1476 13.4814 4.0954 11.2362 7.2697L7.0514 7.2697C6.6317 7.2697 6.2566 7.5319 6.1123 7.9261L4.5548 12.1833C4.5145 12.2934 4.4939 12.4097 4.4939 12.5269C4.4939 13.0792 4.9416 13.5269 5.4939 13.5269L6.8103 13.5269ZM10.4731 17.1897L16.7303 12.7638M6.8103 13.5269L11.2362 7.2697M3.0955 21.9954L4.4932 21.8613C5.6003 21.7551 6.4454 20.8251 6.4454 19.7129C6.4454 18.5209 5.4791 17.5546 4.2871 17.5546C3.1749 17.5546 2.2449 18.3997 2.1387 19.5068L2.0046 20.9045C2.0016 20.9362 2.0001 20.9681 2.0001 20.9999C2.0001 21.5522 2.4478 21.9999 3.0001 21.9999C3.0319 21.9999 3.0638 21.9984 3.0955 21.9954Z"/>'
}, zi = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.2117 10.0593C3.071 10.6966 3 11.3473 3 12C3 16.9706 7.0294 21 12 21C16.9706 21 21 16.9706 21 12C21 7.0294 16.9706 3 12 3C9.5169 3 7.1441 4.0259 5.4432 5.8349M4.2857 3L4.7293 6.105C4.7683 6.3784 5.0216 6.5683 5.295 6.5293L8.4 6.0857"/>'
}, Ii = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.7883 10.0593C20.929 10.6966 21 11.3473 21 12C21 16.9706 16.9706 21 12 21C7.0294 21 3 16.9706 3 12C3 7.0294 7.0294 3 12 3C14.4831 3 16.8559 4.0259 18.5568 5.8349M19.7143 3L19.2707 6.105C19.2317 6.3784 18.9784 6.5683 18.705 6.5293L15.6 6.0857"/>'
}, xi = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8V6C3 4.34315 4.34315 3 6 3H8M16 3H18C19.6569 3 21 4.34315 21 6V8M21 16V18C21 19.6569 19.6569 21 18 21H16M8 21H6C4.34315 21 3 19.6569 3 18V16"/>'
}, et = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10ZM15 15L21 21"/>'
}, Fa = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.7164 7.7054L22 2L16.2946 21.2836C16.0554 22.0918 14.985 22.2598 14.5098 21.5637L9.9303 14.8559C9.7195 14.5471 9.4529 14.2805 9.1441 14.0697L2.4363 9.4902C1.7402 9.015 1.9082 7.9446 2.7164 7.7054ZM9.6113 14.3887L22 2"/>'
}, We = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.5 4.8845C13.5 5.3482 13.8221 5.7434 14.2571 5.9041C14.4124 5.9615 14.5649 6.0247 14.7143 6.0933C15.1356 6.2869 15.6427 6.2353 15.9706 5.9076L16.5966 5.2819C16.9872 4.8916 17.6202 4.8917 18.0106 5.2821L18.7175 5.989C19.1081 6.3796 19.108 7.0129 18.7173 7.4034L18.0922 8.0283C17.7641 8.3562 17.7124 8.8636 17.9062 9.2851C17.975 9.4347 18.0383 9.5874 18.0958 9.7429C18.2566 10.1779 18.6518 10.5 19.1155 10.5L20 10.5C20.5523 10.5 21 10.9477 21 11.5L21 12.5C21 13.0523 20.5523 13.5 20 13.5L19.1155 13.5C18.6518 13.5 18.2566 13.8221 18.0956 14.257C18.0381 14.4123 17.9749 14.5648 17.9061 14.7143C17.7123 15.1355 17.7639 15.6428 18.0918 15.9707L18.7177 16.5966C19.1082 16.9871 19.1082 17.6203 18.7177 18.0108L18.0108 18.7177C17.6203 19.1082 16.9871 19.1082 16.5966 18.7177L15.9707 18.0918C15.6428 17.7639 15.1355 17.7123 14.7141 17.9058C14.5647 17.9745 14.4123 18.0376 14.2571 18.0949C13.8221 18.2556 13.5 18.6508 13.5 19.1145L13.5 20C13.5 20.5523 13.0523 21 12.5 21L11.5 21C10.9477 21 10.5 20.5523 10.5 20L10.5 19.1145C10.5 18.6508 10.1779 18.2556 9.7429 18.0951C9.5874 18.0377 9.4348 17.9746 9.2852 17.9059C8.8636 17.7124 8.3562 17.7641 8.0283 18.0922L7.4034 18.7173C7.0129 19.108 6.3796 19.1081 5.989 18.7175L5.2821 18.0106C4.8917 17.6202 4.8916 16.9872 5.2819 16.5966L5.9076 15.9706C6.2353 15.6427 6.2869 15.1356 6.0933 14.7143C6.0247 14.5649 5.9615 14.4124 5.9041 14.2571C5.7434 13.8221 5.3482 13.5 4.8845 13.5L4 13.5C3.4477 13.5 3 13.0523 3 12.5L3 11.5C3 10.9477 3.4477 10.5 4 10.5L4.8845 10.5C5.3482 10.5 5.7434 10.1779 5.904 9.7429C5.9614 9.5874 6.0245 9.4346 6.0933 9.285C6.2867 8.8635 6.2351 8.3562 5.9072 8.0283L5.2823 7.4034C4.8918 7.0129 4.8918 6.3797 5.2823 5.9892L5.9892 5.2823C6.3797 4.8918 7.0129 4.8918 7.4034 5.2823L8.0283 5.9072C8.3562 6.2351 8.8635 6.2867 9.285 6.0933C9.4346 6.0245 9.5874 5.9614 9.7429 5.904C10.1779 5.7434 10.5 5.3482 10.5 4.8845L10.5 4C10.5 3.4477 10.9477 3 11.5 3L12.5 3C13.0523 3 13.5 3.4477 13.5 4L13.5 4.8845ZM12 9.5C13.3807 9.5 14.5 10.6193 14.5 12C14.5 13.3807 13.3807 14.5 12 14.5C10.6193 14.5 9.5 13.3807 9.5 12C9.5 10.6193 10.6193 9.5 12 9.5Z"/>'
}, ua = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.4551 9.9845L14.5449 7.0155M9.4551 14.0155L14.5449 16.9845M21 5C21 6.6569 19.6569 8 18 8C16.3431 8 15 6.6569 15 5C15 3.3431 16.3431 2 18 2C19.6569 2 21 3.3431 21 5ZM9 12C9 13.6569 7.6569 15 6 15C4.3431 15 3 13.6569 3 12C3 10.3431 4.3431 9 6 9C7.6569 9 9 10.3431 9 12ZM21 19C21 20.6569 19.6569 22 18 22C16.3431 22 15 20.6569 15 19C15 17.3431 16.3431 16 18 16C19.6569 16 21 17.3431 21 19Z"/>'
}, ca = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.18251 5.16845C7.83034 4.85425 9.82952 3.53222 11.0242 2.37315C11.537 1.87562 12.463 1.87562 12.9758 2.37315C14.1705 3.53222 16.1697 4.85425 18.8175 5.16845C19.4672 5.24554 20 5.75056 20 6.38285V12.5708C20 14.3452 19.7111 16.1513 18.612 17.5729C17.4097 19.1277 15.5033 20.8703 12.8298 21.8525C12.2945 22.0492 11.7055 22.0492 11.1702 21.8525C8.49668 20.8703 6.59026 19.1277 5.38804 17.5729C4.28885 16.1513 4 14.3452 4 12.5708V6.38285C4 5.75056 4.53284 5.24554 5.18251 5.16845Z"/>'
}, Li = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5L12 5M21 5L16 5M16 3L16 7M3 12L10 12M21 12L14 12M10 10L10 14M3 19L10 19M21 19L14 19M14 17L14 21"/>'
}, yt = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.4651 9.1794L16.7409 12.4141C16.8933 12.8006 17.1994 13.1067 17.5859 13.2591L20.8206 14.5349C21.0117 14.6102 21.1372 14.7947 21.1372 15C21.1372 15.2053 21.0117 15.3898 20.8206 15.4651L17.5859 16.7409C17.1994 16.8933 16.8933 17.1994 16.7409 17.5859L15.4651 20.8206C15.3898 21.0117 15.2053 21.1372 15 21.1372C14.7947 21.1372 14.6102 21.0117 14.5349 20.8206L13.2591 17.5859C13.1067 17.1994 12.8006 16.8933 12.4141 16.7409L9.1794 15.4651C8.9883 15.3898 8.8628 15.2053 8.8628 15C8.8628 14.7947 8.9883 14.6102 9.1794 14.5349L12.4141 13.2591C12.8006 13.1067 13.1067 12.8006 13.2591 12.4141L14.5349 9.1794C14.6102 8.9883 14.7947 8.8628 15 8.8628C15.2053 8.8628 15.3898 8.9883 15.4651 9.1794ZM6.7151 3.1794L7.2131 4.4419C7.3655 4.8285 7.6715 5.1345 8.0581 5.2869L9.3206 5.7849C9.5117 5.8602 9.6372 6.0447 9.6372 6.25C9.6372 6.4553 9.5117 6.6398 9.3206 6.7151L8.0581 7.2131C7.6715 7.3655 7.3655 7.6715 7.2131 8.0581L6.7151 9.3206C6.6398 9.5117 6.4553 9.6372 6.25 9.6372C6.0447 9.6372 5.8602 9.5117 5.7849 9.3206L5.2869 8.0581C5.1345 7.6715 4.8285 7.3655 4.4419 7.2131L3.1794 6.7151C2.9883 6.6398 2.8628 6.4553 2.8628 6.25C2.8628 6.0447 2.9883 5.8602 3.1794 5.7849L4.4419 5.2869C4.8285 5.1345 5.1345 4.8285 5.2869 4.4419L5.7849 3.1794C5.8602 2.9883 6.0447 2.8628 6.25 2.8628C6.4553 2.8628 6.6398 2.9883 6.7151 3.1794Z"/>'
}, va = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 3H18C19.6569 3 21 4.34315 21 6V18C21 19.6569 19.6569 21 18 21H6C4.34315 21 3 19.6569 3 18V6C3 4.34315 4.34315 3 6 3Z"/>'
}, fa = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.5386 2.8073C11.6164 2.6212 11.7983 2.5 12 2.5C12.2017 2.5 12.3836 2.6212 12.4614 2.8073L14.87 8.5744C14.9422 8.7473 15.1049 8.8653 15.2916 8.8802L21.5398 9.379C21.7413 9.3951 21.9133 9.531 21.9756 9.7233C22.0379 9.9157 21.9783 10.1266 21.8245 10.2578L17.0671 14.3162C16.924 14.4383 16.8615 14.6302 16.9053 14.8131L18.3593 20.8835C18.4064 21.0798 18.3307 21.2851 18.1675 21.404C18.0044 21.5229 17.7857 21.532 17.6132 21.4271L12.2598 18.1708C12.1002 18.0737 11.8998 18.0737 11.7402 18.1708L6.3868 21.4271C6.2143 21.532 5.9956 21.5229 5.8325 21.404C5.6693 21.2851 5.5936 21.0798 5.6407 20.8835L7.0947 14.8131C7.1385 14.6302 7.076 14.4383 6.9329 14.3162L2.1755 10.2578C2.0217 10.1266 1.962 9.9157 2.0244 9.7233C2.0867 9.531 2.2587 9.3951 2.4602 9.379L8.7084 8.8802C8.8951 8.8653 9.0578 8.7473 9.13 8.5744Z"/>'
}, ba = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16.5 12C16.5 14.4854 14.4854 16.5 12 16.5C9.5147 16.5 7.5 14.4854 7.5 12C7.5 9.5147 9.5147 7.5 12 7.5C14.4854 7.5 16.5 9.5147 16.5 12ZM20.5 12L22 12M18.0104 18.0104L19.0711 19.0711M12 20.5L12 22M5.9896 18.0104L4.9289 19.0711M3.5 12L2 12M5.9896 5.9896L4.9289 4.9289M12 3.5L12 2M18.0104 5.9896L19.0711 4.9289"/>'
}, Si = {
  width: 24,
  height: 24,
  body: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M2 5C2 3.343146 3.343146 2 5 2L11.171573 2C11.702006 2 12.210714 2.210714 12.585786 2.585786L21.414213 11.414213C22.195262 12.195262 22.195262 13.461592 21.414213 14.24264L14.24264 21.414213C13.461592 22.195262 12.195262 22.195262 11.414213 21.414213L2.585786 12.585786C2.210714 12.210714 2 11.702006 2 11.171573Z"/><path fill="currentColor" d="M9.5 8C9.5 8.8284 8.8284 9.5 8 9.5C7.1716 9.5 6.5 8.8284 6.5 8C6.5 7.1716 7.1716 6.5 8 6.5C8.8284 6.5 9.5 7.1716 9.5 8Z" stroke="none"/></g>'
}, ga = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2 17L8.5 10.5L13.5 15.5L21.4 7.6M16 7H21.5C21.7761 7 22 7.22386 22 7.5V13"/>'
}, Qe = {
  width: 24,
  height: 24,
  body: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M14.4051 4.39215C13.3181 2.53595 10.6819 2.53595 9.5949 4.39215L2.40063 16.6777C1.28536 18.5822 2.63072 21 4.80572 21H19.1943C21.3693 21 22.7146 18.5822 21.5994 16.6777L14.4051 4.39215Z"/><path d="M12 9V13"/><path fill="currentColor" d="M13 17C13 17.5523 12.5523 18 12 18C11.4477 18 11 17.5523 11 17C11 16.4477 11.4477 16 12 16C12.5523 16 13 16.4477 13 17Z" stroke="none"/></g>'
}, Ai = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 3L6 11C6 14.3137 8.6863 17 12 17C15.3137 17 18 14.3137 18 11L18 3M3 21H21"/>'
}, Yt = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 14H13C16.3137 14 19 16.6863 19 20C19 20.5523 18.5523 21 18 21H6C5.44772 21 5 20.5523 5 20C5 16.6863 7.68629 14 11 14ZM12 4C13.6569 4 15 5.34315 15 7C15 8.65685 13.6569 10 12 10C10.3431 10 9 8.65685 9 7C9 5.34315 10.3431 4 12 4Z"/>'
}, On = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 4V10M16 7H22M8 14H10C13.3137 14 16 16.6863 16 20C16 20.5523 15.5523 21 15 21H3C2.44772 21 2 20.5523 2 20C2 16.6863 4.68629 14 8 14ZM9 4C10.6569 4 12 5.34315 12 7C12 8.65685 10.6569 10 9 10C7.34315 10 6 8.65685 6 7C6 5.34315 7.34315 4 9 4Z"/>'
}, ct = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 14H10C13.3137 14 16 16.6863 16 20C16 20.5523 15.5523 21 15 21H3C2.44772 21 2 20.5523 2 20C2 16.6863 4.68629 14 8 14ZM9 4C10.6569 4 12 5.34315 12 7C12 8.65685 10.6569 10 9 10C7.34315 10 6 8.65685 6 7C6 5.34315 7.34315 4 9 4ZM16 4C17.6569 4 19 5.34315 19 7C19 8.65685 17.6569 10 16 10M18.3333 14.4713C20.554 15.409 22 17.589 22 20C22 20.5523 21.5523 21 21 21"/>'
}, Mi = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3L15 3C16.6569 3 18 4.3431 18 6L18 7C19.6569 7 21 8.3431 21 10L21 18C21 19.6569 19.6569 21 18 21L6 21C4.3431 21 3 19.6569 3 18L3 5C3 3.8954 3.8954 3 5 3ZM3 5C3 6.1046 3.8954 7 5 7L18 7M21 12L18 12C16.8954 12 16 12.8954 16 14C16 15.1046 16.8954 16 18 16L21 16"/>'
}, It = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12.9611 3.1513L3.1443 13.1497C3.0525 13.2432 3.001 13.369 3.001 13.5C3.001 13.7761 3.2249 14 3.501 14L9.8656 14C10.4178 14 10.8656 14.4477 10.8656 15C10.8656 15.0419 10.8629 15.0839 10.8577 15.1255L10.1861 20.4357C10.1834 20.4565 10.1821 20.4774 10.1821 20.4984C10.1821 20.7745 10.406 20.9984 10.6821 20.9984C10.8163 20.9984 10.9449 20.9445 11.0389 20.8487L20.8557 10.8503C20.9475 10.7568 20.999 10.631 20.999 10.5C20.999 10.2239 20.7751 10 20.499 10L14.1344 10C13.5822 10 13.1344 9.5523 13.1344 9C13.1344 8.9581 13.1371 8.9161 13.1423 8.8745L13.8139 3.5643C13.8166 3.5435 13.8179 3.5226 13.8179 3.5016C13.8179 3.2255 13.594 3.0016 13.3179 3.0016C13.1837 3.0016 13.0551 3.0555 12.9611 3.1513Z"/>'
}, SC = [
  "activity",
  "agent",
  "ai",
  "alert",
  "analytics",
  "archive",
  "bell",
  "billing",
  "bold",
  "bolt",
  "book",
  "bot",
  "briefcase",
  "building",
  "calendar",
  "campaigns",
  "canvas",
  "chart",
  "chart-line",
  "chat",
  "check",
  "clock",
  "cloud",
  "command",
  "companies",
  "connectors",
  "contact",
  "contacts",
  "cpu",
  "crown",
  "dashboard",
  "database",
  "delete",
  "design",
  "doc",
  "document",
  "dollar",
  "dollar-sign",
  "door-open",
  "download",
  "duplicate",
  "edit",
  "email",
  "exceptions",
  "eye",
  "file",
  "fire",
  "flag",
  "folder",
  "globe",
  "grid",
  "heart",
  "help",
  "help-circle",
  "home",
  "image",
  "inbox",
  "info",
  "integrations",
  "italic",
  "key",
  "layers",
  "link",
  "list",
  "lock",
  "log-out",
  "logout",
  "mail",
  "message",
  "monitor",
  "moon",
  "more",
  "more-h",
  "more-horizontal",
  "move",
  "move-to",
  "new",
  "notifications",
  "open",
  "overview",
  "pan",
  "pie",
  "pie-chart",
  "play",
  "plug",
  "plus",
  "projects",
  "radar",
  "receipt",
  "redo",
  "rocket",
  "save",
  "scan",
  "search",
  "security",
  "select",
  "send",
  "settings",
  "share",
  "shield",
  "signal",
  "slack",
  "sliders",
  "sort",
  "sparkle",
  "sparkles",
  "square",
  "star",
  "sun",
  "tag",
  "tasks",
  "team",
  "templates",
  "trash",
  "trending",
  "trending-up",
  "underline",
  "undo",
  "user",
  "user-plus",
  "users",
  "wallet",
  "warning",
  "workbench",
  "workflow",
  "zap",
  "zoom"
], Ro = {
  activity: ii,
  agent: da,
  ai: Pa,
  alert: Qe,
  analytics: it,
  archive: oi,
  bell: _t,
  billing: ci,
  bold: si,
  bolt: It,
  book: Ot,
  bot: da,
  briefcase: ri,
  building: Da,
  calendar: vt,
  campaigns: Fa,
  canvas: lt,
  chart: it,
  "chart-line": di,
  chat: St,
  check: Se,
  clock: ha,
  cloud: ui,
  command: _i,
  companies: Da,
  connectors: Ha,
  contact: Na,
  contacts: Na,
  cpu: Pa,
  crown: qa,
  dashboard: Je,
  database: vi,
  delete: Zt,
  design: lt,
  doc: Ee,
  document: Ee,
  dollar: Oa,
  "dollar-sign": Oa,
  "door-open": Nt,
  download: En,
  duplicate: Wa,
  edit: wi,
  email: Lt,
  exceptions: Qe,
  eye: Ya,
  file: Ee,
  fire: yt,
  flag: fi,
  folder: Pe,
  globe: hi,
  grid: Bn,
  heart: Dn,
  help: Ut,
  "help-circle": Ut,
  home: Je,
  image: qt,
  inbox: bi,
  info: Xe,
  integrations: It,
  italic: pi,
  key: yi,
  layers: Ht,
  link: Xa,
  list: Qa,
  lock: Rn,
  "log-out": Nt,
  logout: Nt,
  mail: Lt,
  message: St,
  monitor: ki,
  moon: ma,
  more: qe,
  "more-h": qe,
  "more-horizontal": qe,
  move: Kt,
  "move-to": Kt,
  new: Oe,
  notifications: _t,
  open: _n,
  overview: lt,
  pan: Kt,
  pie: Ra,
  "pie-chart": Ra,
  play: Pn,
  plug: Ha,
  plus: Oe,
  projects: Pe,
  radar: Ka,
  receipt: $i,
  redo: Ii,
  rocket: Ci,
  save: mi,
  scan: xi,
  search: et,
  security: ca,
  select: va,
  send: Fa,
  settings: We,
  share: ua,
  shield: ca,
  signal: Ka,
  slack: ua,
  sliders: Li,
  sort: Tn,
  sparkle: yt,
  sparkles: yt,
  square: va,
  star: fa,
  sun: ba,
  tag: Si,
  tasks: Se,
  team: ct,
  templates: Ee,
  trash: Zt,
  trending: ga,
  "trending-up": ga,
  underline: Ai,
  undo: zi,
  user: Yt,
  "user-plus": On,
  users: ct,
  wallet: Mi,
  warning: Qe,
  workbench: Pe,
  workflow: gi,
  zap: It,
  zoom: et
};
function AC(e) {
  if (e)
    return Ro[e.toLowerCase()];
}
const Po = ["sm", "md", "lg"], Oo = ["default", "pill"], No = ["primary", "secondary", "ghost", "outline", "destructive", "inverse", "icon", "loading"], Ho = ["button", "submit", "reset"], Ko = ["neutral", "success"];
function Fo(e) {
  const l = Po.includes(e.size) ? e.size : "md", t = Oo.includes(e.shape) ? e.shape : "default", i = e.variant, o = i && { default: "primary", subtle: "ghost" }[i] || (No.includes(i) ? i : "primary"), r = Ho.includes(e.type) ? e.type : "button", s = Ko.includes(e.intent) ? e.intent : "neutral", c = !!(e.loading || o === "loading");
  return {
    size: l,
    shape: t,
    variant: o,
    intent: s,
    type: r,
    loading: c,
    disabled: !!(e.disabled || c)
  };
}
function Uo(e) {
  const l = g(() => Fo(e)), t = g(() => ({
    class: [
      "v-button",
      `v-button--${l.value.size}`,
      `v-button--${l.value.variant}`,
      { "v-button--pill": l.value.shape === "pill" },
      { "v-button--success": l.value.variant === "primary" && l.value.intent === "success" },
      {
        "v-button--loading": l.value.loading && l.value.variant !== "loading",
        "v-button--motion-spring": e.motion === "expressive"
      }
    ],
    type: l.value.type,
    "aria-disabled": l.value.disabled || void 0,
    "aria-busy": l.value.loading || void 0,
    "aria-label": e.ariaLabel,
    "data-test-id": "v-button",
    "data-variant": l.value.variant,
    "data-shape": l.value.shape,
    "data-size": l.value.size,
    "data-state": l.value.loading ? "loading" : l.value.disabled ? "disabled" : "default"
  }));
  return { config: l, rootAttrs: t };
}
function Zo(e, l) {
  const t = T(!1), i = T(100), n = T(0), o = T(!1), r = T(!1), s = T(!1);
  let c = null, u = null, f = 0;
  const h = g(() => e.motion === "expressive"), b = g(() => h.value && e.microInteraction === "fuse" && (e.undoWindow ?? 0) > 0), _ = g(() => h.value && e.microInteraction === "hold" && (e.holdDuration ?? 0) > 0), $ = g(() => h.value && e.microInteraction === "favorite"), k = g(() => ({
    "v-button--micro-fuse": b.value && t.value,
    "v-button--micro-hold": _.value && o.value,
    "v-button--micro-holding": o.value,
    "v-button--micro-favorite": $.value,
    "v-button--micro-favorite-on": $.value && r.value,
    "v-button--micro-favorite-pop": s.value
  })), w = g(() => ({
    "--v-button-fuse-progress": `${i.value}%`
  })), z = g(() => ({
    // Fração 0–1: com `%` o calc() do CSS virava 0,37% e o preenchimento não aparecia.
    "--v-button-hold-progress": `${n.value / 100}`
  })), B = () => {
    c && clearInterval(c), c = null;
  }, V = () => {
    u && cancelAnimationFrame(u), u = null, o.value = !1, n.value = 0;
  }, H = () => {
    if (!b.value) return;
    t.value = !0, i.value = 100;
    const Y = e.undoWindow ?? 5e3, te = performance.now();
    B(), c = setInterval(() => {
      const Q = performance.now() - te;
      i.value = Math.max(0, 100 - Q / Y * 100), Q >= Y && (B(), t.value = !1);
    }, 50);
  }, I = (Y) => {
    t.value && (Y.stopPropagation(), B(), t.value = !1, l("undo"));
  }, E = () => {
    if (o.value) return;
    o.value = !0, f = performance.now();
    const Y = e.holdDuration ?? 1500, te = () => {
      if (!o.value) return;
      const Q = performance.now() - f;
      if (n.value = Math.min(100, Q / Y * 100), Q >= Y) {
        V(), l("confirmed");
        return;
      }
      u = requestAnimationFrame(te);
    };
    u = requestAnimationFrame(te);
  }, W = (Y) => {
    !_.value || Y.button !== 0 || E();
  }, x = () => {
    o.value && V();
  }, S = (Y) => {
    !_.value || Y.key !== " " && Y.key !== "Enter" || (Y.preventDefault(), !Y.repeat && E());
  }, M = (Y) => {
    Y.key !== " " && Y.key !== "Enter" || x();
  }, O = (Y) => {
    $.value && (r.value = !r.value, s.value = !0, setTimeout(() => {
      s.value = !1;
    }, 300), l("click", Y));
  };
  return xe(() => {
    B(), V();
  }), {
    isFuse: b,
    isHold: _,
    isFavorite: $,
    holding: o,
    fuseActive: t,
    microClass: k,
    fuseStyle: w,
    holdStyle: z,
    favorited: r,
    favoriteCount: g(() => e.favoriteCount),
    startFuse: H,
    onFuseUndo: I,
    onHoldPointerDown: W,
    onHoldPointerUp: x,
    onHoldKeyDown: S,
    onHoldKeyUp: M,
    onFavoriteClick: O
  };
}
const jo = ["xs", "sm", "md", "lg", "xl"], Go = ["circular", "dots", "ring", "inline", "lattice"], Wo = ["default", "primary"], ln = "Loading";
function qo(e) {
  const l = jo.includes(e.size) ? e.size : "md", t = Go.includes(e.variant) ? e.variant : "circular", i = Wo.includes(e.color) ? e.color : "primary", n = !!e.disabled, o = e.loading ?? !0, r = !!e.paused, s = o && !n && !r, c = e.latticeSize === 4 ? 4 : 3, u = c * c;
  return {
    size: l,
    variant: t,
    color: i,
    disabled: n,
    loading: o,
    paused: r,
    spinning: s,
    label: e.label ?? ln,
    // Texto acessível: nunca vazio. label="" cai no fallback.
    srLabel: e.label || ln,
    decorative: !!e.decorative,
    verb: e.verb ?? e.label ?? ln,
    latticeSize: c,
    latticeCells: u,
    resolved: e.resolved ?? null,
    state: n ? "disabled" : r ? "idle" : s ? "spinning" : "idle"
  };
}
function Yo(e) {
  const l = g(() => qo(e)), t = l.value.decorative, i = g(() => ({
    class: [
      "v-spinner",
      `v-spinner--${l.value.variant}`,
      `v-spinner--${l.value.size}`,
      `v-spinner--color-${l.value.color}`,
      { "v-spinner--spinning": l.value.spinning }
    ],
    // Não decorativo: região viva anunciada. Decorativo: oculto, sem role.
    role: t ? void 0 : "status",
    "aria-live": t ? void 0 : "polite",
    "aria-hidden": t ? "true" : void 0,
    "aria-busy": l.value.loading || void 0,
    "aria-disabled": l.value.disabled || void 0,
    "aria-label": t ? void 0 : e.ariaLabel || l.value.srLabel,
    "data-test-id": "v-spinner",
    "data-variant": l.value.variant,
    "data-color": l.value.color,
    "data-size": l.value.size,
    "data-state": l.value.state
  }));
  return { config: l, rootAttrs: i };
}
const Xo = {
  key: 0,
  class: "v-spinner__lattice-resolved v-spinner__lattice-resolved--success"
}, Qo = {
  key: 1,
  class: "v-spinner__lattice-resolved v-spinner__lattice-resolved--error"
}, Jo = {
  key: 1,
  class: "v-spinner__dots",
  "data-test-id": "v-spinner-indicator",
  "aria-hidden": "true"
}, es = {
  key: 3,
  class: "v-spinner__label",
  "data-test-id": "v-spinner-label"
}, ts = {
  key: 4,
  class: "v-spinner__sr-only",
  "data-test-id": "v-spinner-sr-label"
}, Le = /* @__PURE__ */ de({
  __name: "VSpinner",
  props: {
    variant: { default: "circular" },
    color: { default: "primary" },
    inheritColor: { type: Boolean, default: !1 },
    size: { default: "md" },
    label: { default: "Loading" },
    decorative: { type: Boolean, default: !1 },
    ariaLabel: {},
    disabled: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !0 },
    paused: { type: Boolean, default: !1 },
    latticeSize: { default: 3 },
    verb: {},
    resolved: { default: null }
  },
  setup(e) {
    const t = Yo(e);
    return (i, n) => (d(), v("span", oe(a(t).rootAttrs.value, {
      class: { "v-spinner--inherit-color": e.inheritColor }
    }), [
      a(t).config.value.variant === "lattice" ? (d(), v("span", {
        key: 0,
        class: ve(["v-spinner__lattice", `v-spinner__lattice--${a(t).config.value.latticeSize}`]),
        "data-test-id": "v-spinner-lattice",
        "aria-hidden": "true"
      }, [
        (d(!0), v(X, null, le(a(t).config.value.latticeCells, (o) => (d(), v("span", {
          key: o,
          class: "v-spinner__lattice-cell",
          style: be({ "--v-spinner-cell-col": o % a(t).config.value.latticeSize })
        }, null, 4))), 128)),
        a(t).config.value.resolved === "success" ? (d(), v("span", Xo, "✓")) : a(t).config.value.resolved === "error" ? (d(), v("span", Qo, "✕")) : m("", !0)
      ], 2)) : a(t).config.value.variant === "dots" ? (d(), v("span", Jo, [...n[0] || (n[0] = [
        y("span", {
          class: "v-spinner__dot",
          "data-test-id": "v-spinner-track"
        }, null, -1),
        y("span", { class: "v-spinner__dot v-spinner__dot--center" }, null, -1),
        y("span", { class: "v-spinner__dot" }, null, -1)
      ])])) : (d(), v("span", {
        key: 2,
        class: ve(["v-spinner__ring", {
          "v-spinner__ring--inline": a(t).config.value.variant === "inline",
          "v-spinner__ring--track": a(t).config.value.variant === "ring" || a(t).config.value.variant === "circular"
        }]),
        "data-test-id": "v-spinner-indicator",
        "aria-hidden": "true"
      }, [...n[1] || (n[1] = [
        y("span", {
          class: "v-spinner__track",
          "data-test-id": "v-spinner-track"
        }, null, -1)
      ])], 2)),
      e.label ? (d(), v("span", es, A(e.label), 1)) : a(t).config.value.decorative ? m("", !0) : (d(), v("span", ts, A(a(t).config.value.srLabel), 1)),
      F(i.$slots, "default")
    ], 16));
  }
}), as = ["disabled"], ns = {
  key: 0,
  class: "v-button__hold-fill",
  "aria-hidden": "true"
}, ls = {
  key: 1,
  class: "v-button__fuse-track",
  "aria-hidden": "true"
}, is = {
  key: 2,
  class: "v-button__icon",
  "data-test-id": "v-button-icon"
}, os = {
  key: 3,
  class: "v-button__icon",
  "data-test-id": "v-button-icon"
}, ss = {
  key: 4,
  class: "v-button__label",
  "data-test-id": "v-button-label"
}, rs = {
  key: 5,
  class: "v-button__icon v-button__icon--end",
  "data-test-id": "v-button-icon-end"
}, ds = {
  key: 6,
  class: "v-button__loader",
  "data-test-id": "v-button-spinner",
  role: "status",
  "aria-live": "polite",
  "aria-label": "Loading"
}, us = {
  key: 7,
  class: "v-button__favorite-count",
  "data-test-id": "v-button-favorite-count"
}, ae = /* @__PURE__ */ de({
  __name: "VButton",
  props: {
    disabled: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    size: { default: "md" },
    shape: {},
    variant: { default: "primary" },
    intent: {},
    type: { default: "button" },
    ariaLabel: {},
    motion: { default: Re },
    microInteraction: { default: "default" },
    undoWindow: {},
    holdDuration: {},
    favoriteCount: {}
  },
  emits: ["click", "undo", "confirmed"],
  setup(e, { emit: l }) {
    const t = e, i = l, { config: n, rootAttrs: o } = Uo(t), r = Zo(t, i), s = g(() => ({ sm: "xs", md: "sm", lg: "md" })[n.value.size] ?? "sm"), c = Ue(), u = () => !!c.default?.().some(
      (V) => V.type !== Xl && !(V.type === Ql && !String(V.children ?? "").trim())
    ), f = () => n.value.variant !== "icon" && !!c.icon && !u(), h = () => r.isFuse.value && r.fuseActive.value, b = () => n.value.variant !== "icon" && (!f() || h()), _ = g(
      () => r.isFuse.value || r.isHold.value || r.isFavorite.value
    ), $ = (V) => {
      if (r.fuseActive.value) {
        r.onFuseUndo(V);
        return;
      }
      if (r.isFavorite.value) {
        r.onFavoriteClick(V);
        return;
      }
      i("click", V), r.isFuse.value && r.startFuse();
    }, k = (V) => {
      if (V.key === "Escape" && r.fuseActive.value) {
        r.onFuseUndo(V);
        return;
      }
      r.isHold.value && r.onHoldKeyDown(V);
    }, w = (V) => {
      r.isHold.value && r.onHoldKeyUp(V);
    }, z = (V) => {
      r.isHold.value && r.onHoldPointerDown(V);
    }, B = () => {
      r.isHold.value && r.onHoldPointerUp();
    };
    return (V, H) => (d(), v("button", oe(a(o), {
      class: [_.value ? a(r).microClass.value : null, { "v-button--icon-only": !b() && f() && a(r).favoriteCount.value === void 0 }],
      style: _.value ? { ...a(r).fuseStyle.value, ...a(r).holdStyle.value } : void 0,
      disabled: a(n).disabled,
      onClick: $,
      onKeydown: k,
      onKeyup: w,
      onBlur: B,
      onPointerdown: z,
      onPointerup: B,
      onPointerleave: B,
      onPointercancel: B
    }), [
      a(r).isHold.value && a(r).holding.value ? (d(), v("span", ns)) : m("", !0),
      a(r).isFuse.value && a(r).fuseActive.value ? (d(), v("span", ls)) : m("", !0),
      a(n).variant === "icon" && !a(n).loading ? (d(), v("span", is, [
        F(V.$slots, "icon", {}, () => [
          F(V.$slots, "default", {}, () => [
            H[0] || (H[0] = re("Button", -1))
          ])
        ])
      ])) : V.$slots.icon && !a(n).loading ? (d(), v("span", os, [
        F(V.$slots, "icon")
      ])) : m("", !0),
      b() ? (d(), v("span", ss, [
        a(r).isFuse.value && a(r).fuseActive.value ? F(V.$slots, "undo-label", {}, () => [
          H[1] || (H[1] = re("Desfazer", -1))
        ], void 0, 0) : F(V.$slots, "default", {}, () => [
          H[2] || (H[2] = re("Button", -1))
        ], void 0, 1)
      ])) : m("", !0),
      V.$slots["icon-end"] && a(n).variant !== "icon" ? (d(), v("span", rs, [
        F(V.$slots, "icon-end")
      ])) : m("", !0),
      a(n).loading ? (d(), v("span", ds, [
        L(Le, {
          size: s.value,
          variant: "circular",
          "inherit-color": "",
          label: ""
        }, null, 8, ["size"])
      ])) : m("", !0),
      a(r).isFavorite.value && a(r).favoriteCount !== void 0 ? (d(), v("span", us, A(a(r).favoriteCount), 1)) : m("", !0)
    ], 16, as));
  }
}), cs = ["viewBox", "innerHTML"], K = /* @__PURE__ */ de({
  __name: "VIcon",
  props: {
    icon: {},
    size: { default: "md" }
  },
  setup(e) {
    const l = e, t = g(() => {
      const i = l.icon?.width ?? 24, n = l.icon?.height ?? 24;
      return `0 0 ${i} ${n}`;
    });
    return (i, n) => e.icon ? (d(), v("svg", {
      key: 0,
      class: ve(["v-icon", [`v-icon--${e.size}`]]),
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: t.value,
      "aria-hidden": "true",
      focusable: "false",
      "data-test-id": "v-icon",
      innerHTML: e.icon.body
    }, null, 10, cs)) : m("", !0);
  }
}), Te = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7L17 17M17 7L7 17"/>'
}, el = {
  crown: qa,
  warning: Qe,
  alert: Qe,
  info: Xe,
  check: Se
};
function vs(e) {
  const l = e.variant ?? (e.count !== void 0 ? "count" : e.dot ? "dot" : "neutral"), t = l === "default" || l === "subtle" ? "neutral" : l, i = !!e.removable, n = !!(e.interactive && !i), o = e.icon?.toLowerCase(), r = o ? el[o] : t === "warning" ? el.warning : void 0;
  return {
    size: e.size ?? "md",
    variant: t,
    interactive: n,
    removable: i,
    removeIcon: Te,
    removeTestId: e.removeTestId ?? "badge-remove",
    disabled: !!(e.disabled || e.loading),
    showCount: e.count !== void 0,
    showDot: !!(e.dot || t === "dot"),
    iconData: r,
    fallbackLabel: t === "count" ? "Count" : t === "dot" || e.dot ? "Online" : "Badge",
    /** Reserva genérica ("Badge"): só é desenhada quando o badge não tem ícone nem contador. */
    genericFallback: !(t === "count" || t === "dot" || e.dot),
    live: !!(e.live || e.count !== void 0 || e.dot || t === "count" || t === "dot"),
    testId: e.dataTestId ?? "badge"
  };
}
function fs(e, l) {
  const t = g(() => vs(e)), i = T(!!e.selected);
  ce(
    () => e.selected,
    (u) => {
      u !== void 0 && (i.value = u);
    }
  );
  const n = g(() => t.value.interactive ? "button" : "span"), o = g(() => ({
    class: [
      "v-badge",
      `v-badge--${t.value.size}`,
      `v-badge--${t.value.variant}`,
      {
        "v-badge--interactive": t.value.interactive,
        "v-badge--removable": t.value.removable,
        "v-badge--leaving": e.leaving,
        "v-badge--selected": i.value,
        "v-badge--loading": e.loading,
        "v-badge--live": !!e.live
      }
    ],
    "aria-disabled": t.value.interactive && t.value.disabled ? "true" : void 0,
    "aria-busy": e.loading ? "true" : void 0,
    "aria-label": e.ariaLabel,
    "aria-pressed": t.value.interactive ? String(i.value) : void 0,
    role: t.value.interactive ? void 0 : t.value.live || e.loading ? "status" : void 0,
    type: t.value.interactive ? "button" : void 0,
    disabled: t.value.interactive && t.value.disabled ? !0 : void 0,
    "data-test-id": t.value.testId,
    "data-variant": t.value.variant,
    "data-size": t.value.size,
    "data-state": e.loading ? "loading" : t.value.disabled ? "disabled" : i.value ? "selected" : "default"
  })), r = g(() => ({
    type: "button",
    class: "v-badge__remove",
    "aria-label": e.removeLabel ?? e.ariaLabel ?? "Remove",
    "data-test-id": t.value.removeTestId,
    disabled: t.value.disabled ? !0 : void 0
  }));
  function s(u) {
    !t.value.interactive || t.value.disabled || (e.selected === void 0 && (i.value = !i.value), l("update:selected", i.value), l("select", u), l("click", u));
  }
  function c(u) {
    u.stopPropagation(), !t.value.disabled && l("remove", u);
  }
  return { config: t, rootTag: n, rootAttrs: o, removeAttrs: r, selected: i, handleClick: s, handleRemove: c };
}
const gs = {
  key: 1,
  class: "v-badge__icon",
  "data-test-id": "badge-icon",
  "aria-hidden": "true"
}, hs = {
  key: 3,
  class: "v-badge__label",
  "data-test-id": "badge-label"
}, ms = {
  key: 4,
  class: "v-badge__count",
  "data-test-id": "badge-count"
}, Fe = /* @__PURE__ */ de({
  __name: "VBadge",
  props: {
    size: { default: "md" },
    variant: {},
    count: {},
    dot: { type: Boolean },
    dotColor: {},
    icon: {},
    interactive: { type: Boolean, default: !1 },
    removable: { type: Boolean, default: !1 },
    leaving: { type: Boolean, default: !1 },
    selected: { type: Boolean, default: void 0 },
    disabled: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    ariaLabel: {},
    removeLabel: {},
    live: { type: Boolean, default: !1 },
    animate: { type: Boolean, default: !1 },
    dataTestId: {},
    removeTestId: {}
  },
  emits: ["click", "select", "update:selected", "remove"],
  setup(e, { emit: l }) {
    const t = e, i = g(() => {
      if (t.count === void 0) return "";
      const s = Number(t.count);
      return Number.isFinite(s) && s > 99 ? "99+" : t.count;
    }), n = T(!1);
    ce(i, () => {
      n.value = !0;
    });
    const r = fs(t, l);
    return (s, c) => (d(), U(Ye(a(r).rootTag.value), oe(a(r).rootAttrs.value, {
      class: { "v-badge--enter": t.animate },
      onClick: a(r).handleClick
    }), {
      default: N(() => [
        t.loading ? (d(), U(a(Le), {
          key: 0,
          size: "xs",
          label: "",
          "inherit-color": "",
          decorative: "",
          class: "v-badge__loader",
          "data-test-id": "badge-loader"
        })) : s.$slots.icon || a(r).config.value.iconData ? (d(), v("span", gs, [
          s.$slots.icon ? F(s.$slots, "icon", {}, void 0, void 0, 0) : a(r).config.value.iconData ? (d(), U(a(K), {
            key: 1,
            icon: a(r).config.value.iconData,
            size: "sm"
          }, null, 8, ["icon"])) : m("", !0)
        ])) : a(r).config.value.showDot ? (d(), v("span", {
          key: 2,
          class: "v-badge__dot",
          "data-test-id": "badge-dot",
          style: be(t.dotColor ? { background: t.dotColor } : void 0),
          "aria-hidden": "true"
        }, null, 4)) : m("", !0),
        s.$slots.default || !a(r).config.value.genericFallback || !(s.$slots.icon || a(r).config.value.iconData || a(r).config.value.showCount) ? (d(), v("span", hs, [
          F(s.$slots, "default", {}, () => [
            re(A(a(r).config.value.fallbackLabel), 1)
          ])
        ])) : m("", !0),
        a(r).config.value.showCount ? (d(), v("span", ms, [
          (d(), v("span", {
            key: String(i.value),
            class: ve(["v-badge__count-value", { "v-badge__count-value--tick": n.value }])
          }, A(i.value), 3))
        ])) : m("", !0),
        a(r).config.value.removable ? (d(), U(a(ae), oe({ key: 5 }, a(r).removeAttrs.value, {
          variant: "ghost",
          size: "sm",
          onClick: a(r).handleRemove
        }), {
          default: N(() => [
            L(a(K), {
              icon: a(r).config.value.removeIcon,
              size: "sm"
            }, null, 8, ["icon"])
          ]),
          _: 1
        }, 16, ["onClick"])) : m("", !0)
      ]),
      _: 3
    }, 16, ["class", "onClick"]));
  }
}), bs = ["sm", "md", "lg"], ps = ["default", "outline", "overlay", "soft"], ys = Oe, Vi = Te;
function _s(e) {
  const l = bs.includes(e.size) ? e.size : "md", t = ps.includes(e.variant) ? e.variant : "default", i = !!e.removable, n = !!e.disabled, o = e.interactive == null ? !i : !!e.interactive;
  return {
    size: l,
    variant: t,
    removable: i,
    disabled: n,
    interactive: o,
    removeIcon: Vi,
    plusIcon: ys,
    testId: e.dataTestId ?? "v-tag",
    removeTestId: e.removeTestId ?? "v-tag-remove"
  };
}
function ks(e, l) {
  const t = g(() => _s(e)), i = g(() => t.value.interactive ? "button" : "span"), n = g(() => ({
    class: [
      "v-tag",
      `v-tag--${t.value.size}`,
      `v-tag--${t.value.variant}`,
      {
        "v-tag--interactive": t.value.interactive,
        "v-tag--removable": t.value.removable,
        "v-tag--selected": e.selected,
        "v-tag--disabled": t.value.disabled,
        "v-tag--leaving": e.leaving
      }
    ],
    type: t.value.interactive ? "button" : void 0,
    disabled: t.value.interactive && t.value.disabled ? !0 : void 0,
    "aria-disabled": t.value.disabled || void 0,
    "aria-pressed": t.value.interactive ? String(!!e.selected) : void 0,
    "aria-label": e.ariaLabel,
    "data-test-id": t.value.testId,
    "data-variant": t.value.variant,
    "data-size": t.value.size,
    "data-state": t.value.disabled ? "disabled" : e.selected ? "selected" : "default"
  })), o = g(() => ({
    type: "button",
    class: "v-tag__remove",
    "aria-label": e.removeLabel ?? e.ariaLabel ?? "Remove",
    "data-test-id": t.value.removeTestId,
    disabled: t.value.disabled ? !0 : void 0
  }));
  function r(c) {
    !t.value.interactive || t.value.disabled || l("click", c);
  }
  function s(c) {
    c.stopPropagation(), !t.value.disabled && l("remove", c);
  }
  return { config: t, rootTag: i, rootAttrs: n, removeAttrs: o, handleClick: r, handleRemove: s };
}
const ws = {
  key: 0,
  class: "v-tag__icon",
  "data-test-id": "v-tag-icon",
  "aria-hidden": "true"
}, $s = {
  class: "v-tag__label",
  "data-test-id": "v-tag-label"
}, zt = /* @__PURE__ */ de({
  __name: "VTag",
  props: {
    size: { default: "md" },
    variant: { default: "default" },
    interactive: { type: [Boolean, null], default: null },
    selected: { type: Boolean },
    disabled: { type: Boolean, default: !1 },
    removable: { type: Boolean, default: !1 },
    leaving: { type: Boolean, default: !1 },
    ariaLabel: {},
    removeLabel: {},
    dataTestId: {},
    removeTestId: {}
  },
  emits: ["click", "remove"],
  setup(e, { emit: l }) {
    const n = ks(e, l);
    return (o, r) => (d(), U(Ye(a(n).rootTag.value), oe(a(n).rootAttrs.value, {
      onClick: a(n).handleClick
    }), {
      default: N(() => [
        o.$slots.icon ? (d(), v("span", ws, [
          F(o.$slots, "icon")
        ])) : m("", !0),
        y("span", $s, [
          F(o.$slots, "default", {}, () => [
            r[1] || (r[1] = re("Tag", -1))
          ])
        ]),
        a(n).config.value.removable ? (d(), v("button", oe({ key: 1 }, a(n).removeAttrs.value, {
          onClick: r[0] || (r[0] = //@ts-ignore
          (...s) => a(n).handleRemove && a(n).handleRemove(...s))
        }), [
          L(a(K), {
            icon: a(Vi),
            size: "sm"
          }, null, 8, ["icon"])
        ], 16)) : m("", !0)
      ]),
      _: 3
    }, 16, ["onClick"]));
  }
}), Cs = ["sm", "md", "lg"], zs = {
  home: Je,
  dashboard: Je,
  chart: it,
  analytics: it,
  folder: Pe,
  projects: Pe,
  team: ct,
  users: ct,
  design: lt,
  integrations: It,
  settings: We,
  sparkle: yt,
  sparkles: yt,
  book: Ot,
  message: St,
  chat: St,
  canvas: lt,
  workbench: Pe
};
function Is(e) {
  if (e)
    return zs[e.toLowerCase()];
}
function xs(e) {
  return {
    size: Cs.includes(e.size) ? e.size : "md",
    variant: e.variant ?? "default",
    label: e.label ?? "",
    value: e.value,
    href: e.href,
    iconData: Is(e.icon),
    badge: e.badge,
    badgeTone: e.badgeTone === "primary" ? "primary" : "default",
    tag: e.tag,
    iconColor: e.iconColor,
    showBadge: e.badge !== void 0 && e.badge !== null && `${e.badge}`.length > 0,
    active: !!e.active,
    collapsed: !!e.collapsed,
    disabled: !!(e.disabled || e.loading),
    loading: !!e.loading,
    isLink: !!e.href,
    testId: e.dataTestId ?? "v-nav-item"
  };
}
function Ls(e, l) {
  const t = Ue(), i = g(() => xs(e)), n = g(() => !!(t.icon || i.value.iconData || i.value.iconColor)), o = g(() => !!(e.label || t.default)), r = g(() => ({
    class: [
      "v-nav-item",
      `v-nav-item--${i.value.size}`,
      `v-nav-item--${i.value.variant}`,
      {
        "v-nav-item--active": i.value.active,
        "v-nav-item--collapsed": i.value.collapsed,
        "v-nav-item--disabled": i.value.disabled,
        "v-nav-item--loading": i.value.loading,
        "v-nav-item--with-icon": n.value,
        "v-nav-item--with-badge": i.value.showBadge,
        "v-nav-item--with-tag": !!i.value.tag
      }
    ],
    type: i.value.isLink ? void 0 : "button",
    href: i.value.isLink ? i.value.href : void 0,
    "aria-current": i.value.active ? "page" : void 0,
    "aria-expanded": e.expandable ? String(!!e.expanded) : void 0,
    "aria-controls": e.expandable ? e.ariaControls : void 0,
    "aria-disabled": i.value.disabled || void 0,
    "aria-busy": i.value.loading || void 0,
    // Com o rótulo visível o nome acessível vem do conteúdo (rótulo + badge + tag);
    // forçar aria-label = label escondia a contagem do leitor de tela. Só recolhido,
    // sem texto na tela, o label vira aria-label.
    "aria-label": e.ariaLabel ?? (i.value.collapsed && i.value.label || void 0),
    disabled: !i.value.isLink && i.value.disabled ? !0 : void 0,
    tabindex: i.value.disabled ? -1 : void 0,
    "data-test-id": i.value.testId,
    "data-active": i.value.active ? "true" : "false",
    "data-size": i.value.size,
    "data-variant": i.value.variant,
    "data-state": i.value.loading ? "loading" : i.value.disabled ? "disabled" : i.value.active ? "active" : "default"
  }));
  function s(u) {
    if (i.value.disabled) {
      u.preventDefault();
      return;
    }
    l("click", u), l("select", { value: i.value.value, href: i.value.href });
  }
  function c(u) {
    l("keydown", u), !i.value.disabled && !i.value.isLink && (u.key === "Enter" || u.key === " ") && (u.preventDefault(), s(u));
  }
  return { config: i, hasIcon: n, hasLabel: o, itemAttrs: r, onClick: s, onKeydown: c };
}
const Ss = {
  key: 0,
  class: "v-nav-item__loader",
  "data-test-id": "v-nav-item-loader",
  "aria-hidden": "true"
}, As = {
  key: 2,
  class: "v-nav-item__label",
  "data-test-id": "v-nav-item-label"
}, Ms = {
  key: 5,
  class: "v-nav-item__meta",
  "data-test-id": "v-nav-item-meta"
}, Vs = {
  key: 6,
  class: "v-nav-item__shortcut",
  "data-test-id": "v-nav-item-shortcut"
}, Ts = {
  key: 7,
  class: "v-nav-item__trailing",
  "data-test-id": "v-nav-item-trailing"
}, Nn = /* @__PURE__ */ de({
  __name: "VNavItem",
  props: {
    label: {},
    value: {},
    href: {},
    icon: {},
    badge: {},
    badgeTone: {},
    tag: {},
    meta: {},
    shortcut: {},
    iconColor: {},
    ariaControls: {},
    active: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    collapsed: { type: Boolean, default: !1 },
    size: { default: "md" },
    variant: { default: "default" },
    ariaLabel: {},
    dataTestId: {},
    expandable: { type: Boolean },
    expanded: { type: Boolean }
  },
  emits: ["click", "select", "keydown"],
  setup(e, { emit: l }) {
    const n = Ls(e, l);
    return (o, r) => (d(), U(Ye(a(n).config.value.isLink ? "a" : "button"), oe(a(n).itemAttrs.value, {
      onClick: a(n).onClick,
      onKeydown: a(n).onKeydown
    }), {
      default: N(() => [
        e.loading ? (d(), v("span", Ss, [
          L(Le, {
            size: "xs",
            variant: "circular",
            "inherit-color": "",
            label: ""
          })
        ])) : m("", !0),
        a(n).hasIcon.value || o.$slots.icon ? (d(), v("span", {
          key: 1,
          class: ve(["v-nav-item__icon", { "v-nav-item__icon--swatch": a(n).config.value.iconColor }]),
          style: be(a(n).config.value.iconColor ? { "--v-nav-item-swatch": a(n).config.value.iconColor } : void 0),
          "data-test-id": "v-nav-item-icon",
          "aria-hidden": "true"
        }, [
          F(o.$slots, "icon", {}, () => [
            a(n).config.value.iconData ? (d(), U(a(K), {
              key: 0,
              icon: a(n).config.value.iconData,
              size: "sm"
            }, null, 8, ["icon"])) : m("", !0)
          ])
        ], 6)) : m("", !0),
        !e.collapsed && (e.label || o.$slots.default) ? (d(), v("span", As, [
          F(o.$slots, "default", {}, () => [
            re(A(e.label), 1)
          ])
        ])) : m("", !0),
        !e.collapsed && a(n).config.value.showBadge ? (d(), U(Fe, {
          key: 3,
          size: "sm",
          variant: a(n).config.value.badgeTone === "primary" ? "primary" : "neutral",
          class: "v-nav-item__badge",
          "data-test-id": "v-nav-item-badge"
        }, {
          default: N(() => [
            re(A(e.badge), 1)
          ]),
          _: 1
        }, 8, ["variant"])) : m("", !0),
        !e.collapsed && a(n).config.value.tag ? (d(), U(zt, {
          key: 4,
          size: "sm",
          variant: "soft",
          class: "v-nav-item__tag",
          "data-test-id": "v-nav-item-tag",
          interactive: !1
        }, {
          default: N(() => [
            re(A(a(n).config.value.tag), 1)
          ]),
          _: 1
        })) : m("", !0),
        !e.collapsed && e.meta ? (d(), v("span", Ms, A(e.meta), 1)) : m("", !0),
        !e.collapsed && e.shortcut ? (d(), v("kbd", Vs, A(e.shortcut), 1)) : m("", !0),
        !e.collapsed && o.$slots.trailing ? (d(), v("span", Ts, [
          F(o.$slots, "trailing")
        ])) : m("", !0)
      ]),
      _: 3
    }, 16, ["onClick", "onKeydown"]));
  }
}), Es = {
  width: 24,
  height: 24,
  body: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M6 3L18 3C19.6569 3 21 4.3431 21 6L21 18C21 19.6569 19.6569 21 18 21L6 21C4.3431 21 3 19.6569 3 18L3 6C3 4.3431 4.3431 3 6 3ZM3 11L21 11"/><path fill="currentColor" d="M8 7C8 7.5523 7.5523 8 7 8C6.4477 8 6 7.5523 6 7C6 6.4477 6.4477 6 7 6C7.5523 6 8 6.4477 8 7ZM12 7C12 7.5523 11.5523 8 11 8C10.4477 8 10 7.5523 10 7C10 6.4477 10.4477 6 11 6C11.5523 6 12 6.4477 12 7ZM16 7C16 7.5523 15.5523 8 15 8C14.4477 8 14 7.5523 14 7C14 6.4477 14.4477 6 15 6C15.5523 6 16 6.4477 16 7Z" stroke="none"/></g>'
}, Bs = ["sm", "md", "lg"], Ds = ["default", "minimal", "borderless", "modal"];
function tl(e) {
  if (e == null) return;
  if (typeof e == "number" && Number.isFinite(e)) return `${e}px`;
  const l = String(e).trim();
  if (l !== "")
    return /^\d+(\.\d+)?$/.test(l) ? `${l}px` : l;
}
function Rs(e) {
  const l = Bs.includes(e.size) ? e.size : "md", t = Ds.includes(e.variant) ? e.variant : "default", i = e.open ?? e.modelValue ?? !0, n = tl(e.width), o = tl(e.height), r = t === "minimal", s = t === "borderless";
  return {
    size: l,
    variant: t,
    active: e.active,
    disabled: !!(e.disabled || e.loading),
    loading: !!e.loading,
    resizable: !!e.resizable,
    showActions: e.showActions !== !1,
    showTrafficLights: e.showTrafficLights !== void 0 ? e.showTrafficLights : !r,
    showAppIcon: e.showAppIcon !== void 0 ? e.showAppIcon : !r && t === "default",
    showMinimize: e.showMinimize !== void 0 ? e.showMinimize : !r,
    showSidebar: e.showSidebar !== void 0 ? e.showSidebar : !(r || s),
    open: !!i,
    title: e.title ?? "",
    width: n,
    height: o
  };
}
const Ps = ["overview", "notes", "tasks", "assets", "settings"];
function Os(e, l) {
  const t = g(() => Rs(e)), i = l, n = T(null), o = T(null);
  ce(
    () => [t.value.width, t.value.height],
    () => {
      n.value = null, o.value = null;
    }
  );
  const r = g(() => {
    const R = {};
    return n.value != null ? R.width = `${n.value}px` : t.value.width && (R.width = t.value.width), o.value != null ? R.height = `${o.value}px` : t.value.height && (R.height = t.value.height), R;
  }), s = T(0), c = T(0), u = T(!1), f = T(null), h = (R, ...q) => i?.(R, ...q), b = g(() => [
    "v-window",
    `v-window--${t.value.size}`,
    `v-window--${t.value.variant}`,
    t.value.active === !0 ? "v-window--active" : "",
    t.value.active === !1 ? "v-window--inactive" : "",
    t.value.disabled ? "v-window--disabled" : "",
    t.value.loading ? "v-window--loading" : "",
    t.value.resizable ? "v-window--resizable" : "",
    t.value.open ? "v-window--open" : "v-window--closed",
    u.value ? "v-window--moved" : ""
  ]), _ = g(() => t.value.variant === "modal" ? "dialog" : "region"), $ = g(() => ({
    class: b.value,
    role: _.value,
    "aria-disabled": t.value.disabled ? !0 : void 0,
    "aria-busy": e.loading ? !0 : void 0,
    "aria-label": e.ariaLabel ?? (t.value.title || void 0),
    "aria-modal": t.value.variant === "modal" ? !0 : void 0,
    tabindex: t.value.disabled ? void 0 : 0,
    "data-test-id": "v-window",
    "data-size": t.value.size,
    "data-variant": t.value.variant,
    "data-active": t.value.active === !0 ? "true" : t.value.active === !1 ? "false" : void 0,
    "data-state": t.value.loading ? "loading" : t.value.disabled ? "disabled" : "default"
  })), k = g(() => ({
    class: ["v-window__backdrop", { "v-window__backdrop--hidden": !t.value.open }],
    "data-test-id": "v-window-backdrop",
    "aria-hidden": !0
  }));
  function w(R) {
    t.value.disabled || (R === "close" && l?.("update:modelValue", !1), h(R));
  }
  function z() {
    t.value.disabled || w("close");
  }
  function B() {
    t.value.disabled || !t.value.resizable || h("resize", "se");
  }
  const V = T(!1);
  let H = 0, I = 0, E = 0, W = 0;
  function x(R) {
    const q = R.getBoundingClientRect(), D = t.value.width ? Number.parseFloat(t.value.width) : NaN, G = t.value.height ? Number.parseFloat(t.value.height) : NaN;
    return {
      w: Number.isFinite(D) && D > 0 ? D : q.width || 0,
      h: Number.isFinite(G) && G > 0 ? G : q.height || 0
    };
  }
  function S(R) {
    if (t.value.disabled || !t.value.resizable) return;
    const q = f.value ?? R.currentTarget?.closest?.(".v-window");
    q && (f.value = q);
    const D = q ?? R.currentTarget, G = x(D);
    V.value = !0, H = R.clientX, I = R.clientY, E = n.value ?? G.w, W = o.value ?? G.h, n.value == null && (n.value = Math.round(G.w)), o.value == null && (o.value = Math.round(G.h)), R.currentTarget?.setPointerCapture?.(R.pointerId);
  }
  function M(R) {
    !V.value || t.value.disabled || (n.value = Math.max(0, Math.round(E + (R.clientX - H))), o.value = Math.max(0, Math.round(W + (R.clientY - I))), h("resize", { width: n.value, height: o.value, direction: "se" }));
  }
  function O() {
    V.value && (V.value = !1, h("resize", { width: n.value, height: o.value, direction: "se" }));
  }
  const Y = 16;
  function te(R) {
    if (t.value.disabled || !t.value.resizable) return;
    const q = f.value, D = q ? x(q) : { w: 0, h: 0 };
    let G = n.value ?? D.w, fe = o.value ?? D.h;
    switch (R) {
      case "ArrowRight":
        G += Y;
        break;
      case "ArrowLeft":
        G = Math.max(0, G - Y);
        break;
      case "ArrowDown":
        fe += Y;
        break;
      case "ArrowUp":
        fe = Math.max(0, fe - Y);
        break;
      default:
        return;
    }
    n.value = Math.round(G), o.value = Math.round(fe), h("resize", { width: n.value, height: o.value, direction: "keyboard" });
  }
  const Q = T(!1);
  let ne = 0, Z = 0, se = 0, me = 0;
  function ge(R) {
    t.value.disabled || R.target?.closest?.('button, a, input, select, textarea, [role="button"]') || (Q.value = !0, ne = R.clientX, Z = R.clientY, se = s.value, me = c.value);
  }
  function P(R) {
    if (!Q.value || t.value.disabled) return;
    s.value = Math.round(se + (R.clientX - ne)), c.value = Math.round(me + (R.clientY - Z)), u.value = s.value !== 0 || c.value !== 0;
    const q = f.value;
    q && (q.style.transform = u.value ? `translate(${s.value}px, ${c.value}px)` : "");
  }
  function p() {
    Q.value = !1;
  }
  let C = null;
  const j = g(() => t.value.open), ie = g(() => t.value.variant === "modal");
  ce(
    j,
    (R, q) => {
      if (!(typeof document > "u") && (R && !q && (C = document.activeElement, ie.value && requestAnimationFrame(() => {
        const D = f.value;
        (D?.querySelector(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        ) ?? D)?.focus?.();
      })), !R && q)) {
        const D = C;
        D && typeof D.focus == "function" && D.focus(), C = null, f.value && (f.value.style.transform = ""), s.value = 0, c.value = 0, u.value = !1;
      }
    },
    { flush: "post" }
  );
  function ue() {
    const R = f.value;
    return !R || typeof document > "u" ? [] : [...R.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )].filter((D) => D.tabIndex >= 0 || D.getAttribute("tabindex") === "0");
  }
  function J(R) {
    if (t.value.disabled) return;
    if (R.key === "Escape") {
      R.stopPropagation(), w("close");
      return;
    }
    if (!ie.value || R.key !== "Tab") return;
    const q = ue();
    if (q.length === 0) {
      R.preventDefault();
      return;
    }
    const D = q[0], G = q[q.length - 1], fe = document.activeElement;
    R.shiftKey && (fe === D || fe === f.value) ? (R.preventDefault(), G.focus()) : !R.shiftKey && fe === G && (R.preventDefault(), D.focus());
  }
  return {
    config: t,
    role: _,
    rootAttrs: $,
    rootClasses: b,
    backdropAttrs: k,
    windowStyle: r,
    rootEl: f,
    resizing: V,
    draggingMove: Q,
    navItems: Ps,
    onAction: w,
    onBackdropClick: z,
    onResize: B,
    onResizePointerDown: S,
    onResizePointerMove: M,
    onResizePointerUp: O,
    onResizeKey: te,
    onTitlebarPointerDown: ge,
    onTitlebarPointerMove: P,
    onTitlebarPointerUp: p,
    onRootKeydown: J
  };
}
const Ns = {
  key: 0,
  class: "v-window__traffic",
  "data-test-id": "v-window-traffic-lights",
  "aria-hidden": "true"
}, Hs = {
  key: 1,
  class: "v-window__icon",
  "data-test-id": "v-window-app-icon",
  "aria-hidden": "true"
}, Ks = {
  class: "v-window__title",
  "data-test-id": "v-window-title"
}, Fs = {
  key: 2,
  class: "v-window__actions",
  "data-test-id": "v-window-actions"
}, Us = { class: "v-window__main" }, Zs = {
  key: 0,
  class: "v-window__sidebar",
  "data-test-id": "v-window-sidebar",
  "aria-label": "Window sections"
}, js = {
  class: "v-window__body",
  "data-test-id": "v-window-content"
}, MC = /* @__PURE__ */ de({
  __name: "VWindow",
  props: {
    title: {},
    modelValue: { type: Boolean, default: void 0 },
    open: { type: Boolean, default: void 0 },
    size: { default: "md" },
    variant: { default: "default" },
    active: { type: Boolean, default: void 0 },
    disabled: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    resizable: { type: Boolean, default: !1 },
    showActions: { type: Boolean, default: !0 },
    showTrafficLights: { type: Boolean, default: void 0 },
    showAppIcon: { type: Boolean, default: void 0 },
    showMinimize: { type: Boolean, default: void 0 },
    showSidebar: { type: Boolean, default: void 0 },
    width: {},
    height: {},
    ariaLabel: {}
  },
  emits: ["update:modelValue", "close", "minimize", "maximize", "resize"],
  setup(e, { emit: l }) {
    const t = e, n = Os(t, l);
    function o(r) {
      if (t.disabled) return;
      const s = r.target, c = r.target === r.currentTarget || !!s?.closest?.(".v-window__resize");
      if (t.resizable && c && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(r.key)) {
        r.preventDefault(), n.onResizeKey(r.key);
        return;
      }
      n.onRootKeydown(r);
    }
    return (r, s) => (d(), v(X, null, [
      L(Ie, { name: "v-window-backdrop" }, {
        default: N(() => [
          a(n).config.value.variant === "modal" && a(n).config.value.open ? (d(), v("div", oe({ key: 0 }, a(n).backdropAttrs.value, {
            onClick: s[0] || (s[0] = (c) => a(n).onBackdropClick())
          }), null, 16)) : m("", !0)
        ]),
        _: 1
      }),
      y("section", oe({
        ref: (c) => {
          a(n).rootEl.value = c;
        }
      }, a(n).rootAttrs.value, {
        style: a(n).windowStyle.value,
        onKeydown: o
      }), [
        y("header", {
          class: "v-window__titlebar",
          "data-test-id": "v-window-titlebar",
          onPointerdown: s[4] || (s[4] = (c) => a(n).onTitlebarPointerDown(c)),
          onPointermove: s[5] || (s[5] = (c) => a(n).onTitlebarPointerMove(c)),
          onPointerup: s[6] || (s[6] = (c) => a(n).onTitlebarPointerUp())
        }, [
          a(n).config.value.showTrafficLights ? (d(), v("span", Ns, [...s[10] || (s[10] = [
            y("span", { class: "v-window__light v-window__light--close" }, null, -1),
            y("span", { class: "v-window__light v-window__light--minimize" }, null, -1),
            y("span", { class: "v-window__light v-window__light--maximize" }, null, -1)
          ])])) : m("", !0),
          a(n).config.value.showAppIcon ? (d(), v("span", Hs, [
            F(r.$slots, "icon", {}, () => [
              L(a(K), {
                icon: a(Es),
                size: "sm",
                class: "v-window__glyph"
              }, null, 8, ["icon"])
            ])
          ])) : m("", !0),
          y("span", Ks, [
            F(r.$slots, "title", {}, () => [
              re(A(a(n).config.value.title || "Window"), 1)
            ])
          ]),
          a(n).config.value.showActions ? (d(), v("span", Fs, [
            a(n).config.value.showMinimize ? (d(), U(a(ae), {
              key: 0,
              variant: "ghost",
              size: "sm",
              class: "v-window__action",
              "data-test-id": "v-window-minimize",
              "aria-label": "Minimize window",
              disabled: t.disabled,
              onClick: s[1] || (s[1] = (c) => a(n).onAction("minimize"))
            }, {
              default: N(() => [...s[11] || (s[11] = [
                y("span", { "aria-hidden": "true" }, "–", -1)
              ])]),
              _: 1
            }, 8, ["disabled"])) : m("", !0),
            L(a(ae), {
              variant: "ghost",
              size: "sm",
              class: "v-window__action",
              "data-test-id": "v-window-maximize",
              "aria-label": "Maximize window",
              disabled: t.disabled,
              onClick: s[2] || (s[2] = (c) => a(n).onAction("maximize"))
            }, {
              default: N(() => [...s[12] || (s[12] = [
                y("span", { "aria-hidden": "true" }, "▢", -1)
              ])]),
              _: 1
            }, 8, ["disabled"]),
            L(a(ae), {
              variant: "ghost",
              size: "sm",
              class: "v-window__action v-window__action--close",
              "data-test-id": "v-window-close",
              "aria-label": "Close window",
              disabled: t.disabled,
              onClick: s[3] || (s[3] = (c) => a(n).onAction("close"))
            }, {
              default: N(() => [...s[13] || (s[13] = [
                y("span", { "aria-hidden": "true" }, "✕", -1)
              ])]),
              _: 1
            }, 8, ["disabled"])
          ])) : m("", !0)
        ], 32),
        y("div", Us, [
          a(n).config.value.showSidebar ? (d(), v("nav", Zs, [
            F(r.$slots, "sidebar", {}, () => [
              (d(!0), v(X, null, le(a(n).navItems, (c) => (d(), U(a(Nn), {
                key: c,
                class: "v-window__nav",
                label: c,
                size: "sm",
                "data-test-id": `v-window-nav-${c}`,
                disabled: t.disabled
              }, null, 8, ["label", "data-test-id", "disabled"]))), 128))
            ])
          ])) : m("", !0),
          y("div", js, [
            t.loading ? (d(), U(Le, {
              key: 0,
              class: "v-window__loader",
              "data-test-id": "v-window-loader",
              size: "xs",
              variant: "circular",
              "inherit-color": "",
              label: ""
            })) : m("", !0),
            F(r.$slots, "default", {}, () => [
              s[14] || (s[14] = re("Window", -1))
            ])
          ])
        ]),
        a(n).config.value.resizable ? (d(), U(a(ae), {
          key: 0,
          variant: "ghost",
          size: "sm",
          class: "v-window__resize",
          "data-test-id": "v-window-resize-handle",
          "aria-label": "Resize window",
          disabled: t.disabled,
          onClick: a(n).onResize,
          onPointerdown: s[7] || (s[7] = (c) => a(n).onResizePointerDown(c)),
          onPointermove: s[8] || (s[8] = (c) => a(n).onResizePointerMove(c)),
          onPointerup: s[9] || (s[9] = (c) => a(n).onResizePointerUp())
        }, {
          default: N(() => [...s[15] || (s[15] = [
            y("span", { "aria-hidden": "true" }, "⤡", -1)
          ])]),
          _: 1
        }, 8, ["disabled", "onClick"])) : m("", !0)
      ], 16)
    ], 64));
  }
}), Gs = ["sm", "md", "lg"], Ws = ["default", "bordered", "elevated", "filled"], qs = ["2", "3"], Ys = {
  document: Ee,
  folder: Pe,
  settings: We,
  info: Xe
};
function Xs(e) {
  const l = Gs.includes(e.size) ? e.size : "md", t = e.variant, i = { primary: "filled", subtle: "filled" }, n = t && i[t] ? i[t] : Ws.includes(e.variant) ? e.variant : "default", o = qs.includes(e.headingLevel) ? e.headingLevel : "3", r = e.icon ? Ys[e.icon.toLowerCase()] : void 0, s = e.open ?? e.modelValue ?? !0;
  return {
    size: l,
    variant: n,
    headingLevel: o,
    iconData: r,
    isOpen: !!s
  };
}
function Qs(e, l) {
  const t = g(() => Xs(e)), i = g(() => t.value.isOpen), n = g(() => t.value.iconData), o = g(() => t.value.headingLevel), r = Me(), s = g(() => !!e.interactive), c = g(() => !!e.title), u = g(() => ({
    class: [
      "v-panel",
      `v-panel--${t.value.size}`,
      `v-panel--${t.value.variant}`,
      {
        "v-panel--interactive": s.value
      }
    ],
    role: s.value ? "button" : void 0,
    "aria-labelledby": c.value ? r : void 0,
    "aria-label": c.value ? e.ariaLabel : e.ariaLabel ?? void 0,
    tabindex: s.value ? 0 : void 0,
    "data-test-id": "v-panel",
    "data-variant": t.value.variant,
    "data-size": t.value.size,
    "data-state": "default"
  })), f = (_) => {
    e.interactive && l?.("click", _);
  };
  return {
    config: t,
    isOpen: i,
    iconData: n,
    headingLevel: o,
    headingId: r,
    focusable: s,
    rootAttrs: u,
    onActivate: f,
    onKeydown: (_) => {
      e.interactive && _.target === _.currentTarget && (_.key === "Enter" || _.key === " ") && (_.preventDefault(), f(_));
    },
    dismiss: () => {
      l?.("update:open", !1), l?.("update:modelValue", !1);
    }
  };
}
const Js = {
  key: 0,
  class: "v-panel__header",
  "data-test-id": "v-panel-header"
}, er = {
  key: 0,
  class: "v-panel__icon",
  "data-test-id": "v-panel-icon",
  "aria-hidden": "true"
}, tr = { class: "v-panel__titles" }, ar = {
  key: 2,
  class: "v-panel__description",
  "data-test-id": "v-panel-description"
}, nr = {
  key: 3,
  class: "v-panel__description",
  "data-test-id": "v-panel-description"
}, lr = {
  key: 1,
  class: "v-panel__actions",
  "data-test-id": "v-panel-actions"
}, ir = {
  class: "v-panel__content",
  "data-test-id": "v-panel-content"
}, or = {
  key: 1,
  class: "v-panel__footer",
  "data-test-id": "v-panel-footer"
}, VC = /* @__PURE__ */ de({
  __name: "VPanel",
  props: {
    title: {},
    description: {},
    icon: {},
    headingLevel: { default: "3" },
    size: { default: "md" },
    variant: { default: "default" },
    open: { type: Boolean, default: void 0 },
    modelValue: { type: Boolean, default: void 0 },
    interactive: { type: Boolean, default: !1 },
    ariaLabel: {}
  },
  emits: ["update:open", "update:modelValue", "click"],
  setup(e, { emit: l }) {
    const n = Qs(e, l);
    return (o, r) => (d(), U(Ie, { name: "v-panel" }, {
      default: N(() => [
        a(n).isOpen.value ? (d(), v("section", oe({ key: 0 }, a(n).rootAttrs.value, {
          onClick: r[0] || (r[0] = (s) => a(n).onActivate(s)),
          onKeydown: r[1] || (r[1] = //@ts-ignore
          (...s) => a(n).onKeydown && a(n).onKeydown(...s))
        }), [
          e.title || o.$slots.header || o.$slots.actions || e.icon || o.$slots.icon ? (d(), v("header", Js, [
            e.icon || o.$slots.icon ? (d(), v("span", er, [
              o.$slots.icon ? F(o.$slots, "icon", {}, void 0, void 0, 0) : a(n).iconData.value ? (d(), U(a(K), {
                key: 1,
                icon: a(n).iconData.value,
                size: "md"
              }, null, 8, ["icon"])) : m("", !0)
            ])) : m("", !0),
            y("span", tr, [
              e.title ? (d(), U(Ye(`h${a(n).headingLevel.value}`), {
                key: 0,
                id: a(n).headingId,
                class: "v-panel__title",
                "data-test-id": "v-panel-title"
              }, {
                default: N(() => [
                  re(A(e.title), 1)
                ]),
                _: 1
              }, 8, ["id"])) : o.$slots.title ? (d(), U(Ye(`h${a(n).headingLevel.value}`), {
                key: 1,
                id: a(n).headingId,
                class: "v-panel__title",
                "data-test-id": "v-panel-title"
              }, {
                default: N(() => [
                  F(o.$slots, "title")
                ]),
                _: 3
              }, 8, ["id"])) : m("", !0),
              e.description ? (d(), v("p", ar, A(e.description), 1)) : o.$slots.description ? (d(), v("p", nr, [
                F(o.$slots, "description")
              ])) : m("", !0)
            ]),
            o.$slots.header || o.$slots.actions ? (d(), v("span", lr, [
              F(o.$slots, "header"),
              F(o.$slots, "actions")
            ])) : m("", !0)
          ])) : m("", !0),
          y("div", ir, [
            F(o.$slots, "default")
          ]),
          o.$slots.footer ? (d(), v("footer", or, [
            F(o.$slots, "footer")
          ])) : m("", !0)
        ], 16)) : m("", !0)
      ]),
      _: 3
    }));
  }
}), sr = ["sm", "md", "lg"], rr = ["default", "elevated", "bordered", "borderless", "tinted"], dr = ["2", "3"], ur = {
  user: Yt,
  settings: We,
  folder: Pe,
  info: Xe
};
function cr(e) {
  const l = sr.includes(e.size) ? e.size : "md", t = e.variant, i = { primary: "tinted", subtle: "borderless" }, n = t && i[t] ? i[t] : rr.includes(e.variant) ? e.variant : "default", o = dr.includes(e.headingLevel) ? e.headingLevel : "2", r = e.icon ? ur[e.icon.toLowerCase()] : void 0;
  return {
    size: l,
    variant: n,
    headingLevel: o,
    iconData: r
  };
}
function vr(e) {
  const l = g(() => cr(e)), t = Me(), i = g(() => !!e.title), n = g(() => ({
    class: [
      "v-section",
      `v-section--${l.value.size}`,
      `v-section--${l.value.variant}`
    ],
    "aria-labelledby": i.value ? t : void 0,
    "aria-label": i.value ? e.ariaLabel : e.ariaLabel ?? void 0,
    "data-test-id": "v-section",
    "data-variant": l.value.variant,
    "data-size": l.value.size,
    "data-state": "default"
  }));
  return { config: l, headingId: t, rootAttrs: n };
}
const fr = {
  key: 0,
  class: "v-section__header",
  "data-test-id": "v-section-header"
}, gr = {
  key: 0,
  class: "v-section__icon",
  "data-test-id": "v-section-icon",
  "aria-hidden": "true"
}, hr = { class: "v-section__titles" }, mr = {
  key: 2,
  class: "v-section__description",
  "data-test-id": "v-section-description"
}, br = {
  key: 3,
  class: "v-section__description",
  "data-test-id": "v-section-description"
}, pr = {
  key: 1,
  class: "v-section__actions",
  "data-test-id": "v-section-actions"
}, yr = {
  class: "v-section__content",
  "data-test-id": "v-section-content"
}, _r = {
  key: 1,
  class: "v-section__footer",
  "data-test-id": "v-section-footer"
}, TC = /* @__PURE__ */ de({
  __name: "VSection",
  props: {
    title: {},
    description: {},
    icon: {},
    headingLevel: { default: "2" },
    size: { default: "md" },
    variant: { default: "default" },
    ariaLabel: {}
  },
  setup(e) {
    const t = vr(e);
    return (i, n) => (d(), v("section", pe(_e(a(t).rootAttrs.value)), [
      e.title || i.$slots.header || i.$slots.actions || e.icon || i.$slots.icon ? (d(), v("header", fr, [
        e.icon || i.$slots.icon ? (d(), v("span", gr, [
          i.$slots.icon ? F(i.$slots, "icon", {}, void 0, void 0, 0) : a(t).config.value.iconData ? (d(), U(a(K), {
            key: 1,
            icon: a(t).config.value.iconData,
            size: "md"
          }, null, 8, ["icon"])) : m("", !0)
        ])) : m("", !0),
        y("span", hr, [
          e.title ? (d(), U(Ye(`h${a(t).config.value.headingLevel}`), {
            key: 0,
            id: a(t).headingId,
            class: "v-section__heading",
            "data-test-id": "v-section-heading"
          }, {
            default: N(() => [
              re(A(e.title), 1)
            ]),
            _: 1
          }, 8, ["id"])) : i.$slots.title ? (d(), U(Ye(`h${a(t).config.value.headingLevel}`), {
            key: 1,
            id: a(t).headingId,
            class: "v-section__heading",
            "data-test-id": "v-section-heading"
          }, {
            default: N(() => [
              F(i.$slots, "title")
            ]),
            _: 3
          }, 8, ["id"])) : m("", !0),
          e.description ? (d(), v("p", mr, A(e.description), 1)) : i.$slots.description ? (d(), v("p", br, [
            F(i.$slots, "description")
          ])) : m("", !0)
        ]),
        i.$slots.header || i.$slots.actions ? (d(), v("span", pr, [
          F(i.$slots, "header"),
          F(i.$slots, "actions")
        ])) : m("", !0)
      ])) : m("", !0),
      y("div", yr, [
        F(i.$slots, "default")
      ]),
      i.$slots.footer ? (d(), v("footer", _r, [
        F(i.$slots, "footer")
      ])) : m("", !0)
    ], 16));
  }
}), kr = ["right", "left", "bottom", "top"], wr = ["sm", "md", "lg", "xl"];
function $r(e) {
  const l = kr.includes(e.side) ? e.side : "right", t = wr.includes(e.size) ? e.size : "md", i = !!(e.open ?? e.modelValue ?? !0);
  return {
    side: l,
    size: t,
    open: i,
    fullHeight: !!e.fullHeight,
    showClose: e.showClose ?? !0,
    dismissible: e.dismissible ?? !0,
    disabled: !!(e.disabled || e.loading),
    loading: !!e.loading
  };
}
function Cr(e, l) {
  const t = g(() => $r(e)), i = g(() => t.value.open), n = T(t.value.open ? "open" : "closed");
  function o() {
    n.value = "opening";
  }
  function r() {
    n.value = "open";
  }
  function s() {
    n.value = "closing";
  }
  function c() {
    n.value = "closed";
  }
  function u(S = "close") {
    t.value.disabled || (l("update:open", !1), l("update:modelValue", !1), l("open-change", !1), l(S === "dismiss" ? "dismiss" : "close"));
  }
  function f() {
    t.value.dismissible && u("dismiss");
  }
  function h() {
    u("close");
  }
  function b(S) {
    if (S.key === "Escape" && t.value.dismissible) {
      S.stopPropagation(), u("dismiss");
      return;
    }
    S.key === "Tab" && z(S);
  }
  const _ = T(null);
  function $(S) {
    _.value = S ?? null;
  }
  const k = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  function w() {
    const S = _.value;
    return !S || typeof document > "u" ? [] : Array.from(S.querySelectorAll(k)).filter((M) => !(M.hasAttribute("disabled") || M.type === "hidden" || M.hidden || M.getAttribute("aria-hidden") === "true"));
  }
  function z(S) {
    const M = _.value;
    if (!M || !t.value.open) return;
    const O = w();
    if (O.length === 0) {
      S.preventDefault(), M.focus();
      return;
    }
    const Y = O[0], te = O[O.length - 1], Q = document.activeElement, ne = Q === Y || Q === M || !M.contains(Q), Z = Q === te || !M.contains(Q);
    S.shiftKey && ne ? (S.preventDefault(), te.focus()) : !S.shiftKey && Z && (S.preventDefault(), Y.focus());
  }
  function B() {
    if (typeof document > "u") return;
    const S = _.value;
    if (!S || !t.value.open) return;
    (w()[0] ?? S).focus({ preventScroll: !0 });
  }
  let V = null;
  const H = `v-sheet-title-${Me()}`, I = `v-sheet-description-${Me()}`;
  De(() => {
    t.value.open && Ce(() => B());
  }), ce(
    i,
    (S, M) => {
      if (!(typeof document > "u") && (S && !M && (V = document.activeElement, Ce(() => B())), !S && M)) {
        const O = V;
        O && typeof O.focus == "function" && O.focus(), V = null;
      }
    },
    { flush: "post" }
  );
  const E = g(() => ({
    class: [
      "v-sheet",
      e.rootClass,
      `v-sheet--${t.value.side}`,
      `v-sheet--${t.value.size}`,
      {
        "v-sheet--open": t.value.open,
        "v-sheet--closed": !t.value.open,
        "v-sheet--full-height": t.value.fullHeight,
        "v-sheet--disabled": t.value.disabled,
        "v-sheet--loading": t.value.loading
      }
    ],
    "data-state": n.value,
    "data-side": t.value.side,
    "data-size": t.value.size,
    "data-test-id": e.testIds?.root ?? "v-sheet",
    ...e.rootDataAttrs ?? {}
  })), W = g(() => ({
    class: ["v-sheet__backdrop", { "v-sheet__backdrop--hidden": !t.value.open }],
    "data-test-id": e.testIds?.backdrop ?? "v-sheet-backdrop",
    "aria-hidden": "true"
  })), x = g(() => ({
    class: ["v-sheet__panel", e.surfaceClass],
    role: "dialog",
    "aria-modal": "true",
    "aria-disabled": t.value.disabled || void 0,
    "aria-busy": t.value.loading || void 0,
    "data-test-id": e.testIds?.panel ?? "v-sheet-panel",
    tabindex: "-1"
  }));
  return {
    config: t,
    isOpen: i,
    motionState: n,
    rootAttrs: E,
    backdropAttrs: W,
    panelAttrs: x,
    titleId: H,
    descriptionId: I,
    panelRef: _,
    setPanelRef: $,
    requestClose: u,
    onBackdropClick: f,
    onCloseClick: h,
    onPanelKeydown: b,
    focusInitial: B,
    onBeforeEnter: o,
    onAfterEnter: r,
    onBeforeLeave: s,
    onAfterLeave: c
  };
}
const zr = ["aria-label", "aria-labelledby", "aria-describedby"], Ir = ["data-test-id"], xr = { class: "v-sheet__titles" }, Lr = ["id", "data-test-id"], Sr = ["id", "data-test-id"], Ar = ["id", "data-test-id"], Mr = ["id"], Vr = ["id"], Tr = {
  key: 0,
  class: "v-sheet__actions",
  "data-test-id": "v-sheet-actions"
}, Er = ["data-test-id"], Br = ["data-test-id"], Dr = ["data-test-id"], Rr = ["data-test-id"], Pr = /* @__PURE__ */ de({
  __name: "VSheet",
  props: {
    open: { type: Boolean, default: void 0 },
    modelValue: { type: Boolean, default: void 0 },
    side: { default: "right" },
    size: { default: "md" },
    fullHeight: { type: Boolean, default: !1 },
    title: { default: void 0 },
    description: { default: void 0 },
    showClose: { type: Boolean, default: !0 },
    closeLabel: { default: "Close sheet" },
    dismissible: { type: Boolean, default: !0 },
    disabled: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    ariaLabel: { default: void 0 },
    ariaDescribedby: { default: void 0 },
    rootClass: { default: void 0 },
    surfaceClass: { default: void 0 },
    testIds: { default: void 0 },
    rootDataAttrs: { default: void 0 }
  },
  emits: ["update:open", "update:modelValue", "open-change", "close", "dismiss"],
  setup(e, { emit: l }) {
    const n = Cr(e, l);
    return (o, r) => (d(), v("div", pe(_e(a(n).rootAttrs.value)), [
      y("div", oe(a(n).backdropAttrs.value, {
        onClick: r[0] || (r[0] = (s) => a(n).onBackdropClick())
      }), null, 16),
      L(Ie, {
        name: "v-sheet-surface",
        appear: "",
        onBeforeEnter: r[3] || (r[3] = (s) => a(n).onBeforeEnter()),
        onAfterEnter: r[4] || (r[4] = (s) => a(n).onAfterEnter()),
        onBeforeLeave: r[5] || (r[5] = (s) => a(n).onBeforeLeave()),
        onAfterLeave: r[6] || (r[6] = (s) => a(n).onAfterLeave())
      }, {
        default: N(() => [
          a(n).isOpen.value ? (d(), v("section", oe({
            key: 0,
            ref: (s) => a(n).setPanelRef(s)
          }, a(n).panelAttrs.value, {
            "aria-label": e.ariaLabel || (!e.title && !o.$slots.title && !o.$slots.header ? "Sheet" : void 0),
            "aria-labelledby": e.ariaLabel ? void 0 : e.title || o.$slots.title || o.$slots.header ? a(n).titleId : void 0,
            "aria-describedby": e.ariaDescribedby || (e.description || o.$slots.description ? a(n).descriptionId : void 0),
            onKeydown: r[2] || (r[2] = (s) => a(n).onPanelKeydown(s))
          }), [
            e.title || o.$slots.title || o.$slots.header || e.description || o.$slots.description || o.$slots.actions || e.showClose ? (d(), v("header", {
              key: 0,
              class: "v-sheet__header",
              "data-test-id": e.testIds?.header ?? "v-sheet-header"
            }, [
              y("span", xr, [
                e.title ? (d(), v("h2", {
                  key: 0,
                  id: a(n).titleId,
                  class: "v-sheet__title",
                  "data-test-id": e.testIds?.title ?? "v-sheet-title"
                }, A(e.title), 9, Lr)) : o.$slots.title ? (d(), v("h2", {
                  key: 1,
                  id: a(n).titleId,
                  class: "v-sheet__title",
                  "data-test-id": e.testIds?.title ?? "v-sheet-title"
                }, [
                  F(o.$slots, "title")
                ], 8, Sr)) : o.$slots.header ? (d(), v("h2", {
                  key: 2,
                  id: a(n).titleId,
                  class: "v-sheet__title",
                  "data-test-id": e.testIds?.title ?? "v-sheet-title"
                }, [
                  F(o.$slots, "header")
                ], 8, Ar)) : m("", !0),
                e.description ? (d(), v("p", {
                  key: 3,
                  id: a(n).descriptionId,
                  class: "v-sheet__description",
                  "data-test-id": "v-sheet-description"
                }, A(e.description), 9, Mr)) : o.$slots.description ? (d(), v("p", {
                  key: 4,
                  id: a(n).descriptionId,
                  class: "v-sheet__description",
                  "data-test-id": "v-sheet-description"
                }, [
                  F(o.$slots, "description")
                ], 8, Vr)) : m("", !0)
              ]),
              o.$slots.actions ? (d(), v("span", Tr, [
                F(o.$slots, "actions")
              ])) : m("", !0),
              e.showClose ? (d(), U(a(ae), {
                key: 1,
                variant: "ghost",
                size: "sm",
                class: "v-sheet__close",
                "data-test-id": e.testIds?.close ?? "v-sheet-close",
                "aria-label": e.closeLabel,
                disabled: a(n).config.value.disabled || void 0,
                onClick: r[1] || (r[1] = (s) => a(n).onCloseClick())
              }, {
                default: N(() => [
                  F(o.$slots, "close", {}, () => [
                    L(a(K), {
                      icon: a(Te),
                      size: "sm",
                      class: "v-sheet__close-icon",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ])
                ]),
                _: 3
              }, 8, ["data-test-id", "aria-label", "disabled"])) : m("", !0)
            ], 8, Ir)) : m("", !0),
            o.$slots.prepend ? (d(), v("div", {
              key: 1,
              "data-test-id": e.testIds?.prepend
            }, [
              F(o.$slots, "prepend")
            ], 8, Er)) : m("", !0),
            e.title || o.$slots.title || o.$slots.header || o.$slots.prepend || e.description || o.$slots.description ? (d(), v("hr", {
              key: 2,
              class: "v-sheet__divider",
              "data-test-id": e.testIds?.divider
            }, null, 8, Br)) : m("", !0),
            y("div", {
              class: "v-sheet__content",
              "data-test-id": e.testIds?.content ?? "v-sheet-content"
            }, [
              e.loading ? (d(), U(Le, {
                key: 0,
                class: "v-sheet__loader",
                "data-test-id": "v-sheet-loader",
                size: "sm",
                variant: "circular",
                label: "",
                decorative: ""
              })) : m("", !0),
              F(o.$slots, "default")
            ], 8, Dr),
            o.$slots.footer ? (d(), v("footer", {
              key: 3,
              class: "v-sheet__footer",
              "data-test-id": e.testIds?.footer ?? "v-sheet-footer"
            }, [
              F(o.$slots, "footer")
            ], 8, Rr)) : m("", !0)
          ], 16, zr)) : m("", !0)
        ]),
        _: 3
      })
    ], 16));
  }
});
function on(e, l) {
  if (e === void 0) return l;
  if (typeof e == "number") return e;
  const t = Number.parseFloat(String(e));
  return Number.isFinite(t) ? t : l;
}
function Or(e, l = 0) {
  const t = e.orientation ?? "vertical", i = e.mode === "collapsible" ? !0 : !!e.collapsible, n = e.mode ?? "resizable", o = Array.isArray(e.sizes) ? e.sizes.length : 0, r = Math.max(2, o, l), s = on(e.defaultSize, 280), c = on(e.minSize, 200), u = on(e.maxSize, 600), f = Math.max(u, c);
  return { orientation: t, mode: n, collapsible: i, disabled: !!e.disabled, paneCount: r, defaultSizePx: s, minSizePx: c, maxSizePx: f };
}
const Nr = 24;
function Hr(e) {
  if (!e || typeof localStorage > "u") return null;
  try {
    const l = localStorage.getItem(e);
    if (!l) return null;
    const t = JSON.parse(l);
    if (!Array.isArray(t) || t.length === 0) return null;
    const i = t.filter((n) => typeof n == "number" || typeof n == "string");
    return i.length > 0 ? i : null;
  } catch {
    return null;
  }
}
function sn(e) {
  if (typeof e == "number") return e > 0 && e <= 24;
  const l = e.trim();
  if (/fr$/i.test(l)) return !0;
  const t = Number.parseFloat(l);
  return Number.isFinite(t) && t <= 24 && !/px/i.test(l);
}
function Kr(e, l) {
  if (typeof e == "number")
    return e <= 0 ? "minmax(0, 1fr)" : e <= 24 ? `minmax(0, ${e}fr)` : `${e}px`;
  const t = e.trim();
  if (t === "") return `${l}px`;
  if (/^(var|calc|minmax|clamp|min|max)\(/i.test(t) || /^\d+(\.\d+)?(px|%|fr|em|rem|vw|vh)$/i.test(t)) return t;
  const i = Number.parseFloat(t);
  return Number.isFinite(i) ? i <= 24 && !/px/i.test(t) ? `minmax(0, ${i}fr)` : `${i}px` : `${l}px`;
}
function Fr(e, l, t = 0) {
  const i = g(() => Or(e, t)), n = T([]), o = T(null), r = T(null), s = T(null);
  ce(
    () => i.value.paneCount,
    (P) => {
      n.value = Array.from({ length: P }, (p, C) => n.value[C] ?? !1);
    },
    { immediate: !0 }
  );
  const c = g(() => {
    const P = i.value.paneCount, p = Hr(e.persistKey), C = Array.isArray(e.sizes) ? [...e.sizes] : p ? [...p] : [];
    for (; C.length < P; ) C.push(1);
    return C.slice(0, P);
  });
  ce(
    () => e.sizes,
    (P) => {
      Array.isArray(P) && (s.value = null);
    },
    { deep: !0 }
  );
  const u = g(() => s.value ?? c.value), f = T(null), h = T(null);
  let b = null;
  const _ = (P) => {
    if (typeof P == "number") return P <= 24 ? P * i.value.defaultSizePx : P;
    const p = P.trim();
    if (p.startsWith("var(")) return i.value.defaultSizePx;
    if (p.endsWith("%")) {
      const j = Number.parseFloat(p);
      return Number.isFinite(j) ? j / 100 * i.value.defaultSizePx * i.value.paneCount : i.value.defaultSizePx;
    }
    const C = Number.parseFloat(p);
    return Number.isFinite(C) ? C <= 24 && !/px/i.test(p) ? C * i.value.defaultSizePx : C : i.value.defaultSizePx;
  }, $ = g(() => f.value ?? u.value), k = g(
    () => $.value.map((P, p) => {
      if (n.value[p]) return "var(--v-space-12)";
      if (sn(P)) return P;
      const C = _(P);
      return C < i.value.minSizePx ? `${i.value.minSizePx}px` : C > i.value.maxSizePx ? `${i.value.maxSizePx}px` : P;
    })
  ), w = g(() => {
    const p = k.value.map((C) => Kr(C, i.value.defaultSizePx)).join(" var(--v-space-1) ");
    return i.value.orientation === "vertical" ? { gridTemplateColumns: p } : { gridTemplateRows: p };
  }), z = g(() => i.value.mode !== "fixed" && !i.value.disabled);
  function B(P) {
    if (s.value = [...P], e.persistKey && typeof localStorage < "u")
      try {
        localStorage.setItem(e.persistKey, JSON.stringify(P));
      } catch {
      }
    l("update:sizes", P), l("resize", P);
  }
  function V(P, p, C) {
    const j = [...P], ie = Math.min(Math.max(p, 0), j.length - 2);
    if (ie < 0) return j;
    const ue = j[ie], J = j[ie + 1], R = sn(ue), q = sn(J);
    if (!R && q) {
      const Ae = _(ue);
      return j[ie] = Math.min(Math.max(Math.round(Ae + C), i.value.minSizePx), i.value.maxSizePx), j;
    }
    if (R && !q) {
      const Ae = _(J);
      return j[ie + 1] = Math.min(Math.max(Math.round(Ae - C), i.value.minSizePx), i.value.maxSizePx), j;
    }
    const D = _(ue), G = _(J), fe = Math.min(Math.max(D + C, i.value.minSizePx), i.value.maxSizePx), he = fe - D, ze = Math.min(Math.max(G - he, i.value.minSizePx), i.value.maxSizePx);
    return j[ie] = Math.round(fe), j[ie + 1] = Math.round(ze), j;
  }
  function H(P, p) {
    z.value && B(V(u.value, P, p * Nr));
  }
  function I(P, p) {
    if (!z.value) return;
    const C = [...u.value], j = Math.min(Math.max(P, 0), C.length - 2);
    if (j < 0) return;
    const ie = _(C[j]), ue = p === -1 ? i.value.minSizePx - ie : i.value.maxSizePx - ie;
    B(V(C, j, ue));
  }
  function E() {
    if (b) {
      for (const P of b) P();
      b = null;
    }
  }
  function W(P, p, C) {
    if (o.value !== P || !h.value) return;
    const ie = i.value.orientation === "vertical" ? C.clientX : C.clientY;
    if (!Number.isFinite(ie)) return;
    const ue = V(h.value, P, ie - p);
    f.value = ue, B(ue);
  }
  function x(P) {
    o.value === P && M();
  }
  function S(P, p) {
    if (!z.value) return;
    E(), o.value = P, r.value = P, h.value = [...u.value], f.value = [...u.value];
    const C = i.value.orientation === "vertical", j = p ? C ? p.clientX : p.clientY : 0, ie = Number.isFinite(j) ? j : 0;
    if (typeof window < "u" && p) {
      const ue = (R) => W(P, ie, R), J = () => x(P);
      window.addEventListener("pointermove", ue), window.addEventListener("pointerup", J), window.addEventListener("pointercancel", J), b = [
        () => window.removeEventListener("pointermove", ue),
        () => window.removeEventListener("pointerup", J),
        () => window.removeEventListener("pointercancel", J)
      ];
    }
  }
  function M() {
    E(), f.value = null, h.value = null, o.value = null, r.value = null;
  }
  rt(() => E());
  function O(P, p) {
    z.value && (r.value = p ? P : null);
  }
  function Y(P) {
    if (!i.value.collapsible || i.value.disabled) return;
    const p = Math.min(Math.max(P, 0), n.value.length - 1);
    n.value[p] = !n.value[p], n.value[p] ? l("collapse", p) : l("expand", p);
  }
  function te(P, p) {
    if (!z.value) return;
    const C = (p.key ?? "").toLowerCase(), j = p.code ?? "", ie = p.keyCode ?? 0, ue = i.value.orientation === "vertical";
    (ue ? C === "arrowleft" || C === "left" || j === "ArrowLeft" || ie === 37 : C === "arrowup" || C === "up" || j === "ArrowUp" || ie === 38) ? (p.preventDefault(), H(P, -1)) : (ue ? C === "arrowright" || C === "right" || j === "ArrowRight" || ie === 39 : C === "arrowdown" || C === "down" || j === "ArrowDown" || ie === 40) ? (p.preventDefault(), H(P, 1)) : C === "home" || j === "Home" || ie === 36 ? (p.preventDefault(), I(P, -1)) : C === "end" || j === "End" || ie === 35 ? (p.preventDefault(), I(P, 1)) : (C === "enter" || C === " " || C === "spacebar" || C === "space" || j === "Enter" || j === "Space" || ie === 13 || ie === 32) && (p.preventDefault(), Y(P));
  }
  const Q = g(() => ({
    class: [
      "v-split-view",
      `v-split-view--${i.value.orientation}`,
      `v-split-view--${i.value.mode}`,
      ...i.value.disabled ? ["v-split-view--disabled"] : [],
      ...o.value !== null ? ["v-split-view--dragging"] : []
    ],
    role: "group",
    "aria-disabled": i.value.disabled || void 0,
    "data-test-id": "v-split-view",
    "data-orientation": i.value.orientation,
    "data-mode": i.value.mode
  }));
  function ne(P) {
    const p = n.value[P] || n.value[P + 1];
    return {
      role: "separator",
      tabindex: z.value ? 0 : void 0,
      "aria-orientation": i.value.orientation === "vertical" ? "vertical" : "horizontal",
      "aria-valuemin": i.value.minSizePx,
      "aria-valuemax": i.value.maxSizePx,
      "aria-valuenow": Math.round(_($.value[P] ?? 1)),
      "aria-valuetext": `${Math.round(_($.value[P] ?? 1))} pixels de ${i.value.maxSizePx} pixels maximo`,
      "aria-label": `Redimensionar paineis ${P + 1} e ${P + 2}`,
      "aria-disabled": i.value.disabled || i.value.mode === "fixed" || void 0,
      "aria-expanded": p ? "false" : void 0,
      "data-test-id": `v-split-view-divider-${P}`,
      "data-collapsed": p || void 0,
      "data-pressed": r.value === P || o.value === P || void 0,
      class: [
        "v-split-view__divider",
        ...o.value === P ? ["v-split-view__divider--dragging"] : [],
        ...r.value === P ? ["v-split-view__divider--pressed"] : [],
        ...p ? ["v-split-view__divider--collapsed"] : []
      ]
    };
  }
  const Z = ["start", "center", "end"];
  function se(P) {
    const p = Z[P];
    return {
      role: "group",
      "aria-label": `Pane ${P + 1} de ${i.value.paneCount}`,
      "data-test-id": p ? `v-split-view-pane-${p}` : `v-split-view-pane-${P + 1}`,
      "data-pane-index": String(P + 1),
      "data-collapsed": n.value[P] || void 0,
      class: ["v-split-view__pane", ...n.value[P] ? ["v-split-view__pane--collapsed"] : []]
    };
  }
  function me(P) {
    return n.value[P] ? `Expandir pane ${P + 1}` : `Recolher pane ${P + 1}`;
  }
  function ge(P) {
    const p = i.value.orientation === "vertical", C = n.value[P];
    return p ? C ? "›" : "‹" : C ? "▼" : "▲";
  }
  return {
    config: i,
    rootAttrs: Q,
    gridStyle: w,
    collapsed: n,
    draggingIndex: o,
    pressedIndex: r,
    resolvedSizes: u,
    clampedSizes: k,
    isInteractive: z,
    dividerAttrs: ne,
    paneAttrs: se,
    nudge: H,
    jumpToEdge: I,
    onDividerKeydown: te,
    startDrag: S,
    stopDrag: M,
    setPressed: O,
    toggleCollapse: Y,
    collapseLabel: me,
    collapseGlyph: ge
  };
}
const Ur = ["aria-label"], Zr = ["onKeydown", "onPointerdown", "onMousedown", "onMouseup", "onMouseleave", "onDblclick"], jr = ["data-test-id"], Gr = { "aria-hidden": "true" }, EC = /* @__PURE__ */ de({
  __name: "VSplitView",
  props: {
    sizes: {},
    orientation: { default: "vertical" },
    mode: { default: "resizable" },
    collapsible: { type: Boolean },
    persistKey: {},
    defaultSize: { default: 280 },
    minSize: { default: 200 },
    maxSize: { default: 600 },
    disabled: { type: Boolean, default: !1 },
    ariaLabel: {}
  },
  emits: ["update:sizes", "resize", "collapse", "expand"],
  setup(e, { emit: l }) {
    const t = e, i = l, n = Ue(), o = Math.max(
      ["pane-1", "pane-2", "pane-3"].filter((u) => !!n[u]).length,
      [n.start, n.default, n.end].filter(Boolean).length
    ), r = n.default ? 2 : 0, s = Fr(t, i, Math.max(o, r, Array.isArray(t.sizes) ? t.sizes.length : 0)), c = () => Math.max(0, s.config.value.paneCount - 1);
    return (u, f) => (d(), v("div", oe(a(s).rootAttrs.value, {
      "aria-label": t.ariaLabel ?? "Split view"
    }), [
      y("div", {
        class: "v-split-view__track",
        "data-test-id": "v-split-view-track",
        style: be(a(s).gridStyle.value)
      }, [
        (d(!0), v(X, null, le(a(s).config.value.paneCount, (h) => (d(), v(X, {
          key: `pane-${h}`
        }, [
          y("section", oe({ ref_for: !0 }, a(s).paneAttrs(h - 1)), [
            h === 1 ? (d(), v(X, { key: 0 }, [
              a(n)["pane-1"] ? F(u.$slots, "pane-1", {}, void 0, void 0, 0) : a(n).start ? F(u.$slots, "start", {}, void 0, void 0, 1) : (d(), v(X, { key: 2 }, [
                re("Sidebar Pane (Navigation)")
              ], 64))
            ], 64)) : h === 2 ? (d(), v(X, { key: 1 }, [
              a(n)["pane-2"] ? F(u.$slots, "pane-2", {}, void 0, void 0, 0) : a(n).default ? F(u.$slots, "default", {}, void 0, void 0, 1) : (d(), v(X, { key: 2 }, [
                re("Content Pane (Main content)")
              ], 64))
            ], 64)) : h === 3 ? (d(), v(X, { key: 2 }, [
              a(n)["pane-3"] ? F(u.$slots, "pane-3", {}, void 0, void 0, 0) : a(n).end ? F(u.$slots, "end", {}, void 0, void 0, 1) : (d(), v(X, { key: 2 }, [
                re("Inspector Pane (Properties)")
              ], 64))
            ], 64)) : F(u.$slots, `pane-${h}`, {}, () => [
              re("Pane " + A(h), 1)
            ], void 0, 3)
          ], 16),
          h <= c() ? (d(), v("div", oe({
            key: 0,
            ref_for: !0
          }, a(s).dividerAttrs(h - 1), {
            onKeydown: (b) => a(s).onDividerKeydown(h - 1, b),
            onPointerdown: (b) => a(s).startDrag(h - 1, b),
            onPointerup: f[2] || (f[2] = (b) => a(s).stopDrag()),
            onPointercancel: f[3] || (f[3] = (b) => a(s).stopDrag()),
            onMousedown: (b) => a(s).setPressed(h - 1, !0),
            onMouseup: (b) => a(s).setPressed(h - 1, !1),
            onMouseleave: (b) => a(s).setPressed(h - 1, !1),
            onDblclick: (b) => a(s).toggleCollapse(h - 1)
          }), [
            y("span", {
              class: "v-split-view__handle",
              "data-test-id": `v-split-view-handle-${h - 1}`,
              "aria-hidden": "true"
            }, null, 8, jr),
            a(s).config.value.collapsible ? (d(), U(a(ae), {
              key: 0,
              variant: "ghost",
              size: "sm",
              class: "v-split-view__collapse",
              "data-test-id": `v-split-view-collapse-${h - 1}`,
              "aria-label": a(s).collapseLabel(h - 1),
              disabled: t.disabled || void 0,
              onPointerdown: f[0] || (f[0] = Ne(() => {
              }, ["stop"])),
              onMousedown: f[1] || (f[1] = Ne(() => {
              }, ["stop"])),
              onClick: Ne((b) => a(s).toggleCollapse(h - 1), ["stop"])
            }, {
              default: N(() => [
                y("span", Gr, A(a(s).collapseGlyph(h - 1)), 1)
              ]),
              _: 2
            }, 1032, ["data-test-id", "aria-label", "disabled", "onClick"])) : m("", !0)
          ], 16, Zr)) : m("", !0)
        ], 64))), 128))
      ], 4)
    ], 16, Ur));
  }
}), Ti = /* @__PURE__ */ Symbol("VDropdownMenuGroup");
function Wr() {
  const e = /* @__PURE__ */ new Map();
  return {
    register(l, t) {
      e.set(l, t);
    },
    unregister(l) {
      e.delete(l);
    },
    notifyOpen(l) {
      for (const [t, i] of e)
        t !== l && i();
    }
  };
}
function qr() {
  const e = Wr();
  return jt(Ti, e), e;
}
function Yr() {
  return Gt(Ti, null);
}
const Xr = ["xs", "sm", "md", "lg"], Qr = ["text", "avatar", "card", "table-row", "chart"];
function Jr(e) {
  const l = Xr.includes(e.size) ? e.size : "md", t = Qr.includes(e.variant) ? e.variant : "text", i = !!e.disabled, n = !!e.paused, o = e.animated ?? !0, r = o && !i && !n, s = Math.max(1, e.lines ?? 3);
  return {
    size: l,
    variant: t,
    disabled: i,
    paused: n,
    animated: o,
    shimmering: r,
    lines: s,
    busy: o && !i,
    state: i ? "disabled" : n ? "paused" : o ? "animated" : "default"
  };
}
const ed = ["40%", "55%", "70%", "85%", "100%"];
function td(e) {
  const l = g(() => Jr(e)), t = g(
    () => Array.from({ length: l.value.lines }, (o, r) => r + 1)
  ), i = g(() => ed), n = g(() => ({
    class: [
      "v-skeleton",
      `v-skeleton--${l.value.size}`,
      `v-skeleton--${l.value.variant}`,
      { "is-animated": l.value.shimmering }
    ],
    role: "status",
    "aria-busy": l.value.busy || void 0,
    "aria-disabled": l.value.disabled || void 0,
    "aria-label": e.ariaLabel,
    "data-test-id": "v-skeleton",
    "data-variant": l.value.variant,
    "data-size": l.value.size,
    "data-state": l.value.state
  }));
  return { config: l, lineIndices: t, chartBarHeights: i, rootAttrs: n };
}
const ad = {
  key: 0,
  class: "v-skeleton__shimmer",
  "data-test-id": "v-skeleton-shimmer",
  "aria-hidden": "true"
}, nd = {
  key: 1,
  class: "v-skeleton__shape v-skeleton__shape--avatar",
  "data-test-id": "v-skeleton-shape",
  "aria-hidden": "true"
}, ld = {
  key: 0,
  class: "v-skeleton__shimmer",
  "data-test-id": "v-skeleton-shimmer",
  "aria-hidden": "true"
}, id = {
  key: 2,
  class: "v-skeleton__card",
  "aria-hidden": "true"
}, od = {
  class: "v-skeleton__shape v-skeleton__shape--card-media",
  "data-test-id": "v-skeleton-shape"
}, sd = {
  key: 0,
  class: "v-skeleton__shimmer",
  "data-test-id": "v-skeleton-shimmer",
  "aria-hidden": "true"
}, rd = { class: "v-skeleton__card-lines" }, dd = {
  key: 0,
  class: "v-skeleton__shimmer",
  "data-test-id": "v-skeleton-shimmer",
  "aria-hidden": "true"
}, ud = {
  key: 3,
  class: "v-skeleton__table-row",
  "aria-hidden": "true"
}, cd = {
  class: "v-skeleton__shape v-skeleton__shape--dot",
  "data-test-id": "v-skeleton-shape"
}, vd = {
  key: 0,
  class: "v-skeleton__shimmer",
  "data-test-id": "v-skeleton-shimmer",
  "aria-hidden": "true"
}, fd = {
  class: "v-skeleton__shape v-skeleton__shape--line v-skeleton__shape--line-wide",
  "data-test-id": "v-skeleton-shape"
}, gd = {
  key: 0,
  class: "v-skeleton__shimmer",
  "data-test-id": "v-skeleton-shimmer",
  "aria-hidden": "true"
}, hd = {
  key: 0,
  class: "v-skeleton__shimmer",
  "data-test-id": "v-skeleton-shimmer",
  "aria-hidden": "true"
}, md = {
  key: 4,
  class: "v-skeleton__chart",
  "aria-hidden": "true"
}, bd = {
  key: 0,
  class: "v-skeleton__shimmer",
  "data-test-id": "v-skeleton-shimmer",
  "aria-hidden": "true"
}, Ua = /* @__PURE__ */ de({
  __name: "VSkeleton",
  props: {
    variant: { default: "text" },
    size: { default: "md" },
    lines: { default: 3 },
    animated: { type: Boolean, default: !0 },
    paused: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    ariaLabel: {}
  },
  setup(e) {
    const t = td(e);
    return (i, n) => (d(), v("div", pe(_e(a(t).rootAttrs.value)), [
      a(t).config.value.variant === "text" ? (d(!0), v(X, { key: 0 }, le(a(t).lineIndices.value, (o) => (d(), v("span", {
        key: o,
        class: ve(["v-skeleton__shape v-skeleton__shape--line", { "v-skeleton__shape--line-short": o === a(t).config.value.lines && a(t).config.value.lines > 1 }]),
        "data-test-id": "v-skeleton-shape",
        "aria-hidden": "true"
      }, [
        a(t).config.value.shimmering ? (d(), v("span", ad)) : m("", !0)
      ], 2))), 128)) : a(t).config.value.variant === "avatar" ? (d(), v("span", nd, [
        a(t).config.value.shimmering ? (d(), v("span", ld)) : m("", !0)
      ])) : a(t).config.value.variant === "card" ? (d(), v("div", id, [
        y("span", od, [
          a(t).config.value.shimmering ? (d(), v("span", sd)) : m("", !0)
        ]),
        y("div", rd, [
          (d(), v(X, null, le(3, (o) => y("span", {
            key: o,
            class: ve(["v-skeleton__shape v-skeleton__shape--line", { "v-skeleton__shape--line-short": o === 3 }]),
            "data-test-id": "v-skeleton-shape"
          }, [
            a(t).config.value.shimmering ? (d(), v("span", dd)) : m("", !0)
          ], 2)), 64))
        ])
      ])) : a(t).config.value.variant === "table-row" ? (d(), v("div", ud, [
        y("span", cd, [
          a(t).config.value.shimmering ? (d(), v("span", vd)) : m("", !0)
        ]),
        y("span", fd, [
          a(t).config.value.shimmering ? (d(), v("span", gd)) : m("", !0)
        ]),
        (d(), v(X, null, le(3, (o) => y("span", {
          key: o,
          class: "v-skeleton__shape v-skeleton__shape--line v-skeleton__shape--line-cell",
          "data-test-id": "v-skeleton-shape"
        }, [
          a(t).config.value.shimmering ? (d(), v("span", hd)) : m("", !0)
        ])), 64))
      ])) : a(t).config.value.variant === "chart" ? (d(), v("div", md, [
        (d(!0), v(X, null, le(a(t).chartBarHeights.value, (o, r) => (d(), v("span", {
          key: r,
          class: "v-skeleton__shape v-skeleton__shape--bar",
          style: be({ "--v-skeleton-bar-height": o }),
          "data-test-id": "v-skeleton-shape"
        }, [
          a(t).config.value.shimmering ? (d(), v("span", bd)) : m("", !0)
        ], 4))), 128))
      ])) : m("", !0),
      F(i.$slots, "default")
    ], 16));
  }
}), Ze = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 9L12 15L18 9"/>'
}, ot = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 6L15 12L9 18"/>'
}, pd = ["sm", "md", "lg"], yd = ["secondary", "primary", "ghost", "destructive"], al = {
  default: "secondary",
  subtle: "ghost"
}, _d = {
  eye: Ya,
  edit: wi,
  trash: Zt,
  share: ua,
  link: Xa,
  duplicate: Wa,
  slack: ua,
  email: Lt,
  "more-horizontal": qe
}, Ei = [
  { value: "view", label: "View details", icon: "eye" },
  {
    value: "share",
    label: "Share",
    icon: "share",
    children: [
      { value: "copy-link", label: "Copy link", icon: "link" },
      { value: "slack", label: "Share to Slack", icon: "slack" },
      { value: "email", label: "Share to email", icon: "email" }
    ]
  },
  { value: "rename", label: "Rename", icon: "edit" },
  { value: "duplicate", label: "Duplicate", icon: "duplicate" },
  { value: "divider-delete", label: "", divider: !0 },
  { value: "delete", label: "Delete", icon: "trash", destructive: !0 }
];
function bt(e) {
  if (e)
    return _d[e.toLowerCase()];
}
const pt = {
  check: Se,
  chevronDown: Ze,
  chevronRight: ot
};
function kd(e) {
  const l = pd.includes(e.size) ? e.size : "md", t = e.variant, i = t && al[t] ? al[t] : yd.includes(e.variant) ? e.variant : "secondary", o = (e.items ?? Ei).map((f) => ({
    ...f,
    selected: e.value !== void 0 ? f.value === e.value : f.selected
  })), r = o.find((f) => !f.divider && f.value === e.value), s = e.triggerStyle ?? "default", c = e.menuAlign ?? (s === "field" ? "end" : "start"), u = e.showChevron !== void 0 ? e.showChevron : s !== "icon";
  return {
    size: l,
    variant: i,
    items: o,
    label: r?.label ?? e.label ?? "More options",
    showTriggerIcon: e.showTriggerIcon !== !1,
    showChevron: u,
    triggerStyle: s,
    menuAlign: c,
    triggerIconData: bt(e.icon ?? "more-horizontal"),
    disabled: !!(e.disabled || e.loading),
    loading: !!e.loading
  };
}
function Bi(e, l, t, i = 4, n = 8, o = typeof window < "u" ? window.innerHeight : 768, r = typeof window < "u" ? window.innerWidth : 1024) {
  const s = o - e.bottom - n, c = e.top - n, u = s >= l.height + i, f = c >= l.height + i, h = u || !f;
  let b = t, _ = b === "end" ? e.right - l.width : e.left;
  _ + l.width > r - n && (_ = e.right - l.width, b = "end"), _ < n && (_ = e.left, b = "start"), _ = Math.max(n, Math.min(_, r - l.width - n));
  let $, k;
  return h ? ($ = e.bottom + i, k = b === "end" ? "bottom-end" : "bottom-start") : ($ = e.top - l.height - i, k = b === "end" ? "top-end" : "top-start"), { top: $, left: _, placement: k };
}
const _a = (e, l, t) => Math.max(l, Math.min(e, t));
function wd(e, l, t, i, n, o, r, s, c) {
  const { width: u, height: f } = l;
  if (t === "bottom" || t === "top") {
    if (t === "bottom" && r && i !== "center") {
      const E = Bi(e, l, i, n, o, c, s), W = E.placement.startsWith("top") ? "top" : "bottom", x = E.placement.endsWith("end") ? "end" : "start", S = W === "bottom" ? c - e.bottom - n - o : e.top - n - o;
      return {
        side: W,
        align: x,
        top: E.top,
        left: E.left,
        availableHeight: Math.max(0, S)
      };
    }
    const w = c - e.bottom - o >= f + n, z = e.top - o >= f + n;
    let B = t;
    r && (t === "bottom" && !w && z && (B = "top"), t === "top" && !z && w && (B = "bottom"));
    const V = B === "bottom" ? e.bottom + n : e.top - f - n, H = i === "end" ? e.right - u : i === "center" ? e.left + (e.width - u) / 2 : e.left, I = B === "bottom" ? c - e.bottom - n - o : e.top - n - o;
    return {
      side: B,
      align: i,
      top: _a(V, o, Math.max(o, c - f - o)),
      left: _a(H, o, Math.max(o, s - u - o)),
      availableHeight: Math.max(0, I)
    };
  }
  const h = e.left - o >= u + n, b = s - e.right - o >= u + n;
  let _ = t;
  r && (t === "left" && !h && b && (_ = "right"), t === "right" && !b && h && (_ = "left"));
  const $ = _ === "left" ? e.left - u - n : e.right + n, k = i === "end" ? e.bottom - f : i === "center" ? e.top + (e.height - f) / 2 : e.top;
  return {
    side: _,
    align: i,
    top: _a(k, o, Math.max(o, c - f - o)),
    left: _a($, o, Math.max(o, s - u - o)),
    availableHeight: Math.max(0, c - o * 2)
  };
}
function $d(e, l) {
  const t = l === "start" ? "start" : l === "end" ? "end" : "center";
  return e === "bottom" || e === "top" ? `${t === "start" ? "left" : t === "end" ? "right" : "center"} ${e === "bottom" ? "top" : "bottom"}` : `${e === "left" ? "right" : "left"} ${t === "start" ? "top" : t === "end" ? "bottom" : "center"}`;
}
function wt(e, l, t, i = {}) {
  const n = g(() => {
    const V = i;
    return {
      side: ft(V.side) ?? "bottom",
      align: ft(V.align) ?? "start",
      gap: ft(V.gap) ?? 4,
      pad: ft(V.viewportPadding) ?? 8,
      flip: ft(V.flip) ?? !0,
      matchTriggerWidth: ft(V.matchTriggerWidth) ?? !1,
      maxHeightToViewport: ft(V.maxHeightToViewport) ?? !0,
      estimatedPanelHeight: ft(V.estimatedPanelHeight) ?? 0
    };
  }), o = n.value, r = T({
    side: o.side,
    align: o.align,
    top: 0,
    left: 0,
    triggerWidth: 0,
    availableHeight: 0
  }), s = g(() => `${r.value.side}-${r.value.align}`), c = g(() => {
    const V = r.value, H = n.value, I = {
      position: "fixed",
      top: `${V.top}px`,
      left: `${V.left}px`,
      zIndex: "var(--v-overlay-z-index)",
      transformOrigin: $d(V.side, V.align)
    };
    return H.matchTriggerWidth && (I.minWidth = `${V.triggerWidth}px`), H.maxHeightToViewport && (I["--v-overlay-available-height"] = `${V.availableHeight}px`), I;
  }), u = () => {
    const V = e.value;
    if (!V) return;
    const H = n.value, I = V.getBoundingClientRect(), E = l.value?.getBoundingClientRect(), W = E?.width ?? 0, x = E && E.height > 0 ? E.height : H.estimatedPanelHeight, S = new DOMRect(0, 0, W, x), M = window.innerWidth, O = window.innerHeight;
    r.value = {
      ...wd(I, S, H.side, H.align, H.gap, H.pad, H.flip, M, O),
      triggerWidth: I.width
    };
  }, f = async () => {
    await Ce(), u();
  };
  let h = null;
  const b = () => {
    h === null && (typeof requestAnimationFrame == "function" ? h = requestAnimationFrame(() => {
      h = null, u();
    }) : h = setTimeout(() => {
      h = null, u();
    }, 16));
  }, _ = () => {
    h !== null && (typeof cancelAnimationFrame == "function" ? cancelAnimationFrame(h) : clearTimeout(h), h = null);
  };
  let $ = null;
  const k = () => {
    $ && (e.value && $.observe(e.value), l.value && $.observe(l.value));
  }, w = () => b(), z = () => {
    ra && (window.addEventListener("scroll", w, { capture: !0, passive: !0 }), window.addEventListener("resize", w, { passive: !0 }), typeof ResizeObserver < "u" && !$ && ($ = new ResizeObserver(() => b())), f().then(k));
  }, B = () => {
    ra && (window.removeEventListener("scroll", w, { capture: !0 }), window.removeEventListener("resize", w), _(), $ && ($.disconnect(), $ = null));
  };
  return ce(
    t,
    (V) => {
      V ? z() : B();
    },
    { immediate: !0 }
  ), ce(n, () => {
    t.value && f();
  }), zo() && Io(B), { placement: s, style: c, update: f };
}
function ka(e) {
  return e.filter((l) => !l.divider && !l.disabled);
}
function Cd(e, l) {
  const t = g(() => kd(e)), i = T(!!e.modelValue), n = T(null), o = T(null), r = T(null), s = T(null), c = Yr(), u = /* @__PURE__ */ Symbol("v-dropdown-menu"), { placement: f, style: h } = wt(r, s, i, {
    side: "bottom",
    align: () => t.value.menuAlign === "end" ? "end" : "start"
  }), b = T("right"), _ = T(0), $ = g(
    () => b.value === "left" ? "v-dropdown-menu__submenu--left" : ""
  ), k = g(
    () => _.value ? { top: `${_.value}px` } : {}
  ), w = () => {
    const C = s.value?.querySelector(".v-dropdown-menu__submenu"), j = C?.parentElement;
    if (!C || !j) return;
    const ie = 8, ue = 4, J = j.getBoundingClientRect(), R = C.offsetWidth || C.getBoundingClientRect().width, q = C.offsetHeight || C.getBoundingClientRect().height, D = window.innerWidth, G = window.innerHeight, fe = J.right + ue, he = J.top, ze = fe + R > D - ie, Ae = J.left - ue - R >= ie;
    b.value = ze && Ae ? "left" : "right";
    const Ke = he + q - (G - ie);
    let ea = Ke > 0 ? -Ke : 0;
    he + ea < ie && (ea = ie - he), _.value = Math.round(ea);
  }, z = g(() => ({
    ...h.value,
    minWidth: r.value ? `${r.value.getBoundingClientRect().width}px` : void 0
  })), B = (C) => {
    o.value = C;
  }, V = (C) => {
    const j = C?.$el ?? C;
    r.value = j;
  }, H = (C) => {
    s.value = C;
  };
  ce(
    () => e.modelValue,
    (C) => {
      C !== void 0 && (i.value = C);
    }
  );
  const I = g(() => ka(t.value.items)), E = (C) => {
    t.value.disabled || (C && c?.notifyOpen(u), i.value = C, l("update:modelValue", C), l("open-change", C), C || (n.value = null));
  }, W = () => E(!i.value), x = (C) => {
    Ce(() => {
      document.querySelector(`[data-test-id="dropdown-item-${C}"]`)?.focus();
    });
  }, S = () => {
    const C = r.value;
    C && document.contains(C) && C.focus();
  }, M = (C) => {
    if (!(t.value.disabled || C.disabled || C.divider)) {
      if (C.children?.length) {
        n.value = C.value;
        const j = ka(C.children)[0];
        j && x(j.value);
        return;
      }
      l("select", C.value), l("update:value", C.value), E(!1), Ce(S);
    }
  }, O = (C) => {
    if (!t.value.disabled)
      if (C.key === "Enter" || C.key === " " || C.key === "ArrowDown")
        if (C.preventDefault(), i.value) {
          const j = I.value[0];
          j && x(j.value);
        } else {
          E(!0);
          const j = I.value[0];
          j && x(j.value);
        }
      else C.key === "Escape" && i.value && (C.preventDefault(), E(!1), S());
  }, Y = (C, j, ie) => {
    const ue = ka(ie), J = ue.findIndex((R) => R.value === j.value);
    if (C.key === "Escape") {
      if (C.preventDefault(), n.value) {
        n.value = null, x(j.value);
        return;
      }
      E(!1), S();
    } else if (C.key === "ArrowDown") {
      C.preventDefault();
      const R = ue[(J + 1) % ue.length];
      x(R.value);
    } else if (C.key === "ArrowUp") {
      C.preventDefault();
      const R = ue[(J - 1 + ue.length) % ue.length];
      x(R.value);
    } else if (C.key === "Home")
      C.preventDefault(), x(ue[0].value);
    else if (C.key === "End")
      C.preventDefault(), x(ue[ue.length - 1].value);
    else if (C.key === "ArrowRight" && j.children?.length) {
      C.preventDefault(), n.value = j.value;
      const R = ka(j.children)[0];
      R && x(R.value);
    } else if (C.key === "ArrowLeft" && n.value) {
      C.preventDefault();
      const R = t.value.items.find((q) => q.value === n.value);
      n.value = null, R && x(R.value);
    } else C.key === "Enter" || C.key === " " ? (C.preventDefault(), M(j)) : C.key === "Tab" && E(!1);
  }, te = (C) => {
    const j = C.target;
    o.value?.contains(j) || s.value?.contains(j) || E(!1);
  }, Q = (C) => {
    !i.value || C.key !== "Escape" || (C.preventDefault(), E(!1), S());
  }, ne = () => {
    document.addEventListener("mousedown", te), document.addEventListener("keydown", Q);
  }, Z = () => {
    document.removeEventListener("mousedown", te), document.removeEventListener("keydown", Q);
  };
  ce(n, (C) => {
    b.value = "right", _.value = 0, C && Ce(w);
  }), ce(i, (C) => {
    C ? Ce(() => ne()) : Z();
  }), De(() => {
    c?.register(u, () => E(!1));
  }), xe(() => {
    Z(), c?.unregister(u);
  });
  const se = g(() => ({
    class: [
      "v-dropdown-menu",
      `v-dropdown-menu--${t.value.size}`,
      `v-dropdown-menu--${t.value.variant}`,
      `v-dropdown-menu--trigger-${t.value.triggerStyle}`,
      `v-dropdown-menu--menu-align-${t.value.menuAlign}`,
      {
        "v-dropdown-menu--open": i.value,
        "v-dropdown-menu--loading": t.value.loading
      }
    ],
    "data-test-id": "dropdown",
    "data-variant": t.value.variant,
    "data-size": t.value.size,
    "data-state": t.value.loading ? "loading" : t.value.disabled ? "disabled" : i.value ? "open" : "default"
  })), me = g(() => ({
    class: "v-dropdown-menu__trigger",
    type: "button",
    "aria-haspopup": "menu",
    "aria-expanded": i.value,
    "aria-disabled": t.value.disabled || void 0,
    "aria-busy": t.value.loading || void 0,
    "aria-label": e.ariaLabel ?? t.value.label,
    "data-test-id": "dropdown-trigger",
    disabled: t.value.disabled || void 0,
    onClick: W,
    onKeydown: O
  })), ge = g(() => t.value.items.some((C) => !!C.children?.length)), P = g(() => ({
    class: [
      "v-dropdown-menu__menu",
      `v-dropdown-menu__menu--${f.value}`,
      { "v-dropdown-menu__menu--open": i.value },
      // overflow visível só quando há submenu absoluto; o padrão herda overflow: auto do overlay.
      { "v-dropdown-menu__menu--has-submenu": ge.value }
    ],
    role: "menu",
    "data-test-id": "dropdown-menu",
    onKeydown: (C) => {
      C.key === "Escape" && (C.preventDefault(), E(!1), S());
    }
  }));
  return {
    config: t,
    isOpen: i,
    activeSubmenu: n,
    bindRootRef: B,
    bindTriggerRef: V,
    bindMenuRef: H,
    rootAttrs: se,
    triggerAttrs: me,
    menuAttrs: P,
    itemAttrs: (C, j) => ({
      class: [
        "v-dropdown-menu__item",
        {
          "v-dropdown-menu__item--selected": C.selected,
          "v-dropdown-menu__item--destructive": C.destructive,
          "v-dropdown-menu__item--disabled": C.disabled,
          "v-dropdown-menu__item--submenu": !!C.children?.length
        }
      ],
      role: "menuitem",
      type: "button",
      "aria-disabled": C.disabled || void 0,
      "aria-haspopup": C.children?.length ? "menu" : void 0,
      "aria-expanded": C.children?.length ? n.value === C.value : void 0,
      tabindex: C.disabled ? -1 : 0,
      "data-test-id": C.destructive ? "dropdown-item-destructive" : C.disabled ? "dropdown-item-disabled" : C.selected ? "dropdown-item-selected" : `dropdown-item-${C.value}`,
      onClick: () => M(C),
      onKeydown: (ie) => Y(ie, C, j),
      onMouseenter: () => {
        C.children?.length && (n.value = C.value);
      }
    }),
    toggle: W,
    setOpen: E,
    selectItem: M,
    onTriggerKeydown: O,
    resolveDropdownIcon: bt,
    menuPlacement: f,
    menuPositionStyle: z,
    submenuPlacementClass: $,
    submenuPositionStyle: k
  };
}
const zd = {
  key: 1,
  class: "v-dropdown-menu__label"
}, Id = {
  key: 2,
  class: "v-dropdown-menu__chevron-wrap",
  "data-test-id": "dropdown-chevron",
  "aria-hidden": "true"
}, xd = ["data-placement"], Ld = {
  key: 0,
  class: "v-dropdown-menu__separator",
  role: "separator",
  "data-test-id": "dropdown-separator"
}, Sd = {
  key: 1,
  class: "v-dropdown-menu__item-wrap"
}, Ad = { class: "v-dropdown-menu__item-label" }, Md = { class: "v-dropdown-menu__item-label" }, Ja = /* @__PURE__ */ de({
  __name: "VDropdownMenu",
  props: {
    modelValue: { type: Boolean },
    value: {},
    label: {},
    icon: {},
    showTriggerIcon: { type: Boolean, default: !0 },
    showChevron: { type: Boolean, default: !0 },
    items: {},
    disabled: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    size: { default: "md" },
    variant: { default: "secondary" },
    triggerStyle: {},
    menuAlign: {},
    ariaLabel: {},
    teleport: { type: Boolean, default: !0 }
  },
  emits: ["update:modelValue", "update:value", "open-change", "select"],
  setup(e, { emit: l }) {
    const t = e, i = l, {
      config: n,
      isOpen: o,
      activeSubmenu: r,
      bindRootRef: s,
      bindTriggerRef: c,
      bindMenuRef: u,
      rootAttrs: f,
      menuPositionStyle: h,
      submenuPlacementClass: b,
      submenuPositionStyle: _,
      triggerAttrs: $,
      menuAttrs: k,
      itemAttrs: w,
      toggle: z,
      resolveDropdownIcon: B,
      menuPlacement: V
    } = Cd(t, i);
    function H(I) {
      return I.children ?? [];
    }
    return (I, E) => (d(), v("div", oe({ ref: a(s) }, a(f)), [
      I.$slots.trigger ? (d(), v("span", {
        key: 0,
        class: "v-dropdown-menu__trigger-slot",
        ref: a(c)
      }, [
        F(I.$slots, "trigger", {
          isOpen: a(o),
          toggle: a(z),
          attrs: a($),
          bindRef: a(c)
        })
      ], 512)) : (d(), v("button", oe({
        key: 1,
        ref: a(c)
      }, a($)), [
        a(n).showTriggerIcon && a(n).triggerIconData ? (d(), U(a(K), {
          key: 0,
          icon: a(n).triggerIconData,
          size: "sm",
          class: "v-dropdown-menu__trigger-icon",
          "data-test-id": "dropdown-trigger-icon"
        }, null, 8, ["icon"])) : m("", !0),
        a(n).triggerStyle !== "icon" ? (d(), v("span", zd, A(a(n).label), 1)) : m("", !0),
        a(n).showChevron && a(n).triggerStyle !== "icon" ? (d(), v("span", Id, [
          L(a(K), {
            icon: a(pt).chevronDown,
            size: "sm",
            class: ve(["v-dropdown-menu__chevron", {
              "v-dropdown-menu__chevron--open": a(o),
              "v-dropdown-menu__chevron--up": a(V).startsWith("top-")
            }])
          }, null, 8, ["icon", "class"])
        ])) : m("", !0),
        e.loading ? (d(), U(Le, {
          key: 3,
          size: "xs",
          "inherit-color": "",
          class: "v-dropdown-menu__loader",
          "data-test-id": "dropdown-loader"
        })) : m("", !0)
      ], 16)),
      (d(), U(tt, {
        to: "body",
        disabled: !t.teleport
      }, [
        L(Ie, { name: "v-overlay" }, {
          default: N(() => [
            a(o) ? (d(), v("div", oe({
              key: 0,
              ref: a(u),
              style: a(h)
            }, a(k), { "data-placement": a(V) }), [
              I.$slots.default ? F(I.$slots, "default", {}, void 0, void 0, 0) : (d(!0), v(X, { key: 1 }, le(a(n).items, (W) => (d(), v(X, {
                key: W.value
              }, [
                W.divider ? (d(), v("div", Ld)) : (d(), v("div", Sd, [
                  y("button", oe({ ref_for: !0 }, a(w)(W, a(n).items)), [
                    W.selected ? (d(), U(a(K), {
                      key: 0,
                      icon: a(pt).check,
                      size: "sm",
                      class: "v-dropdown-menu__check",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])) : m("", !0),
                    W.icon && a(B)(W.icon) ? (d(), U(a(K), {
                      key: 1,
                      icon: a(B)(W.icon),
                      size: "sm",
                      class: "v-dropdown-menu__item-icon"
                    }, null, 8, ["icon"])) : m("", !0),
                    y("span", Ad, A(W.label), 1),
                    W.children?.length ? (d(), U(a(K), {
                      key: 2,
                      icon: a(pt).chevronRight,
                      size: "sm",
                      class: "v-dropdown-menu__submenu-chevron",
                      "data-test-id": "dropdown-submenu-trigger",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])) : m("", !0)
                  ], 16),
                  L(Ie, { name: "v-dropdown-submenu" }, {
                    default: N(() => [
                      W.children?.length && a(r) === W.value ? (d(), v("div", {
                        key: 0,
                        class: ve(["v-dropdown-menu__submenu", a(b)]),
                        style: be(a(_)),
                        role: "menu",
                        "data-test-id": "dropdown-submenu"
                      }, [
                        (d(!0), v(X, null, le(H(W), (x) => (d(), v("button", oe({
                          key: x.value
                        }, { ref_for: !0 }, a(w)(x, H(W))), [
                          x.selected ? (d(), U(a(K), {
                            key: 0,
                            icon: a(pt).check,
                            size: "sm",
                            class: "v-dropdown-menu__check",
                            "aria-hidden": "true"
                          }, null, 8, ["icon"])) : m("", !0),
                          x.icon && a(B)(x.icon) ? (d(), U(a(K), {
                            key: 1,
                            icon: a(B)(x.icon),
                            size: "sm",
                            class: "v-dropdown-menu__item-icon"
                          }, null, 8, ["icon"])) : m("", !0),
                          y("span", Md, A(x.label), 1)
                        ], 16))), 128))
                      ], 6)) : m("", !0)
                    ]),
                    _: 2
                  }, 1024)
                ]))
              ], 64))), 128))
            ], 16, xd)) : m("", !0)
          ]),
          _: 3
        })
      ], 8, ["disabled"]))
    ], 16));
  }
}), Vd = ["sm", "md", "lg"], Td = ["underline", "pill", "icon"], Ed = {
  home: Je,
  analytics: it,
  chart: it,
  settings: We,
  security: ca,
  overview: Je
}, Bd = [
  { value: "overview", label: "Overview", icon: "home" },
  { value: "features", label: "Features" },
  { value: "pricing", label: "Pricing" },
  { value: "faq", label: "FAQ" }
];
function Dd(e) {
  if (e)
    return Ed[e.toLowerCase()];
}
function Rd(e) {
  const l = (e.items ?? Bd).map((s) => ({
    ...s,
    iconData: Dd(s.icon)
  })), t = Vd.includes(e.size) ? e.size : "md", i = e.variant, n = {
    default: "underline",
    primary: "pill",
    subtle: "underline"
  }, o = i && n[i] ? n[i] : Td.includes(e.variant) ? e.variant : "underline";
  return {
    size: t,
    variant: o,
    items: l,
    showIcons: o === "icon",
    dividers: !!e.dividers,
    disabled: !!e.disabled,
    selected: e.modelValue ?? l.find((s) => !s.disabled)?.value ?? l[0]?.value ?? "overview"
  };
}
function Pd(e, l) {
  const t = g(() => Rd(e)), i = Me(), n = (I) => e.items?.find((E) => E.value === I)?.id ?? `${i}-tab-${I}`, o = (I) => `${i}-panel-${I}`, r = T(e.modelValue ?? t.value.selected);
  ce(
    () => e.modelValue,
    (I) => {
      I !== void 0 && (r.value = I);
    }
  );
  const s = g(() => e.modelValue ?? r.value), c = T(null), u = T(!1), f = T([]), h = T({ opacity: "0" }), b = T(!1), _ = async () => {
    await Ce();
    const I = c.value;
    if (!I) return;
    const E = I.querySelector('[role="tab"][aria-selected="true"]');
    if (!E) {
      h.value = { opacity: "0" };
      return;
    }
    h.value = {
      opacity: "1",
      "--v-tabs-indicator-x": `${E.offsetLeft}px`,
      "--v-tabs-indicator-y": `${E.offsetTop}px`,
      "--v-tabs-indicator-h": `${E.offsetHeight}px`,
      "--v-tabs-indicator-sx": `${E.offsetWidth}`,
      "--v-tabs-indicator-sy": `${E.offsetHeight}`
    };
  }, $ = () => {
    const I = c.value;
    if (!I) return;
    if (u.value = I.scrollWidth > I.clientWidth + 1, !u.value) {
      f.value = [];
      return;
    }
    const E = I.getBoundingClientRect();
    f.value = Array.from(I.querySelectorAll('[role="tab"]')).filter((W) => {
      const x = W.getBoundingClientRect();
      return x.left < E.left - 1 || x.right > E.right + 1;
    }).map((W) => W.dataset.value ?? "").filter(Boolean);
  }, k = g(
    () => t.value.items.filter((I) => f.value.includes(I.value))
  );
  let w;
  De(() => {
    _().then(() => {
      typeof requestAnimationFrame > "u" ? b.value = !0 : requestAnimationFrame(() => b.value = !0);
    }), $(), typeof ResizeObserver < "u" && c.value && (w = new ResizeObserver(() => {
      _(), $();
    }), w.observe(c.value)), window.addEventListener("resize", $);
  }), rt(() => {
    w?.disconnect(), window.removeEventListener("resize", $);
  }), ce(s, () => {
    _();
  }), ce(
    () => [t.value.variant, t.value.size, t.value.items.length],
    () => {
      _(), $();
    }
  );
  const z = g(() => ({
    class: [
      "v-tabs",
      `v-tabs--${t.value.size}`,
      `v-tabs--${t.value.variant}`,
      { "v-tabs--overflow": u.value, "v-tabs--ready": b.value }
    ],
    "data-test-id": "v-tabs",
    "data-variant": t.value.variant,
    "data-size": t.value.size
  })), B = g(() => ({ ...t.value, selected: s.value })), V = (I, E = !1) => {
    t.value.disabled || E || (r.value = I, l?.("update:modelValue", I), _());
  };
  return {
    config: B,
    rootAttrs: z,
    listRef: c,
    indicatorStyle: h,
    ready: b,
    hasOverflow: u,
    overflowItems: k,
    triggerId: n,
    panelId: o,
    select: V,
    onKeydown: (I) => {
      const E = c.value;
      if (!E) return;
      const W = Array.from(E.querySelectorAll('[role="tab"]:not(:disabled)')), x = W.indexOf(I.target);
      if (W.length === 0 || x === -1) return;
      let S = null;
      if (I.key === "ArrowRight" ? S = (x + 1) % W.length : I.key === "ArrowLeft" ? S = (x - 1 + W.length) % W.length : I.key === "Home" ? S = 0 : I.key === "End" && (S = W.length - 1), S === null) return;
      I.preventDefault();
      const M = W[S];
      M.dataset.value && V(M.dataset.value), M.focus();
    },
    updateIndicator: _
  };
}
const Od = { class: "v-tabs__bar" }, Nd = { class: "v-tabs__scroller" }, Hd = {
  key: 0,
  class: "v-tabs__fade",
  "aria-hidden": "true"
}, Kd = ["aria-label"], Fd = ["aria-selected", "aria-disabled", "aria-controls", "id", "data-value", "tabindex", "disabled", "data-test-id", "onClick"], Ud = { class: "v-tabs__label" }, Zd = {
  key: 0,
  class: "v-tabs__divider",
  "aria-hidden": "true"
}, jd = {
  key: 0,
  class: "v-tabs__overflow-wrap"
}, Gd = {
  key: 1,
  class: "v-tabs__actions",
  "data-test-id": "v-tabs-actions"
}, Wd = ["data-direction"], qd = ["id", "aria-labelledby", "data-test-id"], Yd = /* @__PURE__ */ de({
  __name: "VTabs",
  props: {
    modelValue: {},
    items: {},
    disabled: { type: Boolean, default: !1 },
    size: { default: "md" },
    variant: { default: "underline" },
    dividers: { type: Boolean, default: !1 },
    panels: { type: Boolean, default: !0 },
    ariaLabel: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: l }) {
    const t = bt("more-horizontal"), i = e, n = l, o = Pd(i, (s, c) => n(s, c)), r = T("next");
    return ce(
      () => o.config.value.selected,
      (s, c) => {
        const u = o.config.value.items, f = u.findIndex((b) => b.value === c), h = u.findIndex((b) => b.value === s);
        f !== -1 && h !== -1 && (r.value = h >= f ? "next" : "prev");
      },
      { flush: "sync" }
    ), (s, c) => (d(), v("div", pe(_e(a(o).rootAttrs.value)), [
      y("div", Od, [
        y("div", Nd, [
          a(o).hasOverflow.value ? (d(), v("div", Hd)) : m("", !0),
          y("div", {
            ref: (u) => {
              a(o).listRef.value = u;
            },
            class: "v-tabs__list",
            role: "tablist",
            "aria-label": e.ariaLabel,
            "data-test-id": "v-tabs-list",
            onKeydown: c[0] || (c[0] = //@ts-ignore
            (...u) => a(o).onKeydown && a(o).onKeydown(...u))
          }, [
            y("span", {
              class: "v-tabs__indicator",
              "data-test-id": "v-tabs-indicator",
              style: be(a(o).indicatorStyle.value),
              "aria-hidden": "true"
            }, null, 4),
            (d(!0), v(X, null, le(a(o).config.value.items, (u, f) => (d(), v(X, {
              key: u.value
            }, [
              y("button", {
                type: "button",
                role: "tab",
                class: ve(["v-tabs__tab", { "v-tabs__tab--active": u.value === a(o).config.value.selected }]),
                "aria-selected": u.value === a(o).config.value.selected,
                "aria-disabled": u.disabled || a(o).config.value.disabled || void 0,
                "aria-controls": e.panels ? a(o).panelId(u.value) : void 0,
                id: a(o).triggerId(u.value),
                "data-value": u.value,
                tabindex: u.value === a(o).config.value.selected ? 0 : -1,
                disabled: u.disabled || a(o).config.value.disabled || void 0,
                "data-test-id": u.testId ?? `v-tabs-tab-${u.value}`,
                onClick: (h) => a(o).select(u.value, u.disabled)
              }, [
                a(o).config.value.showIcons && u.iconData ? (d(), U(a(K), {
                  key: 0,
                  icon: u.iconData,
                  size: "sm",
                  class: "v-tabs__icon"
                }, null, 8, ["icon"])) : m("", !0),
                y("span", Ud, A(u.label), 1)
              ], 10, Fd),
              a(o).config.value.dividers && f < a(o).config.value.items.length - 1 ? (d(), v("span", Zd)) : m("", !0)
            ], 64))), 128))
          ], 40, Kd)
        ]),
        a(o).hasOverflow.value ? (d(), v("div", jd, [
          L(a(Ja), {
            "trigger-style": "icon",
            icon: "more-horizontal",
            variant: "ghost",
            size: "sm",
            "aria-label": "More tabs",
            items: a(o).overflowItems.value.map((u) => ({ value: u.value, label: u.label, disabled: u.disabled || a(o).config.value.disabled })),
            onSelect: a(o).select
          }, {
            trigger: N(({ attrs: u, bindRef: f }) => [
              L(a(ae), oe(u, {
                ref: f,
                variant: "ghost",
                size: "sm",
                "aria-label": "More tabs",
                "data-test-id": "v-tabs-overflow"
              }), {
                icon: N(() => [
                  L(a(K), {
                    icon: a(t),
                    size: "sm",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                _: 1
              }, 16)
            ]),
            _: 1
          }, 8, ["items", "onSelect"])
        ])) : m("", !0),
        s.$slots.actions ? (d(), v("div", Gd, [
          F(s.$slots, "actions")
        ])) : m("", !0)
      ]),
      e.panels ? (d(), v("div", {
        key: 0,
        class: "v-tabs__panels",
        "data-direction": r.value
      }, [
        L(Ie, { name: "v-tabs-slide" }, {
          default: N(() => [
            (d(), v("div", {
              key: a(o).config.value.selected,
              class: "v-tabs__panel",
              role: "tabpanel",
              id: a(o).panelId(a(o).config.value.selected),
              "aria-labelledby": a(o).triggerId(a(o).config.value.selected),
              tabindex: "0",
              "data-test-id": `v-tabs-panel-${a(o).config.value.selected}`
            }, [
              F(s.$slots, "default", {}, () => [
                re(A(a(o).config.value.selected), 1)
              ])
            ], 8, qd))
          ]),
          _: 3
        })
      ], 8, Wd)) : m("", !0)
    ], 16));
  }
}), Xd = ["compact", "default", "wide"], Qd = ["default", "minimal", "tabs", "floating"], Jd = {
  default: [
    { value: "properties", label: "Properties" },
    { value: "styles", label: "Styles" },
    { value: "interactions", label: "Interactions" }
  ],
  minimal: [
    { value: "properties", label: "Properties" },
    { value: "styles", label: "Styles" }
  ],
  tabs: [
    { value: "properties", label: "Properties" },
    { value: "styles", label: "Styles" },
    { value: "meta", label: "Meta" }
  ],
  floating: []
}, eu = [
  { value: "general", label: "General", expanded: !0, tab: "properties" },
  { value: "layout", label: "Layout", tab: "properties" },
  { value: "appearance", label: "Appearance", tab: "styles" },
  { value: "advanced", label: "Advanced", tab: "interactions" }
];
function tu(e) {
  const l = Xd.includes(e.size) ? e.size : "default", t = Qd.includes(e.variant) ? e.variant : "default", i = !!(e.open ?? e.modelValue ?? !0), n = e.tabs ?? Jd[t], o = e.sections ?? eu, r = e.activeTab ?? n[0]?.value ?? "properties", s = e.expandedSections ?? o.filter((c) => c.expanded).map((c) => c.value);
  return {
    size: l,
    variant: t,
    open: i,
    tabs: n,
    sections: o,
    activeTab: r,
    expandedSections: s,
    showTabs: t !== "floating" && n.length > 0,
    showClose: e.showClose ?? !0,
    dismissible: e.dismissible ?? !0,
    disabled: !!(e.disabled || e.loading),
    loading: !!e.loading,
    icons: {
      settings: We,
      close: Te,
      chevronDown: Ze,
      chevronRight: ot
    }
  };
}
function au(e, l) {
  const t = g(() => tu(e)), i = g(() => t.value.open), n = `v-inspector-panel-title-${Me()}`, o = T(null), r = T(t.value.activeTab), s = T([...t.value.expandedSections]);
  ce(
    () => [e.activeTab, t.value.tabs],
    ([I]) => {
      I !== void 0 ? r.value = I : t.value.tabs.some((E) => E.value === r.value) || (r.value = t.value.tabs[0]?.value ?? "properties");
    }
  ), ce(
    () => e.expandedSections,
    (I) => {
      I !== void 0 && (s.value = [...I]);
    },
    { immediate: !0, deep: !0 }
  );
  const c = g(
    () => e.activeTab === void 0 ? r.value : t.value.activeTab
  ), u = g(
    () => t.value.tabs.map((I) => ({
      value: I.value,
      label: I.label,
      disabled: I.disabled,
      id: `v-inspector-panel-tab-trigger-${I.value}`,
      testId: `v-inspector-panel-tab-${I.value}`
    }))
  ), f = g(
    () => t.value.sections.filter((I) => !I.tab || I.tab === c.value)
  ), h = g(() => s.value);
  function b(I = "close") {
    t.value.disabled || (l("update:open", !1), l("update:modelValue", !1), l("open-change", !1), l(I === "dismiss" ? "dismiss" : "close"));
  }
  function _() {
    b("close");
  }
  function $(I) {
    if (t.value.disabled) return;
    const E = t.value.tabs.find((W) => W.value === I);
    !E || E.disabled || (r.value = I, l("update:activeTab", I), l("tab-change", I));
  }
  function k(I) {
    return s.value.includes(I);
  }
  function w(I) {
    if (t.value.disabled) return;
    const E = t.value.sections.find((S) => S.value === I);
    if (!E || E.disabled) return;
    const W = k(I), x = W ? h.value.filter((S) => S !== I) : [...h.value, I];
    s.value = x, l("update:expandedSections", x), l("section-toggle", I, !W);
  }
  function z(I) {
    I.key === "Escape" && t.value.dismissible && (I.stopPropagation(), b("dismiss"));
  }
  function B(I) {
    o.value = I ?? null;
  }
  let V = null;
  De(() => {
    t.value.open && (V = document.activeElement);
  }), ce(
    i,
    (I, E) => {
      if (!(typeof document > "u") && (I && !E && (V = document.activeElement), !I && E)) {
        const W = V;
        W && typeof W.focus == "function" && W.focus(), V = null;
      }
    },
    { flush: "post" }
  );
  const H = g(() => ({
    class: [
      "v-inspector-panel",
      `v-inspector-panel--size-${t.value.size}`,
      `v-inspector-panel--variant-${t.value.variant}`,
      {
        "v-inspector-panel--open": t.value.open,
        "v-inspector-panel--closed": !t.value.open,
        "v-inspector-panel--disabled": t.value.disabled,
        "v-inspector-panel--loading": t.value.loading
      }
    ],
    role: "complementary",
    "aria-label": e.ariaLabel ?? e.title ?? "Inspector",
    "aria-labelledby": e.ariaLabel ? void 0 : n,
    "aria-disabled": t.value.disabled || void 0,
    "aria-busy": t.value.loading || void 0,
    "data-test-id": "v-inspector-panel",
    "data-variant": t.value.variant,
    "data-size": t.value.size,
    "data-open": t.value.open ? "true" : "false",
    "data-state": t.value.loading ? "loading" : t.value.disabled ? "disabled" : "default",
    tabindex: "-1"
  }));
  return {
    config: t,
    isOpen: i,
    activeTab: c,
    tabItems: u,
    visibleSections: f,
    expandedSections: h,
    titleId: n,
    rootRef: o,
    rootAttrs: H,
    setRootRef: B,
    selectTab: $,
    isSectionExpanded: k,
    toggleSection: w,
    onCloseClick: _,
    onKeydown: z,
    requestClose: b
  };
}
const nu = {
  class: "v-inspector-panel__header",
  "data-test-id": "v-inspector-panel-header"
}, lu = { class: "v-inspector-panel__title-wrap" }, iu = ["id"], ou = {
  key: 0,
  class: "v-inspector-panel__actions",
  "data-test-id": "v-inspector-panel-actions"
}, su = {
  key: 0,
  class: "v-inspector-panel__tabs",
  "data-test-id": "v-inspector-panel-tabs"
}, ru = ["id", "aria-labelledby"], du = {
  key: 0,
  class: "v-inspector-panel__skeleton",
  "data-test-id": "v-inspector-panel-skeleton",
  "aria-hidden": "true"
}, uu = ["data-test-id", "data-expanded"], cu = { class: "v-inspector-panel__section-label" }, vu = ["id"], fu = { class: "v-inspector-panel__section-body" }, BC = /* @__PURE__ */ de({
  __name: "VInspectorPanel",
  props: {
    open: { type: Boolean, default: void 0 },
    modelValue: { type: Boolean, default: void 0 },
    title: { default: "Inspector" },
    tabs: {},
    activeTab: {},
    sections: {},
    expandedSections: {},
    size: { default: "default" },
    variant: { default: "default" },
    showClose: { type: Boolean, default: !0 },
    dismissible: { type: Boolean, default: !0 },
    disabled: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    ariaLabel: {}
  },
  emits: ["update:open", "update:modelValue", "update:activeTab", "update:expandedSections", "open-change", "tab-change", "section-toggle", "close", "dismiss"],
  setup(e, { emit: l }) {
    const t = e, i = l;
    qr();
    const n = au(t, i);
    return (o, r) => (d(), U(Ie, { name: "v-inspector-panel-slide" }, {
      default: N(() => [
        Jl(y("aside", oe({
          ref: (s) => a(n).setRootRef(s)
        }, a(n).rootAttrs.value, {
          onKeydown: r[2] || (r[2] = //@ts-ignore
          (...s) => a(n).onKeydown && a(n).onKeydown(...s))
        }), [
          y("header", nu, [
            y("div", lu, [
              F(o.$slots, "header", {}, () => [
                y("h2", {
                  id: a(n).titleId,
                  class: "v-inspector-panel__title",
                  "data-test-id": "v-inspector-panel-title"
                }, A(e.title), 9, iu)
              ])
            ]),
            o.$slots.actions || e.variant === "floating" ? (d(), v("div", ou, [
              F(o.$slots, "actions", {}, () => [
                e.variant === "floating" ? (d(), v(X, { key: 0 }, [
                  L(a(ae), {
                    variant: "ghost",
                    size: "sm",
                    class: "v-inspector-panel__action",
                    "data-test-id": "v-inspector-panel-action-settings",
                    "aria-label": "Settings",
                    disabled: a(n).config.value.disabled
                  }, {
                    default: N(() => [
                      L(a(K), {
                        icon: a(n).config.value.icons.settings,
                        size: "sm"
                      }, null, 8, ["icon"])
                    ]),
                    _: 1
                  }, 8, ["disabled"]),
                  L(Ja, {
                    size: "sm",
                    variant: "ghost",
                    "trigger-style": "icon",
                    icon: "more-horizontal",
                    "show-trigger-icon": !0,
                    "aria-label": "Inspector actions",
                    disabled: a(n).config.value.disabled
                  }, null, 8, ["disabled"])
                ], 64)) : m("", !0)
              ])
            ])) : m("", !0),
            e.showClose ? (d(), U(a(ae), {
              key: 1,
              variant: "ghost",
              size: "sm",
              class: "v-inspector-panel__close",
              "data-test-id": "v-inspector-panel-close",
              "aria-label": "Close inspector",
              disabled: a(n).config.value.disabled,
              onClick: r[0] || (r[0] = (s) => a(n).onCloseClick())
            }, {
              default: N(() => [
                L(a(K), {
                  icon: a(n).config.value.icons.close,
                  size: "sm"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["disabled"])) : m("", !0)
          ]),
          a(n).config.value.showTabs ? (d(), v("div", su, [
            L(a(Yd), {
              "model-value": a(n).activeTab.value,
              items: a(n).tabItems.value,
              disabled: a(n).config.value.disabled,
              panels: !1,
              "aria-label": "Inspector categories",
              "onUpdate:modelValue": r[1] || (r[1] = (s) => a(n).selectTab(s))
            }, null, 8, ["model-value", "items", "disabled"])
          ])) : m("", !0),
          y("div", {
            class: "v-inspector-panel__body",
            "data-test-id": "v-inspector-panel-body",
            role: "tabpanel",
            id: `v-inspector-panel-tabpanel-${a(n).activeTab.value}`,
            "aria-labelledby": `v-inspector-panel-tab-trigger-${a(n).activeTab.value}`
          }, [
            e.loading ? (d(), v("div", du, [
              L(a(Ua), {
                variant: "text",
                size: "md",
                lines: 3
              }),
              L(a(Ua), {
                variant: "card",
                size: "md"
              })
            ])) : (d(), U(Ie, {
              key: 1,
              name: "v-inspector-panel-tab",
              mode: "out-in"
            }, {
              default: N(() => [
                (d(), v("div", {
                  key: a(n).activeTab.value,
                  class: "v-inspector-panel__content",
                  "data-test-id": "v-inspector-panel-content"
                }, [
                  F(o.$slots, a(n).activeTab.value, {}, () => [
                    a(n).visibleSections.value.length ? (d(!0), v(X, { key: 0 }, le(a(n).visibleSections.value, (s) => (d(), v("div", {
                      key: s.value,
                      class: "v-inspector-panel__section",
                      "data-test-id": `v-inspector-panel-section-${s.value}`,
                      "data-expanded": a(n).isSectionExpanded(s.value) ? "true" : "false"
                    }, [
                      L(a(ae), {
                        variant: "ghost",
                        size: "sm",
                        class: "v-inspector-panel__section-trigger",
                        "aria-expanded": a(n).isSectionExpanded(s.value) ? "true" : "false",
                        "aria-controls": `v-inspector-panel-section-body-${s.value}`,
                        disabled: s.disabled || a(n).config.value.disabled,
                        onClick: (c) => a(n).toggleSection(s.value)
                      }, {
                        default: N(() => [
                          L(a(K), {
                            icon: a(n).isSectionExpanded(s.value) ? a(n).config.value.icons.chevronDown : a(n).config.value.icons.chevronRight,
                            size: "sm",
                            class: "v-inspector-panel__section-chevron",
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          y("span", cu, A(s.label), 1)
                        ]),
                        _: 2
                      }, 1032, ["aria-expanded", "aria-controls", "disabled", "onClick"]),
                      y("div", {
                        id: `v-inspector-panel-section-body-${s.value}`,
                        class: ve(["v-inspector-panel__section-collapse", { "v-inspector-panel__section-collapse--expanded": a(n).isSectionExpanded(s.value) }])
                      }, [
                        y("div", fu, [
                          F(o.$slots, s.value, { section: s }, () => [
                            F(o.$slots, "default")
                          ])
                        ])
                      ], 10, vu)
                    ], 8, uu))), 128)) : F(o.$slots, "default", {}, void 0, void 0, 1)
                  ])
                ]))
              ]),
              _: 3
            }))
          ], 8, ru)
        ], 16), [
          [ei, a(n).isOpen.value]
        ])
      ]),
      _: 3
    }));
  }
}), je = {
  width: 24,
  height: 24,
  body: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M22 12C22 17.52285 17.52285 22 12 22C6.47715 22 2 17.52285 2 12C2 6.47715 6.47715 2 12 2C17.52285 2 22 6.47715 22 12Z"/><path d="M12 7V13"/><path fill="currentColor" d="M13 17C13 17.55228 12.55228 18 12 18C11.44772 18 11 17.55228 11 17C11 16.44772 11.44772 16 12 16C12.55228 16 13 16.44772 13 17Z" stroke="none"/></g>'
}, Di = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 5.5C17.42 4.886 18.788 4.02 20 3.214C20.186 3.095 20.407 3.022 20.638 3.004C20.869 2.986 21.101 3.024 21.309 3.113C21.517 3.202 21.691 3.339 21.813 3.508C21.935 3.677 22 3.872 22 4.071V17.429C22 17.628 21.935 17.823 21.813 17.992C21.691 18.161 21.517 18.298 21.309 18.387C21.101 18.476 20.869 18.516 20.638 18.496C20.407 18.478 20.186 18.405 20 18.286C18.788 17.48 17.42 16.614 16 16C14.849 15.4 13.664 15 12.5 15H5C3.34315 15 2 13.6569 2 12V9.5C2 7.84315 3.34315 6.5 5 6.5H12.5C13.664 6.5 14.849 6.1 16 5.5ZM10 15V19C10 20.1046 9.10457 21 8 21C6.2 21 5.5 18.5 5.5 15M16 5.5V16"/>'
}, gu = {
  sm: "160px",
  md: "200px",
  lg: "240px",
  xl: "320px"
}, nl = {
  "with-icon": Xe,
  success: Se,
  error: je,
  brand: Di
};
function hu(e) {
  const l = e.variant ?? "default", t = e.size ?? "md";
  return {
    size: t,
    variant: l,
    placement: e.placement ?? "top",
    disabled: !!e.disabled,
    showArrow: e.showArrow ?? !0,
    hideDelay: e.hideDelay ?? 500,
    content: e.content ?? "",
    maxWidth: gu[t],
    iconData: nl[l] ?? null,
    showIcon: l !== "default" && l !== "light" && !!nl[l],
    testId: `tooltip-${l === "with-icon" ? "with-icon" : l}`
  };
}
const mu = 500, bu = 'button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
let gt = null;
const rn = /* @__PURE__ */ new Map();
function pu(e) {
  return e ? (rn.has(e) || rn.set(e, Jn()), rn.get(e)) : Jn();
}
function yu(e) {
  const l = g(() => hu(e)), t = g(
    () => e.motion === "expressive" ? pu(e.warmGroup) : null
  );
  let i = null;
  const o = `v-tooltip-panel-${Me()}`, r = T(null), s = T(null), c = T(!1), u = () => e.open !== void 0, f = g(() => e.open ?? c.value), h = T({}), b = T(!1);
  let _ = null, $ = null, k = null, w = !1;
  const z = () => {
    $ && (clearTimeout($), $ = null);
  }, B = () => {
    k && (clearTimeout(k), k = null);
  }, V = (J = !1) => {
    u() || (z(), b.value = J, c.value = !1, gt === H && (gt = null));
  }, H = { dismiss: (J) => V(J) }, I = (J = !1) => {
    l.value.disabled || u() || (z(), gt && gt !== H && gt.dismiss(J), gt = H, b.value = J, c.value = !0);
  }, E = () => {
    u() || (z(), $ = setTimeout(() => V(), l.value.hideDelay));
  }, W = () => {
    l.value.disabled || z();
  }, x = () => {
    l.value.disabled || E();
  }, S = (J) => {
    if (J) {
      const q = r.value?.querySelector(bu) ?? null;
      if (!q) return;
      const D = (q.getAttribute("aria-describedby") ?? "").split(/\s+/).filter(Boolean);
      if (D.includes(o)) return;
      q.setAttribute("aria-describedby", [...D, o].join(" ")), _ = q;
      return;
    }
    if (!_) return;
    const R = (_.getAttribute("aria-describedby") ?? "").split(/\s+/).filter((q) => q && q !== o);
    R.length ? _.setAttribute("aria-describedby", R.join(" ")) : _.removeAttribute("aria-describedby"), _ = null;
  }, M = () => {
    const J = r.value, R = s.value;
    if (!J || !R) return;
    const q = J.getBoundingClientRect(), D = { width: R.offsetWidth, height: R.offsetHeight }, G = l.value.showArrow ? 10 : 8;
    let fe = 0, he = 0;
    switch (l.value.placement) {
      case "top":
        fe = q.top - D.height - G, he = q.left + (q.width - D.width) / 2;
        break;
      case "bottom":
        fe = q.bottom + G, he = q.left + (q.width - D.width) / 2;
        break;
      case "left":
        fe = q.top + (q.height - D.height) / 2, he = q.left - D.width - G;
        break;
      case "right":
        fe = q.top + (q.height - D.height) / 2, he = q.right + G;
        break;
    }
    const ze = window.innerWidth - D.width - 8, Ae = window.innerHeight - D.height - 8;
    he = Math.max(8, Math.min(he, ze)), fe = Math.max(8, Math.min(fe, Ae)), h.value = {
      position: "fixed",
      top: `${fe}px`,
      left: `${he}px`,
      zIndex: "var(--v-tooltip-z-index, 1000)",
      margin: 0,
      maxWidth: l.value.maxWidth
    };
  }, O = (J) => {
    !c.value || J.key !== "Escape" || (J.preventDefault(), V());
  }, Y = () => {
    document.addEventListener("keydown", O), window.addEventListener("resize", M), window.addEventListener("scroll", M, !0);
  }, te = () => {
    document.removeEventListener("keydown", O), window.removeEventListener("resize", M), window.removeEventListener("scroll", M, !0);
  }, Q = () => {
    i && (clearTimeout(i), i = null);
  }, ne = () => {
    Q();
    const J = t.value?.getShowDelay() ?? 0;
    if (J <= 0) {
      I(!!t.value), t.value?.onGroupEnter();
      return;
    }
    i = setTimeout(() => {
      I(), t.value?.onGroupEnter();
    }, J);
  }, Z = () => {
    l.value.disabled || (z(), t.value ? ne() : I());
  }, se = () => {
    l.value.disabled || (Q(), t.value?.onGroupLeave(), E());
  }, me = () => {
    l.value.disabled || (z(), I());
  }, ge = (J) => {
    if (l.value.disabled) return;
    const R = J.relatedTarget;
    s.value?.contains(R) || E();
  }, P = () => {
    l.value.disabled || (w = !0, B(), k = setTimeout(() => {
      w && I();
    }, mu));
  }, p = () => {
    w = !1, B();
  }, C = () => {
    w = !1, B();
  }, j = g(() => ({
    class: [
      "v-tooltip",
      `v-tooltip--${l.value.size}`,
      `v-tooltip--${l.value.placement}`,
      { "v-tooltip--expressive": e.motion === "expressive" }
    ],
    "data-test-id": "v-tooltip",
    "data-size": l.value.size,
    "data-placement": l.value.placement,
    "data-variant": l.value.variant,
    "data-state": l.value.disabled ? "disabled" : f.value ? "visible" : "hidden"
  })), ie = g(() => ({
    class: ["v-tooltip__trigger", { "v-tooltip__trigger--visible": f.value }],
    "data-test-id": "tooltip-trigger",
    "aria-describedby": f.value ? o : void 0,
    "aria-disabled": l.value.disabled || void 0
  })), ue = g(() => ({
    id: o,
    class: [
      "v-tooltip__container",
      `v-tooltip__container--${l.value.placement}`,
      `v-tooltip__container--${l.value.size}`,
      `v-tooltip__container--${l.value.variant}`
    ],
    role: "tooltip",
    "aria-label": e.ariaLabel,
    "data-test-id": l.value.testId,
    "data-variant": l.value.variant,
    style: h.value
  }));
  return ce(f, async (J) => {
    if (S(J), J) {
      Y(), await Ce(), M();
      return;
    }
    te();
  }), xe(() => {
    z(), Q(), B(), te(), S(!1), gt === H && (gt = null);
  }), {
    config: l,
    visible: f,
    instant: b,
    tooltipId: o,
    triggerRef: r,
    panelRef: s,
    rootAttrs: j,
    triggerAttrs: ie,
    panelAttrs: ue,
    onTriggerMouseEnter: Z,
    onTriggerMouseLeave: se,
    onTriggerFocusIn: me,
    onTriggerFocusOut: ge,
    onTriggerPointerDown: P,
    onTriggerPointerUp: p,
    onTriggerPointerCancel: C,
    onPanelMouseEnter: W,
    onPanelMouseLeave: x,
    updatePosition: M
  };
}
const _u = {
  class: "v-tooltip__content",
  "data-test-id": "tooltip-content"
}, ku = {
  key: 0,
  class: "v-tooltip__icon",
  "aria-hidden": "true"
}, wu = { key: 0 }, Ta = /* @__PURE__ */ de({
  __name: "VTooltip",
  props: {
    content: {},
    placement: { default: "top" },
    size: { default: "md" },
    variant: { default: "default" },
    disabled: { type: Boolean, default: !1 },
    showArrow: { type: Boolean, default: !0 },
    hideDelay: { default: 500 },
    ariaLabel: {},
    motion: { default: Re },
    warmGroup: {},
    open: { type: Boolean, default: void 0 }
  },
  setup(e) {
    const t = yu(e);
    return (i, n) => (d(), v("div", pe(_e(a(t).rootAttrs.value)), [
      y("span", oe({
        ref: a(t).triggerRef
      }, a(t).triggerAttrs.value, {
        onMouseenter: n[0] || (n[0] = //@ts-ignore
        (...o) => a(t).onTriggerMouseEnter && a(t).onTriggerMouseEnter(...o)),
        onMouseleave: n[1] || (n[1] = //@ts-ignore
        (...o) => a(t).onTriggerMouseLeave && a(t).onTriggerMouseLeave(...o)),
        onFocusin: n[2] || (n[2] = //@ts-ignore
        (...o) => a(t).onTriggerFocusIn && a(t).onTriggerFocusIn(...o)),
        onFocusout: n[3] || (n[3] = //@ts-ignore
        (...o) => a(t).onTriggerFocusOut && a(t).onTriggerFocusOut(...o)),
        onPointerdown: n[4] || (n[4] = //@ts-ignore
        (...o) => a(t).onTriggerPointerDown && a(t).onTriggerPointerDown(...o)),
        onPointerup: n[5] || (n[5] = //@ts-ignore
        (...o) => a(t).onTriggerPointerUp && a(t).onTriggerPointerUp(...o)),
        onPointercancel: n[6] || (n[6] = //@ts-ignore
        (...o) => a(t).onTriggerPointerCancel && a(t).onTriggerPointerCancel(...o))
      }), [
        F(i.$slots, "default")
      ], 16),
      (d(), U(tt, { to: "body" }, [
        L(Ie, {
          name: a(t).instant.value ? "v-tooltip-instant" : "v-tooltip",
          appear: "",
          onAfterEnter: a(t).updatePosition
        }, {
          default: N(() => [
            a(t).visible.value && !e.disabled ? (d(), v("div", oe({
              key: 0,
              ref: a(t).panelRef
            }, a(t).panelAttrs.value, {
              onMouseenter: n[7] || (n[7] = //@ts-ignore
              (...o) => a(t).onPanelMouseEnter && a(t).onPanelMouseEnter(...o)),
              onMouseleave: n[8] || (n[8] = //@ts-ignore
              (...o) => a(t).onPanelMouseLeave && a(t).onPanelMouseLeave(...o))
            }), [
              e.showArrow ? (d(), v("span", {
                key: 0,
                class: ve(["v-tooltip__arrow", `v-tooltip__arrow--${e.placement}`]),
                "data-test-id": "tooltip-arrow",
                "aria-hidden": "true"
              }, null, 2)) : m("", !0),
              y("div", _u, [
                a(t).config.value.showIcon ? (d(), v("span", ku, [
                  F(i.$slots, "icon", {}, () => [
                    L(a(K), {
                      icon: a(t).config.value.iconData,
                      size: "sm"
                    }, null, 8, ["icon"])
                  ])
                ])) : m("", !0),
                F(i.$slots, "content", {}, () => [
                  e.content ? (d(), v("span", wu, A(e.content), 1)) : m("", !0)
                ])
              ])
            ], 16)) : m("", !0)
          ]),
          _: 3
        }, 8, ["name", "onAfterEnter"])
      ]))
    ], 16));
  }
}), ll = { sm: 240, md: 320, lg: 480 }, $u = 48, dn = 16, Xt = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 6L9 12L15 18"/>'
}, Vt = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 15L12 9L18 15"/>'
}, Cu = {
  chevronLeft: Xt,
  chevronRight: ot,
  chevronUp: Vt,
  chevronDown: Ze
};
function kn(e, l = "md") {
  return typeof e == "number" && Number.isFinite(e) ? Math.max(0, Math.round(e)) : ll[typeof e == "string" ? e : l] ?? ll[l];
}
function Rt(e, l, t) {
  return Math.min(Math.max(Math.round(e), l), t);
}
function zu(e) {
  const l = e.orientation ?? (e.variant === "bottom" ? "horizontal" : "vertical"), t = e.variant ?? (l === "horizontal" ? "bottom" : "left"), i = kn(e.size ?? "md"), n = e.min ?? 0, o = e.max ?? 1200;
  return {
    sizePx: Rt(i, n, o),
    orientation: l,
    minPx: n,
    maxPx: o,
    variant: t,
    disabled: !!(e.disabled || e.loading),
    collapsible: !!(e.collapsible || t === "collapsible")
  };
}
function Iu(e, l) {
  const t = g(() => zu(e)), i = T(!1), n = T(!1), o = T(t.value.sizePx), r = T(!1), s = T(!1), c = T(!1), u = n;
  let f = "", h = "", b = !1;
  ce(
    () => kn(e.size ?? "md"),
    (G) => {
      !n.value && !r.value && (o.value = Rt(G, t.value.minPx, t.value.maxPx));
    }
  ), ce(
    () => [t.value.minPx, t.value.maxPx],
    ([G, fe]) => {
      n.value || (o.value = Rt(o.value, G, fe));
    }
  ), ce(
    () => e.size,
    (G) => {
      G === void 0 || n.value || (r.value = !1, o.value = Rt(kn(G ?? "md"), t.value.minPx, t.value.maxPx));
    }
  );
  const _ = g(
    () => i.value ? $u : o.value
  ), $ = T(t.value.sizePx), k = g(() => t.value.orientation === "horizontal"), w = g(
    () => t.value.variant === "left" || t.value.variant === "collapsible"
  ), z = g(() => {
    const { chevronLeft: G, chevronRight: fe, chevronUp: he, chevronDown: ze } = Cu;
    return k.value ? i.value ? ze : he : i.value ? w.value ? fe : G : w.value ? G : fe;
  }), B = g(() => i.value ? z.value : null), V = T(""), H = g(() => {
    const G = `${_.value}px`;
    return k.value ? { height: G } : { width: G };
  }), I = g(() => `${_.value}px`);
  function E(G) {
    V.value = `Panel size ${G} pixels`;
  }
  function W(G, fe = "resize") {
    const he = Rt(G, t.value.minPx, t.value.maxPx);
    o.value = he, E(he), fe === "commit" && (r.value = !0, l("update:size", he)), l("resize", he);
  }
  let x = 0, S = 0, M = null, O = null;
  function Y() {
    if (O) {
      for (const G of O) G();
      O = null;
    }
  }
  function te(G) {
    if (!n.value || t.value.disabled || M !== null && G.pointerId !== M) return;
    const fe = k.value ? G.clientY : G.clientX, he = t.value.variant === "right" || t.value.variant === "bottom" ? -1 : 1;
    W(S + he * (fe - x));
  }
  function Q(G) {
    M !== null && G.pointerId !== M || se();
  }
  function ne() {
    if (typeof document > "u" || b) return;
    const G = document.body;
    f = G.style.cursor, h = G.style.userSelect, G.style.cursor = k.value ? "row-resize" : "col-resize", G.style.userSelect = "none", b = !0;
  }
  function Z() {
    typeof document > "u" || !b || (document.body.style.cursor = f, document.body.style.userSelect = h, b = !1);
  }
  function se() {
    n.value && (n.value = !1, M = null, Y(), Z(), r.value = !0, l("update:size", o.value), l("resize", o.value));
  }
  function me(G) {
    if (t.value.disabled) return;
    if (G.preventDefault(), i.value) {
      J();
      return;
    }
    if (n.value = !0, M = G.pointerId, x = k.value ? G.clientY : G.clientX, S = o.value, ne(), G.currentTarget?.setPointerCapture?.(G.pointerId), typeof window < "u") {
      Y();
      const he = (Ae) => te(Ae), ze = (Ae) => Q(Ae);
      window.addEventListener("pointermove", he), window.addEventListener("pointerup", ze), window.addEventListener("pointercancel", ze), O = [
        () => window.removeEventListener("pointermove", he),
        () => window.removeEventListener("pointerup", ze),
        () => window.removeEventListener("pointercancel", ze)
      ];
    }
  }
  function ge(G) {
    te(G);
  }
  function P() {
    s.value = !0;
  }
  function p() {
    s.value = !1;
  }
  function C() {
    c.value = !0;
  }
  function j() {
    c.value = !1;
  }
  function ie(G) {
    Q(G);
  }
  function ue(G) {
    if (t.value.disabled) return;
    const fe = !k.value, he = t.value.variant === "right" ? -1 : 1, ze = dn;
    let Ae;
    if (fe && G.key === "ArrowLeft") Ae = -he * ze;
    else if (fe && G.key === "ArrowRight") Ae = he * ze;
    else if (!fe && G.key === "ArrowUp") Ae = dn;
    else if (!fe && G.key === "ArrowDown") Ae = -dn;
    else if (G.key === "Home") {
      G.preventDefault(), W(t.value.minPx, "commit");
      return;
    } else if (G.key === "End") {
      G.preventDefault(), W(t.value.maxPx, "commit");
      return;
    } else if (G.key === "Enter") {
      G.preventDefault(), W(o.value, "commit");
      return;
    } else
      return;
    Ae !== void 0 && (G.preventDefault(), i.value = !1, W(o.value + Ae, "commit"));
  }
  function J() {
    !t.value.collapsible || t.value.disabled || (i.value ? (i.value = !1, o.value = Rt($.value, t.value.minPx, t.value.maxPx), r.value = !0, l("expand"), l("update:size", o.value)) : ($.value = o.value, i.value = !0, l("collapse")));
  }
  rt(() => {
    Y(), Z();
  });
  const R = g(() => ({
    class: [
      "v-resizable-panel",
      `v-resizable-panel--${t.value.variant}`,
      ...k.value ? ["v-resizable-panel--horizontal"] : ["v-resizable-panel--vertical"],
      ...i.value ? ["v-resizable-panel--collapsed"] : [],
      ...n.value ? ["v-resizable-panel--dragging"] : [],
      ...t.value.disabled ? ["v-resizable-panel--disabled"] : [],
      ...e.loading ? ["v-resizable-panel--loading"] : [],
      ...t.value.collapsible ? ["v-resizable-panel--has-collapse"] : []
    ],
    style: H.value,
    "aria-disabled": t.value.disabled || void 0,
    "aria-busy": e.loading || void 0,
    "aria-label": e.ariaLabel,
    "data-test-id": "v-resizable-panel",
    "data-variant": t.value.variant,
    "data-state": i.value ? "collapsed" : n.value ? "dragging" : t.value.disabled ? "disabled" : e.loading ? "loading" : "default",
    "data-orientation": t.value.orientation,
    "data-collapsed": i.value || void 0,
    "data-has-collapse": t.value.collapsible || void 0
  })), q = g(() => ({
    class: {
      "v-resizable-panel__handle--dragging": n.value
    },
    role: "separator",
    tabindex: t.value.disabled ? void 0 : 0,
    "aria-orientation": t.value.orientation,
    "aria-valuemin": t.value.minPx,
    "aria-valuemax": t.value.maxPx,
    "aria-valuenow": _.value,
    "aria-valuetext": I.value,
    "aria-label": "Resize panel. Drag to resize.",
    "aria-disabled": t.value.disabled || void 0,
    "data-test-id": "v-resizable-panel-handle"
  })), D = g(() => ({
    type: "button",
    "aria-expanded": !i.value,
    "aria-label": i.value ? "Expand panel" : "Collapse panel",
    disabled: t.value.disabled || void 0,
    "data-test-id": "v-resizable-panel-collapse-trigger"
  }));
  return {
    config: t,
    collapsed: i,
    collapseIcon: z,
    handleIcon: B,
    dragging: n,
    liveSize: o,
    displayedSize: _,
    sizeLabel: I,
    ariaLiveMessage: V,
    panelStyle: H,
    rootAttrs: R,
    handleAttrs: q,
    collapseAttrs: D,
    setLiveSize: W,
    onHandlePointerDown: me,
    onHandlePointerMove: ge,
    onHandlePointerUp: ie,
    onHandlePointerEnter: P,
    onHandlePointerLeave: p,
    onHandleFocus: C,
    onHandleBlur: j,
    onHandleKeyDown: ue,
    isDragging: u,
    isHovering: s,
    isFocused: c,
    toggleCollapse: J
  };
}
const xu = {
  class: "v-resizable-panel__live",
  "data-test-id": "v-resizable-panel-live",
  "aria-live": "polite",
  "aria-atomic": "true"
}, Lu = {
  class: "v-resizable-panel__surface",
  "data-test-id": "v-resizable-panel-surface"
}, Su = {
  class: "v-resizable-panel__content",
  "data-test-id": "v-resizable-panel-content"
}, Au = {
  class: "v-resizable-panel__edge",
  "data-test-id": "v-resizable-panel-edge"
}, Mu = {
  key: 1,
  class: "v-resizable-panel__handle-grip",
  "aria-hidden": "true"
}, DC = /* @__PURE__ */ de({
  __name: "VResizablePanel",
  props: {
    size: { default: "md" },
    orientation: { default: void 0 },
    min: { default: 0 },
    max: { default: 1200 },
    collapsible: { type: Boolean, default: !1 },
    variant: { default: void 0 },
    disabled: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    ariaLabel: {}
  },
  emits: ["update:size", "resize", "collapse", "expand"],
  setup(e, { emit: l }) {
    const n = Iu(e, l);
    return (o, r) => (d(), v("div", oe(a(n).rootAttrs.value, { role: "group" }), [
      y("span", xu, A(a(n).ariaLiveMessage.value), 1),
      e.loading ? (d(), U(a(Le), {
        key: 0,
        class: "v-resizable-panel__loader",
        "data-test-id": "v-resizable-panel-loader",
        size: "xs",
        variant: "circular",
        "inherit-color": "",
        label: "",
        "aria-hidden": "true"
      })) : m("", !0),
      y("div", Lu, [
        y("div", Su, [
          F(o.$slots, "default", {}, () => [
            r[9] || (r[9] = re("Resizable Panel", -1))
          ])
        ])
      ]),
      y("div", Au, [
        r[10] || (r[10] = y("span", {
          class: "v-resizable-panel__limit v-resizable-panel__limit--min",
          "data-test-id": "v-resizable-panel-min",
          "aria-hidden": "true"
        }, null, -1)),
        L(a(Ta), {
          class: "v-resizable-panel__handle-anchor",
          content: "Drag to resize",
          placement: a(n).config.value.orientation === "horizontal" ? "top" : "right",
          disabled: a(n).config.value.disabled || a(n).isDragging.value
        }, {
          default: N(() => [
            y("div", oe(a(n).handleAttrs.value, {
              class: ["v-resizable-panel__handle", {
                "v-resizable-panel__handle--hover": a(n).isHovering.value,
                "v-resizable-panel__handle--focus": a(n).isFocused.value
              }],
              onPointerdown: r[0] || (r[0] = //@ts-ignore
              (...s) => a(n).onHandlePointerDown && a(n).onHandlePointerDown(...s)),
              onPointermove: r[1] || (r[1] = //@ts-ignore
              (...s) => a(n).onHandlePointerMove && a(n).onHandlePointerMove(...s)),
              onPointerup: r[2] || (r[2] = //@ts-ignore
              (...s) => a(n).onHandlePointerUp && a(n).onHandlePointerUp(...s)),
              onPointercancel: r[3] || (r[3] = //@ts-ignore
              (...s) => a(n).onHandlePointerUp && a(n).onHandlePointerUp(...s)),
              onPointerenter: r[4] || (r[4] = //@ts-ignore
              (...s) => a(n).onHandlePointerEnter && a(n).onHandlePointerEnter(...s)),
              onPointerleave: r[5] || (r[5] = //@ts-ignore
              (...s) => a(n).onHandlePointerLeave && a(n).onHandlePointerLeave(...s)),
              onFocus: r[6] || (r[6] = //@ts-ignore
              (...s) => a(n).onHandleFocus && a(n).onHandleFocus(...s)),
              onBlur: r[7] || (r[7] = //@ts-ignore
              (...s) => a(n).onHandleBlur && a(n).onHandleBlur(...s)),
              onKeydown: r[8] || (r[8] = //@ts-ignore
              (...s) => a(n).onHandleKeyDown && a(n).onHandleKeyDown(...s))
            }), [
              a(n).handleIcon.value ? (d(), U(a(K), {
                key: 0,
                icon: a(n).handleIcon.value,
                size: "sm",
                class: "v-resizable-panel__handle-icon"
              }, null, 8, ["icon"])) : (d(), v("span", Mu))
            ], 16)
          ]),
          _: 1
        }, 8, ["placement", "disabled"]),
        r[11] || (r[11] = y("span", {
          class: "v-resizable-panel__limit v-resizable-panel__limit--max",
          "data-test-id": "v-resizable-panel-max",
          "aria-hidden": "true"
        }, null, -1))
      ]),
      a(n).isDragging.value ? (d(), U(a(Fe), {
        key: 1,
        class: "v-resizable-panel__readout",
        "data-test-id": "v-resizable-panel-readout",
        variant: "neutral",
        size: "sm",
        "aria-hidden": "true",
        count: a(n).sizeLabel.value
      }, null, 8, ["count"])) : m("", !0),
      a(n).config.value.collapsible ? (d(), U(a(ae), oe({ key: 2 }, a(n).collapseAttrs.value, {
        variant: "ghost",
        size: "sm",
        class: "v-resizable-panel__collapse",
        onClick: a(n).toggleCollapse
      }), {
        default: N(() => [
          L(a(K), {
            icon: a(n).collapseIcon.value,
            size: "sm"
          }, null, 8, ["icon"])
        ]),
        _: 1
      }, 16, ["onClick"])) : m("", !0)
    ], 16));
  }
}), Vu = ["sm", "md", "lg"], Tu = ["elevated", "outlined", "filled", "interactive"], Eu = ["top", "start", "end", "bottom"], Bu = ["queued", "generating", "refining", "complete"], il = Se, Du = {
  queued: "Queued",
  generating: "Generating",
  refining: "Refining",
  complete: "Complete"
};
function Ru(e) {
  const l = Vu.includes(e.size) ? e.size : "md", t = Tu.includes(e.variant) ? e.variant : "elevated", i = Eu.includes(
    e.mediaPlacement
  ) ? e.mediaPlacement : "top", n = !!e.loading, o = !!e.selected, r = (t === "interactive" || !!e.interactive) && !n, s = Bu.includes(e.refineFrame) ? e.refineFrame : void 0;
  return {
    size: l,
    variant: t,
    mediaPlacement: i,
    loading: n,
    selected: o,
    actionable: r,
    refineFrame: s,
    refineFrameLabel: s ? Du[s] : void 0,
    showRefineFrame: !!s,
    refineFrameActive: s === "generating" || s === "refining"
  };
}
function Pu(e, l) {
  const t = Ue(), i = g(() => Ru(e)), n = T(!1), o = g(() => e.motion === "expressive"), r = g(() => o.value && !!t.back), s = g(() => ({
    class: [
      "v-card",
      `v-card--${i.value.size}`,
      `v-card--${i.value.variant}`,
      `v-card--media-${i.value.mediaPlacement}`,
      {
        "v-card--loading": i.value.loading,
        "v-card--selected": i.value.selected,
        "v-card--actionable": i.value.actionable,
        "v-card--refine-frame": i.value.showRefineFrame,
        [`v-card--refine-${i.value.refineFrame}`]: i.value.showRefineFrame,
        "v-card--expressive": o.value,
        "v-card--flippable": r.value,
        "v-card--flipped": n.value
      }
    ],
    tabindex: i.value.actionable ? 0 : void 0,
    role: i.value.actionable ? "button" : void 0,
    "aria-busy": i.value.loading || void 0,
    "aria-selected": i.value.selected || void 0,
    "aria-label": e.ariaLabel ?? e.title,
    "data-test-id": "v-card",
    "data-variant": i.value.variant,
    "data-size": i.value.size,
    "data-media-placement": i.value.mediaPlacement,
    "data-selected": i.value.selected ? "true" : void 0,
    "data-state": i.value.loading ? "loading" : i.value.selected ? "selected" : i.value.showRefineFrame ? i.value.refineFrame : "default"
  })), c = (f) => {
    if (!i.value.loading) {
      if (r.value) {
        n.value = !n.value;
        return;
      }
      i.value.actionable && l?.("click", f);
    }
  };
  return { config: i, rootAttrs: s, onActivate: c, onKeydown: (f) => {
    !i.value.actionable && !r.value || f.target === f.currentTarget && (f.key === "Enter" || f.key === " ") && (f.preventDefault(), c(f));
  }, isFlippable: r, flipped: n };
}
const Ou = {
  key: 0,
  class: "v-card__flip",
  "data-test-id": "v-card-flip"
}, Nu = { class: "v-card__face v-card__face--front" }, Hu = { class: "v-card__main" }, Ku = {
  key: 0,
  class: "v-card__media",
  "data-test-id": "v-card-media"
}, Fu = {
  key: 1,
  class: "v-card__refine-frame",
  "data-test-id": "v-card-refine-frame"
}, Uu = {
  key: 0,
  class: "v-card__refine-sweep",
  "aria-hidden": "true",
  "data-test-id": "v-card-refine-sweep"
}, Zu = {
  key: 2,
  class: "v-card__skeleton v-card__skeleton--media",
  "data-test-id": "v-card-skeleton",
  "aria-hidden": "true"
}, ju = {
  key: 3,
  class: "v-card__media-overlay",
  "data-test-id": "v-card-media-overlay"
}, Gu = {
  key: 1,
  class: "v-card__badge",
  "data-test-id": "v-card-badge"
}, Wu = {
  key: 2,
  class: "v-card__selected-check",
  "data-test-id": "v-card-selected-check",
  "aria-hidden": "true"
}, qu = {
  key: 3,
  class: "v-card__content",
  "data-test-id": "v-card-content"
}, Yu = {
  key: 0,
  class: "v-card__icon",
  "data-test-id": "v-card-icon"
}, Xu = {
  key: 1,
  class: "v-card__heading",
  "data-test-id": "v-card-heading"
}, Qu = {
  key: 0,
  class: "v-card__title",
  "data-test-id": "v-card-title"
}, Ju = {
  key: 1,
  class: "v-card__header-trailing",
  "data-test-id": "v-card-header-trailing"
}, ec = {
  key: 2,
  class: "v-card__description",
  "data-test-id": "v-card-description"
}, tc = { class: "v-card__face v-card__face--back" }, ac = {
  key: 1,
  class: "v-card__main"
}, nc = {
  key: 0,
  class: "v-card__media",
  "data-test-id": "v-card-media"
}, lc = {
  key: 1,
  class: "v-card__refine-frame",
  "data-test-id": "v-card-refine-frame"
}, ic = {
  key: 0,
  class: "v-card__refine-sweep",
  "aria-hidden": "true",
  "data-test-id": "v-card-refine-sweep"
}, oc = {
  key: 2,
  class: "v-card__skeleton v-card__skeleton--media",
  "data-test-id": "v-card-skeleton",
  "aria-hidden": "true"
}, sc = {
  key: 3,
  class: "v-card__media-overlay",
  "data-test-id": "v-card-media-overlay"
}, rc = {
  key: 1,
  class: "v-card__badge",
  "data-test-id": "v-card-badge"
}, dc = {
  key: 2,
  class: "v-card__selected-check",
  "data-test-id": "v-card-selected-check",
  "aria-hidden": "true"
}, uc = {
  key: 3,
  class: "v-card__content",
  "data-test-id": "v-card-content"
}, cc = {
  key: 0,
  class: "v-card__icon",
  "data-test-id": "v-card-icon"
}, vc = {
  key: 1,
  class: "v-card__heading",
  "data-test-id": "v-card-heading"
}, fc = {
  key: 0,
  class: "v-card__title",
  "data-test-id": "v-card-title"
}, gc = {
  key: 1,
  class: "v-card__header-trailing",
  "data-test-id": "v-card-header-trailing"
}, hc = {
  key: 2,
  class: "v-card__description",
  "data-test-id": "v-card-description"
}, mc = {
  key: 2,
  class: "v-card__footer",
  "data-test-id": "v-card-footer"
}, bc = {
  key: 0,
  class: "v-card__avatars",
  "data-test-id": "v-card-avatar-group"
}, pc = {
  key: 1,
  class: "v-card__actions",
  "data-test-id": "v-card-actions"
}, yc = {
  key: 3,
  class: "v-card__caption",
  "data-test-id": "v-card-caption"
}, RC = /* @__PURE__ */ de({
  __name: "VCard",
  props: {
    title: {},
    description: {},
    badge: {},
    size: { default: "md" },
    variant: { default: "elevated" },
    loading: { type: Boolean, default: !1 },
    interactive: { type: Boolean, default: !1 },
    selected: { type: Boolean, default: !1 },
    mediaPlacement: { default: "top" },
    refineFrame: {},
    ariaLabel: {},
    motion: { default: Re }
  },
  emits: ["click"],
  setup(e, { emit: l }) {
    const t = e, i = l, n = Pu(t, (o, r) => {
      o === "click" && i("click", r);
    });
    return (o, r) => (d(), v("article", oe(a(n).rootAttrs.value, {
      class: {
        "v-card--has-media": !!o.$slots.media || !!o.$slots["media-overlay"] || e.loading || a(n).config.value.showRefineFrame
      },
      onClick: r[0] || (r[0] = (s) => a(n).onActivate(s)),
      onKeydown: r[1] || (r[1] = (s) => a(n).onKeydown(s))
    }), [
      a(n).isFlippable.value ? (d(), v("div", Ou, [
        y("div", Nu, [
          y("div", Hu, [
            F(o.$slots, "front", {}, () => [
              o.$slots.media || o.$slots["media-overlay"] || e.loading || a(n).config.value.showRefineFrame ? (d(), v("div", Ku, [
                !e.loading && !a(n).config.value.showRefineFrame ? F(o.$slots, "media", {}, void 0, void 0, 0) : m("", !0),
                a(n).config.value.showRefineFrame ? (d(), v("div", Fu, [
                  F(o.$slots, "refine-media"),
                  a(n).config.value.refineFrameActive ? (d(), v("span", Uu)) : m("", !0),
                  L(a(zt), {
                    size: "sm",
                    variant: "overlay",
                    interactive: !1,
                    class: "v-card__refine-chip",
                    "data-test-id": "v-card-refine-chip"
                  }, {
                    default: N(() => [
                      re(A(a(n).config.value.refineFrameLabel), 1)
                    ]),
                    _: 1
                  })
                ])) : m("", !0),
                e.loading ? (d(), v("span", Zu)) : m("", !0),
                o.$slots["media-overlay"] && !e.loading ? (d(), v("div", ju, [
                  F(o.$slots, "media-overlay")
                ])) : m("", !0)
              ])) : m("", !0),
              e.badge || o.$slots.badge ? (d(), v("div", Gu, [
                F(o.$slots, "badge", {}, () => [
                  L(a(zt), {
                    size: "sm",
                    variant: "overlay",
                    interactive: !1
                  }, {
                    default: N(() => [
                      re(A(e.badge), 1)
                    ]),
                    _: 1
                  })
                ])
              ])) : m("", !0),
              a(n).config.value.selected && !(e.badge || o.$slots.badge) ? (d(), v("span", Wu, [
                L(a(K), {
                  icon: a(il),
                  size: "sm"
                }, null, 8, ["icon"])
              ])) : m("", !0),
              e.loading || o.$slots.icon || e.title || o.$slots.title || o.$slots["header-trailing"] || e.description || o.$slots.description || o.$slots.default ? (d(), v("div", qu, [
                e.loading ? (d(), v(X, { key: 0 }, [
                  r[2] || (r[2] = y("span", {
                    class: "v-card__skeleton v-card__skeleton--title",
                    "data-test-id": "v-card-skeleton-title",
                    "aria-hidden": "true"
                  }, null, -1)),
                  r[3] || (r[3] = y("span", {
                    class: "v-card__skeleton v-card__skeleton--description",
                    "data-test-id": "v-card-skeleton-description",
                    "aria-hidden": "true"
                  }, null, -1))
                ], 64)) : (d(), v(X, { key: 1 }, [
                  o.$slots.icon ? (d(), v("span", Yu, [
                    F(o.$slots, "icon")
                  ])) : m("", !0),
                  e.title || o.$slots.title || o.$slots["header-trailing"] ? (d(), v("div", Xu, [
                    e.title || o.$slots.title ? (d(), v("span", Qu, [
                      e.title ? (d(), v(X, { key: 0 }, [
                        re(A(e.title), 1)
                      ], 64)) : F(o.$slots, "title", {}, void 0, void 0, 1)
                    ])) : m("", !0),
                    o.$slots["header-trailing"] ? (d(), v("span", Ju, [
                      F(o.$slots, "header-trailing")
                    ])) : m("", !0)
                  ])) : m("", !0),
                  e.description || o.$slots.description ? (d(), v("span", ec, [
                    e.description ? (d(), v(X, { key: 0 }, [
                      re(A(e.description), 1)
                    ], 64)) : F(o.$slots, "description", {}, void 0, void 0, 1)
                  ])) : m("", !0),
                  F(o.$slots, "default")
                ], 64))
              ])) : m("", !0)
            ])
          ])
        ]),
        y("div", tc, [
          F(o.$slots, "back")
        ])
      ])) : (d(), v("div", ac, [
        o.$slots.media || o.$slots["media-overlay"] || e.loading || a(n).config.value.showRefineFrame ? (d(), v("div", nc, [
          !e.loading && !a(n).config.value.showRefineFrame ? F(o.$slots, "media", {}, void 0, void 0, 0) : m("", !0),
          a(n).config.value.showRefineFrame ? (d(), v("div", lc, [
            F(o.$slots, "refine-media"),
            a(n).config.value.refineFrameActive ? (d(), v("span", ic)) : m("", !0),
            L(a(zt), {
              size: "sm",
              variant: "overlay",
              interactive: !1,
              class: "v-card__refine-chip",
              "data-test-id": "v-card-refine-chip"
            }, {
              default: N(() => [
                re(A(a(n).config.value.refineFrameLabel), 1)
              ]),
              _: 1
            })
          ])) : m("", !0),
          e.loading ? (d(), v("span", oc)) : m("", !0),
          o.$slots["media-overlay"] && !e.loading ? (d(), v("div", sc, [
            F(o.$slots, "media-overlay")
          ])) : m("", !0)
        ])) : m("", !0),
        e.badge || o.$slots.badge ? (d(), v("div", rc, [
          F(o.$slots, "badge", {}, () => [
            L(a(zt), {
              size: "sm",
              variant: "overlay",
              interactive: !1
            }, {
              default: N(() => [
                re(A(e.badge), 1)
              ]),
              _: 1
            })
          ])
        ])) : m("", !0),
        a(n).config.value.selected && !(e.badge || o.$slots.badge) ? (d(), v("span", dc, [
          L(a(K), {
            icon: a(il),
            size: "sm"
          }, null, 8, ["icon"])
        ])) : m("", !0),
        e.loading || o.$slots.icon || e.title || o.$slots.title || o.$slots["header-trailing"] || e.description || o.$slots.description || o.$slots.default ? (d(), v("div", uc, [
          e.loading ? (d(), v(X, { key: 0 }, [
            r[4] || (r[4] = y("span", {
              class: "v-card__skeleton v-card__skeleton--title",
              "data-test-id": "v-card-skeleton-title",
              "aria-hidden": "true"
            }, null, -1)),
            r[5] || (r[5] = y("span", {
              class: "v-card__skeleton v-card__skeleton--description",
              "data-test-id": "v-card-skeleton-description",
              "aria-hidden": "true"
            }, null, -1))
          ], 64)) : (d(), v(X, { key: 1 }, [
            o.$slots.icon ? (d(), v("span", cc, [
              F(o.$slots, "icon")
            ])) : m("", !0),
            e.title || o.$slots.title || o.$slots["header-trailing"] ? (d(), v("div", vc, [
              e.title || o.$slots.title ? (d(), v("span", fc, [
                e.title ? (d(), v(X, { key: 0 }, [
                  re(A(e.title), 1)
                ], 64)) : F(o.$slots, "title", {}, void 0, void 0, 1)
              ])) : m("", !0),
              o.$slots["header-trailing"] ? (d(), v("span", gc, [
                F(o.$slots, "header-trailing")
              ])) : m("", !0)
            ])) : m("", !0),
            e.description || o.$slots.description ? (d(), v("span", hc, [
              e.description ? (d(), v(X, { key: 0 }, [
                re(A(e.description), 1)
              ], 64)) : F(o.$slots, "description", {}, void 0, void 0, 1)
            ])) : m("", !0),
            F(o.$slots, "default")
          ], 64))
        ])) : m("", !0)
      ])),
      !e.loading && (o.$slots["avatar-group"] || o.$slots.actions || o.$slots.footer) ? (d(), v("div", mc, [
        o.$slots["avatar-group"] ? (d(), v("span", bc, [
          F(o.$slots, "avatar-group")
        ])) : m("", !0),
        o.$slots.actions ? (d(), v("span", pc, [
          F(o.$slots, "actions")
        ])) : m("", !0),
        F(o.$slots, "footer")
      ])) : m("", !0),
      !e.loading && o.$slots.caption ? (d(), v("div", yc, [
        F(o.$slots, "caption")
      ])) : m("", !0)
    ], 16));
  }
}), _c = ["sm", "md", "lg"], kc = ["default", "compact", "icons", "overflow"], wc = {
  home: Je,
  folder: Pe,
  document: Ee,
  file: Ee,
  projects: Pe
}, $c = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Marketing Site", to: "/projects/marketing" },
  { label: "Assets" }
], PC = [
  { label: "Home", to: "/", icon: "home" },
  { label: "Projects", to: "/projects", icon: "folder" },
  { label: "Marketing Site", to: "/projects/marketing", icon: "document" },
  { label: "Assets" }
];
function Cc(e) {
  if (e)
    return wc[e.toLowerCase()];
}
function zc(e, l, t) {
  if (!(l === t - 1 && !e.to && !e.href))
    return e.href ?? e.to;
}
function Ic(e, l) {
  const t = l === "default" || l === "overflow", i = l === "icons";
  return e.map((n, o) => {
    const r = zc(n, o, e.length), s = r === void 0, c = i ? Cc(n.icon ?? n.label) : void 0;
    return {
      label: n.label,
      href: r,
      disabled: !!n.disabled,
      isCurrent: s,
      iconData: c,
      homeIconData: t && o === 0 ? Je : void 0,
      showHomeIcon: t && o === 0,
      originalIndex: o
    };
  });
}
function xc(e, l, t) {
  if (!(l === "overflow" || e.length > t) || e.length <= 3)
    return e.map((r) => ({ type: "item", item: r }));
  const n = e.slice(1, -2), o = [{ type: "item", item: e[0] }];
  return n.length > 0 && o.push({ type: "overflow", items: n }), o.push(...e.slice(-2).map((r) => ({ type: "item", item: r }))), o;
}
function Lc(e) {
  const l = e.variant, t = {
    primary: "default",
    subtle: "compact"
  }, i = l && t[l] ? t[l] : kc.includes(e.variant) ? e.variant : "default", n = _c.includes(e.size) ? e.size : "md", o = e.items ?? $c, r = e.maxItems ?? 4, s = Ic(o, i), c = xc(s, i, r);
  return {
    size: n,
    variant: i,
    segments: c,
    ariaLabel: e.ariaLabel ?? "Breadcrumb"
  };
}
function Sc(e, l) {
  const t = g(() => Lc(e)), i = T(!1), n = g(() => ({
    class: [
      "v-breadcrumb",
      `v-breadcrumb--${t.value.size}`,
      `v-breadcrumb--${t.value.variant}`
    ],
    "aria-label": t.value.ariaLabel,
    "data-test-id": "v-breadcrumb",
    "data-variant": t.value.variant,
    "data-size": t.value.size
  })), o = g(() => t.value.segments), r = () => {
    i.value = !1;
  }, s = (h, b) => {
    if (b.disabled || b.isCurrent) {
      h.preventDefault();
      return;
    }
    h.preventDefault(), l?.("navigate", { item: b, index: b.originalIndex });
  }, c = (h, b) => {
    s(h, b), r();
  }, u = (h) => {
    if (!i.value) return;
    h.target.closest(".v-breadcrumb__item--overflow") || r();
  };
  return De(() => {
    document.addEventListener("pointerdown", u);
  }), xe(() => {
    document.removeEventListener("pointerdown", u);
  }), {
    config: t,
    rootAttrs: n,
    segments: o,
    overflowOpen: i,
    onNavigate: s,
    onOverflowNavigate: c,
    segmentKey: (h, b) => h.type === "item" ? `item-${h.item.originalIndex}` : `overflow-${b}-${h.items.map((_) => _.originalIndex).join("-")}`
  };
}
const Ac = {
  class: "v-breadcrumb__list",
  "data-test-id": "v-breadcrumb-list"
}, Mc = {
  key: 0,
  class: "v-breadcrumb__separator",
  "data-test-id": "v-breadcrumb-separator",
  "aria-hidden": "true"
}, Vc = ["data-test-id"], Tc = ["title"], Ec = { class: "v-breadcrumb__label" }, Bc = ["href", "aria-disabled", "tabindex", "title", "onClick"], Dc = { class: "v-breadcrumb__label" }, Rc = {
  key: 2,
  class: "v-breadcrumb__item v-breadcrumb__item--overflow",
  "data-test-id": "v-breadcrumb-item-overflow"
}, Pc = ["href", "data-test-id", "aria-disabled", "title", "onClick"], OC = /* @__PURE__ */ de({
  __name: "VBreadcrumb",
  props: {
    items: {},
    size: { default: "md" },
    variant: { default: "default" },
    maxItems: { default: 4 },
    ariaLabel: {}
  },
  emits: ["navigate"],
  setup(e, { emit: l }) {
    const t = e, i = l, n = Sc(t, (o, r) => i(o, r));
    return (o, r) => (d(), v("nav", pe(_e(a(n).rootAttrs.value)), [
      y("ol", Ac, [
        (d(!0), v(X, null, le(a(n).segments.value, (s, c) => (d(), v(X, {
          key: a(n).segmentKey(s, c)
        }, [
          c > 0 ? (d(), v("li", Mc, [
            F(o.$slots, "separator", {}, () => [
              r[1] || (r[1] = y("span", { class: "v-breadcrumb__separator-icon" }, "›", -1))
            ])
          ])) : m("", !0),
          s.type === "item" ? (d(), v("li", {
            key: 1,
            class: "v-breadcrumb__item",
            "data-test-id": `v-breadcrumb-item-${s.item.originalIndex}`
          }, [
            s.item.isCurrent ? (d(), v("span", {
              key: 0,
              class: "v-breadcrumb__current",
              "aria-current": "page",
              "data-test-id": "v-breadcrumb-current",
              title: s.item.label
            }, [
              s.item.homeIconData ? (d(), U(a(K), {
                key: 0,
                icon: s.item.homeIconData,
                size: "sm",
                class: "v-breadcrumb__home-icon",
                "data-test-id": "v-breadcrumb-home-icon"
              }, null, 8, ["icon"])) : m("", !0),
              s.item.iconData ? (d(), U(a(K), {
                key: 1,
                icon: s.item.iconData,
                size: "sm",
                class: "v-breadcrumb__icon"
              }, null, 8, ["icon"])) : m("", !0),
              y("span", Ec, A(s.item.label), 1)
            ], 8, Tc)) : (d(), v("a", {
              key: 1,
              class: "v-breadcrumb__link",
              href: s.item.href,
              "data-test-id": "v-breadcrumb-link",
              "aria-disabled": s.item.disabled || void 0,
              tabindex: s.item.disabled ? -1 : void 0,
              title: s.item.label,
              onClick: (u) => a(n).onNavigate(u, s.item)
            }, [
              s.item.homeIconData ? (d(), U(a(K), {
                key: 0,
                icon: s.item.homeIconData,
                size: "sm",
                class: "v-breadcrumb__home-icon",
                "data-test-id": "v-breadcrumb-home-icon"
              }, null, 8, ["icon"])) : m("", !0),
              s.item.iconData ? (d(), U(a(K), {
                key: 1,
                icon: s.item.iconData,
                size: "sm",
                class: "v-breadcrumb__icon"
              }, null, 8, ["icon"])) : m("", !0),
              y("span", Dc, A(s.item.label), 1)
            ], 8, Bc))
          ], 8, Vc)) : (d(), v("li", Rc, [
            L(a(Ja), {
              modelValue: a(n).overflowOpen.value,
              "onUpdate:modelValue": r[0] || (r[0] = (u) => a(n).overflowOpen.value = u),
              "menu-align": "start",
              "aria-label": "Mais itens"
            }, {
              trigger: N(({ attrs: u }) => [
                L(a(ae), oe({ ref_for: !0 }, u, {
                  variant: "ghost",
                  size: "sm",
                  "aria-label": "Mais itens",
                  "aria-haspopup": "menu",
                  "data-test-id": "v-breadcrumb-overflow"
                }), {
                  default: N(() => [
                    L(a(K), {
                      icon: a(qe),
                      size: "sm"
                    }, null, 8, ["icon"])
                  ]),
                  _: 1
                }, 16)
              ]),
              default: N(() => [
                (d(!0), v(X, null, le(s.items, (u) => (d(), v("a", {
                  key: u.originalIndex,
                  class: "v-breadcrumb__overflow-link",
                  role: "menuitem",
                  href: u.href,
                  "data-test-id": `v-breadcrumb-overflow-item-${u.originalIndex}`,
                  "aria-disabled": u.disabled || void 0,
                  title: u.label,
                  onClick: (f) => a(n).onOverflowNavigate(f, u)
                }, A(u.label), 9, Pc))), 128))
              ]),
              _: 2
            }, 1032, ["modelValue"])
          ]))
        ], 64))), 128))
      ])
    ], 16));
  }
});
function Oc(e) {
  return {
    open: !!(e.open ?? e.modelValue),
    disabled: !!e.disabled,
    size: e.size ?? "md",
    placement: e.placement ?? "bottom",
    trigger: e.trigger ?? "click",
    closable: e.closable ?? !0,
    showArrow: e.showArrow ?? !0,
    title: e.title ?? ""
  };
}
const ol = [
  "button:not([disabled])",
  '[href]:not([aria-disabled="true"])',
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])'
].join(", ");
function Nc(e, l) {
  const t = g(() => Oc(e)), i = Me(), n = `v-popover-panel-${i}`, o = `v-popover-title-${i}`, r = T(null), s = T(null), c = T(!!(e.open ?? e.modelValue));
  let u = null, f = null;
  const h = wt(r, s, c, {
    side: () => e.placement ?? "bottom",
    align: "center",
    gap: () => e.showArrow ?? !0 ? 16 : 8
  }), b = g(() => h.placement.value.split("-")[0]);
  ce(
    () => e.open,
    (C) => {
      C !== void 0 && (c.value = C);
    }
  ), ce(
    () => e.modelValue,
    (C) => {
      C !== void 0 && (c.value = C);
    }
  );
  const _ = g(() => e.ariaLabelledby ?? (e.title ? o : void 0)), $ = g(() => e.ariaDescribedby), k = g(() => ({
    class: ["v-popover", `v-popover--${t.value.size}`, `v-popover--${b.value}`],
    "data-test-id": "v-popover",
    "data-size": t.value.size,
    "data-placement": b.value,
    "data-trigger": t.value.trigger,
    "data-state": t.value.disabled ? "disabled" : c.value ? "open" : "closed"
  })), w = g(() => ({
    class: ["v-popover__trigger", { "v-popover__trigger--open": c.value }],
    "data-test-id": "v-popover-trigger",
    "aria-haspopup": "dialog",
    "aria-expanded": c.value,
    "aria-controls": c.value ? n : void 0,
    "aria-disabled": t.value.disabled || void 0
  })), z = g(() => ({
    id: n,
    class: [
      "v-popover__container",
      `v-popover__container--${b.value}`,
      `v-popover__container--${t.value.size}`
    ],
    role: "dialog",
    "aria-modal": "false",
    "aria-label": e.ariaLabel,
    "aria-labelledby": _.value,
    "aria-describedby": $.value,
    tabindex: -1,
    "data-test-id": "v-popover-container",
    "data-placement": b.value,
    style: h.style.value
  })), B = () => {
    u && (clearTimeout(u), u = null);
  }, V = (C, j) => {
    t.value.disabled || (c.value = C, l("update:open", C), l("update:modelValue", C), l("open-change", C), !C && j && (l("close", j), j !== "close" && l("dismiss", j)));
  }, H = () => {
    t.value.disabled || c.value || (f = document.activeElement, V(!0));
  }, I = (C = "close") => {
    c.value && V(!1, C);
  }, E = () => {
    const C = r.value?.querySelector(ol);
    C && (C.setAttribute("aria-haspopup", "dialog"), C.setAttribute("aria-expanded", String(c.value)), c.value ? C.setAttribute("aria-controls", n) : C.removeAttribute("aria-controls"));
  }, W = async () => {
    await Ce();
    const C = s.value;
    if (!C) return;
    (C.querySelector(ol) ?? C).focus();
  }, x = () => {
    const C = f;
    if (f = null, !C || !document.contains(C)) return;
    const j = document.activeElement;
    (!j || j === document.body || s.value?.contains(j)) && C.focus();
  }, S = (C) => {
    if (!c.value) return;
    const j = C.target;
    r.value?.contains(j) || s.value?.contains(j) || I("outside");
  }, M = (C) => {
    !c.value || C.key !== "Escape" || (C.preventDefault(), I("escape"));
  }, O = () => {
    document.addEventListener("pointerdown", S), document.addEventListener("keydown", M);
  }, Y = () => {
    document.removeEventListener("pointerdown", S), document.removeEventListener("keydown", M);
  }, te = () => {
    t.value.disabled || t.value.trigger !== "click" || (c.value ? I("trigger") : H());
  }, Q = () => {
    t.value.disabled || t.value.trigger !== "hover" || (B(), H());
  }, ne = () => {
    t.value.trigger === "hover" && (B(), u = setTimeout(() => I("hover"), 120));
  }, Z = () => {
    t.value.trigger === "hover" && B();
  }, se = () => {
    t.value.trigger === "hover" && (B(), u = setTimeout(() => I("hover"), 120));
  }, me = () => {
    t.value.disabled || t.value.trigger !== "focus" || H();
  }, ge = (C) => {
    if (t.value.trigger !== "focus") return;
    const j = C.relatedTarget;
    s.value?.contains(j) || r.value?.contains(j) || I("focus");
  }, P = () => I("close"), p = (C) => {
    C.key === "Escape" && (C.preventDefault(), I("escape"));
  };
  return ce(c, async (C) => {
    if (E(), C) {
      O(), t.value.trigger === "click" && await W();
      return;
    }
    Y(), x();
  }), De(E), xe(() => {
    B(), Y();
  }), {
    config: t,
    open: c,
    titleId: o,
    triggerRef: r,
    panelRef: s,
    rootAttrs: k,
    triggerAttrs: w,
    panelAttrs: z,
    onTriggerClick: te,
    onTriggerMouseEnter: Q,
    onTriggerMouseLeave: ne,
    onPanelMouseEnter: Z,
    onPanelMouseLeave: se,
    onTriggerFocusIn: me,
    onTriggerFocusOut: ge,
    onCloseClick: P,
    onPanelKeydown: p,
    resolvedSide: b,
    updatePosition: h.update
  };
}
const Hc = ["aria-labelledby", "aria-describedby"], Kc = {
  key: 1,
  class: "v-popover__header",
  "data-test-id": "v-popover-header"
}, Fc = ["id"], Uc = {
  class: "v-popover__content",
  "data-test-id": "v-popover-content"
}, Zc = {
  key: 2,
  class: "v-popover__footer",
  "data-test-id": "v-popover-actions"
}, NC = /* @__PURE__ */ de({
  __name: "VPopover",
  props: {
    open: { type: Boolean, default: void 0 },
    modelValue: { type: Boolean, default: void 0 },
    disabled: { type: Boolean, default: !1 },
    size: { default: "md" },
    placement: { default: "bottom" },
    trigger: { default: "click" },
    closable: { type: Boolean, default: !0 },
    showArrow: { type: Boolean, default: !0 },
    title: {},
    ariaLabel: {},
    ariaLabelledby: {},
    ariaDescribedby: {}
  },
  emits: ["update:open", "update:modelValue", "open-change", "close", "dismiss"],
  setup(e, { emit: l }) {
    const n = Nc(e, l);
    return (o, r) => (d(), v("div", pe(_e(a(n).rootAttrs.value)), [
      y("span", oe({
        ref: a(n).triggerRef
      }, a(n).triggerAttrs.value, {
        onClick: r[0] || (r[0] = //@ts-ignore
        (...s) => a(n).onTriggerClick && a(n).onTriggerClick(...s)),
        onMouseenter: r[1] || (r[1] = //@ts-ignore
        (...s) => a(n).onTriggerMouseEnter && a(n).onTriggerMouseEnter(...s)),
        onMouseleave: r[2] || (r[2] = //@ts-ignore
        (...s) => a(n).onTriggerMouseLeave && a(n).onTriggerMouseLeave(...s)),
        onFocusin: r[3] || (r[3] = //@ts-ignore
        (...s) => a(n).onTriggerFocusIn && a(n).onTriggerFocusIn(...s)),
        onFocusout: r[4] || (r[4] = //@ts-ignore
        (...s) => a(n).onTriggerFocusOut && a(n).onTriggerFocusOut(...s))
      }), [
        F(o.$slots, "trigger", {}, () => [
          L(ae, { variant: "secondary" }, {
            default: N(() => [...r[8] || (r[8] = [
              re("Show popover", -1)
            ])]),
            _: 1
          })
        ])
      ], 16),
      (d(), U(tt, { to: "body" }, [
        L(Ie, {
          name: "v-overlay",
          appear: ""
        }, {
          default: N(() => [
            a(n).open.value ? (d(), v("div", oe({
              key: 0,
              ref: a(n).panelRef
            }, a(n).panelAttrs.value, {
              "aria-labelledby": e.ariaLabelledby ?? (e.title ? a(n).titleId : void 0),
              "aria-describedby": e.ariaDescribedby,
              onMouseenter: r[5] || (r[5] = //@ts-ignore
              (...s) => a(n).onPanelMouseEnter && a(n).onPanelMouseEnter(...s)),
              onMouseleave: r[6] || (r[6] = //@ts-ignore
              (...s) => a(n).onPanelMouseLeave && a(n).onPanelMouseLeave(...s)),
              onKeydown: r[7] || (r[7] = //@ts-ignore
              (...s) => a(n).onPanelKeydown && a(n).onPanelKeydown(...s))
            }), [
              e.showArrow ? (d(), v("span", {
                key: 0,
                class: ve(["v-popover__arrow", `v-popover__arrow--${a(n).resolvedSide.value}`]),
                "data-test-id": "v-popover-arrow",
                "aria-hidden": "true"
              }, null, 2)) : m("", !0),
              e.title || e.closable || o.$slots.header ? (d(), v("header", Kc, [
                F(o.$slots, "header", {}, () => [
                  e.title ? (d(), v("h4", {
                    key: 0,
                    id: a(n).titleId,
                    class: "v-popover__title",
                    "data-test-id": "v-popover-title"
                  }, A(e.title), 9, Fc)) : m("", !0)
                ]),
                e.closable ? (d(), U(ae, {
                  key: 0,
                  variant: "icon",
                  size: "sm",
                  class: "v-popover__close",
                  "data-test-id": "v-popover-close",
                  "aria-label": "Close",
                  onClick: a(n).onCloseClick
                }, {
                  icon: N(() => [...r[9] || (r[9] = [
                    y("svg", {
                      viewBox: "0 0 24 24",
                      "aria-hidden": "true",
                      focusable: "false"
                    }, [
                      y("path", { d: "m7 7 10 10M17 7 7 17" })
                    ], -1)
                  ])]),
                  _: 1
                }, 8, ["onClick"])) : m("", !0)
              ])) : m("", !0),
              y("div", Uc, [
                F(o.$slots, "default")
              ]),
              o.$slots.footer || o.$slots.actions ? (d(), v("footer", Zc, [
                F(o.$slots, "footer"),
                F(o.$slots, "actions")
              ])) : m("", !0)
            ], 16, Hc)) : m("", !0)
          ]),
          _: 3
        })
      ]))
    ], 16));
  }
}), jc = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 17L6 12L11 7M18 17L13 12L18 7"/>'
}, Gc = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 3H18C19.6569 3 21 4.34315 21 6V18C21 19.6569 19.6569 21 18 21H6C4.34315 21 3 19.6569 3 18V6C3 4.34315 4.34315 3 6 3ZM9 3V21"/>'
}, Wc = ["sm", "md", "lg"], qc = ["default", "card", "workspace", "icons", "floating"], at = {
  search: et,
  collapse: jc,
  expand: ot,
  chevronUp: Vt,
  chevronDown: Ze,
  panelLeft: Gc,
  moreHorizontal: qe,
  close: Te
}, Yc = {
  home: Je,
  dashboard: Je,
  chart: it,
  analytics: it,
  folder: Pe,
  projects: Pe,
  team: ct,
  users: ct,
  design: lt,
  overview: lt,
  integrations: It,
  settings: We,
  sparkle: yt,
  sparkles: yt,
  search: et,
  book: Ot,
  message: St,
  chat: St,
  canvas: lt,
  grid: lt,
  workbench: Pe,
  bot: da,
  agent: da,
  radar: Ka,
  signal: Ka,
  user: Yt,
  contact: Na,
  contacts: Na,
  building: Da,
  companies: Da,
  send: Fa,
  campaigns: Fa,
  check: Se,
  tasks: Se,
  inbox: bi,
  file: Ee,
  templates: Ee,
  workflow: gi,
  cpu: Pa,
  ai: Pa,
  play: Pn,
  mail: Lt,
  plug: Ha,
  connectors: Ha,
  database: vi,
  bell: _t,
  notifications: _t,
  billing: ci,
  briefcase: ri,
  alert: Qe,
  exceptions: Qe,
  star: fa,
  calendar: vt,
  shield: ca,
  layers: Ht,
  wallet: Mi,
  trending: ga,
  cloud: ui,
  plus: Oe,
  globe: hi,
  clock: ha,
  archive: oi,
  flag: fi,
  key: yi,
  activity: ii,
  rocket: Ci,
  lock: Rn,
  heart: Dn,
  tag: Si,
  "pie-chart": Ra,
  pie: Ra,
  sliders: Li,
  receipt: $i,
  "chart-line": di,
  "trending-up": ga,
  "dollar-sign": Oa,
  dollar: Oa,
  "help-circle": Ut,
  help: Ut,
  "log-out": Nt,
  logout: Nt,
  "door-open": Nt,
  sun: ba,
  moon: ma
}, Xc = [
  { value: "dashboard", label: "Dashboard", icon: "home", to: "/dashboard" },
  { value: "analytics", label: "Analytics", icon: "analytics", to: "/analytics" },
  { value: "projects", label: "Projects", icon: "projects", to: "/projects" },
  {
    value: "team",
    label: "Team",
    icon: "team",
    defaultOpen: !0,
    children: [
      { value: "overview", label: "Overview", to: "/team/overview" },
      { value: "members", label: "Members", to: "/team/members" },
      { value: "settings", label: "Settings", to: "/team/settings" }
    ]
  },
  { value: "design-system", label: "Design System", icon: "design", to: "/design-system" },
  { value: "integrations", label: "Integrations", icon: "integrations", to: "/integrations" },
  { value: "settings", label: "Settings", icon: "settings", to: "/settings" }
];
function wn(e) {
  if (e)
    return Yc[e.toLowerCase()];
}
function Ri(e, l, t = 0, i) {
  return e.map((n) => {
    const o = n.type === "heading" ? "heading" : n.type === "group" ? "group" : "item", r = o === "group" ? t : t + 1, s = o !== "heading" && n.children?.length ? Ri(n.children, l, r, n.value) : [];
    return {
      value: n.value,
      label: n.label,
      type: o,
      icon: n.icon,
      href: n.href,
      to: n.to,
      badge: n.badge,
      badgeTone: n.badgeTone === "primary" ? "primary" : "default",
      tag: n.tag,
      meta: n.meta,
      shortcut: n.shortcut,
      iconColor: n.iconColor,
      collapsible: o === "group" ? n.collapsible !== !1 : !0,
      defaultOpen: n.defaultOpen,
      disabled: l || !!n.disabled,
      // No primeiro nível o ícone pode ser deduzido do `value` (o trilho recolhido precisa de um).
      // Filho de submenu só ganha ícone quando declara `icon`: deduzir pelo `value` dava ícone a
      // "overview" e "settings" e deixava "members" sem, com os rótulos em colunas diferentes.
      iconData: o === "item" ? wn(t === 0 ? n.icon ?? n.value : n.icon) : void 0,
      hasChildren: o !== "heading" && s.length > 0,
      children: s,
      depth: t,
      parent: i
    };
  });
}
function Qc(e) {
  const l = [], t = (i) => {
    for (const n of i)
      n.children?.length && n.type !== "heading" && ((n.type === "group" ? n.defaultOpen !== !1 : n.defaultOpen === !0) && l.push(n.value), t(n.children));
  };
  return t(e), l;
}
function Jc(e) {
  const l = Wc.includes(e.size) ? e.size : "md", t = qc.includes(e.variant) ? e.variant : "default", i = e.items ?? Xc, n = !!e.disabled, o = Ri(i, n), r = !!(e.collapsed ?? e.modelValue ?? !1), s = e.activeItem ?? "dashboard", c = e.expandedSections ?? Qc(i), u = e.showSearch ?? !0, f = e.brandName ?? "VueUI Nova", h = wn(e.brandIcon ?? "layers") ?? Ht, b = wn(e.actionIcon ?? "plus") ?? Oe, _ = e.searchPlaceholder ?? "Search…", $ = e.searchShortcut ?? "⌘K", k = e.userName ?? "Alex Chen", w = e.userEmail ?? "alex@nova.dev", z = e.userAvatar ?? "AC";
  return {
    size: l,
    variant: t,
    showBrand: e.showBrand ?? !0,
    showFooter: e.showFooter ?? !0,
    items: i,
    resolvedItems: o,
    disabled: n,
    collapsed: r,
    activeItem: s,
    expandedSections: c,
    accordion: e.accordion ?? !0,
    accordionGroups: e.accordionGroups ?? !1,
    filterOnSearch: e.filterOnSearch ?? !0,
    groupChevron: e.groupChevron === "start" ? "start" : "end",
    groupChevronOpen: e.groupChevronOpen === "up" ? "up" : "down",
    chevron: e.chevron === "updown" ? "updown" : "rotate",
    groupDividers: e.groupDividers ?? !1,
    showSearch: u,
    brandName: f,
    brandIconData: h,
    actionIconData: b,
    searchPlaceholder: _,
    searchShortcut: $,
    userName: k,
    userEmail: w,
    userAvatar: z,
    ariaLabel: e.ariaLabel ?? "Sidebar navigation"
  };
}
const Pi = /* @__PURE__ */ Symbol("VSidebarContext"), ev = ["data-test-id"], tv = ["data-test-id"], av = ["data-sidebar-key", "data-test-id", "aria-expanded", "aria-controls", "disabled"], nv = { class: "v-sidebar__group-label" }, lv = {
  key: 0,
  class: "v-sidebar__mark"
}, iv = ["data-test-id"], ov = { class: "v-sidebar__group-header v-sidebar__group-header--static" }, sv = { class: "v-sidebar__group-label" }, rv = {
  key: 0,
  class: "v-sidebar__mark"
}, dv = ["data-test-id"], uv = ["id"], cv = { class: "v-sidebar__sub-inner" }, vv = {
  class: "v-sidebar__sublist v-sidebar__sublist--group",
  role: "list"
}, fv = {
  key: 3,
  class: "v-sidebar__sublist v-sidebar__sublist--group",
  role: "list"
}, gv = ["data-test-id"], hv = ["data-test-id"], mv = {
  key: 0,
  class: "v-sidebar__mark"
}, bv = ["id"], pv = { class: "v-sidebar__sub-inner" }, yv = {
  class: "v-sidebar__sublist",
  role: "list"
}, _v = /* @__PURE__ */ de({
  name: "VSidebarNode",
  __name: "VSidebarNode",
  props: {
    node: {}
  },
  setup(e) {
    const l = e, t = Gt(Pi);
    if (!t) throw new Error("VSidebarNode must be rendered inside VSidebar");
    const i = (b) => b.fn ? b.fn(b.args) : null, n = g(() => t.isSectionExpanded(l.node.value)), o = g(() => t.submenuId(l.node.value)), r = g(() => l.node.hasChildren && n.value && t.labelsVisible.value), s = g(() => t.slots["item-trailing"]), c = g(() => t.slots["group-actions"]), u = g(() => t.isItemActive(l.node.value)), f = g(
      () => t.config.value.chevron === "updown" ? n.value ? at.chevronUp : at.chevronDown : at.expand
    ), h = g(() => !!(l.node.iconData || l.node.iconColor));
    return (b, _) => {
      const $ = xo("VSidebarNode", !0);
      return e.node.type === "heading" ? (d(), v("li", {
        key: 0,
        class: "v-sidebar__heading",
        "data-test-id": `v-sidebar-heading-${e.node.value}`
      }, A(e.node.label), 9, ev)) : e.node.type === "group" && a(t).labelsVisible.value ? (d(), v("li", {
        key: 1,
        class: ve(["v-sidebar__group", {
          "v-sidebar__group--open": n.value || !e.node.collapsible,
          "v-sidebar__group--collapsible": e.node.collapsible
        }]),
        "data-test-id": `v-sidebar-group-${e.node.value}`
      }, [
        e.node.collapsible ? (d(), v("div", {
          key: 0,
          class: ve(["v-sidebar__group-head", { "v-sidebar__group-head--has-actions": !!c.value }])
        }, [
          y("button", {
            type: "button",
            class: "v-sidebar__group-header",
            "data-sidebar-key": e.node.value,
            "data-test-id": `v-sidebar-group-header-${e.node.value}`,
            "aria-expanded": n.value,
            "aria-controls": o.value,
            disabled: e.node.disabled || void 0,
            onClick: _[0] || (_[0] = (k) => a(t).toggleSection(e.node.value)),
            onKeydown: _[1] || (_[1] = (k) => a(t).onItemKeydown(k, e.node))
          }, [
            y("span", nv, [
              (d(!0), v(X, null, le(a(t).labelParts(e.node.label), (k, w) => (d(), v(X, { key: w }, [
                k.match ? (d(), v("mark", lv, A(k.text), 1)) : (d(), v(X, { key: 1 }, [
                  re(A(k.text), 1)
                ], 64))
              ], 64))), 128))
            ]),
            s.value ? (d(), U(i, {
              key: 0,
              fn: s.value,
              args: { item: e.node }
            }, null, 8, ["fn", "args"])) : m("", !0),
            L(a(K), {
              icon: a(at).chevronDown,
              size: "sm",
              class: "v-sidebar__group-chevron",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ], 40, av),
          c.value ? (d(), v("div", {
            key: 0,
            class: "v-sidebar__group-actions",
            "data-test-id": `v-sidebar-group-actions-${e.node.value}`,
            onClick: _[2] || (_[2] = Ne(() => {
            }, ["stop"])),
            onKeydown: _[3] || (_[3] = Ne(() => {
            }, ["stop"]))
          }, [
            L(i, {
              fn: c.value,
              args: { group: e.node }
            }, null, 8, ["fn", "args"])
          ], 40, iv)) : m("", !0)
        ], 2)) : (d(), v("div", {
          key: 1,
          class: ve(["v-sidebar__group-head", { "v-sidebar__group-head--has-actions": !!c.value }])
        }, [
          y("div", ov, [
            y("span", sv, [
              (d(!0), v(X, null, le(a(t).labelParts(e.node.label), (k, w) => (d(), v(X, { key: w }, [
                k.match ? (d(), v("mark", rv, A(k.text), 1)) : (d(), v(X, { key: 1 }, [
                  re(A(k.text), 1)
                ], 64))
              ], 64))), 128))
            ])
          ]),
          c.value ? (d(), v("div", {
            key: 0,
            class: "v-sidebar__group-actions",
            "data-test-id": `v-sidebar-group-actions-${e.node.value}`,
            onClick: _[4] || (_[4] = Ne(() => {
            }, ["stop"])),
            onKeydown: _[5] || (_[5] = Ne(() => {
            }, ["stop"]))
          }, [
            L(i, {
              fn: c.value,
              args: { group: e.node }
            }, null, 8, ["fn", "args"])
          ], 40, dv)) : m("", !0)
        ], 2)),
        e.node.collapsible ? (d(), U(Ie, {
          key: 2,
          name: "v-sidebar-collapse",
          onAfterEnter: a(t).onSectionEntered
        }, {
          default: N(() => [
            n.value ? (d(), v("div", {
              key: 0,
              id: o.value,
              class: "v-sidebar__sub"
            }, [
              y("div", cv, [
                y("ul", vv, [
                  (d(!0), v(X, null, le(e.node.children, (k) => (d(), U($, {
                    key: k.value,
                    node: k
                  }, null, 8, ["node"]))), 128))
                ])
              ])
            ], 8, uv)) : m("", !0)
          ]),
          _: 1
        }, 8, ["onAfterEnter"])) : (d(), v("ul", fv, [
          (d(!0), v(X, null, le(e.node.children, (k) => (d(), U($, {
            key: k.value,
            node: k
          }, null, 8, ["node"]))), 128))
        ]))
      ], 10, tv)) : e.node.type === "group" ? (d(), v(X, { key: 2 }, [
        y("li", {
          class: "v-sidebar__divider",
          role: "separator",
          "data-test-id": `v-sidebar-group-${e.node.value}`
        }, null, 8, gv),
        (d(!0), v(X, null, le(e.node.children, (k) => (d(), U($, {
          key: k.value,
          node: k
        }, null, 8, ["node"]))), 128))
      ], 64)) : (d(), v("li", {
        key: 3,
        class: ve(["v-sidebar__item", {
          "v-sidebar__item--active": u.value,
          "v-sidebar__item--disabled": e.node.disabled,
          "v-sidebar__item--nested-parent": e.node.hasChildren,
          "v-sidebar__item--child": e.node.depth > 0,
          "v-sidebar__item--open": r.value,
          "v-sidebar__item--contains-active": a(t).containsActive(e.node.value),
          "v-sidebar__item--no-icon": !h.value
        }]),
        style: be({ "--v-sidebar-depth": e.node.depth }),
        "data-test-id": e.node.depth > 0 ? `v-sidebar-nested-child-${e.node.value}` : void 0
      }, [
        L(a(Nn), {
          label: e.node.label,
          value: e.node.value,
          icon: e.node.icon,
          href: e.node.href,
          badge: e.node.badge,
          "badge-tone": e.node.badgeTone,
          tag: e.node.tag,
          meta: e.node.meta,
          shortcut: e.node.shortcut,
          "icon-color": e.node.iconColor,
          active: u.value,
          disabled: e.node.disabled,
          collapsed: !a(t).labelsVisible.value,
          size: a(t).config.value.size,
          variant: a(t).itemVariant.value,
          expandable: e.node.hasChildren && a(t).labelsVisible.value,
          expanded: e.node.hasChildren && a(t).labelsVisible.value ? n.value : void 0,
          "aria-controls": o.value,
          title: a(t).labelsVisible.value ? void 0 : e.node.label,
          "data-sidebar-key": e.node.value,
          "data-test-id": a(t).itemTestId(e.node.value),
          onSelect: _[6] || (_[6] = (k) => a(t).selectItem(e.node)),
          onKeydown: _[7] || (_[7] = (k) => a(t).onItemKeydown(k, e.node))
        }, ja({ _: 2 }, [
          a(t).searching.value ? {
            name: "default",
            fn: N(() => [
              (d(!0), v(X, null, le(a(t).labelParts(e.node.label), (k, w) => (d(), v(X, { key: w }, [
                k.match ? (d(), v("mark", mv, A(k.text), 1)) : (d(), v(X, { key: 1 }, [
                  re(A(k.text), 1)
                ], 64))
              ], 64))), 128))
            ]),
            key: "0"
          } : void 0,
          e.node.iconData ? {
            name: "icon",
            fn: N(() => [
              L(a(K), {
                icon: e.node.iconData,
                size: "sm"
              }, null, 8, ["icon"])
            ]),
            key: "1"
          } : void 0,
          a(t).labelsVisible.value && (e.node.hasChildren || s.value) ? {
            name: "trailing",
            fn: N(() => [
              s.value ? (d(), U(i, {
                key: 0,
                fn: s.value,
                args: { item: e.node }
              }, null, 8, ["fn", "args"])) : m("", !0),
              e.node.hasChildren ? (d(), U(a(K), {
                key: 1,
                icon: f.value,
                size: "sm",
                class: ve(["v-sidebar__item-chevron", { "v-sidebar__item-chevron--updown": a(t).config.value.chevron === "updown" }]),
                "aria-hidden": "true",
                "data-test-id": "v-sidebar-nav-item-chevron"
              }, null, 8, ["icon", "class"])) : m("", !0)
            ]),
            key: "2"
          } : void 0
        ]), 1032, ["label", "value", "icon", "href", "badge", "badge-tone", "tag", "meta", "shortcut", "icon-color", "active", "disabled", "collapsed", "size", "variant", "expandable", "expanded", "aria-controls", "title", "data-sidebar-key", "data-test-id"]),
        L(Ie, {
          name: "v-sidebar-collapse",
          onAfterEnter: a(t).onSectionEntered
        }, {
          default: N(() => [
            r.value ? (d(), v("div", {
              key: 0,
              id: o.value,
              class: "v-sidebar__sub"
            }, [
              y("div", pv, [
                y("ul", yv, [
                  (d(!0), v(X, null, le(e.node.children, (k) => (d(), U($, {
                    key: k.value,
                    node: k
                  }, null, 8, ["node"]))), 128))
                ])
              ])
            ], 8, bv)) : m("", !0)
          ]),
          _: 1
        }, 8, ["onAfterEnter"])
      ], 14, hv));
    };
  }
}), kv = ["sm", "md"];
function Oi(e) {
  if (Array.isArray(e)) {
    const t = e.map((i) => i.trim()).filter(Boolean);
    return t.length ? [t] : [];
  }
  if (!e) return [];
  const l = e.trim();
  return l === "+" ? [["+"]] : l.replace(/\s*\+\s*/g, "+").split(/\s+/).map((t) => t.split("+").map((i) => i.trim()).filter(Boolean)).filter((t) => t.length > 0);
}
function wv(e) {
  return Oi(e).flat();
}
function $v(e) {
  return {
    size: kv.includes(e.size) ? e.size : "sm",
    keys: wv(e.keys),
    steps: Oi(e.keys),
    testId: e.dataTestId ?? "v-kbd"
  };
}
const Cv = ["data-size", "data-test-id"], zv = {
  key: 0,
  class: "v-kbd__step-gap",
  "aria-hidden": "true"
}, Iv = {
  key: 0,
  class: "v-kbd__sep",
  "aria-hidden": "true"
}, xv = {
  class: "v-kbd__key",
  "data-test-id": "v-kbd-key"
}, Lv = {
  key: 1,
  class: "v-kbd__key",
  "data-test-id": "v-kbd-key"
}, At = /* @__PURE__ */ de({
  __name: "VKbd",
  props: {
    keys: { default: void 0 },
    size: { default: "sm" },
    dataTestId: { default: void 0 }
  },
  setup(e) {
    const l = e, t = g(() => $v(l));
    return (i, n) => (d(), v("kbd", {
      class: ve(["v-kbd", `v-kbd--${t.value.size}`]),
      "data-size": t.value.size,
      "data-test-id": t.value.testId
    }, [
      t.value.steps.length ? (d(!0), v(X, { key: 0 }, le(t.value.steps, (o, r) => (d(), v(X, {
        key: `step-${r}`
      }, [
        r > 0 ? (d(), v("span", zv)) : m("", !0),
        (d(!0), v(X, null, le(o, (s, c) => (d(), v(X, {
          key: `${r}-${c}-${s}`
        }, [
          c > 0 ? (d(), v("span", Iv, "+")) : m("", !0),
          y("kbd", xv, A(s), 1)
        ], 64))), 128))
      ], 64))), 128)) : (d(), v("kbd", Lv, [
        F(i.$slots, "default")
      ]))
    ], 10, Cv));
  }
});
function Ni(e, l) {
  Ce(() => {
    if (!l) return;
    const t = document.getElementById(l);
    t && e.value?.contains(t) && typeof t.scrollIntoView == "function" && t.scrollIntoView({ block: "nearest" });
  });
}
function Sv(e) {
  Ce(() => {
    const l = e.value?.querySelector('[aria-selected="true"]');
    l && typeof l.scrollIntoView == "function" && l.scrollIntoView({ block: "nearest" });
  });
}
const Av = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5L10.5571 10.6204C10.7899 10.8199 10.7899 11.1801 10.5571 11.3796L4 17M20 19H13"/>'
}, Mv = et, Vv = Av, Tv = Te, Ev = ["sm", "md", "lg"], Bv = ["standard", "shortcut", "command"];
function Dv(e) {
  const l = Ev.includes(e.size) ? e.size : "md", t = Bv.includes(e.variant) ? e.variant : e.shortcut ? "shortcut" : "standard", i = !!e.disabled, n = !!e.loading, o = e.clearable !== !1, r = t === "shortcut" || t === "command" || !!e.shortcut;
  return {
    size: l,
    variant: t,
    disabled: i,
    loading: n,
    clearable: o,
    showShortcut: r,
    leadingIcon: t === "command" ? Vv : Mv,
    clearIcon: Tv,
    shortcutKeys: e.shortcutKeys ?? "⌘K",
    suggestions: e.suggestions ?? []
  };
}
function Rv(e, l) {
  const t = g(() => Dv(e)), i = T(null), n = T(null), o = T(null), r = T(!1), s = T(!1), c = T(0), u = Me(), f = g(() => e.id ?? `v-searchfield-${u}`), h = g(() => `${f.value}-listbox`), b = g(() => !!(e.modelValue && e.modelValue.length > 0)), _ = g(() => {
    const ge = (e.modelValue ?? "").trim().toLowerCase();
    return ge ? t.value.suggestions.filter((P) => `${P.label} ${P.value} ${P.category ?? ""}`.toLowerCase().includes(ge)) : t.value.suggestions;
  }), $ = g(
    () => s.value && !t.value.disabled && !t.value.loading && _.value.length > 0
  ), { placement: k, style: w } = wt(n, o, $, {
    matchTriggerWidth: !0,
    side: "bottom",
    align: "start"
  }), z = g(
    () => t.value.clearable && b.value && !t.value.disabled && !t.value.loading
  ), B = g(() => t.value.disabled ? "disabled" : t.value.loading ? "loading" : $.value ? "suggestions-open" : b.value ? "filled" : r.value ? "focus" : "default"), V = g(() => e.clearLabel ?? "Clear search"), H = g(() => !$.value || _.value.length === 0 ? void 0 : _.value[c.value] ? `${f.value}-option-${c.value}` : void 0), I = g(() => ({
    class: [
      "v-searchfield",
      `v-searchfield--${t.value.size}`,
      `v-searchfield--${t.value.variant}`,
      {
        "v-searchfield--disabled": t.value.disabled,
        "v-searchfield--focused": r.value,
        "v-searchfield--has-value": b.value,
        "v-searchfield--loading": t.value.loading,
        "v-searchfield--panel-open": $.value
      }
    ],
    "data-test-id": "v-searchfield",
    "data-variant": t.value.variant,
    "data-size": t.value.size,
    "data-state": B.value
  })), E = g(() => ({
    class: "v-searchfield__control"
  })), W = g(() => ({
    id: f.value,
    class: "v-searchfield__input",
    "data-test-id": e.inputTestId ?? "v-searchfield-input",
    type: "search",
    role: "combobox",
    name: e.name,
    value: e.modelValue ?? "",
    placeholder: e.placeholder,
    disabled: t.value.disabled || void 0,
    autocomplete: e.autocomplete ?? "off",
    "aria-label": e.ariaLabel ?? e.label ?? void 0,
    "aria-expanded": !!$.value,
    "aria-controls": $.value ? h.value : void 0,
    "aria-activedescendant": H.value,
    "aria-autocomplete": "list"
  })), x = () => {
    if (_.value.length === 0) {
      c.value = 0;
      return;
    }
    c.value >= _.value.length && (c.value = _.value.length - 1), c.value < 0 && (c.value = 0);
  }, S = () => {
    t.value.disabled || t.value.loading || (s.value = !0, x());
  }, M = () => {
    s.value = !1, c.value = 0;
  }, O = (ge) => {
    const P = ge.target;
    l("update:modelValue", P.value), S();
  }, Y = (ge) => {
    r.value = !0, S(), l("focus", ge);
  }, te = (ge) => {
    const P = ge.relatedTarget;
    P && o.value?.contains(P) || (r.value = !1, M(), l("blur", ge));
  }, Q = () => {
    z.value && (l("update:modelValue", ""), l("clear"), Ce(() => i.value?.focus()));
  }, ne = (ge, P) => {
    l("update:modelValue", ge.value), l("select", ge), c.value = P, M(), Ce(() => i.value?.focus());
  }, Z = (ge) => {
    if (ge.key === "Escape") {
      $.value && (ge.preventDefault(), M());
      return;
    }
    if (ge.key === "Enter") {
      if ($.value && _.value[c.value]) {
        ge.preventDefault(), ne(_.value[c.value], c.value);
        return;
      }
      l("search", e.modelValue ?? "");
      return;
    }
    !$.value || _.value.length === 0 || (ge.key === "ArrowDown" ? (ge.preventDefault(), c.value = (c.value + 1) % _.value.length, se()) : ge.key === "ArrowUp" && (ge.preventDefault(), c.value = (c.value - 1 + _.value.length) % _.value.length, se()));
  }, se = () => {
    Ni(o, H.value);
  }, me = () => {
    t.value.disabled || (l("shortcut"), Ce(() => i.value?.focus()));
  };
  return ce(_, () => {
    x();
  }), {
    config: t,
    inputRef: i,
    controlRef: n,
    panelRef: o,
    rootAttrs: I,
    controlAttrs: E,
    inputAttrs: W,
    inputId: f,
    listboxId: h,
    filteredSuggestions: _,
    showPanel: $,
    showClear: z,
    clearAriaLabel: V,
    selectedIndex: c,
    placement: k,
    overlayStyle: w,
    onInput: O,
    onFocus: Y,
    onBlur: te,
    clear: Q,
    onInputKeydown: Z,
    selectSuggestion: ne,
    onShortcutClick: me
  };
}
const Pv = ["for"], Ov = { class: "v-searchfield__control-shell" }, Nv = {
  key: 0,
  class: "v-searchfield__icon",
  "data-test-id": "v-searchfield-icon",
  "aria-hidden": "true"
}, Hv = {
  key: 1,
  class: "v-searchfield__loading",
  "data-test-id": "v-searchfield-loading",
  "aria-hidden": "true"
}, Kv = {
  class: "v-searchfield__trailing",
  "data-test-id": "v-searchfield-trailing"
}, Fv = ["id", "data-placement"], Uv = ["id", "aria-selected", "data-active", "data-test-id", "onClick", "onMouseenter"], Zv = {
  key: 0,
  class: "v-searchfield__option-icon",
  "aria-hidden": "true"
}, jv = { class: "v-searchfield__option-label" }, Gv = {
  key: 1,
  class: "v-searchfield__option-category"
}, Qt = /* @__PURE__ */ de({
  __name: "VSearchField",
  props: {
    modelValue: { default: "" },
    label: {},
    placeholder: {},
    disabled: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    size: { default: "md" },
    variant: {},
    shortcut: { type: Boolean, default: !1 },
    shortcutKeys: {},
    clearable: { type: Boolean, default: !0 },
    clearLabel: {},
    suggestions: { default: () => [] },
    name: {},
    id: {},
    autocomplete: {},
    ariaLabel: {},
    inputTestId: {},
    clearTestId: {},
    shortcutTestId: {},
    extraInputAttrs: {}
  },
  emits: ["update:modelValue", "clear", "search", "select", "focus", "blur", "shortcut"],
  setup(e, { expose: l, emit: t }) {
    const i = e, n = t, {
      config: o,
      inputRef: r,
      controlRef: s,
      panelRef: c,
      rootAttrs: u,
      controlAttrs: f,
      inputAttrs: h,
      listboxId: b,
      filteredSuggestions: _,
      showPanel: $,
      showClear: k,
      clearAriaLabel: w,
      selectedIndex: z,
      placement: B,
      overlayStyle: V,
      onInput: H,
      onFocus: I,
      onBlur: E,
      clear: W,
      onInputKeydown: x,
      selectSuggestion: S,
      onShortcutClick: M
    } = Rv(i, n), O = g(() => {
      const Y = i.extraInputAttrs ?? {};
      return { ...h.value, ...Y, class: [h.value.class, Y.class] };
    });
    return l({ inputEl: r }), (Y, te) => (d(), v("div", pe(_e(a(u))), [
      i.label ? (d(), v("label", {
        key: 0,
        class: "v-searchfield__label",
        for: a(h).id,
        "data-test-id": "v-searchfield-label"
      }, A(i.label), 9, Pv)) : m("", !0),
      y("div", Ov, [
        y("div", oe({
          ref_key: "controlRef",
          ref: s
        }, a(f)), [
          a(o).loading ? (d(), v("span", Hv, [
            L(a(Le), {
              variant: "inline",
              size: "sm",
              label: "",
              "aria-label": "Searching"
            })
          ])) : (d(), v("span", Nv, [
            F(Y.$slots, "icon", {}, () => [
              L(a(K), {
                icon: a(o).leadingIcon,
                size: "sm"
              }, null, 8, ["icon"])
            ])
          ])),
          y("input", oe({
            ref_key: "inputRef",
            ref: r
          }, O.value, {
            onInput: te[0] || (te[0] = //@ts-ignore
            (...Q) => a(H) && a(H)(...Q)),
            onFocus: te[1] || (te[1] = //@ts-ignore
            (...Q) => a(I) && a(I)(...Q)),
            onBlur: te[2] || (te[2] = //@ts-ignore
            (...Q) => a(E) && a(E)(...Q)),
            onKeydown: te[3] || (te[3] = //@ts-ignore
            (...Q) => a(x) && a(x)(...Q))
          }), null, 16),
          y("div", Kv, [
            a(k) ? (d(), U(a(ae), {
              key: 0,
              class: "v-searchfield__clear",
              variant: "ghost",
              size: "sm",
              "aria-label": a(w),
              "data-test-id": i.clearTestId ?? "v-searchfield-clear",
              motion: a(Re),
              onClick: a(W)
            }, {
              default: N(() => [
                L(a(K), {
                  icon: a(o).clearIcon,
                  size: "sm"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["aria-label", "data-test-id", "motion", "onClick"])) : m("", !0),
            a(o).showShortcut ? (d(), U(a(At), {
              key: 1,
              class: "v-searchfield__shortcut",
              "data-test-id": i.shortcutTestId ?? "v-searchfield-shortcut",
              "aria-hidden": "true",
              keys: a(o).shortcutKeys,
              size: "sm",
              onClick: a(M)
            }, null, 8, ["data-test-id", "keys", "onClick"])) : m("", !0)
          ])
        ], 16),
        (d(), U(tt, { to: "body" }, [
          L(Ie, { name: "v-overlay" }, {
            default: N(() => [
              a($) ? (d(), v("div", {
                key: 0,
                id: a(b),
                ref_key: "panelRef",
                ref: c,
                class: ve(["v-searchfield__panel", `v-searchfield__panel--${a(o).size}`]),
                style: be(a(V)),
                "data-placement": a(B),
                "data-test-id": "v-searchfield-panel",
                role: "listbox",
                onMousedown: te[4] || (te[4] = Ne(() => {
                }, ["prevent"]))
              }, [
                (d(!0), v(X, null, le(a(_), (Q, ne) => (d(), v("div", {
                  id: `${a(h).id}-option-${ne}`,
                  key: `${Q.value}-${ne}`,
                  class: "v-searchfield__option",
                  role: "option",
                  tabindex: "-1",
                  "aria-selected": a(z) === ne,
                  "data-active": a(z) === ne ? "true" : void 0,
                  "data-test-id": `v-searchfield-option-${ne}`,
                  onClick: (Z) => a(S)(Q, ne),
                  onMouseenter: (Z) => z.value = ne
                }, [
                  Q.icon ? (d(), v("span", Zv, [
                    typeof Q.icon != "string" ? (d(), U(a(K), {
                      key: 0,
                      icon: Q.icon,
                      size: "sm"
                    }, null, 8, ["icon"])) : m("", !0)
                  ])) : m("", !0),
                  y("span", jv, A(Q.label), 1),
                  Q.category ? (d(), v("span", Gv, A(Q.category), 1)) : m("", !0)
                ], 40, Uv))), 128))
              ], 46, Fv)) : m("", !0)
            ]),
            _: 1
          })
        ]))
      ])
    ], 16));
  }
}), ta = 28;
function Wv(e, l) {
  const t = Me(), i = g(() => Jc(e)), n = T(i.value.collapsed), o = T(!!e.locked), r = T(i.value.activeItem), s = T([...i.value.expandedSections]), c = T(""), u = T(null), f = T(!0), h = T(!0), b = T(!1);
  let _, $;
  function k() {
    const ee = u.value;
    ee && (f.value = ee.scrollTop <= 1, h.value = ee.scrollHeight - ee.clientHeight - ee.scrollTop <= 1);
  }
  function w() {
    k(), b.value = !0, clearTimeout(_), _ = setTimeout(() => {
      b.value = !1;
    }, 700);
  }
  ce(u, (ee) => {
    $?.disconnect(), $ = void 0, ee && (k(), !(typeof ResizeObserver > "u") && ($ = new ResizeObserver(k), $.observe(ee), ee.firstElementChild && $.observe(ee.firstElementChild)));
  }), xe(() => {
    $?.disconnect(), clearTimeout(_);
  });
  const z = g(() => ({
    "data-scroll-top": f.value ? "true" : "false",
    "data-scroll-bottom": h.value ? "true" : "false",
    "data-scrolling": b.value ? "true" : "false"
  }));
  function B(ee, ye, we = !0) {
    const $e = u.value;
    if (!$e || !ee) return;
    const ke = $e.getBoundingClientRect(), Ve = ee.getBoundingClientRect(), Be = ye ? ye.getBoundingClientRect().top : Ve.top;
    let Ge = Ve.bottom;
    const $t = ke.height - ta * 2;
    $t > 0 && Ge - Be > $t && (Ge = Be + $t);
    let pa = 0;
    if (Be < ke.top + ta ? pa = Be - (ke.top + ta) : Ge > ke.bottom - ta && (pa = Ge - (ke.bottom - ta)), Math.abs(pa) < 1) return;
    const qn = Math.max(0, $e.scrollTop + pa);
    typeof $e.scrollTo == "function" ? $e.scrollTo({ top: qn, behavior: we && !Vn() ? "smooth" : "auto" }) : $e.scrollTop = qn;
  }
  function V(ee) {
    const ye = u.value?.querySelector('[data-active="true"]');
    B(ye, null, ee);
  }
  function H(ee) {
    B(ee, ee.previousElementSibling);
  }
  ce(
    () => [e.collapsed, e.modelValue],
    ([ee, ye]) => {
      const we = ee ?? ye;
      we !== void 0 && (n.value = !!we);
    }
  ), ce(
    () => e.locked,
    (ee) => {
      ee !== void 0 && (o.value = !!ee);
    }
  ), ce(
    () => e.activeItem,
    (ee) => {
      ee !== void 0 && (r.value = ee);
    }
  ), ce(
    () => e.expandedSections,
    (ee) => {
      ee !== void 0 && (s.value = [...ee]);
    },
    { deep: !0 }
  );
  const I = g(() => o.value), E = g(() => I.value ? !1 : n.value), W = g(() => i.value.variant !== "icons" && !E.value), x = g(
    () => e.activeItem === void 0 ? r.value : i.value.activeItem
  ), S = g(() => s.value), M = g(() => {
    const ee = e.width;
    if (!(ee == null || ee === ""))
      return { "--v-sidebar-width": typeof ee == "number" ? `${ee}px` : ee };
  }), O = g(() => ({
    class: [
      "v-sidebar",
      `v-sidebar--${i.value.size}`,
      `v-sidebar--${i.value.variant}`,
      {
        "v-sidebar--collapsed": E.value,
        "v-sidebar--locked": I.value,
        "v-sidebar--disabled": i.value.disabled,
        "v-sidebar--has-width": M.value !== void 0,
        "v-sidebar--group-dividers": i.value.groupDividers,
        "v-sidebar--chevron-start": i.value.groupChevron === "start",
        "v-sidebar--group-open-up": i.value.groupChevronOpen === "up",
        "v-sidebar--chevron-updown": i.value.chevron === "updown"
      }
    ],
    style: M.value,
    "aria-label": i.value.ariaLabel,
    "aria-disabled": i.value.disabled || void 0,
    "data-test-id": "v-sidebar",
    "data-variant": i.value.variant,
    "data-size": i.value.size,
    "data-collapsed": E.value ? "true" : "false",
    "data-locked": I.value ? "true" : "false"
  }));
  function Y(ee) {
    i.value.disabled || I.value || (n.value = ee, l("update:collapsed", ee), l("update:modelValue", ee));
  }
  function te() {
    i.value.disabled || I.value || Y(!E.value);
  }
  function Q() {
    if (i.value.disabled) return;
    const ee = !I.value;
    ee && E.value && (n.value = !1, l("update:collapsed", !1), l("update:modelValue", !1)), o.value = ee, l("update:locked", ee);
  }
  const ne = g(() => i.value.variant === "card" ? "soft" : i.value.variant === "workspace" ? "raised" : "default"), Z = g(() => {
    const ee = /* @__PURE__ */ new Map(), ye = (we) => {
      for (const $e of we)
        ee.set($e.value, $e), $e.children.length && ye($e.children);
    };
    return ye(i.value.resolvedItems), ee;
  });
  function se(ee) {
    const ye = ee.parent ? Z.value.get(ee.parent) : void 0;
    return ye ? ye.children : i.value.resolvedItems;
  }
  function me(ee, ye = []) {
    for (const we of ee.children)
      ye.push(we.value), me(we, ye);
    return ye;
  }
  function ge(ee) {
    const ye = [];
    let we = Z.value.get(ee);
    for (; we?.parent; )
      ye.push(we.parent), we = Z.value.get(we.parent);
    return ye;
  }
  const P = g(() => new Set(ge(x.value)));
  function p(ee) {
    return x.value === ee;
  }
  function C(ee) {
    return P.value.has(ee);
  }
  const j = g(() => c.value.trim().toLowerCase()), ie = g(() => i.value.filterOnSearch && j.value.length > 0), ue = g(() => {
    const ee = /* @__PURE__ */ new Set();
    if (!ie.value) return { tree: i.value.resolvedItems, forced: ee };
    const ye = j.value, we = ($e) => {
      const ke = [];
      let Ve = null;
      for (const Be of $e) {
        if (Be.type === "heading") {
          Ve = Be;
          continue;
        }
        const Ge = Be.label.toLowerCase().includes(ye);
        if (Ge && Be.children.length) {
          Ve && (ke.push(Ve), Ve = null), ee.add(Be.value), ke.push(Be);
          continue;
        }
        const $t = Be.children.length ? we(Be.children) : [];
        !Ge && !$t.length || (Ve && (ke.push(Ve), Ve = null), $t.length ? (ee.add(Be.value), ke.push({ ...Be, children: $t, hasChildren: !0 })) : ke.push(Be));
      }
      return ke;
    };
    return { tree: we(i.value.resolvedItems), forced: ee };
  }), J = g(() => ue.value.tree), R = g(() => ie.value && J.value.length === 0);
  function q(ee) {
    const ye = j.value;
    if (!ie.value || !ye) return [{ text: ee, match: !1 }];
    const we = ee.toLowerCase(), $e = [];
    let ke = 0, Ve = we.indexOf(ye, ke);
    if (Ve < 0) return [{ text: ee, match: !1 }];
    for (; Ve >= 0; )
      Ve > ke && $e.push({ text: ee.slice(ke, Ve), match: !1 }), $e.push({ text: ee.slice(Ve, Ve + ye.length), match: !0 }), ke = Ve + ye.length, Ve = we.indexOf(ye, ke);
    return ke < ee.length && $e.push({ text: ee.slice(ke), match: !1 }), $e;
  }
  function D(ee) {
    return ie.value && ue.value.forced.has(ee) || S.value.includes(ee);
  }
  function G(ee, ye) {
    s.value = ee, l("update:expandedSections", ee);
    for (const [we, $e] of ye) l("section-toggle", we, $e);
  }
  function fe(ee) {
    return ee.type === "group" ? i.value.accordionGroups : i.value.accordion;
  }
  function he(ee, ye, we, $e = !0) {
    let ke = ye.includes(ee.value) ? [...ye] : [...ye, ee.value];
    if (ye.includes(ee.value) || we.push([ee.value, !0]), $e && fe(ee))
      for (const Ve of se(ee)) {
        if (Ve.value === ee.value || Ve.type !== ee.type || !Ve.children.length) continue;
        const Be = /* @__PURE__ */ new Set([Ve.value, ...me(Ve)]);
        for (const Ge of ke)
          Be.has(Ge) && we.push([Ge, !1]);
        ke = ke.filter((Ge) => !Be.has(Ge));
      }
    return ke;
  }
  function ze(ee) {
    const ye = Z.value.get(ee);
    if (!ye || i.value.disabled || S.value.includes(ee)) return;
    const we = [];
    G(he(ye, S.value, we), we);
  }
  function Ae(ee) {
    if (i.value.disabled) return;
    const ye = Z.value.get(ee), we = S.value.includes(ee);
    if (!ye) {
      const $e = we ? S.value.filter((ke) => ke !== ee) : [...S.value, ee];
      G($e, [[ee, !we]]);
      return;
    }
    if (we)
      G(S.value.filter(($e) => $e !== ee), [[ee, !1]]);
    else {
      const $e = [];
      G(he(ye, S.value, $e), $e);
    }
  }
  function Ke(ee, ye) {
    const we = ge(ee).reverse();
    let $e = S.value;
    const ke = [];
    for (const Ve of we) {
      const Be = Z.value.get(Ve);
      Be && !$e.includes(Ve) && ($e = he(Be, $e, ke, ye));
    }
    return ke.length ? (G($e, ke), !0) : !1;
  }
  function ea(ee) {
    if (!(i.value.disabled || ee.disabled || ee.type === "heading")) {
      if (ee.hasChildren) {
        E.value ? (Y(!1), ze(ee.value)) : Ae(ee.value);
        return;
      }
      r.value = ee.value, l("update:activeItem", ee.value), l("select", ee.value);
    }
  }
  function nn(ee) {
    c.value = ee, l("search", ee);
  }
  function yo(ee) {
    nn(ee.target.value);
  }
  function _o() {
    nn("");
  }
  const ko = g(() => {
    const ee = [], ye = (we, $e) => {
      for (const ke of we)
        if (!(ke.type === "heading" || ke.disabled)) {
          if (ke.type === "group") {
            if (!W.value) {
              ye(ke.children, $e);
              continue;
            }
            ke.collapsible && ee.push({ value: ke.value, node: ke, parent: $e }), (!ke.collapsible || D(ke.value)) && ye(ke.children, ke.collapsible ? ke.value : $e);
            continue;
          }
          ee.push({ value: ke.value, node: ke, parent: $e }), ke.hasChildren && W.value && D(ke.value) && ye(ke.children, ke.value);
        }
    };
    return ye(J.value, null), ee;
  });
  function Tt(ee) {
    Ce(() => {
      const ye = ee.replace(/"/g, '\\"'), we = u.value?.querySelector(`[data-sidebar-key="${ye}"]`);
      we?.focus(), B(we, null);
    });
  }
  function wo(ee, ye) {
    const we = ko.value, $e = we.findIndex((Ge) => Ge.value === ye.value);
    if ($e < 0) return;
    const ke = we[$e], Ve = ye.hasChildren && W.value, Be = Ve && D(ye.value);
    switch (ee.key) {
      case "ArrowDown":
        ee.preventDefault(), Tt(we[($e + 1) % we.length].value);
        break;
      case "ArrowUp":
        ee.preventDefault(), Tt(we[($e - 1 + we.length) % we.length].value);
        break;
      case "Home":
        ee.preventDefault(), Tt(we[0].value);
        break;
      case "End":
        ee.preventDefault(), Tt(we[we.length - 1].value);
        break;
      case "ArrowRight":
        if (!Ve) return;
        ee.preventDefault(), Be ? we[$e + 1]?.parent === ye.value && Tt(we[$e + 1].value) : Ae(ye.value);
        break;
      case "ArrowLeft":
        Be ? (ee.preventDefault(), Ae(ye.value)) : ke.parent && (ee.preventDefault(), Tt(ke.parent));
        break;
    }
  }
  De(() => {
    Ke(x.value, !1), Ce(() => {
      k(), V(!1);
    });
  }), ce(x, (ee) => {
    const ye = Ke(ee, i.value.accordion);
    Ce(() => {
      ye || V(!0);
    });
  });
  function $o(ee) {
    return `v-sidebar-nav-item-${ee}`;
  }
  function Co(ee) {
    return `${t}-sub-${ee.replace(/[^\w-]/g, "_")}`;
  }
  return {
    config: i,
    collapsed: E,
    locked: I,
    labelsVisible: W,
    activeItem: x,
    expandedSections: S,
    searchQuery: c,
    searching: ie,
    visibleItems: J,
    showEmpty: R,
    labelParts: q,
    navRef: u,
    navAttrs: z,
    rootAttrs: O,
    setCollapsed: Y,
    toggleCollapsed: te,
    toggleLocked: Q,
    itemVariant: ne,
    isItemActive: p,
    containsActive: C,
    isSectionExpanded: D,
    selectItem: ea,
    toggleSection: Ae,
    openSection: ze,
    onSearchInput: yo,
    onSearchChange: nn,
    clearSearch: _o,
    onItemKeydown: wo,
    onNavScroll: w,
    onSectionEntered: H,
    itemTestId: $o,
    submenuId: Co
  };
}
const qv = ["data-expanding"], Yv = {
  key: 0,
  class: "v-sidebar__header-slot",
  "data-test-id": "v-sidebar-header"
}, Xv = {
  key: 1,
  class: "v-sidebar__brand-mark",
  "aria-hidden": "true"
}, Qv = {
  key: 3,
  class: "v-sidebar__identity",
  "data-test-id": "v-sidebar-identity"
}, Jv = {
  class: "v-sidebar__heading-label",
  "data-test-id": "v-sidebar-heading"
}, ef = {
  key: 0,
  class: "v-sidebar__position",
  "data-test-id": "v-sidebar-position"
}, tf = {
  key: 4,
  class: "v-sidebar__brand-name"
}, af = {
  key: 5,
  class: "v-sidebar__brand-actions"
}, nf = {
  key: 2,
  class: "v-sidebar__action",
  "data-test-id": "v-sidebar-action"
}, lf = { class: "v-sidebar__action-label" }, of = {
  key: 0,
  class: "v-sidebar__action-shortcut"
}, sf = {
  key: 4,
  class: "v-sidebar__before-nav",
  "data-test-id": "v-sidebar-before-nav"
}, rf = {
  class: "v-sidebar__list",
  role: "list"
}, df = {
  key: 0,
  class: "v-sidebar__empty",
  role: "status",
  "data-test-id": "v-sidebar-empty"
}, uf = {
  key: 5,
  class: "v-sidebar__after-nav",
  "data-test-id": "v-sidebar-after-nav"
}, cf = {
  key: 7,
  class: "v-sidebar__user",
  "data-test-id": "v-sidebar-user-area"
}, vf = { class: "v-sidebar__user-default" }, ff = {
  class: "v-sidebar__user-avatar",
  "data-test-id": "v-sidebar-user-avatar",
  "aria-hidden": "true"
}, gf = {
  key: 0,
  class: "v-sidebar__user-meta"
}, hf = { class: "v-sidebar__user-name" }, mf = { class: "v-sidebar__user-email" }, HC = /* @__PURE__ */ de({
  __name: "VSidebar",
  props: {
    collapsed: { type: Boolean, default: void 0 },
    modelValue: { type: Boolean, default: void 0 },
    items: {},
    activeItem: {},
    expandedSections: {},
    accordion: { type: Boolean, default: !0 },
    accordionGroups: { type: Boolean, default: !1 },
    filterOnSearch: { type: Boolean, default: !0 },
    brandName: { default: "VueUI Nova" },
    brandIcon: {},
    searchPlaceholder: { default: "Search…" },
    showSearch: { type: Boolean, default: !0 },
    searchShortcut: { default: "⌘K" },
    actionLabel: {},
    actionIcon: {},
    actionShortcut: {},
    userName: { default: "Alex Chen" },
    userEmail: { default: "alex@nova.dev" },
    userAvatar: { default: "AC" },
    heading: { default: "" },
    position: { default: "" },
    locked: { type: Boolean, default: !1 },
    size: { default: "md" },
    width: {},
    groupChevron: { default: "end" },
    groupChevronOpen: { default: "down" },
    chevron: { default: "rotate" },
    groupDividers: { type: Boolean, default: !1 },
    variant: { default: "default" },
    showBrand: { type: Boolean, default: !0 },
    showFooter: { type: Boolean, default: !0 },
    showCollapseToggle: { type: Boolean, default: !0 },
    disabled: { type: Boolean, default: !1 },
    ariaLabel: {}
  },
  emits: ["update:collapsed", "update:modelValue", "update:locked", "update:activeItem", "update:expandedSections", "select", "section-toggle", "search", "action"],
  setup(e, { emit: l }) {
    const t = e, i = l, n = Wv(t, (f, ...h) => {
      i(f, ...h);
    }), o = Ue(), r = T(!1), s = T(!1);
    ce(n.collapsed, (f, h) => {
      h && !f && t.variant === "icons" && (r.value = !0), s.value = h && !f && t.variant !== "icons" && t.variant !== "floating";
    });
    function c(f) {
      f.animationName === "v-sidebar-reveal" && (s.value = !1);
    }
    const u = n.navRef;
    return jt(Pi, { ...n, slots: o }), (f, h) => (d(), v("aside", oe(a(n).rootAttrs.value, {
      "data-expanding": s.value ? "true" : void 0,
      onAnimationend: c
    }), [
      f.$slots.header ? (d(), v("header", Yv, [
        F(f.$slots, "header", {
          collapsed: a(n).collapsed.value,
          toggle: a(n).toggleCollapsed
        })
      ])) : e.showBrand ? (d(), v("header", {
        key: 1,
        class: "v-sidebar__brand",
        "data-test-id": "v-sidebar-brand",
        onClick: h[3] || (h[3] = (b) => e.variant === "floating" && a(n).collapsed.value ? a(n).toggleCollapsed() : void 0)
      }, [
        e.variant === "floating" && a(n).collapsed.value ? (d(), U(ae, {
          key: 0,
          variant: "ghost",
          size: "sm",
          class: "v-sidebar__brand-expand",
          "data-test-id": "v-sidebar-brand-expand",
          "aria-label": "Expand sidebar",
          disabled: a(n).config.value.disabled || void 0,
          onClick: h[0] || (h[0] = Ne((b) => a(n).toggleCollapsed(), ["stop"]))
        }, {
          icon: N(() => [
            L(a(K), {
              icon: a(n).config.value.brandIconData,
              size: "sm",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          _: 1
        }, 8, ["disabled"])) : e.variant === "floating" ? (d(), v("span", Xv, [
          L(a(K), {
            icon: a(n).config.value.brandIconData,
            size: "sm"
          }, null, 8, ["icon"])
        ])) : (d(), U(a(K), {
          key: 2,
          icon: a(n).config.value.brandIconData,
          size: "sm",
          class: "v-sidebar__brand-icon"
        }, null, 8, ["icon"])),
        e.variant === "floating" || e.heading || e.position ? (d(), v("span", Qv, [
          y("span", Jv, A(e.heading || e.brandName), 1),
          e.position ? (d(), v("span", ef, A(e.position), 1)) : m("", !0)
        ])) : a(n).labelsVisible.value ? (d(), v("span", tf, A(e.brandName), 1)) : m("", !0),
        e.variant === "floating" || e.showCollapseToggle && e.variant !== "icons" && !a(n).collapsed.value ? (d(), v("span", af, [
          e.variant === "floating" ? (d(), U(ae, {
            key: 0,
            variant: "ghost",
            size: "sm",
            class: "v-sidebar__lock",
            "data-test-id": "v-sidebar-lock",
            "aria-pressed": a(n).locked.value,
            "aria-label": a(n).locked.value ? "Desafixar sidebar" : "Bloquear sidebar",
            disabled: a(n).config.value.disabled || void 0,
            onClick: h[1] || (h[1] = Ne((b) => a(n).toggleLocked(), ["stop"]))
          }, {
            icon: N(() => [
              L(a(K), {
                icon: a(at).panelLeft,
                size: "sm",
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ]),
            _: 1
          }, 8, ["aria-pressed", "aria-label", "disabled"])) : m("", !0),
          e.showCollapseToggle || e.variant === "floating" ? (d(), U(ae, {
            key: 1,
            variant: "ghost",
            size: "sm",
            class: "v-sidebar__collapse-toggle v-sidebar__collapse-toggle--inline",
            "data-test-id": "v-sidebar-collapse-toggle",
            "aria-label": a(n).collapsed.value ? "Expand sidebar" : "Collapse sidebar",
            "aria-expanded": !a(n).collapsed.value,
            disabled: a(n).config.value.disabled || void 0,
            onClick: h[2] || (h[2] = Ne((b) => a(n).toggleCollapsed(), ["stop"]))
          }, {
            icon: N(() => [
              L(a(K), {
                icon: e.variant === "floating" ? a(n).collapsed.value ? a(at).chevronDown : a(at).chevronUp : a(at).collapse,
                size: "sm",
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ]),
            _: 1
          }, 8, ["aria-label", "aria-expanded", "disabled"])) : m("", !0)
        ])) : m("", !0)
      ])) : m("", !0),
      e.actionLabel ? (d(), v("div", nf, [
        L(ae, {
          variant: "primary",
          size: "sm",
          class: ve(["v-sidebar__action-button", { "v-sidebar__action-button--rail": !a(n).labelsVisible.value }]),
          "data-test-id": "v-sidebar-action-button",
          "aria-label": a(n).labelsVisible.value ? void 0 : e.actionLabel,
          title: a(n).labelsVisible.value ? void 0 : e.actionLabel,
          disabled: a(n).config.value.disabled || void 0,
          onClick: h[4] || (h[4] = (b) => i("action"))
        }, ja({
          icon: N(() => [
            L(a(K), {
              icon: a(n).config.value.actionIconData,
              size: "sm",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          _: 2
        }, [
          a(n).labelsVisible.value ? {
            name: "default",
            fn: N(() => [
              y("span", lf, A(e.actionLabel), 1),
              e.actionShortcut ? (d(), v("kbd", of, A(e.actionShortcut), 1)) : m("", !0)
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["class", "aria-label", "title", "disabled"])
      ])) : m("", !0),
      e.showSearch ? (d(), v("div", {
        key: 3,
        class: ve(["v-sidebar__search", { "v-sidebar__search--collapsed": !a(n).labelsVisible.value }]),
        "data-test-id": "v-sidebar-search"
      }, [
        a(n).labelsVisible.value ? (d(), U(Qt, {
          key: 0,
          class: "v-sidebar__search-field",
          "input-test-id": "v-sidebar-search-field",
          "clear-test-id": "v-sidebar-search-clear",
          "shortcut-test-id": "v-sidebar-search-shortcut",
          size: "sm",
          "model-value": a(n).searchQuery.value,
          placeholder: e.searchPlaceholder,
          ariaLabel: e.searchPlaceholder,
          disabled: a(n).config.value.disabled || void 0,
          clearable: !0,
          "clear-label": "Clear search",
          shortcut: !!e.searchShortcut && !a(n).searchQuery.value,
          "shortcut-keys": e.searchShortcut,
          "onUpdate:modelValue": a(n).onSearchChange,
          onClear: h[5] || (h[5] = (b) => a(n).clearSearch())
        }, null, 8, ["model-value", "placeholder", "ariaLabel", "disabled", "shortcut", "shortcut-keys", "onUpdate:modelValue"])) : (d(), U(ae, {
          key: 1,
          variant: "ghost",
          size: "sm",
          class: "v-sidebar__search-icon-button",
          "data-test-id": "v-sidebar-search-icon",
          "aria-label": e.searchPlaceholder,
          title: e.searchPlaceholder,
          disabled: a(n).config.value.disabled || e.variant === "icons" || void 0,
          onClick: h[6] || (h[6] = (b) => a(n).setCollapsed(!1))
        }, {
          icon: N(() => [
            L(a(K), {
              icon: a(at).search,
              size: "sm",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          _: 1
        }, 8, ["aria-label", "title", "disabled"]))
      ], 2)) : m("", !0),
      f.$slots["before-nav"] ? (d(), v("div", sf, [
        F(f.$slots, "before-nav")
      ])) : m("", !0),
      y("nav", oe({
        ref_key: "navRef",
        ref: u,
        class: ["v-sidebar__nav", { "v-sidebar__nav--island-enter": r.value }],
        "data-test-id": "v-sidebar-nav",
        "aria-label": "Main navigation"
      }, a(n).navAttrs.value, {
        onScrollPassive: h[7] || (h[7] = //@ts-ignore
        (...b) => a(n).onNavScroll && a(n).onNavScroll(...b)),
        onAnimationend: h[8] || (h[8] = (b) => r.value = !1)
      }), [
        y("ul", rf, [
          (d(!0), v(X, null, le(a(n).visibleItems.value, (b) => (d(), U(_v, {
            key: b.value,
            node: b
          }, null, 8, ["node"]))), 128)),
          a(n).showEmpty.value ? (d(), v("li", df, " No results ")) : m("", !0)
        ])
      ], 16),
      f.$slots["after-nav"] ? (d(), v("div", uf, [
        F(f.$slots, "after-nav")
      ])) : m("", !0),
      e.showCollapseToggle && (e.variant === "icons" || e.variant !== "floating" && a(n).collapsed.value) ? (d(), U(ae, {
        key: 6,
        variant: "ghost",
        size: "sm",
        class: "v-sidebar__collapse-toggle",
        "data-test-id": "v-sidebar-collapse-toggle",
        "aria-label": a(n).collapsed.value ? "Expand sidebar" : "Collapse sidebar",
        "aria-expanded": !a(n).collapsed.value,
        disabled: a(n).config.value.disabled || void 0,
        onClick: h[9] || (h[9] = (b) => a(n).toggleCollapsed())
      }, {
        icon: N(() => [
          L(a(K), {
            icon: a(n).collapsed.value ? a(at).expand : a(at).collapse,
            size: "sm",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        _: 1
      }, 8, ["aria-label", "aria-expanded", "disabled"])) : m("", !0),
      e.showFooter ? (d(), v("footer", cf, [
        F(f.$slots, "footer", {
          collapsed: a(n).collapsed.value
        }, () => [
          y("div", vf, [
            y("span", ff, A(e.userAvatar), 1),
            a(n).labelsVisible.value ? (d(), v("span", gf, [
              y("span", hf, A(e.userName), 1),
              y("span", mf, A(e.userEmail), 1)
            ])) : m("", !0),
            a(n).labelsVisible.value ? (d(), U(ae, {
              key: 1,
              variant: "ghost",
              size: "sm",
              class: "v-sidebar__user-menu-trigger",
              "data-test-id": "v-sidebar-user-menu-trigger",
              "aria-label": "User menu",
              disabled: a(n).config.value.disabled || void 0
            }, {
              icon: N(() => [
                L(a(K), {
                  icon: a(at).moreHorizontal,
                  size: "sm",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["disabled"])) : m("", !0)
          ])
        ])
      ])) : m("", !0)
    ], 16, qv));
  }
}), bf = ["sm", "md", "lg"], pf = ["default", "compact", "floating", "editor", "segmented"];
function yf(e) {
  const l = bf.includes(e.size) ? e.size : "md", t = e.variant, i = { primary: "floating", subtle: "compact" }, n = t && i[t] ? i[t] : pf.includes(e.variant) ? e.variant : "default";
  return {
    size: l,
    variant: n,
    disabled: !!(e.disabled || e.loading),
    loading: !!e.loading
  };
}
function _f(e) {
  const l = g(() => yf(e)), t = g(() => ({
    class: [
      "v-toolbar",
      `v-toolbar--${l.value.size}`,
      `v-toolbar--${l.value.variant}`,
      {
        "v-toolbar--disabled": l.value.disabled,
        "v-toolbar--loading": l.value.loading
      }
    ],
    role: "toolbar",
    "aria-disabled": l.value.disabled || void 0,
    "aria-busy": l.value.loading || void 0,
    "aria-label": e.ariaLabel ?? "Toolbar",
    "data-test-id": "v-toolbar",
    "data-variant": l.value.variant,
    "data-size": l.value.size,
    "data-state": l.value.loading ? "loading" : l.value.disabled ? "disabled" : "default"
  }));
  return { config: l, rootAttrs: t, onKeydown: (n) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(n.key)) return;
    const o = n.currentTarget;
    if (!o) return;
    const r = Array.from(
      o.querySelectorAll('[data-toolbar-focusable="true"]:not([disabled])')
    );
    if (r.length === 0) return;
    const s = document.activeElement, c = r.findIndex((f) => f === s);
    let u = null;
    n.key === "ArrowRight" ? u = c === -1 ? 0 : (c + 1) % r.length : n.key === "ArrowLeft" ? u = c === -1 ? r.length - 1 : (c - 1 + r.length) % r.length : n.key === "Home" ? u = 0 : n.key === "End" && (u = r.length - 1), u !== null && (n.preventDefault(), r[u]?.focus());
  } };
}
const kf = {
  key: 0,
  class: "v-toolbar__loader",
  "data-test-id": "v-toolbar-loader",
  "aria-hidden": "true"
}, KC = /* @__PURE__ */ de({
  __name: "VToolbar",
  props: {
    disabled: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    size: { default: "md" },
    variant: { default: "default" },
    ariaLabel: {}
  },
  setup(e) {
    const t = _f(e);
    return (i, n) => (d(), v("div", oe(a(t).rootAttrs.value, {
      onKeydown: n[0] || (n[0] = //@ts-ignore
      (...o) => a(t).onKeydown && a(t).onKeydown(...o))
    }), [
      e.loading ? (d(), v("span", kf, [
        L(Le, {
          size: "xs",
          variant: "circular",
          "inherit-color": "",
          label: ""
        })
      ])) : m("", !0),
      F(i.$slots, "default")
    ], 16));
  }
}), wf = ["default", "primary", "toggle"], Hi = {
  plus: Oe,
  new: Oe,
  open: _n,
  folder: _n,
  delete: Zt,
  trash: Zt,
  undo: zi,
  redo: Ii,
  bold: si,
  italic: pi,
  underline: Ai,
  link: Xa,
  save: mi,
  image: qt,
  doc: Ee,
  list: Qa,
  "more-h": qe,
  more: qe,
  share: ua,
  download: En,
  duplicate: Wa,
  "move-to": Kt,
  move: Kt,
  pan: Kt,
  select: va,
  square: va,
  zoom: et,
  search: et,
  scan: xi
};
function sl(e) {
  if (e)
    return Hi[e.toLowerCase()];
}
function $f(e) {
  const l = wf.includes(e.variant) ? e.variant : "default", t = e.icon?.toLowerCase(), i = t ? Hi[t] : void 0, n = t?.replace(/[^a-z0-9-]/g, "") || (e.label?.toLowerCase().replace(/\s+/g, "-") ?? "action"), o = e.ariaLabel ?? e.label ?? e.icon ?? "Toolbar action";
  return {
    variant: l,
    iconData: i,
    iconKey: t,
    testSuffix: n,
    accessibleName: o,
    hasMenu: !!e.menu?.length,
    disabled: !!e.disabled,
    active: !!e.active
  };
}
function Cf(e, l) {
  const t = g(() => $f(e)), i = T(!1), n = T(null), o = (k) => {
    n.value = k;
  }, r = g(
    () => t.value.variant === "primary" ? "v-toolbar-primary-action" : t.value.hasMenu ? "v-toolbar-overflow-trigger" : `v-toolbar-button-${t.value.testSuffix}`
  ), s = g(() => ({
    class: [
      "v-toolbar__button",
      `v-toolbar__button--${t.value.variant}`,
      {
        "v-toolbar__button--active": t.value.active,
        "v-toolbar__button--icon-only": !e.label,
        "v-toolbar__button--menu-open": i.value
      }
    ],
    type: "button",
    "aria-label": t.value.accessibleName,
    "aria-pressed": t.value.variant === "toggle" ? String(t.value.active) : void 0,
    "aria-expanded": t.value.hasMenu ? String(i.value) : void 0,
    "aria-haspopup": t.value.hasMenu ? "menu" : void 0,
    disabled: t.value.disabled || void 0,
    "data-test-id": r.value,
    "data-toolbar-focusable": t.value.disabled ? void 0 : "true",
    "data-icon": t.value.iconKey
  })), c = () => {
    !t.value.hasMenu || t.value.disabled || (i.value = !i.value, l?.("open-change", i.value));
  }, u = () => {
    i.value && (i.value = !1, l?.("open-change", !1));
  }, f = (k) => {
    if (!t.value.disabled) {
      if (t.value.hasMenu) {
        c();
        return;
      }
      l?.("click", k);
    }
  }, h = (k) => {
    k.disabled || (l?.("select", k.value), u());
  }, b = (k) => {
    if (!t.value.disabled) {
      if (k.key === "Escape" && i.value) {
        k.preventDefault(), u();
        return;
      }
      (k.key === "Enter" || k.key === " ") && t.value.hasMenu && (k.preventDefault(), c());
    }
  }, _ = (k) => {
    k.key !== "Escape" || !i.value || (k.preventDefault(), k.stopPropagation(), u(), n.value?.querySelector(".v-toolbar__button")?.focus());
  }, $ = (k) => {
    n.value?.contains(k.target) || u();
  };
  return ce(i, (k) => {
    typeof document > "u" || (k ? document.addEventListener("pointerdown", $, !0) : document.removeEventListener("pointerdown", $, !0));
  }), xe(() => {
    typeof document > "u" || document.removeEventListener("pointerdown", $, !0);
  }), {
    config: t,
    rootAttrs: s,
    menuOpen: i,
    bindWrapRef: o,
    onClick: f,
    onMenuSelect: h,
    onKeydown: b,
    onMenuKeydown: _,
    closeMenu: u
  };
}
const zf = {
  key: 1,
  class: "v-toolbar__button-label"
}, If = { class: "v-toolbar__menu-label" }, FC = /* @__PURE__ */ de({
  __name: "VToolbarButton",
  props: {
    icon: {},
    label: {},
    variant: { default: "default" },
    active: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    menu: {},
    ariaLabel: {}
  },
  emits: ["click", "select", "open-change"],
  setup(e, { emit: l }) {
    const n = Cf(e, l);
    return (o, r) => (d(), v("span", {
      ref: a(n).bindWrapRef,
      class: "v-toolbar__button-wrap"
    }, [
      L(ae, oe(a(n).rootAttrs.value, {
        variant: "ghost",
        size: "sm",
        onClick: a(n).onClick,
        onKeydown: a(n).onKeydown
      }), {
        default: N(() => [
          a(n).config.value.iconData ? (d(), U(a(K), {
            key: 0,
            icon: a(n).config.value.iconData,
            size: "sm",
            class: "v-toolbar__button-icon"
          }, null, 8, ["icon"])) : m("", !0),
          e.label ? (d(), v("span", zf, A(e.label), 1)) : m("", !0)
        ]),
        _: 1
      }, 16, ["onClick", "onKeydown"]),
      L(Ie, { name: "v-toolbar-menu" }, {
        default: N(() => [
          a(n).config.value.hasMenu && a(n).menuOpen.value ? (d(), v("div", {
            key: 0,
            class: "v-toolbar__menu",
            role: "menu",
            "data-test-id": "v-toolbar-overflow-menu",
            onKeydown: r[0] || (r[0] = //@ts-ignore
            (...s) => a(n).onMenuKeydown && a(n).onMenuKeydown(...s))
          }, [
            (d(!0), v(X, null, le(e.menu, (s) => (d(), U(ae, {
              key: s.value,
              variant: "ghost",
              size: "sm",
              role: "menuitem",
              class: "v-toolbar__menu-item",
              disabled: s.disabled || void 0,
              "data-test-id": `v-toolbar-overflow-item-${s.value}`,
              onClick: (c) => a(n).onMenuSelect(s)
            }, {
              default: N(() => [
                s.icon && a(sl)(s.icon) ? (d(), U(a(K), {
                  key: 0,
                  icon: a(sl)(s.icon),
                  size: "sm",
                  class: "v-toolbar__menu-icon"
                }, null, 8, ["icon"])) : m("", !0),
                y("span", If, A(s.label), 1)
              ]),
              _: 2
            }, 1032, ["disabled", "data-test-id", "onClick"]))), 128))
          ], 32)) : m("", !0)
        ]),
        _: 1
      })
    ], 512));
  }
}), xf = ["aria-label"], UC = /* @__PURE__ */ de({
  __name: "VToolbarGroup",
  props: {
    ariaLabel: {}
  },
  setup(e) {
    return (l, t) => (d(), v("div", {
      class: "v-toolbar__group",
      role: "group",
      "aria-label": e.ariaLabel,
      "data-test-id": "v-toolbar-group"
    }, [
      F(l.$slots, "default")
    ], 8, xf));
  }
}), Ki = (e, l) => {
  const t = e.__vccOpts || e;
  for (const [i, n] of l)
    t[i] = n;
  return t;
}, Lf = {}, Sf = {
  class: "v-toolbar__divider",
  role: "separator",
  "aria-orientation": "vertical",
  "data-test-id": "v-toolbar-divider"
};
function Af(e, l) {
  return d(), v("span", Sf);
}
const ZC = /* @__PURE__ */ Ki(Lf, [["render", Af]]), Mf = {}, Vf = {
  class: "v-toolbar__spacer",
  "data-test-id": "v-toolbar-spacer",
  "aria-hidden": "true"
};
function Tf(e, l) {
  return d(), v("span", Vf);
}
const jC = /* @__PURE__ */ Ki(Mf, [["render", Tf]]), en = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 2H8C5.79086 2 4 3.79086 4 6V18C4 20.2091 5.79086 22 8 22H16C18.2091 22 20 20.2091 20 18V8L14 2ZM14 2V5C14 6.65685 15.3431 8 17 8H20"/>'
}, Ef = ["sm", "md", "lg"], Bf = [
  "global-search",
  "quick-actions",
  "file-switcher",
  "settings-palette"
], rl = {
  default: "global-search",
  primary: "quick-actions",
  subtle: "settings-palette"
}, Df = {
  search: et,
  settings: We,
  document: Ee,
  home: Je,
  folder: Pe,
  users: ct,
  calendar: vt,
  chart: it,
  plus: Oe,
  "user-plus": On,
  bolt: It,
  file: en,
  grid: Bn,
  moon: ma,
  command: _i,
  clock: ha,
  zap: It
}, Rf = {
  "global-search": "Search for anything…",
  "quick-actions": "Type a command…",
  "file-switcher": "Go to file…",
  "settings-palette": "Search settings…"
}, Pf = {
  "global-search": "search",
  "quick-actions": "bolt",
  "file-switcher": "file",
  "settings-palette": "settings"
}, Of = [
  {
    id: "recent",
    label: "Recent",
    items: [
      { id: "open-settings", label: "Open settings", shortcut: "⌘,", icon: "settings" },
      { id: "view-docs", label: "View documentation", shortcut: "⌘D", icon: "document" },
      { id: "create-component", label: "Create new component", shortcut: "⌘N", icon: "document" }
    ]
  },
  {
    id: "navigation",
    label: "Navigation",
    items: [
      { id: "browse-components", label: "Browse components", shortcut: "⌘2", icon: "grid" },
      { id: "view-analytics", label: "View analytics", shortcut: "⌘3", icon: "chart" }
    ]
  },
  {
    id: "actions",
    label: "Actions",
    items: [
      { id: "toggle-dark-mode", label: "Toggle dark mode", shortcut: "⌘D", icon: "moon" },
      { id: "open-palette", label: "Open command palette", shortcut: "⌘K", icon: "command" }
    ]
  }
];
function Fi(e) {
  if (e)
    return Df[e.toLowerCase()];
}
function Nf(e) {
  return e && rl[e] ? rl[e] : Bf.includes(e) ? e : "global-search";
}
function Hf(e, l) {
  return [e.label, ...e.keywords ?? []].join(" ").toLowerCase().includes(l);
}
function Kf(e, l) {
  const t = l.trim().toLowerCase();
  return t ? e.map((i) => ({
    ...i,
    items: i.items.filter((n) => Hf(n, t))
  })).filter((i) => i.items.length > 0) : e;
}
function Ff(e) {
  return e.flatMap((l) => l.items.filter((t) => !t.disabled));
}
function Uf(e) {
  const l = Ef.includes(e.size) ? e.size : "md", t = Nf(e.variant), i = !!(e.modelValue ?? e.open ?? !1);
  return {
    size: l,
    variant: t,
    open: i,
    items: e.items ?? Of,
    placeholder: e.placeholder ?? Rf[t],
    inputIcon: Pf[t],
    shortcutLabel: e.shortcutLabel ?? "⌘K",
    emptyTitle: e.emptyTitle ?? "No results found",
    emptyHint: e.emptyHint ?? "Try a different search term.",
    searchLabel: e.searchLabel ?? "Search commands",
    dismissible: e.dismissible !== !1,
    disabled: !!(e.disabled || e.loading),
    loading: !!e.loading
  };
}
const Zf = ["sm", "md", "lg"];
function jf(e) {
  return {
    size: Zf.includes(e.size) ? e.size : "md",
    variant: e.variant ?? "default",
    id: e.id,
    label: e.label ?? "",
    shortcut: e.shortcut,
    showShortcut: !!e.shortcut,
    iconData: Fi(e.icon),
    selected: !!e.selected,
    disabled: !!(e.disabled || e.loading),
    loading: !!e.loading,
    testId: e.dataTestId ?? (e.selected ? "v-command-item-selected" : "v-command-item"),
    domId: e.domId ?? (e.id ? `command-item-${e.id}` : void 0)
  };
}
function Gf(e, l) {
  const t = Ue(), i = g(() => jf(e)), n = g(() => !!(t.icon || i.value.iconData)), o = g(() => !!(e.label || t.default)), r = g(() => ({
    class: [
      "v-command-item",
      `v-command-item--${i.value.size}`,
      `v-command-item--${i.value.variant}`,
      {
        "v-command-item--selected": i.value.selected,
        "v-command-item--disabled": i.value.disabled,
        "v-command-item--loading": i.value.loading,
        "v-command-item--with-icon": n.value
      }
    ],
    type: "button",
    role: "option",
    id: i.value.domId,
    "aria-selected": i.value.selected,
    "aria-disabled": i.value.disabled || void 0,
    "aria-busy": i.value.loading || void 0,
    "aria-label": e.ariaLabel ?? (i.value.label || void 0),
    disabled: i.value.disabled || void 0,
    tabindex: i.value.selected ? 0 : -1,
    "data-test-id": i.value.testId,
    "data-selected": i.value.selected ? "true" : "false",
    "data-size": i.value.size,
    "data-variant": i.value.variant,
    "data-state": i.value.loading ? "loading" : i.value.disabled ? "disabled" : i.value.selected ? "selected" : "default"
  }));
  function s(u) {
    i.value.disabled || (l("click", u), l("select", { id: i.value.id, label: i.value.label }));
  }
  function c(u) {
    i.value.disabled || (u.key === "Enter" || u.key === " ") && (u.preventDefault(), s(u));
  }
  return { config: i, hasIcon: n, hasLabel: o, itemAttrs: r, onClick: s, onKeydown: c };
}
const Wf = {
  key: 1,
  class: "v-command-item__icon",
  "data-test-id": "v-command-item-icon",
  "aria-hidden": "true"
}, qf = {
  key: 2,
  class: "v-command-item__label",
  "data-test-id": "v-command-item-label"
}, Yf = /* @__PURE__ */ de({
  __name: "VCommandItem",
  props: {
    id: {},
    label: {},
    icon: {},
    shortcut: {},
    selected: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    size: { default: "md" },
    variant: { default: "default" },
    ariaLabel: {},
    dataTestId: {},
    domId: {}
  },
  emits: ["click", "select"],
  setup(e, { emit: l }) {
    const n = Gf(e, l);
    return (o, r) => (d(), v("button", oe(a(n).itemAttrs.value, {
      onClick: r[0] || (r[0] = //@ts-ignore
      (...s) => a(n).onClick && a(n).onClick(...s)),
      onKeydown: r[1] || (r[1] = //@ts-ignore
      (...s) => a(n).onKeydown && a(n).onKeydown(...s))
    }), [
      e.loading ? (d(), U(a(Le), {
        key: 0,
        variant: "circular",
        size: "xs",
        "inherit-color": "",
        class: "v-command-item__loader",
        "data-test-id": "v-command-item-loader",
        "aria-hidden": "true"
      })) : m("", !0),
      a(n).hasIcon.value || o.$slots.icon ? (d(), v("span", Wf, [
        F(o.$slots, "icon", {}, () => [
          a(n).config.value.iconData ? (d(), U(a(K), {
            key: 0,
            icon: a(n).config.value.iconData,
            size: "sm"
          }, null, 8, ["icon"])) : m("", !0)
        ])
      ])) : m("", !0),
      e.label || o.$slots.default ? (d(), v("span", qf, [
        F(o.$slots, "default", {}, () => [
          re(A(e.label), 1)
        ])
      ])) : m("", !0),
      a(n).config.value.showShortcut ? (d(), U(a(At), {
        key: 3,
        class: "v-command-item__shortcut",
        "data-test-id": "v-command-item-shortcut",
        keys: e.shortcut
      }, null, 8, ["keys"])) : m("", !0)
    ], 16));
  }
});
function Xf(e, l) {
  const t = g(() => Uf(e)), i = g(() => t.value.open), n = T(""), o = T(0), r = T(null), s = T(null), c = `command-palette-listbox-${Me()}`;
  let u = null;
  const f = g({
    get: () => e.query ?? n.value,
    set: (J) => {
      n.value = J, l("update:query", J);
    }
  }), h = g(() => Kf(t.value.items, f.value)), b = g(() => Ff(h.value)), _ = g(() => b.value.length > 0), $ = g(() => !t.value.loading && f.value.trim().length > 0 && !_.value), k = g(() => t.value.loading ? "Searching…" : $.value ? `${t.value.emptyTitle}. ${t.value.emptyHint}` : _.value ? `${b.value.length} result${b.value.length === 1 ? "" : "s"}` : ""), w = g(() => b.value[o.value] ?? null);
  function z(J) {
    s.value = J ?? null;
  }
  function B(J) {
    r.value = J?.inputEl ?? null;
  }
  function V() {
    if (b.value.length === 0) {
      o.value = 0;
      return;
    }
    o.value >= b.value.length && (o.value = b.value.length - 1), o.value < 0 && (o.value = 0);
  }
  function H() {
    t.value.disabled || i.value || (l("update:modelValue", !0), l("update:open", !0), l("open-change", !0));
  }
  function I(J = "close") {
    t.value.disabled || (l("update:modelValue", !1), l("update:open", !1), l("open-change", !1), l(J === "dismiss" ? "dismiss" : "close"));
  }
  function E() {
    typeof document > "u" || !i.value || Ce(() => r.value?.focus({ preventScroll: !0 }));
  }
  function W(J) {
    t.value.disabled || J.disabled || (l("select", J), I("close"));
  }
  function x(J) {
    f.value = J, o.value = 0;
  }
  function S(J) {
    o.value = J;
  }
  function M(J) {
    W(J);
  }
  function O() {
    Sv(s);
  }
  function Y(J) {
    if (J.key === "Escape" && t.value.dismissible) {
      J.preventDefault(), I("dismiss");
      return;
    }
    t.value.loading || b.value.length === 0 || (J.key === "ArrowDown" ? (J.preventDefault(), o.value = (o.value + 1) % b.value.length, O()) : J.key === "ArrowUp" ? (J.preventDefault(), o.value = (o.value - 1 + b.value.length) % b.value.length, O()) : J.key === "Home" ? (J.preventDefault(), o.value = 0, O()) : J.key === "End" ? (J.preventDefault(), o.value = b.value.length - 1, O()) : J.key === "Enter" && w.value && (J.preventDefault(), W(w.value)));
  }
  function te() {
    t.value.dismissible && I("dismiss");
  }
  function Q() {
    H();
  }
  function ne(J) {
    t.value.disabled || (J.key === "Enter" || J.key === " ") && (J.preventDefault(), H());
  }
  ce(f, () => V()), ce(b, () => V()), De(() => {
    i.value && (u = typeof document > "u" ? null : document.activeElement, E());
  }), ce(
    i,
    (J, R) => {
      if (!(typeof document > "u")) {
        if (J && !R)
          u = document.activeElement, o.value = 0, E();
        else if (!J && R) {
          const q = u;
          q && typeof q.focus == "function" && q.focus({ preventScroll: !0 }), u = null;
        }
      }
    },
    { flush: "post" }
  );
  const Z = g(() => t.value.size === "sm" ? "command-palette-size-compact" : t.value.size === "lg" ? "command-palette-size-wide" : "command-palette-size-default"), se = g(() => ({
    class: [
      "v-command-palette",
      `v-command-palette--${t.value.size}`,
      `v-command-palette--${t.value.variant}`,
      {
        "v-command-palette--open": i.value,
        "v-command-palette--closed": !i.value,
        "v-command-palette--disabled": t.value.disabled,
        "v-command-palette--loading": t.value.loading
      }
    ],
    "data-state": i.value ? "open" : "closed",
    "data-size": t.value.size,
    "data-variant": t.value.variant,
    "data-test-id": "command-palette"
  })), me = g(() => ({
    class: ["v-command-palette__backdrop", { "v-command-palette__backdrop--hidden": !i.value }],
    "data-test-id": "command-palette-backdrop",
    "aria-hidden": "true"
  })), ge = g(() => ({
    class: ["v-command-palette__panel"],
    role: "dialog",
    "aria-modal": "true",
    "aria-expanded": i.value,
    "aria-label": e.ariaLabel ?? "Command palette",
    "aria-busy": t.value.loading || void 0,
    "aria-disabled": t.value.disabled || void 0,
    "data-test-id": Z.value,
    tabindex: "-1"
  })), P = g(() => ({
    class: ["v-command-palette__input"],
    type: "search",
    role: "combobox",
    "aria-expanded": i.value,
    "aria-controls": c,
    "aria-activedescendant": w.value ? `command-palette-result-${w.value.id}` : void 0,
    "aria-autocomplete": "list",
    "aria-label": t.value.searchLabel,
    placeholder: t.value.placeholder,
    value: f.value,
    disabled: t.value.disabled || void 0,
    "data-test-id": "command-palette-input"
  })), p = g(() => ({
    class: ["v-command-palette__trigger"],
    type: "button",
    "aria-haspopup": "dialog",
    "aria-expanded": i.value,
    "aria-disabled": t.value.disabled || void 0,
    "data-test-id": "command-palette-trigger",
    disabled: t.value.disabled || void 0
  }));
  function C(J) {
    return {
      class: "v-command-palette__group",
      role: "group",
      "aria-labelledby": `command-palette-group-label-${J}`,
      "data-test-id": `command-palette-group-${J}`
    };
  }
  function j(J) {
    return {
      class: "v-command-palette__group-label",
      id: `command-palette-group-label-${J}`,
      "data-test-id": "command-palette-group-label"
    };
  }
  function ie(J, R) {
    const q = o.value === R;
    return {
      class: [
        "v-command-palette__result",
        {
          "v-command-palette__result--selected": q,
          "v-command-palette__result--disabled": J.disabled
        }
      ],
      id: `command-palette-result-${J.id}`,
      role: "option",
      "aria-selected": q,
      "aria-disabled": J.disabled || void 0,
      tabindex: -1,
      "data-test-id": q ? "command-palette-result-selected" : `command-palette-result-${J.id}`,
      onMouseenter: () => S(R),
      onClick: () => M(J)
    };
  }
  function ue() {
    return {
      class: "v-command-palette__shortcut",
      "data-test-id": "command-palette-shortcut"
    };
  }
  return {
    config: t,
    isOpen: i,
    query: f,
    filteredGroups: h,
    flatItems: b,
    selectedIndex: o,
    selectedItem: w,
    hasResults: _,
    showEmpty: $,
    statusMessage: k,
    listboxId: c,
    inputRef: r,
    setInputRef: B,
    setPanelRef: z,
    rootAttrs: se,
    backdropAttrs: me,
    panelAttrs: ge,
    inputAttrs: P,
    triggerAttrs: p,
    groupAttrs: C,
    groupLabelAttrs: j,
    resultAttrs: ie,
    shortcutAttrs: ue,
    requestOpen: H,
    requestClose: I,
    onInput: x,
    onPanelKeydown: Y,
    onBackdropClick: te,
    onTriggerClick: Q,
    onTriggerKeydown: ne,
    onResultMouseEnter: S,
    onResultClick: M,
    resolveCommandIcon: Fi
  };
}
const Qf = {
  class: "v-command-palette__search",
  "data-test-id": "command-palette-search"
}, Jf = ["id"], e1 = {
  key: 0,
  class: "v-command-palette__loading",
  "data-test-id": "command-palette-state-loading",
  role: "status",
  "aria-live": "polite"
}, t1 = {
  key: 1,
  class: "v-command-palette__empty",
  "data-test-id": "command-palette-state-empty",
  role: "status",
  "aria-live": "polite"
}, a1 = { class: "v-command-palette__empty-title" }, n1 = { class: "v-command-palette__empty-hint" }, l1 = {
  class: "v-command-palette__sr-only",
  role: "status",
  "aria-live": "polite"
}, GC = /* @__PURE__ */ de({
  __name: "VCommandPalette",
  props: {
    modelValue: { type: Boolean, default: void 0 },
    open: { type: Boolean, default: void 0 },
    query: { default: void 0 },
    placeholder: { default: void 0 },
    items: { default: void 0 },
    loading: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    dismissible: { type: Boolean, default: !0 },
    size: { default: "md" },
    variant: { default: "global-search" },
    shortcutLabel: { default: "⌘K" },
    emptyTitle: { default: "No results found" },
    emptyHint: { default: "Try a different search term." },
    searchLabel: { default: "Search commands" },
    ariaLabel: { default: void 0 }
  },
  emits: ["update:modelValue", "update:open", "update:query", "open-change", "select", "close", "dismiss"],
  setup(e, { emit: l }) {
    const n = Xf(e, l);
    function o(r, s) {
      let c = 0;
      for (let u = 0; u < r; u += 1)
        c += n.filteredGroups.value[u]?.items.length ?? 0;
      return c + s;
    }
    return (r, s) => (d(), v("div", pe(_e(a(n).rootAttrs.value)), [
      F(r.$slots, "trigger", {}, () => [
        L(a(ae), oe(a(n).triggerAttrs.value, {
          variant: "outline",
          size: "sm",
          onClick: s[0] || (s[0] = (c) => a(n).onTriggerClick()),
          onKeydown: s[1] || (s[1] = (c) => a(n).onTriggerKeydown(c))
        }), {
          default: N(() => [
            s[5] || (s[5] = y("span", { class: "v-command-palette__trigger-label" }, "Open command palette", -1)),
            L(a(At), oe(a(n).shortcutAttrs(), { keys: e.shortcutLabel }), null, 16, ["keys"])
          ]),
          _: 1
        }, 16)
      ]),
      y("div", oe(a(n).backdropAttrs.value, {
        onClick: s[2] || (s[2] = (c) => a(n).onBackdropClick())
      }), null, 16),
      L(Ie, {
        name: "v-command-palette-surface",
        appear: ""
      }, {
        default: N(() => [
          a(n).isOpen.value ? (d(), v("section", oe({
            key: 0,
            ref: (c) => a(n).setPanelRef(c)
          }, a(n).panelAttrs.value, {
            onKeydown: s[4] || (s[4] = (c) => a(n).onPanelKeydown(c))
          }), [
            y("div", Qf, [
              L(a(Qt), {
                ref: (c) => a(n).setInputRef(c),
                class: "v-command-palette__searchfield",
                "model-value": a(n).query.value,
                clearable: !1,
                "extra-input-attrs": a(n).inputAttrs.value,
                "onUpdate:modelValue": s[3] || (s[3] = (c) => a(n).onInput(c))
              }, {
                icon: N(() => [
                  a(n).resolveCommandIcon(a(n).config.value.inputIcon) ? (d(), U(a(K), {
                    key: 0,
                    icon: a(n).resolveCommandIcon(a(n).config.value.inputIcon),
                    size: "sm",
                    class: "v-command-palette__search-icon"
                  }, null, 8, ["icon"])) : m("", !0)
                ]),
                _: 1
              }, 8, ["model-value", "extra-input-attrs"]),
              L(a(At), oe(a(n).shortcutAttrs(), { keys: e.shortcutLabel }), null, 16, ["keys"])
            ]),
            y("div", {
              class: "v-command-palette__results",
              role: "listbox",
              id: a(n).listboxId,
              "data-test-id": "command-palette-results"
            }, [
              a(n).config.value.loading ? (d(), v("div", e1, [
                L(a(Le), {
                  variant: "circular",
                  size: "xs",
                  color: "primary",
                  class: "v-command-palette__loader",
                  "aria-hidden": "true"
                }),
                s[6] || (s[6] = y("span", {
                  class: "v-command-palette__skeleton",
                  "aria-hidden": "true"
                }, null, -1)),
                s[7] || (s[7] = y("span", {
                  class: "v-command-palette__skeleton v-command-palette__skeleton--short",
                  "aria-hidden": "true"
                }, null, -1)),
                s[8] || (s[8] = y("span", {
                  class: "v-command-palette__skeleton",
                  "aria-hidden": "true"
                }, null, -1))
              ])) : a(n).showEmpty.value ? (d(), v("div", t1, [
                a(n).resolveCommandIcon("search") ? (d(), U(a(K), {
                  key: 0,
                  icon: a(n).resolveCommandIcon("search"),
                  size: "md",
                  class: "v-command-palette__empty-icon"
                }, null, 8, ["icon"])) : m("", !0),
                y("span", a1, A(e.emptyTitle), 1),
                y("span", n1, A(e.emptyHint), 1)
              ])) : (d(!0), v(X, { key: 2 }, le(a(n).filteredGroups.value, (c, u) => (d(), v("div", oe({
                key: c.id
              }, { ref_for: !0 }, a(n).groupAttrs(c.id)), [
                y("div", oe({ ref_for: !0 }, a(n).groupLabelAttrs(c.id)), A(c.label), 17),
                (d(!0), v(X, null, le(c.items, (f, h) => (d(), U(a(Yf), {
                  key: f.id,
                  id: f.id,
                  "dom-id": `command-palette-result-${f.id}`,
                  label: f.label,
                  icon: f.icon,
                  shortcut: f.shortcut,
                  selected: a(n).selectedIndex.value === o(u, h),
                  disabled: f.disabled,
                  size: e.size,
                  class: "v-command-palette__result",
                  "data-test-id": a(n).selectedIndex.value === o(u, h) ? "command-palette-result-selected" : `command-palette-result-${f.id}`,
                  onMouseenter: (b) => a(n).onResultMouseEnter(o(u, h)),
                  onClick: (b) => a(n).onResultClick(f)
                }, null, 8, ["id", "dom-id", "label", "icon", "shortcut", "selected", "disabled", "size", "data-test-id", "onMouseenter", "onClick"]))), 128))
              ], 16))), 128))
            ], 8, Jf),
            y("span", l1, A(a(n).statusMessage.value), 1)
          ], 16)) : m("", !0)
        ]),
        _: 1
      })
    ], 16));
  }
}), i1 = ["sm", "md", "lg"], o1 = ["default", "pill"], s1 = {
  list: Qa,
  grid: Bn,
  calendar: vt,
  sun: ba,
  moon: ma,
  monitor: ki,
  sort: Tn,
  fire: yt,
  star: fa
}, r1 = [
  { value: "list", icon: "list", label: "List" },
  { value: "grid", icon: "grid", label: "Grid" },
  { value: "calendar", icon: "calendar", label: "Calendar" }
];
function d1(e) {
  if (e)
    return s1[e.toLowerCase()];
}
function u1(e) {
  const l = i1.includes(e.size) ? e.size : "md", t = e.variant, i = { primary: "default", subtle: "default" }, n = t && i[t] ? i[t] : o1.includes(e.variant) ? e.variant : "default", r = (e.options ?? r1).map((c) => ({
    ...c,
    iconData: d1(c.icon)
  })), s = e.modelValue ?? r.find((c) => !c.disabled)?.value ?? r[0]?.value ?? "";
  return {
    size: l,
    variant: n,
    items: r,
    disabled: !!e.disabled,
    selected: s
  };
}
function c1(e, l) {
  const t = g(() => u1(e)), i = T(t.value.selected), n = T(null), o = T([]), r = T({ width: 0, height: 0, x: 0 }), s = T(!1), c = g(() => e.motion === "expressive"), u = T(0), f = T(0), h = T(0), b = Va(u, { stiffness: 320, damping: 32 }), _ = Va(f, { stiffness: 280, damping: 30 }), $ = Va(h, { stiffness: 280, damping: 30 });
  ce(
    () => e.modelValue,
    (S) => {
      S !== void 0 && (i.value = S);
    }
  );
  const k = g(() => e.modelValue ?? i.value), w = g(() => ({
    class: [
      "v-segmented-control",
      `v-segmented-control--${t.value.size}`,
      `v-segmented-control--${t.value.variant}`,
      {
        "v-segmented-control--tone-neutral": e.tone === "neutral",
        "v-segmented-control--disabled": t.value.disabled,
        "v-segmented-control--expressive": c.value,
        "v-segmented-control--full-width": e.fullWidth,
        "v-segmented-control--ready": s.value
      }
    ],
    role: "radiogroup",
    "aria-disabled": t.value.disabled || void 0,
    "aria-label": e.ariaLabel,
    "data-test-id": "v-segmented-control",
    "data-variant": t.value.variant,
    "data-size": t.value.size
  })), z = g(() => ({ ...t.value, selected: k.value })), B = g(() => {
    if (!r.value.width) return { opacity: "0" };
    const S = c.value ? b.value.value : r.value.x, M = c.value ? _.value.value : r.value.width, O = c.value ? $.value.value : r.value.height, Y = c.value ? 1 + Math.min(Math.abs(b.value.value - r.value.x) * 2e-3, 0.04) : 1;
    return {
      width: `${M}px`,
      height: `${O}px`,
      transform: `translateX(${S}px) scaleX(${Y})`,
      opacity: "1"
    };
  }), V = (S, M) => {
    S && (o.value[M] = S);
  }, H = () => {
    Ce(() => {
      const S = t.value.items.findIndex((Y) => Y.value === k.value), M = o.value[S];
      if (!M) return;
      const O = {
        width: M.offsetWidth,
        height: M.offsetHeight,
        x: M.offsetLeft
      };
      r.value = O, c.value && (u.value = O.x, f.value = O.width, h.value = O.height), !s.value && O.width && typeof requestAnimationFrame < "u" && requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          s.value = !0;
        });
      });
    });
  };
  let I;
  De(() => {
    H(), typeof ResizeObserver < "u" && n.value && (I = new ResizeObserver(() => H()), I.observe(n.value));
  }), xe(() => {
    I?.disconnect();
  }), ce([k, () => e.options, () => e.size, () => e.variant], H);
  const E = (S, M = !1) => {
    t.value.disabled || M || (i.value = S, l?.("update:modelValue", S), H());
  };
  return {
    config: z,
    rootAttrs: w,
    trackRef: n,
    indicatorStyle: B,
    setSegmentRef: V,
    select: E,
    onKeydown: (S, M) => {
      const O = t.value.items, Y = O.map((ne, Z) => ({ item: ne, i: Z })).filter(({ item: ne }) => !ne.disabled);
      if (Y.length === 0) return;
      const te = Y.findIndex(({ i: ne }) => ne === M);
      let Q = null;
      if (S.key === "ArrowRight") Q = te === -1 ? 0 : (te + 1) % Y.length;
      else if (S.key === "ArrowLeft") Q = te === -1 ? Y.length - 1 : (te - 1 + Y.length) % Y.length;
      else if (S.key === "Home") Q = 0;
      else if (S.key === "End") Q = Y.length - 1;
      else if (S.key === " " || S.key === "Enter") {
        S.preventDefault(), E(O[M].value, O[M].disabled);
        return;
      }
      if (Q !== null) {
        S.preventDefault();
        const ne = Y[Q];
        E(ne.item.value), o.value[ne.i]?.focus();
      }
    },
    segmentAriaLabel: (S) => {
      if (!S.label)
        return S.ariaLabel ?? S.value;
    }
  };
}
const v1 = ["aria-checked", "aria-disabled", "aria-label", "tabindex", "disabled", "data-test-id", "onClick", "onKeydown"], f1 = {
  key: 1,
  class: "v-segmented-control__label",
  "data-test-id": "v-segmented-control-label"
}, g1 = {
  key: 2,
  class: "v-segmented-control__count",
  "data-test-id": "v-segmented-control-count"
}, h1 = /* @__PURE__ */ de({
  __name: "VSegmentedControl",
  props: {
    modelValue: {},
    options: {},
    disabled: { type: Boolean, default: !1 },
    fullWidth: { type: Boolean, default: !1 },
    size: { default: "md" },
    variant: { default: "default" },
    tone: { default: "primary" },
    ariaLabel: {},
    motion: { default: Re }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: l }) {
    const t = e, i = l, n = c1(t, (r, s) => i(r, s)), { trackRef: o } = n;
    return (r, s) => (d(), v("div", pe(_e(a(n).rootAttrs.value)), [
      y("div", {
        ref_key: "trackRef",
        ref: o,
        class: "v-segmented-control__track",
        "data-test-id": "v-segmented-control-track"
      }, [
        y("span", {
          class: "v-segmented-control__indicator",
          "data-test-id": "v-segmented-control-indicator",
          "aria-hidden": "true",
          style: be(a(n).indicatorStyle.value)
        }, null, 4),
        (d(!0), v(X, null, le(a(n).config.value.items, (c, u) => (d(), v("button", {
          key: c.value,
          ref_for: !0,
          ref: (f) => a(n).setSegmentRef(f, u),
          type: "button",
          role: "radio",
          class: ve(["v-segmented-control__segment", { "v-segmented-control__segment--icon-only": c.iconData && !c.label }]),
          "aria-checked": c.value === a(n).config.value.selected,
          "aria-disabled": c.disabled || a(n).config.value.disabled || void 0,
          "aria-label": a(n).segmentAriaLabel(c),
          tabindex: c.value === a(n).config.value.selected ? 0 : -1,
          disabled: c.disabled || a(n).config.value.disabled || void 0,
          "data-test-id": `v-segmented-control-segment-${c.value}`,
          onClick: (f) => a(n).select(c.value, c.disabled),
          onKeydown: (f) => a(n).onKeydown(f, u)
        }, [
          c.iconData ? (d(), U(a(K), {
            key: 0,
            icon: c.iconData,
            size: "sm",
            class: "v-segmented-control__icon",
            "data-test-id": "v-segmented-control-icon"
          }, null, 8, ["icon"])) : m("", !0),
          c.label ? (d(), v("span", f1, A(c.label), 1)) : m("", !0),
          c.count !== void 0 && c.count !== "" ? (d(), v("span", g1, A(c.count), 1)) : m("", !0)
        ], 42, v1))), 128))
      ], 512)
    ], 16));
  }
}), m1 = ["sm", "md", "lg"], b1 = ["file", "settings", "documentation", "simple"], p1 = {
  chevronRight: ot,
  chevronDown: Ze
}, y1 = {
  file: {
    folder: Pe,
    file: Ee,
    document: Ee,
    trash: Zt,
    default: Ee
  },
  settings: {
    settings: We,
    gear: We,
    appearance: We,
    privacy: ca,
    default: We
  },
  documentation: {
    book: Ot,
    doc: Ee,
    guide: Ot,
    default: Ot
  },
  simple: {
    home: Je,
    about: fa,
    star: fa,
    contact: Lt,
    default: Je
  }
}, _1 = [
  {
    key: "workspace",
    label: "Workspace",
    icon: "folder",
    count: 12,
    children: [
      {
        key: "projects",
        label: "Projects",
        icon: "folder",
        count: 8,
        children: [
          { key: "vueui-nova", label: "vueui-nova", icon: "folder", count: 3 },
          { key: "marketing", label: "marketing", icon: "folder", count: 2 },
          { key: "design-system", label: "design-system", icon: "folder", count: 3 }
        ]
      },
      { key: "resources", label: "Resources", icon: "folder" },
      {
        key: "documentation",
        label: "Documentation",
        icon: "book",
        children: [
          { key: "getting-started", label: "Getting Started", icon: "doc" },
          { key: "components", label: "Components", icon: "doc", count: 24 },
          { key: "guides", label: "Guides", icon: "doc", count: 12 },
          { key: "changelog", label: "Changelog", icon: "doc", count: 5 }
        ]
      }
    ]
  },
  { key: "trash", label: "Trash", icon: "trash", count: 4 }
], k1 = {
  file: [
    {
      key: "documents",
      label: "Documents",
      icon: "folder",
      children: [
        { key: "photos", label: "Photos", icon: "folder" },
        { key: "work", label: "Work", icon: "folder" }
      ]
    },
    { key: "notes", label: "Notes.txt", icon: "file" }
  ],
  settings: [
    { key: "appearance", label: "Appearance", icon: "settings" },
    { key: "notifications", label: "Notifications", icon: "settings" },
    { key: "privacy", label: "Privacy", icon: "settings" },
    { key: "advanced", label: "Advanced", icon: "settings" }
  ],
  documentation: [
    { key: "introduction", label: "Introduction", icon: "book" },
    { key: "components", label: "Components", icon: "book" },
    { key: "guides", label: "Guides", icon: "book" },
    { key: "api-reference", label: "API Reference", icon: "book" }
  ],
  simple: [
    { key: "home", label: "Home", icon: "home" },
    { key: "about", label: "About", icon: "star" },
    { key: "services", label: "Services", icon: "star" },
    { key: "contact", label: "Contact", icon: "contact" }
  ]
};
function w1(e) {
  const l = {
    default: "file",
    primary: "settings",
    subtle: "simple"
  };
  return e && l[e] ? l[e] : b1.includes(e) ? e : "file";
}
function $1(e, l) {
  return e.items !== void 0 ? e.items : l === "file" ? _1 : k1[l];
}
function C1(e, l, t = "icon") {
  const i = String(e[t] ?? e.icon ?? "").toLowerCase(), n = y1[l];
  return i ? n[i] ?? n.default : n.default;
}
function z1(e, l) {
  if (l) {
    if (typeof e.count == "number") return e.count;
    if (e.children?.length) return e.children.length;
  }
}
function I1(e) {
  const l = [];
  for (const t of e)
    if (t.children?.length) {
      l.push(t.key);
      for (const i of t.children)
        i.children?.length && l.push(i.key);
    }
  return l;
}
function Ui(e, l, t = 0, i = null, n = []) {
  const o = [];
  return e.forEach((r, s) => {
    const c = !!r.children?.length, u = l.has(r.key), f = t === 0 ? [] : [...n, s < e.length - 1];
    o.push({ item: r, depth: t, hasChildren: c, isExpanded: u, parentKey: i, trail: f }), c && u && o.push(...Ui(r.children, l, t + 1, r.key, f));
  }), o;
}
function x1(e) {
  const l = m1.includes(e.size) ? e.size : "md", t = w1(e.variant), i = $1(e, t);
  return {
    size: l,
    variant: t,
    items: i,
    defaultExpandedKeys: I1(i),
    defaultActive: e.active ?? (t === "file" ? "vueui-nova" : i[0]?.key ?? ""),
    disabled: !!(e.disabled || e.loading),
    loading: !!e.loading,
    multiple: !!e.multiple,
    showCounts: e.showCounts !== !1,
    iconField: e.iconField ?? "icon",
    lazy: !!e.lazy,
    ariaLabel: e.ariaLabel ?? "Tree navigation"
  };
}
function dl(e, l) {
  if (e === void 0) return [];
  const t = Array.isArray(e) ? e : [e], i = t.filter((n, o) => t.indexOf(n) === o);
  return l ? i : i.slice(0, 1);
}
function L1(e, l) {
  return l ? e : e[0] ?? "";
}
function Zi(e, l) {
  return e.map((t) => {
    const i = l[t.key] ?? t.children, n = i?.length ? Zi(i, l) : i;
    return n ? { ...t, children: n } : t;
  });
}
function S1(e, l) {
  const t = g(() => x1(e)), i = T(t.value.defaultExpandedKeys), n = T(
    dl(t.value.defaultActive, t.value.multiple)
  ), o = An({}), r = T(/* @__PURE__ */ new Set()), s = /* @__PURE__ */ new Map(), c = T(null);
  ce(
    () => t.value.items,
    () => {
      e.expandedKeys === void 0 && (i.value = t.value.defaultExpandedKeys);
    }
  );
  const u = g(() => {
    const Z = e.expandedKeys ?? i.value;
    return new Set(Z);
  }), f = g(() => e.active !== void 0 ? dl(e.active, t.value.multiple) : n.value), h = g(() => Zi(t.value.items, o.value)), b = g(() => Ui(h.value, u.value));
  ce(
    b,
    (Z) => {
      if (!Z.length) {
        c.value = null;
        return;
      }
      (!c.value || !Z.some((se) => se.item.key === c.value)) && (c.value = Z[0]?.item.key ?? null);
    },
    { immediate: !0 }
  );
  const _ = g(() => ({
    class: [
      "v-tree-navigation",
      `v-tree-navigation--${t.value.size}`,
      `v-tree-navigation--${t.value.variant}`,
      { "v-tree-navigation--loading": t.value.loading }
    ],
    role: "tree",
    "aria-disabled": t.value.disabled || void 0,
    "aria-busy": t.value.loading || void 0,
    "aria-label": e.ariaLabel ?? "Tree navigation",
    "aria-multiselectable": t.value.multiple || void 0,
    "data-test-id": "tree-navigation",
    "data-variant": t.value.variant,
    "data-size": t.value.size,
    "data-state": t.value.loading ? "loading" : t.value.disabled ? "disabled" : "default"
  })), $ = (Z) => {
    i.value = Z, l("update:expandedKeys", Z);
  }, k = (Z) => {
    n.value = Z;
    const se = L1(Z, t.value.multiple);
    l("update:active", se), l("select", se);
  }, w = (Z) => f.value.includes(Z), z = (Z) => !!(t.value.disabled || Z.disabled), B = (Z) => C1(Z, t.value.variant, t.value.iconField), V = (Z) => z1(Z, t.value.showCounts), H = (Z, se) => {
    se ? s.set(Z, se) : s.delete(Z);
  }, I = (Z) => {
    c.value = Z, Ce(() => s.get(Z)?.focus());
  }, E = async (Z) => {
    if (!(!e.loadChildren || r.value.has(Z.key))) {
      r.value = /* @__PURE__ */ new Set([...r.value, Z.key]);
      try {
        const se = await e.loadChildren(Z);
        o.value = { ...o.value, [Z.key]: se };
      } finally {
        const se = new Set(r.value);
        se.delete(Z.key), r.value = se;
      }
    }
  }, W = (Z) => !!(Z.children?.length || Z.lazy || t.value.lazy || o.value[Z.key]?.length), x = async (Z) => {
    if (z(Z) || !W(Z)) return;
    const se = [...u.value], me = se.indexOf(Z.key);
    me >= 0 ? se.splice(me, 1) : ((Z.lazy || t.value.lazy) && e.loadChildren && !o.value[Z.key]?.length && await E(Z), se.push(Z.key)), $(se);
  }, S = (Z) => {
    if (z(Z)) return;
    const se = [...f.value], me = se.indexOf(Z.key);
    t.value.multiple ? me >= 0 ? se.splice(me, 1) : se.push(Z.key) : se.splice(0, se.length, Z.key), k(se);
  }, M = (Z, se) => {
    Z.stopPropagation(), x(se.item);
  }, O = (Z) => {
    S(Z.item);
  }, Y = (Z) => ({
    class: [
      "v-tree-navigation__node",
      {
        "v-tree-navigation__node--expanded": Z.isExpanded,
        "v-tree-navigation__node--selected": w(Z.item.key),
        "v-tree-navigation__node--disabled": z(Z.item),
        "v-tree-navigation__node--branch": Z.hasChildren
      }
    ],
    role: "treeitem",
    tabindex: Z.item.key === c.value ? 0 : -1,
    "aria-expanded": Z.hasChildren ? Z.isExpanded ? "true" : "false" : void 0,
    "aria-selected": w(Z.item.key),
    "aria-disabled": z(Z.item) || void 0,
    "aria-level": Z.depth + 1,
    "data-test-id": `tree-node--${Z.item.key}`,
    style: {
      paddingInlineStart: `calc(${Z.depth} * var(--v-tree-indent-size) + var(--v-tree-node-padding-x))`
    }
  }), te = (Z) => ({
    type: "button",
    class: [
      "v-tree-navigation__toggle",
      { "v-tree-navigation__toggle--expanded": Z.isExpanded }
    ],
    "aria-label": Z.isExpanded ? `Collapse ${Z.item.label}` : `Expand ${Z.item.label}`,
    "aria-hidden": Z.hasChildren ? void 0 : !0,
    tabindex: -1,
    disabled: z(Z.item) || void 0,
    "data-test-id": `tree-node-toggle--${Z.item.key}`
  }), Q = (Z, se) => {
    const me = b.value, ge = me[se];
    if (!ge || z(ge.item)) return;
    if (Z.key === "Enter" || Z.key === " ") {
      Z.preventDefault(), ge.hasChildren && !ge.isExpanded ? x(ge.item) : S(ge.item);
      return;
    }
    let P = null;
    if (Z.key === "ArrowDown") P = se < me.length - 1 ? se + 1 : se;
    else if (Z.key === "ArrowUp") P = se > 0 ? se - 1 : se;
    else if (Z.key === "ArrowRight") {
      if (ge.hasChildren)
        if (!ge.isExpanded) x(ge.item);
        else {
          const C = me.slice(se + 1).find((j) => j.parentKey === ge.item.key);
          C && (P = me.indexOf(C));
        }
    } else Z.key === "ArrowLeft" ? ge.hasChildren && ge.isExpanded ? x(ge.item) : ge.parentKey && (P = me.findIndex((C) => C.item.key === ge.parentKey)) : Z.key === "Home" ? P = 0 : Z.key === "End" && (P = me.length - 1);
    if (P === null || P === se) return;
    Z.preventDefault();
    const p = me[P];
    p && I(p.item.key);
  };
  return {
    config: g(() => ({
      ...t.value,
      flatNodes: b.value,
      activeKeys: f.value,
      expandedKeys: [...u.value]
    })),
    rootAttrs: _,
    flatNodes: b,
    isSelected: w,
    isNodeDisabled: z,
    getIconData: B,
    getCount: V,
    isNodeLoading: (Z) => r.value.has(Z),
    nodeAttrs: Y,
    toggleAttrs: te,
    registerNodeRef: H,
    onToggleClick: M,
    onNodeClick: O,
    onNodeKeydown: Q,
    focusNode: I
  };
}
const A1 = {
  key: 0,
  class: "v-tree-navigation__loader",
  "data-test-id": "tree-navigation-loader",
  "aria-hidden": "true"
}, M1 = ["onClick", "onKeydown"], V1 = {
  class: "v-tree-navigation__label",
  "data-test-id": "tree-node-label"
}, T1 = {
  key: 0,
  class: "v-tree-navigation__count",
  "data-test-id": "tree-node-count"
}, E1 = {
  key: 1,
  class: "v-tree-navigation__node-loader",
  "data-test-id": "tree-node-loader",
  "aria-hidden": "true"
}, B1 = {
  key: 1,
  class: "v-tree-navigation__empty",
  "data-test-id": "tree-navigation-empty"
}, WC = /* @__PURE__ */ de({
  __name: "VTreeNavigation",
  props: {
    active: {},
    expandedKeys: {},
    items: {},
    multiple: { type: Boolean, default: !1 },
    showCounts: { type: Boolean, default: !0 },
    iconField: { default: "icon" },
    lazy: { type: Boolean, default: !1 },
    loadChildren: {},
    disabled: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    size: { default: "md" },
    variant: { default: "file" },
    ariaLabel: {}
  },
  emits: ["update:active", "update:expandedKeys", "select"],
  setup(e, { emit: l }) {
    const n = S1(e, l);
    return (o, r) => (d(), v("div", pe(_e(a(n).rootAttrs.value)), [
      e.loading ? (d(), v("span", A1, [
        L(Le, {
          size: "xs",
          variant: "circular",
          "inherit-color": "",
          label: ""
        })
      ])) : m("", !0),
      L(Mt, { name: "v-tree-node" }, {
        default: N(() => [
          (d(!0), v(X, null, le(a(n).flatNodes.value, (s, c) => (d(), v("div", oe({
            key: s.item.key,
            ref_for: !0,
            ref: (u) => a(n).registerNodeRef(s.item.key, u)
          }, { ref_for: !0 }, a(n).nodeAttrs(s), {
            onClick: (u) => a(n).onNodeClick(s),
            onKeydown: (u) => a(n).onNodeKeydown(u, c)
          }), [
            (d(!0), v(X, null, le(s.trail ?? [], (u, f) => (d(), v(X, { key: f }, [
              u || f === s.depth - 1 ? (d(), v("span", {
                key: 0,
                class: ve(["v-tree-navigation__guide", {
                  "v-tree-navigation__guide--elbow": f === s.depth - 1,
                  "v-tree-navigation__guide--through": u
                }]),
                style: be({ "--_guide-level": f }),
                "aria-hidden": "true"
              }, null, 6)) : m("", !0)
            ], 64))), 128)),
            L(ae, oe({ ref_for: !0 }, a(n).toggleAttrs(s), {
              variant: "icon",
              size: "sm",
              class: { "v-tree-navigation__toggle--placeholder": !s.hasChildren },
              onClick: (u) => a(n).onToggleClick(u, s)
            }), {
              default: N(() => [
                s.hasChildren ? (d(), U(a(K), {
                  key: 0,
                  icon: a(p1).chevronRight,
                  size: "sm",
                  class: "v-tree-navigation__chevron",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])) : m("", !0)
              ]),
              _: 2
            }, 1040, ["class", "onClick"]),
            L(a(K), {
              icon: a(n).getIconData(s.item),
              size: "sm",
              class: "v-tree-navigation__icon",
              "data-test-id": "tree-node-icon"
            }, null, 8, ["icon"]),
            y("span", V1, A(s.item.label), 1),
            a(n).getCount(s.item) !== void 0 ? (d(), v("span", T1, A(a(n).getCount(s.item)), 1)) : m("", !0),
            a(n).isNodeLoading(s.item.key) ? (d(), v("span", E1, [
              L(Le, {
                size: "xs",
                variant: "circular",
                "inherit-color": "",
                label: ""
              })
            ])) : m("", !0)
          ], 16, M1))), 128))
        ]),
        _: 1
      }),
      a(n).flatNodes.value.length ? m("", !0) : (d(), v("div", B1, [
        F(o.$slots, "default", {}, () => [
          r[0] || (r[0] = re("No items", -1))
        ])
      ]))
    ], 16));
  }
}), ia = {
  check: Se,
  chevronDown: Ze,
  clear: Te,
  error: je
}, D1 = {
  search: et,
  user: Yt,
  layers: Ht,
  folder: Pe,
  category: Ht,
  categories: Ht
}, R1 = [
  { value: "product", label: "Product" },
  { value: "marketing", label: "Marketing" },
  { value: "development", label: "Development" },
  { value: "design", label: "Design" },
  { value: "human-resources", label: "Human Resources" }
], P1 = ["sm", "md", "lg"];
function O1(e) {
  if (e)
    return D1[e.toLowerCase()];
}
function N1(e) {
  const l = P1.includes(e.size) ? e.size : "md", t = e.options ?? R1, i = !!e.disabled, n = !!e.errorMessage, o = t.find((u) => u.value === e.modelValue), r = O1(e.leadingIcon), s = e.clearValue ?? "", c = !!e.clearable;
  return {
    size: l,
    options: t,
    disabled: i,
    hasError: n,
    selectedOption: o,
    displayLabel: o?.label ?? e.placeholder ?? "Select option",
    hasValue: !!(o && e.modelValue !== s),
    leadingIconData: r,
    placeholder: e.placeholder ?? "Select option",
    errorIcon: ia.error,
    clearable: c,
    clearValue: s,
    clearIcon: ia.clear
  };
}
function ul(e) {
  return e.filter((l) => !l.disabled);
}
function H1(e, l) {
  const t = g(() => N1(e)), i = T(!1), n = T(!1), o = T(null), r = T(null), s = T(null), c = T(null), u = g(() => e.motion === "expressive"), f = Me(), h = g(() => e.id ?? `v-select-${f}`), b = g(() => `${h.value}-listbox`), _ = g(() => `${h.value}-error`), $ = (D) => `${b.value}-option-${D}`, { placement: k, style: w } = wt(r, s, i, {
    matchTriggerWidth: !0,
    side: "bottom",
    align: "start"
  }), z = (D) => {
    o.value = D;
  }, B = (D) => {
    r.value = D;
  }, V = (D) => {
    s.value = D;
  }, H = g(() => t.value.disabled ? "disabled" : t.value.hasError ? "invalid" : i.value ? "open" : t.value.hasValue ? "filled" : "default"), I = g(() => t.value.hasError ? _.value : void 0), E = g(
    () => t.value.clearable && !t.value.disabled && e.modelValue !== void 0 && e.modelValue !== t.value.clearValue
  ), W = g(() => {
    if (!i.value || c.value === null) return;
    const D = t.value.options.findIndex((G) => G.value === c.value);
    return D < 0 ? void 0 : $(D);
  }), x = () => {
    const D = r.value;
    D && document.contains(D) && D.focus();
  }, S = () => {
    const D = t.value.selectedOption;
    return D && !D.disabled ? D.value : ul(t.value.options)[0]?.value ?? null;
  }, M = (D) => {
    c.value = D;
  }, O = (D) => {
    const G = ul(t.value.options).map((he) => he.value);
    if (G.length === 0) return;
    let fe;
    if (D === "first") fe = 0;
    else if (D === "last") fe = G.length - 1;
    else {
      const he = c.value === null ? -1 : G.indexOf(c.value);
      fe = he < 0 ? D > 0 ? 0 : G.length - 1 : (he + D + G.length) % G.length;
    }
    M(G[fe]), Y();
  }, Y = () => {
    Ni(s, W.value);
  }, te = (D) => {
    t.value.disabled || (i.value = D, M(D ? S() : null), l("open-change", D));
  }, Q = () => te(!i.value), ne = (D) => {
    t.value.disabled || D.disabled || (l("update:modelValue", D.value), l("change", D.value), te(!1), Ce(x));
  }, Z = () => t.value.options.find((D) => D.value === c.value), se = (D) => {
    if (!t.value.disabled)
      if (D.key === "ArrowDown" || D.key === "ArrowUp")
        D.preventDefault(), i.value ? O(D.key === "ArrowDown" ? 1 : -1) : (te(!0), D.key === "ArrowUp" ? O("last") : Y());
      else if (D.key === "Home" && i.value)
        D.preventDefault(), O("first");
      else if (D.key === "End" && i.value)
        D.preventDefault(), O("last");
      else if (D.key === "Enter" || D.key === " ") {
        if (D.preventDefault(), !i.value) {
          te(!0);
          return;
        }
        const G = Z();
        G && ne(G);
      } else D.key === "Escape" && i.value ? (D.preventDefault(), te(!1), x()) : D.key === "Tab" && te(!1);
  }, me = (D) => {
    const G = D.target;
    o.value?.contains(G) || s.value?.contains(G) || te(!1);
  }, ge = (D) => {
    !i.value || D.key !== "Escape" || (D.preventDefault(), te(!1), x());
  }, P = () => {
    document.addEventListener("mousedown", me), document.addEventListener("keydown", ge);
  }, p = () => {
    document.removeEventListener("mousedown", me), document.removeEventListener("keydown", ge);
  };
  ce(i, (D) => {
    D ? Ce(() => P()) : p();
  }), xe(() => {
    p();
  });
  const C = () => {
    n.value = !0;
  }, j = () => {
    n.value = !1;
  }, ie = () => {
    t.value.disabled || (l("update:modelValue", t.value.clearValue), l("change", t.value.clearValue), l("clear"), te(!1), Ce(x));
  }, ue = g(() => ({
    class: [
      "v-select",
      `v-select--${t.value.size}`,
      {
        "v-select--disabled": t.value.disabled,
        "v-select--error": t.value.hasError,
        "v-select--open": i.value,
        "v-select--has-value": t.value.hasValue,
        "v-select--focused": n.value || i.value,
        "v-select--has-leading-icon": !!t.value.leadingIconData,
        "v-select--expressive": u.value
      }
    ],
    "data-test-id": "v-select",
    "data-size": t.value.size,
    "data-state": H.value
  })), J = g(() => ({
    id: h.value,
    class: "v-select__trigger",
    type: "button",
    role: "combobox",
    "aria-haspopup": "listbox",
    "aria-expanded": i.value,
    "aria-controls": b.value,
    "aria-activedescendant": W.value,
    "aria-invalid": t.value.hasError ? !0 : void 0,
    "aria-describedby": I.value,
    "aria-disabled": t.value.disabled || void 0,
    disabled: t.value.disabled || void 0,
    "data-test-id": "v-select-trigger"
  })), R = g(() => ({
    id: b.value,
    class: [
      "v-select__panel",
      `v-select__panel--${k.value}`,
      { "v-select__panel--open": i.value }
    ],
    role: "listbox",
    "aria-labelledby": e.label ? h.value : void 0,
    "data-test-id": "v-select-panel",
    "data-placement": k.value,
    style: w.value
  }));
  return {
    config: t,
    isOpen: i,
    activeValue: c,
    bindRootRef: z,
    bindTriggerRef: B,
    bindPanelRef: V,
    triggerId: h,
    errorId: _,
    rootAttrs: ue,
    triggerAttrs: J,
    panelAttrs: R,
    optionAttrs: (D, G) => {
      const fe = D.value === c.value;
      return {
        id: $(G),
        class: [
          "v-select__option",
          {
            "v-select__option--selected": D.value === e.modelValue,
            "v-select__option--disabled": D.disabled
          }
        ],
        role: "option",
        type: "button",
        "aria-selected": D.value === e.modelValue,
        "aria-disabled": D.disabled || void 0,
        "data-active": fe ? "true" : void 0,
        // Opções nunca recebem foco: navegação é feita pelo trigger via aria-activedescendant.
        tabindex: -1,
        "data-test-id": `v-select-option-${D.value}`,
        onClick: () => ne(D),
        onMouseenter: () => {
          D.disabled || M(D.value);
        }
      };
    },
    toggle: Q,
    setOpen: te,
    selectOption: ne,
    onTriggerKeydown: se,
    onTriggerFocus: C,
    onTriggerBlur: j,
    showClear: E,
    clearSelection: ie,
    placement: k,
    isExpressive: u
  };
}
const K1 = ["for"], F1 = { class: "v-select__control-shell" }, U1 = { class: "v-select__control" }, Z1 = {
  key: 0,
  class: "v-select__leading-icon",
  "aria-hidden": "true"
}, j1 = {
  class: "v-select__chevron-wrap",
  "data-test-id": "v-select-chevron",
  "aria-hidden": "true"
}, G1 = { class: "v-select__option-label" }, W1 = ["id"], Hn = /* @__PURE__ */ de({
  inheritAttrs: !1,
  __name: "VSelect",
  props: {
    modelValue: { default: "" },
    options: {},
    label: {},
    placeholder: { default: "Select option" },
    disabled: { type: Boolean, default: !1 },
    errorMessage: {},
    leadingIcon: {},
    size: { default: "md" },
    clearable: { type: Boolean },
    clearValue: {},
    id: {},
    motion: { default: Re },
    teleport: { type: Boolean, default: !0 }
  },
  emits: ["update:modelValue", "open-change", "change", "clear"],
  setup(e, { emit: l }) {
    const t = e, i = l, {
      config: n,
      isOpen: o,
      bindRootRef: r,
      bindTriggerRef: s,
      bindPanelRef: c,
      triggerId: u,
      errorId: f,
      rootAttrs: h,
      triggerAttrs: b,
      panelAttrs: _,
      optionAttrs: $,
      toggle: k,
      onTriggerKeydown: w,
      onTriggerFocus: z,
      onTriggerBlur: B,
      showClear: V,
      clearSelection: H
    } = H1(t, i), I = ti(), E = ["aria-label", "aria-labelledby", "ariaLabel", "ariaLabelledby"], W = g(
      () => oe(h.value, Object.fromEntries(Object.entries(I).filter(([S]) => !E.includes(S))))
    ), x = g(() => ({
      ...b.value,
      "aria-label": I["aria-label"] ?? I.ariaLabel,
      "aria-labelledby": I["aria-labelledby"] ?? I.ariaLabelledby
    }));
    return (S, M) => (d(), v("div", oe({ ref: a(r) }, W.value), [
      t.label ? (d(), v("label", {
        key: 0,
        class: "v-select__label",
        for: a(u),
        "data-test-id": "v-select-label"
      }, A(t.label), 9, K1)) : m("", !0),
      y("div", F1, [
        y("div", U1, [
          y("button", oe({ ref: a(s) }, x.value, {
            onClick: M[0] || (M[0] = //@ts-ignore
            (...O) => a(k) && a(k)(...O)),
            onKeydown: M[1] || (M[1] = //@ts-ignore
            (...O) => a(w) && a(w)(...O)),
            onFocus: M[2] || (M[2] = //@ts-ignore
            (...O) => a(z) && a(z)(...O)),
            onBlur: M[3] || (M[3] = //@ts-ignore
            (...O) => a(B) && a(B)(...O))
          }), [
            a(n).leadingIconData ? (d(), v("span", Z1, [
              F(S.$slots, "leading-icon", {}, () => [
                L(a(K), {
                  icon: a(n).leadingIconData,
                  size: "sm"
                }, null, 8, ["icon"])
              ])
            ])) : m("", !0),
            y("span", {
              class: ve(["v-select__value", { "v-select__value--placeholder": !a(n).hasValue }]),
              "data-test-id": "v-select-value"
            }, A(a(n).displayLabel), 3),
            y("span", j1, [
              L(a(K), {
                icon: a(ia).chevronDown,
                size: "sm",
                class: "v-select__chevron"
              }, null, 8, ["icon"])
            ])
          ], 16),
          a(V) ? (d(), U(a(ae), {
            key: 0,
            class: "v-select__clear",
            variant: "icon",
            size: "sm",
            "aria-label": "Clear selection",
            "data-test-id": "v-select-clear",
            motion: t.motion,
            onClick: a(H)
          }, {
            default: N(() => [
              L(a(K), {
                icon: a(ia).clear,
                size: "sm"
              }, null, 8, ["icon"])
            ]),
            _: 1
          }, 8, ["motion", "onClick"])) : m("", !0)
        ]),
        (d(), U(tt, {
          to: "body",
          disabled: !t.teleport
        }, [
          L(Ie, { name: "v-overlay" }, {
            default: N(() => [
              a(o) ? (d(), v("div", oe({
                key: 0,
                ref: a(c)
              }, a(_), {
                class: `v-select__panel--${a(n).size}`
              }), [
                (d(!0), v(X, null, le(a(n).options, (O, Y) => (d(), v("button", oe({
                  key: O.value
                }, { ref_for: !0 }, a($)(O, Y)), [
                  y("span", G1, A(O.label), 1),
                  O.value === t.modelValue ? (d(), U(a(K), {
                    key: 0,
                    icon: a(ia).check,
                    size: "sm",
                    class: "v-select__check",
                    "data-test-id": `v-select-check-${O.value}`,
                    "aria-hidden": "true"
                  }, null, 8, ["icon", "data-test-id"])) : m("", !0)
                ], 16))), 128))
              ], 16)) : m("", !0)
            ]),
            _: 1
          })
        ], 8, ["disabled"]))
      ]),
      a(n).hasError ? (d(), v("p", {
        key: 1,
        id: a(f),
        class: "v-select__error",
        "data-test-id": "v-select-error",
        role: "alert",
        "aria-live": "assertive"
      }, [
        L(a(K), {
          icon: a(n).errorIcon,
          size: "sm",
          class: "v-select__error-icon"
        }, null, 8, ["icon"]),
        y("span", null, A(t.errorMessage), 1)
      ], 8, W1)) : m("", !0)
    ], 16));
  }
}), cl = {
  chevronLeft: Xt,
  chevronRight: ot
}, q1 = [10, 20, 50, 100];
function Y1(e, l) {
  const t = [];
  for (let i = e; i <= l; i += 1) t.push(i);
  return t;
}
function X1(e, l, t = 1, i = 1) {
  if (l <= 0) return [];
  const n = t * 2 + 3 + i * 2;
  if (l <= n)
    return Y1(1, l).map((f) => ({ kind: "page", page: f }));
  const o = Math.max(e - t, i + 1), r = Math.min(e + t, l - i), s = o > i + 1, c = r < l - i, u = [];
  for (let f = 1; f <= i; f += 1)
    u.push({ kind: "page", page: f });
  if (s)
    u.push({ kind: "ellipsis", id: "start" });
  else
    for (let f = i + 1; f < o; f += 1)
      u.push({ kind: "page", page: f });
  for (let f = o; f <= r; f += 1)
    u.push({ kind: "page", page: f });
  if (c)
    u.push({ kind: "ellipsis", id: "end" });
  else
    for (let f = r + 1; f <= l - i; f += 1)
      u.push({ kind: "page", page: f });
  for (let f = l - i + 1; f <= l; f += 1)
    f > i && u.push({ kind: "page", page: f });
  return u;
}
function Q1(e, l, t) {
  if (t <= 0) return "Showing 0 of 0 results";
  const i = (e - 1) * l + 1, n = Math.min(e * l, t);
  return `Showing ${i}–${n} of ${t} results`;
}
function un(e) {
  const l = e.pageSize ?? 10, t = e.total ?? 0, i = e.pageCount ?? (t > 0 ? Math.ceil(t / l) : 1), n = Math.min(Math.max(e.modelValue ?? 1, 1), Math.max(i, 1)), o = e.boundaryCount ?? 1, r = e.siblingCount ?? (e.variant === "ellipsis" ? 1 : 2), s = e.pageSizeOptions ?? [...q1];
  return {
    size: e.size ?? "md",
    variant: e.variant ?? "default",
    disabled: !!e.disabled,
    loading: !!e.loading,
    interactionDisabled: !!(e.disabled || e.loading),
    pageSize: l,
    total: t,
    pageCount: i,
    currentPage: n,
    boundaryCount: o,
    siblingCount: r,
    pageSizeOptions: s,
    showPageSize: !!e.showPageSize,
    showResultCount: e.showResultCount ?? (e.total !== void 0 && e.total > 0),
    prevLabel: e.prevLabel ?? "Prev",
    nextLabel: e.nextLabel ?? "Next",
    pageSizeLabel: e.pageSizeLabel ?? "Items per page",
    pageSizeDropdownItems: s.map((c) => ({
      value: String(c),
      label: String(c),
      selected: c === l
    })),
    items: e.variant === "compact" ? [] : X1(n, i, r, o),
    resultCount: Q1(n, l, t),
    isFirstPage: n <= 1,
    isLastPage: n >= i
  };
}
function J1(e, l) {
  const t = g(() => un(e)), i = T(t.value.currentPage), n = T(t.value.pageSize);
  ce(
    () => e.modelValue,
    (w) => {
      w !== void 0 && (i.value = w);
    }
  ), ce(
    () => un({ ...e, modelValue: i.value, pageSize: n.value }).pageCount,
    (w) => {
      i.value > w && (i.value = Math.max(w, 1));
    }
  ), ce(
    () => e.pageSize,
    (w) => {
      w !== void 0 && (n.value = w);
    }
  );
  const o = g(() => i.value), r = g(() => e.pageSize ?? n.value), s = g(
    () => un({
      ...e,
      modelValue: o.value,
      pageSize: r.value
    })
  ), c = g(
    () => s.value.showPageSize || s.value.showResultCount
  ), u = g(() => ({
    class: [
      "v-pagination",
      `v-pagination--${s.value.size}`,
      `v-pagination--${s.value.variant}`,
      {
        "v-pagination--loading": s.value.loading,
        "v-pagination--disabled": s.value.disabled,
        "v-pagination--with-meta": c.value
      }
    ],
    "aria-label": e.ariaLabel ?? "Pagination",
    "aria-disabled": s.value.interactionDisabled || void 0,
    "aria-busy": s.value.loading || void 0,
    "data-test-id": "v-pagination",
    "data-state": s.value.loading ? "loading" : s.value.disabled ? "disabled" : "default"
  })), f = (w) => {
    if (s.value.interactionDisabled) return;
    const z = Math.min(Math.max(w, 1), s.value.pageCount);
    z !== o.value && (i.value = z, l?.("update:modelValue", z), l?.("update:page", z));
  }, h = () => {
    s.value.isFirstPage || f(o.value - 1);
  }, b = () => {
    s.value.isLastPage || f(o.value + 1);
  }, _ = (w) => {
    s.value.interactionDisabled || !Number.isFinite(w) || w <= 0 || (n.value = w, l?.("update:pageSize", w), f(1));
  };
  return {
    config: s,
    hasMeta: c,
    rootAttrs: u,
    goToPage: f,
    goPrev: h,
    goNext: b,
    onPageSizeSelect: (w) => {
      _(Number(w));
    },
    onKeydown: (w, z) => {
      s.value.interactionDisabled || (w.key === "ArrowLeft" ? (w.preventDefault(), h()) : w.key === "ArrowRight" ? (w.preventDefault(), b()) : w.key === "Enter" && z !== void 0 && (w.preventDefault(), f(z)));
    }
  };
}
const eg = {
  key: 0,
  class: "v-pagination__controls-busy",
  role: "status",
  "aria-live": "polite",
  "aria-label": "Loading pagination",
  "data-test-id": "v-pagination-loader"
}, tg = {
  key: 0,
  class: "v-pagination__nav-label"
}, ag = {
  key: 0,
  class: "v-pagination__ellipsis",
  "aria-hidden": "true",
  "data-test-id": "v-pagination-ellipsis"
}, ng = {
  key: 0,
  class: "v-pagination__nav-label"
}, lg = {
  key: 0,
  class: "v-pagination__meta",
  "data-test-id": "v-pagination-meta"
}, ig = {
  key: 0,
  class: "v-pagination__page-size",
  "data-test-id": "v-pagination-page-size"
}, og = { class: "v-pagination__page-size-label" }, sg = {
  key: 1,
  class: "v-pagination__result-count",
  "data-test-id": "v-pagination-result-count"
}, rg = /* @__PURE__ */ de({
  __name: "VPagination",
  props: {
    modelValue: {},
    total: { default: 0 },
    pageSize: { default: 10 },
    pageCount: {},
    siblingCount: {},
    boundaryCount: {},
    disabled: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    size: { default: "md" },
    variant: { default: "default" },
    showPageSize: { type: Boolean, default: !1 },
    showResultCount: { type: Boolean, default: !1 },
    pageSizeOptions: {},
    prevLabel: {},
    nextLabel: {},
    pageSizeLabel: {},
    ariaLabel: {}
  },
  emits: ["update:modelValue", "update:page", "update:pageSize"],
  setup(e, { emit: l }) {
    const t = e, i = l, n = J1(t, ((o, r) => i(o, r)));
    return (o, r) => (d(), v("nav", pe(_e(a(n).rootAttrs.value)), [
      y("div", {
        class: ve(["v-pagination__toolbar", { "v-pagination__toolbar--with-meta": a(n).hasMeta.value }])
      }, [
        y("div", {
          class: ve(["v-pagination__controls", { "v-pagination__controls--loading": e.loading }]),
          "data-test-id": "v-pagination-controls",
          role: "presentation"
        }, [
          e.loading ? (d(), v("div", eg, [
            L(a(Le), {
              variant: "circular",
              size: "xs",
              color: "primary",
              label: "",
              "aria-hidden": "true"
            })
          ])) : m("", !0),
          L(a(ae), {
            type: "button",
            variant: "ghost",
            size: "sm",
            class: ve(["v-pagination__btn v-pagination__btn--nav", { "v-pagination__btn--compact": a(n).config.value.variant === "compact" }]),
            loading: e.loading,
            disabled: a(n).config.value.interactionDisabled || a(n).config.value.isFirstPage || void 0,
            "aria-label": a(n).config.value.variant === "compact" ? a(n).config.value.prevLabel : "Previous page",
            "data-test-id": "v-pagination-prev",
            onClick: r[0] || (r[0] = (s) => a(n).goPrev()),
            onKeydown: r[1] || (r[1] = (s) => a(n).onKeydown(s))
          }, {
            default: N(() => [
              L(a(K), {
                icon: a(cl).chevronLeft,
                size: "sm",
                class: "v-pagination__chevron",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              a(n).config.value.variant === "compact" ? (d(), v("span", tg, A(a(n).config.value.prevLabel), 1)) : m("", !0)
            ]),
            _: 1
          }, 8, ["class", "loading", "disabled", "aria-label"]),
          a(n).config.value.variant !== "compact" ? (d(!0), v(X, { key: 1 }, le(a(n).config.value.items, (s) => (d(), v(X, {
            key: s.kind === "page" ? `page-${s.page}` : `ellipsis-${s.id}`
          }, [
            s.kind === "ellipsis" ? (d(), v("span", ag, " … ")) : (d(), U(a(ae), {
              key: 1,
              type: "button",
              variant: s.page === a(n).config.value.currentPage ? "secondary" : "ghost",
              size: "sm",
              class: ve(["v-pagination__btn v-pagination__btn--page", { "v-pagination__btn--active": s.page === a(n).config.value.currentPage }]),
              disabled: a(n).config.value.interactionDisabled || void 0,
              "aria-label": `Go to page ${s.page}`,
              "aria-current": s.page === a(n).config.value.currentPage ? "page" : void 0,
              "data-test-id": `v-pagination-page-${s.page}`,
              onClick: (c) => a(n).goToPage(s.page),
              onKeydown: (c) => a(n).onKeydown(c, s.page)
            }, {
              default: N(() => [
                re(A(s.page), 1)
              ]),
              _: 2
            }, 1032, ["variant", "class", "disabled", "aria-label", "aria-current", "data-test-id", "onClick", "onKeydown"]))
          ], 64))), 128)) : m("", !0),
          L(a(ae), {
            type: "button",
            variant: "ghost",
            size: "sm",
            class: ve(["v-pagination__btn v-pagination__btn--nav", { "v-pagination__btn--compact": a(n).config.value.variant === "compact" }]),
            loading: e.loading,
            disabled: a(n).config.value.interactionDisabled || a(n).config.value.isLastPage || void 0,
            "aria-label": a(n).config.value.variant === "compact" ? a(n).config.value.nextLabel : "Next page",
            "data-test-id": "v-pagination-next",
            onClick: r[2] || (r[2] = (s) => a(n).goNext()),
            onKeydown: r[3] || (r[3] = (s) => a(n).onKeydown(s))
          }, {
            default: N(() => [
              a(n).config.value.variant === "compact" ? (d(), v("span", ng, A(a(n).config.value.nextLabel), 1)) : m("", !0),
              L(a(K), {
                icon: a(cl).chevronRight,
                size: "sm",
                class: "v-pagination__chevron",
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ]),
            _: 1
          }, 8, ["class", "loading", "disabled", "aria-label"])
        ], 2),
        a(n).hasMeta.value ? (d(), v("div", lg, [
          a(n).config.value.showPageSize ? (d(), v("div", ig, [
            y("span", og, A(a(n).config.value.pageSizeLabel), 1),
            L(a(Hn), {
              class: "v-pagination__page-size-dropdown",
              size: "sm",
              "model-value": String(a(n).config.value.pageSize),
              options: a(n).config.value.pageSizeDropdownItems,
              disabled: a(n).config.value.interactionDisabled,
              "aria-label": a(n).config.value.pageSizeLabel,
              "data-test-id": "v-pagination-page-size-dropdown",
              "onUpdate:modelValue": a(n).onPageSizeSelect
            }, null, 8, ["model-value", "options", "disabled", "aria-label", "onUpdate:modelValue"])
          ])) : m("", !0),
          a(n).config.value.showResultCount ? (d(), v("p", sg, A(a(n).config.value.resultCount), 1)) : m("", !0)
        ])) : m("", !0)
      ], 2)
    ], 16));
  }
}), dg = ["default", "primary", "subtle", "app"];
function ug(e) {
  const l = dg.includes(e.variant) ? e.variant : "default", t = e.items ?? [];
  return {
    size: e.size ?? "md",
    variant: l,
    title: e.title ?? "",
    items: t,
    bordered: e.bordered ?? !0,
    sticky: e.sticky ?? !1,
    disabled: !!(e.disabled || e.loading),
    loading: !!e.loading
  };
}
function cg(e, l) {
  const t = Ue(), i = g(() => ug(e)), n = T(e.activeItem ?? e.items?.[0]?.value);
  ce(
    () => e.activeItem,
    (f) => {
      f !== void 0 && (n.value = f);
    }
  );
  const o = g(() => !!t.leading), r = g(() => !!t.actions), s = g(() => !!(e.title || t.default)), c = g(() => ({
    class: [
      "v-top-bar",
      `v-top-bar--${i.value.size}`,
      `v-top-bar--${i.value.variant}`,
      {
        "v-top-bar--bordered": i.value.bordered,
        "v-top-bar--sticky": i.value.sticky,
        "v-top-bar--disabled": i.value.disabled,
        "v-top-bar--loading": i.value.loading,
        "v-top-bar--with-leading": o.value,
        "v-top-bar--with-actions": r.value
      }
    ],
    role: "banner",
    "aria-disabled": i.value.disabled || void 0,
    "aria-busy": i.value.loading || void 0,
    "aria-label": e.ariaLabel ?? (e.title ? void 0 : "Application header"),
    "data-test-id": "v-top-bar",
    "data-variant": i.value.variant,
    "data-size": i.value.size,
    "data-state": i.value.loading ? "loading" : i.value.disabled ? "disabled" : "default"
  }));
  function u(f) {
    i.value.disabled || (n.value = f, l("update:activeItem", f), l("select", f));
  }
  return { config: i, hasLeading: o, hasActions: r, hasTitle: s, activeItem: n, selectNav: u, rootAttrs: c };
}
function vl(e) {
  return {
    start: e.scrollLeft > 1,
    end: e.scrollLeft + e.clientWidth < e.scrollWidth - 1
  };
}
function vg(e) {
  const l = T(null), t = T(null), i = T(!1), n = T(!1), o = T(!1), r = T(!1);
  let s = null;
  function c() {
    const f = l.value;
    if (f) {
      const b = vl(f);
      i.value = b.start, n.value = b.end;
    }
    const h = t.value;
    if (h) {
      const b = vl(h);
      o.value = b.start, r.value = b.end;
    }
  }
  function u(f = !1) {
    const h = l.value, b = h?.querySelector('[aria-current="page"]');
    if (!h || !b) return;
    const _ = h.getBoundingClientRect(), $ = b.getBoundingClientRect(), k = 24;
    let w = 0;
    $.left < _.left + k ? w = $.left - _.left - k : $.right > _.right - k && (w = $.right - _.right + k), w !== 0 && (f && !Vn() && typeof h.scrollBy == "function" ? h.scrollBy({ left: w, behavior: "smooth" }) : h.scrollLeft += w), c();
  }
  return De(() => {
    if (u(), c(), typeof ResizeObserver < "u" && (l.value || t.value)) {
      let f = !0;
      s = new ResizeObserver(() => {
        f && (f = !1, u()), c();
      }), l.value && s.observe(l.value), t.value && s.observe(t.value);
    }
  }), xe(() => s?.disconnect()), ce(e, () => Ce(() => u(!0))), {
    navRef: l,
    contentRef: t,
    overflowStart: i,
    overflowEnd: n,
    contentOverflowStart: o,
    contentOverflowEnd: r,
    updateOverflow: c
  };
}
const fg = {
  key: 0,
  class: "v-top-bar__loader",
  "data-test-id": "v-top-bar-loader",
  "aria-hidden": "true"
}, gg = {
  key: 1,
  class: "v-top-bar__leading",
  "data-test-id": "v-top-bar-leading"
}, hg = ["data-overflow-start", "data-overflow-end"], mg = ["data-overflow-start", "data-overflow-end"], bg = {
  key: 0,
  class: "v-top-bar__title",
  "data-test-id": "v-top-bar-title"
}, pg = {
  key: 2,
  class: "v-top-bar__actions",
  "data-test-id": "v-top-bar-actions"
}, yg = /* @__PURE__ */ de({
  __name: "VTopBar",
  props: {
    title: {},
    disabled: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    bordered: { type: Boolean, default: !0 },
    sticky: { type: Boolean, default: !1 },
    size: { default: "md" },
    variant: { default: "default" },
    items: { default: () => [] },
    activeItem: {},
    ariaLabel: {}
  },
  emits: ["select", "update:activeItem"],
  setup(e, { emit: l }) {
    const n = cg(e, l), {
      navRef: o,
      contentRef: r,
      overflowStart: s,
      overflowEnd: c,
      contentOverflowStart: u,
      contentOverflowEnd: f,
      updateOverflow: h
    } = vg(n.activeItem);
    return (b, _) => (d(), v("header", pe(_e(a(n).rootAttrs.value)), [
      e.loading ? (d(), v("span", fg, [
        L(Le, {
          size: "xs",
          variant: "circular",
          "inherit-color": "",
          label: ""
        })
      ])) : m("", !0),
      a(n).hasLeading.value || b.$slots.leading ? (d(), v("div", gg, [
        F(b.$slots, "leading")
      ])) : m("", !0),
      y("div", {
        ref_key: "contentRef",
        ref: r,
        class: "v-top-bar__content",
        "data-overflow-start": a(u) || void 0,
        "data-overflow-end": a(f) || void 0,
        "data-test-id": "v-top-bar-content",
        onScrollPassive: _[1] || (_[1] = //@ts-ignore
        (...$) => a(h) && a(h)(...$))
      }, [
        a(n).config.value.items.length ? (d(), v("nav", {
          key: 0,
          ref_key: "navRef",
          ref: o,
          class: "v-top-bar__nav",
          "data-overflow-start": a(s) || void 0,
          "data-overflow-end": a(c) || void 0,
          onScrollPassive: _[0] || (_[0] = //@ts-ignore
          (...$) => a(h) && a(h)(...$)),
          "data-test-id": "v-top-bar-nav",
          "aria-label": "Primary"
        }, [
          (d(!0), v(X, null, le(a(n).config.value.items, ($) => (d(), U(ae, {
            key: $.value,
            variant: "ghost",
            size: "sm",
            class: ve(["v-top-bar__nav-item", { "v-top-bar__nav-item--active": a(n).activeItem.value === $.value }]),
            "aria-current": a(n).activeItem.value === $.value ? "page" : void 0,
            "data-test-id": `v-top-bar-nav-item-${$.value}`,
            disabled: a(n).config.value.disabled || void 0,
            onClick: (k) => a(n).selectNav($.value)
          }, {
            default: N(() => [
              re(A($.label), 1)
            ]),
            _: 2
          }, 1032, ["class", "aria-current", "data-test-id", "disabled", "onClick"]))), 128))
        ], 40, mg)) : m("", !0),
        F(b.$slots, "default", {}, () => [
          e.title ? (d(), v("h1", bg, A(e.title), 1)) : m("", !0)
        ])
      ], 40, hg),
      a(n).hasActions.value || b.$slots.actions ? (d(), v("div", pg, [
        F(b.$slots, "actions")
      ])) : m("", !0)
    ], 16));
  }
}), _g = ["sm", "md", "lg"], kg = ["default", "primary", "subtle"], wg = [
  {
    value: "file",
    label: "File",
    children: [
      { value: "new", label: "New", shortcut: "⌘N" },
      { value: "open", label: "Open…", shortcut: "⌘O" },
      { value: "divider-1", label: "", divider: !0 },
      { value: "save", label: "Save", shortcut: "⌘S" },
      { value: "save-as", label: "Save As…", shortcut: "⇧⌘S" },
      { value: "divider-2", label: "", divider: !0 },
      { value: "quit", label: "Quit", shortcut: "⌘Q" }
    ]
  },
  {
    value: "edit",
    label: "Edit",
    children: [
      { value: "undo", label: "Undo", shortcut: "⌘Z" },
      { value: "redo", label: "Redo", shortcut: "⇧⌘Z" },
      { value: "divider-edit-1", label: "", divider: !0 },
      { value: "cut", label: "Cut", shortcut: "⌘X" },
      { value: "copy", label: "Copy", shortcut: "⌘C" },
      { value: "paste", label: "Paste", shortcut: "⌘V" }
    ]
  },
  {
    value: "view",
    label: "View",
    children: [
      { value: "zoom-in", label: "Zoom In", shortcut: "⌘+" },
      { value: "zoom-out", label: "Zoom Out", shortcut: "⌘-" },
      { value: "divider-view-1", label: "", divider: !0 },
      { value: "fullscreen", label: "Enter Full Screen", shortcut: "⌃⌘F" }
    ]
  },
  {
    value: "help",
    label: "Help",
    children: [
      { value: "docs", label: "Documentation" },
      { value: "shortcuts", label: "Keyboard Shortcuts" },
      { value: "divider-help-1", label: "", divider: !0 },
      { value: "about", label: "About" }
    ]
  }
];
function $g(e) {
  const l = _g.includes(e.size) ? e.size : "md", t = kg.includes(e.variant) ? e.variant : "default";
  return {
    size: l,
    variant: t,
    items: e.items ?? wg,
    disabled: !!(e.disabled || e.loading),
    loading: !!e.loading,
    openOnHover: !!e.openOnHover,
    hoverDelay: e.hoverDelay ?? 150
  };
}
function Bt(e) {
  return e.filter((l) => !l.divider && !l.disabled);
}
function fl(e) {
  return e.filter((l) => !l.disabled);
}
function Cg(e, l) {
  const t = g(() => $g(e)), i = T(null), n = T(null), o = T({}), r = T(null), s = T("bottom-start"), c = T({ top: 0, left: 0 }), u = T(!1);
  let f = null, h = null;
  const b = g(
    () => t.value.items.find((R) => R.value === i.value) ?? null
  ), _ = g(() => ({
    position: "fixed",
    top: `${c.value.top}px`,
    left: `${c.value.left}px`,
    zIndex: 1e3,
    margin: 0,
    visibility: u.value ? "visible" : "hidden"
  })), $ = (R) => {
    r.value = R;
  }, k = (R, q) => {
    o.value[R] = q;
  }, w = () => {
    f && (clearTimeout(f), f = null), h && (clearTimeout(h), h = null);
  }, z = (R) => {
    const q = o.value[R];
    q && document.contains(q) && q.focus();
  }, B = (R) => {
    Ce(() => {
      document.querySelector(`[data-test-id="menu-bar-item-${R}"]`)?.focus();
    });
  }, V = (R) => {
    const q = R.filter((G) => !G.divider).length, D = R.filter((G) => G.divider).length;
    return q * 36 + D * 9 + 8;
  }, H = () => {
    const R = b.value;
    if (!R) return;
    const q = o.value[R.value];
    if (!q) return;
    const D = q.getBoundingClientRect();
    let G = r.value?.getBoundingClientRect();
    (!G || G.width === 0 || G.height === 0) && (G = new DOMRect(0, 0, 200, V(R.children)));
    const fe = Bi(D, G, "start");
    s.value = fe.placement, c.value = { top: fe.top, left: fe.left }, u.value = !0;
  }, I = () => {
    u.value = !1, Ce(() => {
      H(), requestAnimationFrame(() => {
        H(), requestAnimationFrame(H);
      });
    });
  }, E = (R) => {
    t.value.disabled || (i.value = R, n.value = null, l("open-change", R), R || (u.value = !1));
  }, W = () => E(null), x = (R) => {
    if (t.value.disabled || R.disabled) return;
    if (i.value === R.value) {
      W();
      return;
    }
    E(R.value);
    const q = Bt(R.children)[0];
    q && B(q.value);
  }, S = (R) => {
    if (t.value.disabled || R.disabled || R.divider) return;
    if (R.children?.length) {
      n.value = R.value;
      const D = Bt(R.children)[0];
      D && B(D.value);
      return;
    }
    l("select", R.value);
    const q = i.value;
    W(), q && Ce(() => z(q));
  }, M = () => fl(t.value.items).map((R) => o.value[R.value]).filter((R) => !!(R && document.contains(R))), O = (R, q) => {
    const D = fl(t.value.items), G = D.findIndex((he) => he.value === R);
    if (G === -1) return;
    const fe = D[(G + q + D.length) % D.length];
    z(fe.value);
  }, Y = (R, q) => {
    if (!(t.value.disabled || q.disabled)) {
      if (R.key === "Enter" || R.key === " ") {
        if (R.preventDefault(), i.value !== q.value) {
          E(q.value);
          const D = Bt(q.children)[0];
          D && B(D.value);
        } else
          W();
        return;
      }
      if (R.key === "ArrowRight") {
        R.preventDefault(), R.stopPropagation(), O(q.value, 1);
        return;
      }
      if (R.key === "ArrowLeft") {
        R.preventDefault(), R.stopPropagation(), O(q.value, -1);
        return;
      }
      if (R.key === "ArrowDown" && i.value !== q.value) {
        R.preventDefault(), E(q.value);
        const D = Bt(q.children)[0];
        D && B(D.value);
        return;
      }
      R.key === "Escape" && i.value === q.value && (R.preventDefault(), W(), z(q.value));
    }
  }, te = (R, q, D) => {
    const G = Bt(D), fe = G.findIndex((he) => he.value === q.value);
    if (R.key === "Escape") {
      if (R.preventDefault(), n.value) {
        n.value = null, B(q.value);
        return;
      }
      const he = i.value;
      W(), he && z(he);
    } else if (R.key === "ArrowDown") {
      R.preventDefault();
      const he = G[(fe + 1) % G.length];
      B(he.value);
    } else if (R.key === "ArrowUp") {
      R.preventDefault();
      const he = G[(fe - 1 + G.length) % G.length];
      B(he.value);
    } else if (R.key === "Home")
      R.preventDefault(), B(G[0].value);
    else if (R.key === "End")
      R.preventDefault(), B(G[G.length - 1].value);
    else if (R.key === "ArrowRight" && q.children?.length) {
      R.preventDefault(), n.value = q.value;
      const he = Bt(q.children)[0];
      he && B(he.value);
    } else if (R.key === "ArrowLeft" && n.value) {
      R.preventDefault();
      const he = b.value?.children.find((ze) => ze.value === n.value);
      n.value = null, he && B(he.value);
    } else R.key === "Enter" || R.key === " " ? (R.preventDefault(), S(q)) : R.key === "Tab" && W();
  }, Q = (R) => {
    !t.value.openOnHover || t.value.disabled || R.disabled || (w(), f = setTimeout(() => {
      E(R.value), I();
    }, t.value.hoverDelay));
  }, ne = () => {
    t.value.openOnHover && (w(), h = setTimeout(() => {
      W();
    }, t.value.hoverDelay));
  }, Z = () => {
    t.value.openOnHover && w();
  }, se = () => {
    t.value.openOnHover && (w(), h = setTimeout(() => {
      W();
    }, t.value.hoverDelay));
  }, me = (R) => {
    const q = R.target, D = i.value;
    !D || o.value[D]?.contains(q) || r.value?.contains(q) || W();
  }, ge = (R) => {
    if (!i.value || R.key !== "Escape") return;
    R.preventDefault();
    const q = i.value;
    W(), z(q);
  }, P = () => {
    document.addEventListener("mousedown", me), document.addEventListener("keydown", ge), window.addEventListener("resize", H), window.addEventListener("scroll", H, !0);
  }, p = () => {
    document.removeEventListener("mousedown", me), document.removeEventListener("keydown", ge), window.removeEventListener("resize", H), window.removeEventListener("scroll", H, !0);
  };
  ce(i, (R) => {
    R ? (I(), P()) : (p(), u.value = !1);
  }), xe(() => {
    w(), p();
  });
  const C = g(() => ({
    class: [
      "v-menu-bar",
      `v-menu-bar--${t.value.size}`,
      `v-menu-bar--${t.value.variant}`,
      {
        "v-menu-bar--disabled": t.value.disabled,
        "v-menu-bar--loading": t.value.loading,
        "v-menu-bar--open": !!i.value
      }
    ],
    role: "menubar",
    "aria-disabled": t.value.disabled || void 0,
    "aria-busy": t.value.loading || void 0,
    "aria-label": e.ariaLabel ?? "Menu bar",
    "data-test-id": "v-menu-bar",
    "data-variant": t.value.variant,
    "data-size": t.value.size,
    "data-state": t.value.loading ? "loading" : t.value.disabled ? "disabled" : i.value ? "open" : "default"
  })), j = (R) => ({
    class: [
      "v-menu-bar__trigger",
      {
        "v-menu-bar__trigger--open": i.value === R.value,
        "v-menu-bar__trigger--disabled": R.disabled
      }
    ],
    type: "button",
    "aria-haspopup": "menu",
    "aria-expanded": i.value === R.value,
    "aria-disabled": R.disabled || t.value.disabled || void 0,
    "data-test-id": `menu-bar-trigger-${R.value}`,
    "data-menu-bar-focusable": "true",
    disabled: R.disabled || t.value.disabled || void 0,
    onClick: () => x(R),
    onKeydown: (q) => Y(q, R),
    onMouseenter: () => Q(R),
    onMouseleave: ne
  }), ie = g(() => ({
    class: [
      "v-dropdown-menu__menu",
      "v-menu-bar__menu",
      `v-dropdown-menu__menu--${s.value}`,
      {
        "v-dropdown-menu__menu--open": !!i.value,
        // Sem isto o painel (overflow: auto) recortava o submenu, que é absoluto ao lado.
        "v-dropdown-menu__menu--has-submenu": !!b.value?.children?.some((R) => R.children?.length)
      }
    ],
    role: "menu",
    "data-test-id": "menu-bar-panel",
    onMouseenter: Z,
    onMouseleave: se,
    onKeydown: (R) => {
      if (R.key === "Escape") {
        R.preventDefault();
        const q = i.value;
        W(), q && z(q);
      }
    }
  }));
  return {
    config: t,
    openMenuValue: i,
    openMenu: b,
    activeSubmenu: n,
    bindMenuRef: $,
    bindTriggerRef: k,
    rootAttrs: C,
    triggerAttrs: j,
    menuAttrs: ie,
    itemAttrs: (R, q) => ({
      class: [
        "v-dropdown-menu__item",
        "v-menu-bar__item",
        {
          "v-dropdown-menu__item--selected": R.selected,
          "v-dropdown-menu__item--destructive": R.destructive,
          "v-dropdown-menu__item--disabled": R.disabled,
          "v-dropdown-menu__item--submenu": !!R.children?.length
        }
      ],
      role: "menuitem",
      type: "button",
      "aria-disabled": R.disabled || void 0,
      "aria-haspopup": R.children?.length ? "menu" : void 0,
      "aria-expanded": R.children?.length ? n.value === R.value : void 0,
      tabindex: R.disabled ? -1 : 0,
      "data-test-id": R.destructive ? "menu-bar-item-destructive" : R.disabled ? "menu-bar-item-disabled" : R.selected ? "menu-bar-item-selected" : `menu-bar-item-${R.value}`,
      onClick: () => S(R),
      onKeydown: (D) => te(D, R, q),
      onMouseenter: () => {
        R.children?.length && (n.value = R.value);
      }
    }),
    menuPositionStyle: _,
    menuPlacement: s,
    onBarKeydown: (R) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(R.key)) return;
      const q = M();
      if (q.length === 0) return;
      const D = document.activeElement, G = q.findIndex((he) => he === D);
      let fe = null;
      R.key === "ArrowRight" ? fe = G === -1 ? 0 : (G + 1) % q.length : R.key === "ArrowLeft" ? fe = G === -1 ? q.length - 1 : (G - 1 + q.length) % q.length : R.key === "Home" ? fe = 0 : R.key === "End" && (fe = q.length - 1), fe !== null && (R.preventDefault(), q[fe]?.focus());
    },
    closeMenu: W,
    toggleMenu: x,
    selectItem: S
  };
}
const zg = { class: "v-menu-bar__trigger-label" }, Ig = ["data-placement"], xg = {
  key: 0,
  class: "v-dropdown-menu__separator",
  role: "separator",
  "data-test-id": "menu-bar-separator"
}, Lg = {
  key: 1,
  class: "v-dropdown-menu__item-wrap"
}, Sg = { class: "v-dropdown-menu__item-label v-menu-bar__item-label" }, Ag = {
  key: 0,
  class: "v-dropdown-menu__submenu",
  role: "menu",
  "data-test-id": "menu-bar-submenu"
}, Mg = { class: "v-dropdown-menu__item-label v-menu-bar__item-label" }, qC = /* @__PURE__ */ de({
  __name: "VMenuBar",
  props: {
    items: {},
    disabled: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    size: { default: "md" },
    variant: { default: "default" },
    ariaLabel: {},
    openOnHover: { type: Boolean, default: !1 },
    hoverDelay: { default: 150 }
  },
  emits: ["select", "open-change"],
  setup(e, { emit: l }) {
    const t = e, i = l, {
      config: n,
      openMenu: o,
      activeSubmenu: r,
      bindMenuRef: s,
      bindTriggerRef: c,
      rootAttrs: u,
      triggerAttrs: f,
      menuAttrs: h,
      itemAttrs: b,
      menuPositionStyle: _,
      menuPlacement: $,
      onBarKeydown: k
    } = Cg(t, i);
    function w(z) {
      return z.children ?? [];
    }
    return (z, B) => (d(), v("div", oe(a(u), {
      onKeydown: B[0] || (B[0] = //@ts-ignore
      (...V) => a(k) && a(k)(...V))
    }), [
      e.loading ? (d(), U(Le, {
        key: 0,
        size: "xs",
        label: "",
        "inherit-color": "",
        class: "v-menu-bar__loader",
        "data-test-id": "menu-bar-loader"
      })) : m("", !0),
      F(z.$slots, "default", {}, () => [
        (d(!0), v(X, null, le(a(n).items, (V) => (d(), v("button", oe({
          key: V.value,
          ref_for: !0,
          ref: (H) => a(c)(V.value, H)
        }, { ref_for: !0 }, a(f)(V)), [
          y("span", zg, A(V.label), 1)
        ], 16))), 128))
      ]),
      (d(), U(tt, { to: "body" }, [
        L(Ie, { name: "v-overlay" }, {
          default: N(() => [
            a(o) ? (d(), v("div", oe({
              key: 0,
              ref: a(s),
              style: a(_)
            }, a(h), { "data-placement": a($) }), [
              (d(!0), v(X, null, le(a(o).children, (V) => (d(), v(X, {
                key: V.value
              }, [
                V.divider ? (d(), v("div", xg)) : (d(), v("div", Lg, [
                  y("button", oe({ ref_for: !0 }, a(b)(V, a(o).children)), [
                    V.selected ? (d(), U(a(K), {
                      key: 0,
                      icon: a(pt).check,
                      size: "sm",
                      class: "v-dropdown-menu__check",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])) : m("", !0),
                    V.icon && a(bt)(V.icon) ? (d(), U(a(K), {
                      key: 1,
                      icon: a(bt)(V.icon),
                      size: "sm",
                      class: "v-dropdown-menu__item-icon"
                    }, null, 8, ["icon"])) : m("", !0),
                    y("span", Sg, A(V.label), 1),
                    V.shortcut ? (d(), U(At, {
                      key: 2,
                      class: "v-menu-bar__shortcut",
                      keys: V.shortcut,
                      "data-test-id": "menu-bar-shortcut"
                    }, null, 8, ["keys"])) : m("", !0),
                    V.children?.length ? (d(), U(a(K), {
                      key: 3,
                      icon: a(pt).chevronRight,
                      size: "sm",
                      class: "v-dropdown-menu__submenu-chevron",
                      "data-test-id": "menu-bar-submenu-trigger",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])) : m("", !0)
                  ], 16),
                  L(Ie, { name: "v-dropdown-submenu" }, {
                    default: N(() => [
                      V.children?.length && a(r) === V.value ? (d(), v("div", Ag, [
                        (d(!0), v(X, null, le(w(V), (H) => (d(), v("button", oe({
                          key: H.value
                        }, { ref_for: !0 }, a(b)(H, w(V))), [
                          H.selected ? (d(), U(a(K), {
                            key: 0,
                            icon: a(pt).check,
                            size: "sm",
                            class: "v-dropdown-menu__check",
                            "aria-hidden": "true"
                          }, null, 8, ["icon"])) : m("", !0),
                          H.icon && a(bt)(H.icon) ? (d(), U(a(K), {
                            key: 1,
                            icon: a(bt)(H.icon),
                            size: "sm",
                            class: "v-dropdown-menu__item-icon"
                          }, null, 8, ["icon"])) : m("", !0),
                          y("span", Mg, A(H.label), 1),
                          H.shortcut ? (d(), U(At, {
                            key: 2,
                            class: "v-menu-bar__shortcut",
                            keys: H.shortcut,
                            "data-test-id": "menu-bar-shortcut"
                          }, null, 8, ["keys"])) : m("", !0)
                        ], 16))), 128))
                      ])) : m("", !0)
                    ]),
                    _: 2
                  }, 1024)
                ]))
              ], 64))), 128))
            ], 16, Ig)) : m("", !0)
          ]),
          _: 1
        })
      ]))
    ], 16));
  }
}), Vg = ["sm", "md", "lg"], Tg = Ei, cn = pt;
function Eg(e) {
  return bt(e);
}
function Bg(e) {
  return {
    size: Vg.includes(e.size) ? e.size : "md",
    items: e.items ?? Tg,
    disabled: !!(e.disabled || e.loading),
    loading: !!e.loading
  };
}
function Dg(e, l, t, i = 8, n = typeof window < "u" ? window.innerHeight : 768, o = typeof window < "u" ? window.innerWidth : 1024) {
  let r = e, s = l;
  return r + t.width > o - i && (r = o - t.width - i), s + t.height > n - i && (s = n - t.height - i), r = Math.max(i, r), s = Math.max(i, s), { top: s, left: r };
}
function wa(e) {
  return e.filter((l) => !l.divider && !l.disabled);
}
function Rg(e, l) {
  const t = g(() => Bg(e)), i = T(!!e.modelValue), n = T(null), o = T(null), r = T(null), s = T({ top: e.y ?? 0, left: e.x ?? 0 }), c = T(!1), u = T({ x: 0, y: 0 });
  let f = { top: e.y ?? 0, left: e.x ?? 0 };
  const h = T(null);
  let b = "", _ = null;
  const $ = g(() => ({
    position: "fixed",
    top: `${s.value.top}px`,
    left: `${s.value.left}px`,
    zIndex: 1e3,
    margin: 0,
    transformOrigin: `${u.value.x}px ${u.value.y}px`,
    visibility: c.value ? "visible" : "hidden"
  })), k = (P) => {
    o.value = P;
  }, w = (P) => {
    r.value = P;
  }, z = () => {
    const P = t.value.items.filter((C) => !C.divider).length, p = t.value.items.filter((C) => C.divider).length;
    return P * 36 + p * 9 + 8;
  }, B = g(() => wa(t.value.items)), V = () => {
    b = "", _ && (clearTimeout(_), _ = null);
  }, H = (P) => {
    t.value.disabled || (i.value = P, l("update:modelValue", P), l("open-change", P), P || (n.value = null, V()));
  }, I = (P, p, C) => {
    t.value.disabled || (s.value = { top: p, left: P }, l("update:x", P), l("update:y", p), C && (h.value = C), H(!0), Ce(() => {
      const j = B.value[0];
      j && E(j.value);
    }));
  }, E = (P) => {
    Ce(() => {
      document.querySelector(`[data-item-value="${P}"]`)?.focus();
    });
  }, W = () => {
    const P = h.value;
    P && document.contains(P) && P.focus();
  }, x = (P) => {
    if (!(t.value.disabled || P.disabled || P.divider)) {
      if (P.children?.length) {
        n.value = P.value;
        const p = wa(P.children)[0];
        p && E(p.value);
        return;
      }
      l("select", P.value), H(!1), Ce(W);
    }
  }, S = (P) => {
    t.value.disabled || (P.preventDefault(), I(P.clientX, P.clientY, P.currentTarget));
  }, M = (P, p, C) => {
    const j = wa(C), ie = j.findIndex((ue) => ue.value === p.value);
    if (P.key === "Escape") {
      if (P.preventDefault(), n.value) {
        n.value = null, E(p.value);
        return;
      }
      H(!1), W();
    } else if (P.key === "ArrowDown") {
      P.preventDefault();
      const ue = j[(ie + 1) % j.length];
      E(ue.value);
    } else if (P.key === "ArrowUp") {
      P.preventDefault();
      const ue = j[(ie - 1 + j.length) % j.length];
      E(ue.value);
    } else if (P.key === "Home")
      P.preventDefault(), E(j[0].value);
    else if (P.key === "End")
      P.preventDefault(), E(j[j.length - 1].value);
    else if (P.key === "ArrowRight" && p.children?.length) {
      P.preventDefault(), n.value = p.value;
      const ue = wa(p.children)[0];
      ue && E(ue.value);
    } else if (P.key === "ArrowLeft" && n.value) {
      P.preventDefault();
      const ue = t.value.items.find((J) => J.value === n.value);
      n.value = null, ue && E(ue.value);
    } else if (P.key === "Enter" || P.key === " ")
      P.preventDefault(), x(p);
    else if (P.key.length === 1 && !P.ctrlKey && !P.metaKey && !P.altKey) {
      P.preventDefault(), b += P.key.toLowerCase(), _ && clearTimeout(_), _ = setTimeout(() => {
        b = "", _ = null;
      }, 500);
      const ue = j.find((J) => J.label.toLowerCase().startsWith(b));
      ue && E(ue.value);
    }
  }, O = (P) => {
    const p = P.target;
    o.value?.contains(p) || r.value?.contains(p) || H(!1);
  }, Y = () => {
    const P = s.value.left, p = s.value.top;
    let C = r.value?.getBoundingClientRect();
    (!C || C.width === 0 || C.height === 0) && (C = new DOMRect(0, 0, 200, z()));
    const j = Dg(P, p, C);
    s.value = { top: j.top, left: j.left }, u.value = {
      x: Math.max(0, Math.round(f.left - j.left)),
      y: Math.max(0, Math.round(f.top - j.top))
    }, c.value = !0;
  }, te = () => {
    c.value = !1, f = { ...s.value }, Ce(() => {
      Y(), requestAnimationFrame(() => {
        Y(), requestAnimationFrame(Y);
      });
    });
  }, Q = (P) => {
    !i.value || P.key !== "Escape" || (P.preventDefault(), H(!1), W());
  }, ne = () => {
    document.addEventListener("mousedown", O), document.addEventListener("keydown", Q), window.addEventListener("resize", Y), window.addEventListener("scroll", Y, !0);
  }, Z = () => {
    document.removeEventListener("mousedown", O), document.removeEventListener("keydown", Q), window.removeEventListener("resize", Y), window.removeEventListener("scroll", Y, !0);
  };
  ce(
    () => e.modelValue,
    (P) => {
      P !== void 0 && (i.value = P, P && (e.x !== void 0 && (s.value.left = e.x), e.y !== void 0 && (s.value.top = e.y), te()));
    }
  ), ce(
    () => [e.x, e.y],
    ([P, p]) => {
      P !== void 0 && (s.value.left = P), p !== void 0 && (s.value.top = p), i.value && te();
    }
  ), ce(i, (P) => {
    P ? (te(), ne()) : Z();
  }), xe(() => {
    Z(), V();
  });
  const se = g(() => ({
    class: [
      "v-context-menu",
      `v-context-menu--${t.value.size}`,
      {
        "v-context-menu--open": i.value,
        "v-context-menu--loading": t.value.loading
      }
    ],
    "data-test-id": "v-context-menu",
    "data-size": t.value.size,
    "data-state": t.value.loading ? "loading" : t.value.disabled ? "disabled" : i.value ? "open" : "default",
    "aria-disabled": t.value.disabled || void 0,
    "aria-busy": t.value.loading || void 0,
    onContextmenu: S
  })), me = g(() => ({
    class: [
      "v-context-menu__menu",
      `v-context-menu__menu--${t.value.size}`,
      { "v-context-menu__menu--open": i.value }
    ],
    role: "menu",
    "aria-label": e.ariaLabel,
    "data-test-id": "context-menu",
    onKeydown: (P) => {
      P.key === "Escape" && (P.preventDefault(), H(!1), W());
    }
  }));
  return {
    config: t,
    isOpen: i,
    activeSubmenu: n,
    bindRootRef: k,
    bindMenuRef: w,
    rootAttrs: se,
    menuAttrs: me,
    itemAttrs: (P, p) => ({
      class: [
        "v-context-menu__item",
        {
          "v-context-menu__item--selected": P.selected,
          "v-context-menu__item--destructive": P.destructive,
          "v-context-menu__item--disabled": P.disabled,
          "v-context-menu__item--submenu": !!P.children?.length
        }
      ],
      role: "menuitem",
      type: "button",
      "aria-disabled": P.disabled || void 0,
      "aria-haspopup": P.children?.length ? "menu" : void 0,
      "aria-expanded": P.children?.length ? n.value === P.value : void 0,
      tabindex: P.disabled ? -1 : 0,
      "data-item-value": P.value,
      "data-test-id": P.destructive ? "context-menu-item-destructive" : P.disabled ? "context-menu-item-disabled" : P.selected ? "context-menu-item-selected" : `context-menu-item-${P.value}`,
      onClick: () => x(P),
      onKeydown: (C) => M(C, P, p),
      onMouseenter: () => {
        P.children?.length && (n.value = P.value);
      }
    }),
    menuPositionStyle: $,
    openAt: I,
    setOpen: H,
    selectItem: x,
    resolveContextMenuIcon: Eg
  };
}
const Pg = {
  key: 0,
  class: "v-context-menu__separator",
  role: "separator",
  "data-test-id": "context-menu-separator"
}, Og = {
  key: 1,
  class: "v-context-menu__item-wrap"
}, Ng = { class: "v-context-menu__item-label" }, Hg = {
  key: 0,
  class: "v-context-menu__submenu",
  role: "menu",
  "data-test-id": "context-menu-submenu"
}, Kg = { class: "v-context-menu__item-label" }, YC = /* @__PURE__ */ de({
  __name: "VContextMenu",
  props: {
    modelValue: { type: Boolean },
    x: {},
    y: {},
    items: {},
    disabled: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    size: { default: "md" },
    ariaLabel: {}
  },
  emits: ["update:modelValue", "update:x", "update:y", "open-change", "select"],
  setup(e, { emit: l }) {
    const t = e, i = l, {
      config: n,
      isOpen: o,
      activeSubmenu: r,
      bindRootRef: s,
      bindMenuRef: c,
      rootAttrs: u,
      menuAttrs: f,
      itemAttrs: h,
      menuPositionStyle: b,
      resolveContextMenuIcon: _
    } = Rg(t, i);
    function $(k) {
      return k.children ?? [];
    }
    return (k, w) => (d(), v(X, null, [
      y("div", oe({ ref: a(s) }, a(u)), [
        e.loading ? (d(), U(Le, {
          key: 0,
          size: "xs",
          "inherit-color": "",
          class: "v-context-menu__loader",
          "data-test-id": "context-menu-loader",
          "aria-hidden": "true"
        })) : m("", !0),
        F(k.$slots, "default")
      ], 16),
      (d(), U(tt, { to: "body" }, [
        L(Ie, { name: "v-context-menu" }, {
          default: N(() => [
            a(o) ? (d(), v("div", oe({
              key: 0,
              ref: a(c),
              style: a(b)
            }, a(f)), [
              k.$slots.menu ? F(k.$slots, "menu", {}, void 0, void 0, 0) : (d(!0), v(X, { key: 1 }, le(a(n).items, (z) => (d(), v(X, {
                key: z.value
              }, [
                z.divider ? (d(), v("div", Pg)) : (d(), v("div", Og, [
                  y("button", oe({ ref_for: !0 }, a(h)(z, a(n).items)), [
                    z.selected ? (d(), U(a(K), {
                      key: 0,
                      icon: a(cn).check,
                      size: "sm",
                      class: "v-context-menu__check",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])) : m("", !0),
                    z.icon && a(_)(z.icon) ? (d(), U(a(K), {
                      key: 1,
                      icon: a(_)(z.icon),
                      size: "sm",
                      class: "v-context-menu__item-icon"
                    }, null, 8, ["icon"])) : m("", !0),
                    y("span", Ng, A(z.label), 1),
                    z.children?.length ? (d(), U(a(K), {
                      key: 2,
                      icon: a(cn).chevronRight,
                      size: "sm",
                      class: "v-context-menu__submenu-chevron",
                      "data-test-id": "context-menu-submenu-trigger",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])) : m("", !0)
                  ], 16),
                  L(Ie, { name: "v-context-submenu" }, {
                    default: N(() => [
                      z.children?.length && a(r) === z.value ? (d(), v("div", Hg, [
                        (d(!0), v(X, null, le($(z), (B) => (d(), v("button", oe({
                          key: B.value
                        }, { ref_for: !0 }, a(h)(B, $(z))), [
                          B.selected ? (d(), U(a(K), {
                            key: 0,
                            icon: a(cn).check,
                            size: "sm",
                            class: "v-context-menu__check",
                            "aria-hidden": "true"
                          }, null, 8, ["icon"])) : m("", !0),
                          B.icon && a(_)(B.icon) ? (d(), U(a(K), {
                            key: 1,
                            icon: a(_)(B.icon),
                            size: "sm",
                            class: "v-context-menu__item-icon"
                          }, null, 8, ["icon"])) : m("", !0),
                          y("span", Kg, A(B.label), 1)
                        ], 16))), 128))
                      ])) : m("", !0)
                    ]),
                    _: 2
                  }, 1024)
                ]))
              ], 64))), 128))
            ], 16)) : m("", !0)
          ]),
          _: 3
        })
      ]))
    ], 64));
  }
}), Fg = Se, Ug = ["sm", "md", "lg"], Zg = [
  { value: "account", label: "Account" },
  { value: "profile", label: "Profile" },
  { value: "review", label: "Review" },
  { value: "confirm", label: "Confirm" }
];
function jg(e, l) {
  return e < l ? "completed" : e === l ? "current" : "upcoming";
}
function Gg(e, l) {
  const t = Math.max(
    0,
    e.findIndex((i) => i.value === l)
  );
  return {
    currentIndex: t,
    steps: e.map((i, n) => ({
      ...i,
      index: n,
      state: jg(n, t)
    }))
  };
}
function Wg(e) {
  const l = Ug.includes(e.size) ? e.size : "md", t = e.steps ?? Zg, i = Gg(t, e.modelValue ?? t[0]?.value);
  return {
    size: l,
    variant: e.variant ?? "default",
    steps: i.steps,
    currentIndex: i.currentIndex,
    currentValue: i.steps[i.currentIndex]?.value ?? t[0]?.value,
    disabled: !!(e.disabled || e.loading),
    loading: !!e.loading,
    running: !!e.running,
    progress: typeof e.progress == "number" && Number.isFinite(e.progress) ? Math.min(1, Math.max(0, e.progress)) : null
  };
}
function qg(e, l) {
  const t = g(() => Wg(e)), i = g(() => ({
    class: [
      "v-stepper",
      `v-stepper--${t.value.size}`,
      `v-stepper--${t.value.variant}`,
      {
        "v-stepper--disabled": t.value.disabled,
        "v-stepper--loading": t.value.loading,
        "v-stepper--running": t.value.running
      }
    ],
    role: "navigation",
    "aria-label": e.ariaLabel ?? "Progress",
    "aria-disabled": t.value.disabled || void 0,
    "aria-busy": t.value.loading || void 0,
    "data-test-id": "v-stepper",
    "data-size": t.value.size,
    "data-variant": t.value.variant,
    "data-state": t.value.loading ? "loading" : t.value.disabled ? "disabled" : "default"
  }));
  function n(f) {
    const h = t.value.disabled || f.disabled;
    return {
      class: [
        "v-stepper__step",
        `v-stepper__step--${f.state}`,
        { "v-stepper__step--disabled": h }
      ],
      "data-test-id": `v-stepper-step-${f.value}`,
      "data-state": f.state,
      "aria-current": f.state === "current" ? "step" : void 0,
      "aria-disabled": h || void 0
    };
  }
  function o(f) {
    const h = t.value.disabled || f.disabled;
    return {
      class: [
        "v-stepper__marker",
        `v-stepper__marker--${f.state}`
      ],
      type: "button",
      disabled: h || void 0,
      tabindex: f.state === "current" ? 0 : -1,
      "aria-label": `${f.label}, step ${f.index + 1} of ${t.value.steps.length}`,
      "data-test-id": `v-stepper-marker-${f.value}`
    };
  }
  function r(f) {
    return {
      class: [
        "v-stepper__connector",
        {
          "v-stepper__connector--completed": f.state === "completed",
          "v-stepper__connector--progress": f.state === "current" && t.value.progress !== null
        }
      ],
      style: f.state === "current" && t.value.progress !== null ? { "--v-stepper-progress": String(t.value.progress) } : void 0,
      "aria-hidden": !0,
      "data-test-id": `v-stepper-connector-${f.value}`
    };
  }
  function s(f) {
    t.value.disabled || f.disabled || (l("update:modelValue", f.value), l("step-click", f));
  }
  function c(f, h) {
    if (t.value.disabled || h.disabled) return;
    const b = t.value.steps, _ = b.findIndex(($) => $.value === h.value);
    if (f.key === "Enter" || f.key === " ") {
      f.preventDefault(), s(h);
      return;
    }
    if (f.key === "ArrowRight" || f.key === "ArrowDown") {
      f.preventDefault();
      const $ = b.slice(_ + 1).find((k) => !k.disabled);
      $ && u($.value);
      return;
    }
    if (f.key === "ArrowLeft" || f.key === "ArrowUp") {
      f.preventDefault();
      const $ = [...b.slice(0, _)].reverse().find((k) => !k.disabled);
      $ && u($.value);
    }
  }
  function u(f) {
    if (typeof document > "u") return;
    document.querySelector(`[data-test-id="v-stepper-marker-${f}"]`)?.focus();
  }
  return {
    config: t,
    rootAttrs: i,
    stepAttrs: n,
    markerAttrs: o,
    connectorAttrs: r,
    onStepClick: s,
    onStepKeydown: c
  };
}
const Yg = {
  class: "v-stepper__list",
  "data-test-id": "v-stepper-list"
}, Xg = { class: "v-stepper__step-content" }, Qg = {
  key: 2,
  class: "v-stepper__index"
}, Jg = { class: "v-stepper__text" }, eh = {
  class: "v-stepper__label",
  "data-test-id": "v-stepper-label"
}, th = {
  key: 0,
  class: "v-stepper__description",
  "data-test-id": "v-stepper-description"
}, ah = {
  key: 1,
  class: "v-stepper__meta",
  "data-test-id": "v-stepper-meta"
}, XC = /* @__PURE__ */ de({
  __name: "VStepper",
  props: {
    modelValue: {},
    steps: {},
    disabled: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    running: { type: Boolean, default: !1 },
    progress: { default: void 0 },
    size: { default: "md" },
    variant: { default: "default" },
    ariaLabel: {}
  },
  emits: ["update:modelValue", "step-click"],
  setup(e, { emit: l }) {
    const n = qg(e, l);
    return (o, r) => (d(), v("nav", pe(_e(a(n).rootAttrs.value)), [
      e.loading ? (d(), U(a(Le), {
        key: 0,
        class: "v-stepper__loader",
        "data-test-id": "v-stepper-loader",
        size: "xs",
        variant: "circular",
        "inherit-color": "",
        label: ""
      })) : m("", !0),
      y("ol", Yg, [
        (d(!0), v(X, null, le(a(n).config.value.steps, (s, c) => (d(), v("li", oe({
          key: s.value
        }, { ref_for: !0 }, a(n).stepAttrs(s)), [
          y("div", Xg, [
            L(a(ae), oe({ ref_for: !0 }, a(n).markerAttrs(s), {
              variant: "ghost",
              size: "sm",
              onClick: (u) => a(n).onStepClick(s),
              onKeydown: (u) => a(n).onStepKeydown(u, s)
            }), {
              default: N(() => [
                s.state === "completed" ? (d(), U(a(K), {
                  key: 0,
                  icon: a(Fg),
                  size: "sm"
                }, null, 8, ["icon"])) : s.state === "current" && a(n).config.value.running ? (d(), U(a(Le), {
                  key: 1,
                  class: "v-stepper__running",
                  "data-test-id": "v-stepper-running",
                  size: "xs",
                  variant: "circular",
                  "inherit-color": "",
                  label: ""
                })) : (d(), v("span", Qg, A(c + 1), 1))
              ]),
              _: 2
            }, 1040, ["onClick", "onKeydown"]),
            y("div", Jg, [
              y("span", eh, A(s.label), 1),
              s.description ? (d(), v("span", th, A(s.description), 1)) : m("", !0),
              s.meta ? (d(), v("span", ah, A(s.meta), 1)) : m("", !0)
            ])
          ]),
          c < a(n).config.value.steps.length - 1 ? (d(), v("span", oe({
            key: 0,
            ref_for: !0
          }, a(n).connectorAttrs(s)), null, 16)) : m("", !0)
        ], 16))), 128))
      ])
    ], 16));
  }
}), nh = ["sm", "md", "lg"];
function lh(e) {
  return {
    size: nh.includes(e.size) ? e.size : "md",
    variant: e.variant ?? "default",
    fixed: e.fixed !== !1,
    safeArea: e.safeArea !== !1,
    bordered: e.bordered !== !1,
    disabled: !!(e.disabled || e.loading),
    loading: !!e.loading
  };
}
function ih(e) {
  const l = Ue(), t = g(() => lh(e)), i = g(() => !!l.status), n = g(() => !!l.actions), o = g(() => ({
    class: [
      "v-bottom-utility-bar",
      `v-bottom-utility-bar--${t.value.size}`,
      `v-bottom-utility-bar--${t.value.variant}`,
      {
        "v-bottom-utility-bar--fixed": t.value.fixed,
        "v-bottom-utility-bar--safe-area": t.value.safeArea,
        "v-bottom-utility-bar--bordered": t.value.bordered,
        "v-bottom-utility-bar--disabled": t.value.disabled,
        "v-bottom-utility-bar--loading": t.value.loading,
        "v-bottom-utility-bar--with-status": i.value,
        "v-bottom-utility-bar--with-actions": n.value
      }
    ],
    role: "contentinfo",
    "aria-label": e.ariaLabel ?? "Utility bar",
    "aria-disabled": t.value.disabled || void 0,
    "aria-busy": t.value.loading || void 0,
    "data-test-id": "v-bottom-utility-bar",
    "data-size": t.value.size,
    "data-variant": t.value.variant,
    "data-state": t.value.loading ? "loading" : t.value.disabled ? "disabled" : "default"
  }));
  return { config: t, hasStatus: i, hasActions: n, rootAttrs: o };
}
const oh = {
  key: 0,
  class: "v-bottom-utility-bar__loader",
  "data-test-id": "v-bottom-utility-bar-loader",
  "aria-hidden": "true"
}, sh = {
  key: 1,
  class: "v-bottom-utility-bar__status",
  "data-test-id": "v-bottom-utility-bar-status"
}, rh = {
  class: "v-bottom-utility-bar__content",
  "data-test-id": "v-bottom-utility-bar-content"
}, dh = {
  key: 2,
  class: "v-bottom-utility-bar__actions",
  "data-test-id": "v-bottom-utility-bar-actions"
}, QC = /* @__PURE__ */ de({
  __name: "VBottomUtilityBar",
  props: {
    disabled: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    size: { default: "md" },
    variant: { default: "default" },
    fixed: { type: Boolean, default: !0 },
    safeArea: { type: Boolean, default: !0 },
    bordered: { type: Boolean, default: !0 },
    ariaLabel: {}
  },
  setup(e) {
    const t = ih(e);
    return (i, n) => (d(), v("footer", pe(_e(a(t).rootAttrs.value)), [
      e.loading ? (d(), v("span", oh, [
        L(Le, {
          size: "xs",
          variant: "circular",
          "inherit-color": "",
          label: ""
        })
      ])) : m("", !0),
      a(t).hasStatus.value || i.$slots.status ? (d(), v("div", sh, [
        F(i.$slots, "status")
      ])) : m("", !0),
      y("div", rh, [
        F(i.$slots, "default")
      ]),
      a(t).hasActions.value || i.$slots.actions ? (d(), v("div", dh, [
        F(i.$slots, "actions")
      ])) : m("", !0)
    ], 16));
  }
});
function uh(e) {
  return {
    actions: e.actions ?? [],
    disabled: !!e.disabled
  };
}
const ch = 4, vh = 0.2, fh = 24, gl = 0.5, hl = 0.25, gh = 100, hh = 250;
function mh(e, l) {
  const t = g(() => uh(e)), i = T(null), n = T(null), o = T(null), r = g(() => e.motion === "expressive" && !t.value.disabled), s = g(() => t.value.actions.length > 0), c = T(!1), u = T(!1), f = T(0), h = T(0), b = T(null), _ = () => {
    const p = o.value?.offsetWidth ?? 0;
    return h.value = p || t.value.actions.length * 72, h.value;
  };
  let $ = null, k = 0, w = 0, z = 0, B = 0, V = 0, H = 0, I = !1, E = !1;
  const W = (p) => {
    const C = h.value;
    return p > 0 ? 0 : p < -C ? -C - Math.min(fh, (-C - p) * vh) : p;
  }, x = (p) => {
    c.value = p && s.value, f.value = c.value ? -h.value : 0;
  }, S = (p) => {
    !r.value || !s.value || p.button !== 0 && p.pointerType === "mouse" || $ === null && (_(), $ = p.pointerId, k = B = p.clientX, w = p.clientY, z = c.value ? -h.value : 0, V = performance.now(), H = 0, I = !1, b.value = null);
  }, M = (p) => {
    if (p.pointerId !== $) return;
    const C = p.clientX - k, j = p.clientY - w;
    if (!I) {
      if (Math.abs(C) < ch) return;
      if (Math.abs(j) > Math.abs(C)) {
        $ = null;
        return;
      }
      I = !0, u.value = !0;
      try {
        n.value?.setPointerCapture(p.pointerId);
      } catch {
      }
    }
    const ie = performance.now();
    H = (p.clientX - B) / Math.max(1, ie - V), B = p.clientX, V = ie, f.value = W(z + C);
  }, O = (p, C) => {
    if (p.pointerId !== $) return;
    $ = null;
    const j = n.value;
    if (j?.hasPointerCapture?.(p.pointerId) && j.releasePointerCapture(p.pointerId), !I) return;
    I = !1, u.value = !1, E = !0, setTimeout(() => E = !1, 0);
    const ie = h.value;
    let ue;
    if (C) ue = c.value;
    else if (H <= -gl) ue = !0;
    else if (H >= gl) ue = !1;
    else {
      const J = ie > 0 ? -f.value / ie : 0;
      ue = c.value ? J > 1 - hl : J >= hl;
    }
    if (!C) {
      const J = Math.abs((ue ? -ie : 0) - f.value), R = Math.max(Math.abs(H), 0.6);
      b.value = Math.round(Math.min(hh, Math.max(gh, J / R)));
    }
    x(ue);
  }, Y = (p) => O(p, !1), te = (p) => O(p, !0), Q = (p) => {
    E && (p.stopPropagation(), p.preventDefault());
  }, ne = (p) => {
    t.value.disabled || !s.value || (b.value = null, p.key === "ArrowLeft" ? (_(), x(!0), p.preventDefault()) : (p.key === "ArrowRight" || p.key === "Escape") && c.value && (x(!1), p.preventDefault()));
  }, Z = (p) => {
    p.key === "Escape" && c.value && (x(!1), n.value?.focus());
  }, se = (p) => {
    l("action", p), x(!1);
  }, me = (p) => {
    c.value && i.value && !i.value.contains(p.target) && x(!1);
  };
  ce(c, (p) => {
    p ? (_(), document.addEventListener("pointerdown", me, !0)) : document.removeEventListener("pointerdown", me, !0);
  }), ce(
    () => [t.value.disabled, e.motion, t.value.actions.length],
    () => {
      (!s.value || t.value.disabled) && x(!1);
    }
  ), xe(() => document.removeEventListener("pointerdown", me, !0));
  const ge = g(() => {
    const p = u.value ? f.value : c.value ? -h.value : 0;
    return {
      transform: p === 0 ? void 0 : `translate3d(${p}px, 0, 0)`,
      transition: u.value || e.motion === "none" ? "none" : void 0,
      transitionDuration: !u.value && e.motion !== "none" && b.value !== null ? `${b.value}ms` : void 0
    };
  }), P = g(() => ({
    class: [
      "v-swipe-row",
      {
        "v-swipe-row--disabled": t.value.disabled,
        "v-swipe-row--expressive": r.value,
        "v-swipe-row--open": c.value,
        "v-swipe-row--dragging": u.value
      }
    ],
    "data-test-id": "v-swipe-row",
    onKeydown: Z
  }));
  return {
    config: t,
    rootAttrs: P,
    rootRef: i,
    contentRef: n,
    actionsRef: o,
    contentStyle: ge,
    open: c,
    hasActions: s,
    onContentPointerDown: S,
    onContentPointerMove: M,
    onContentPointerUp: Y,
    onContentPointerCancel: te,
    onContentClickCapture: Q,
    onContentKeydown: ne,
    onAction: se
  };
}
const bh = ["aria-hidden", "inert"], ph = ["tabindex", "aria-expanded"], JC = /* @__PURE__ */ de({
  __name: "VSwipeRow",
  props: {
    actions: { default: () => [] },
    disabled: { type: Boolean, default: !1 },
    motion: { default: Re }
  },
  emits: ["action"],
  setup(e, { emit: l }) {
    const t = e, i = l, n = mh(t, (o, r) => {
      o === "action" && i("action", r);
    });
    return (o, r) => (d(), v("div", oe({
      ref: (s) => {
        a(n).rootRef.value = s;
      }
    }, a(n).rootAttrs.value), [
      y("div", {
        ref: (s) => {
          a(n).actionsRef.value = s;
        },
        class: "v-swipe-row__actions",
        "data-test-id": "v-swipe-row-actions",
        "aria-hidden": a(n).open.value ? void 0 : "true",
        inert: !a(n).open.value
      }, [
        (d(!0), v(X, null, le(a(n).config.value.actions, (s) => (d(), U(a(ae), {
          key: s.key,
          size: "sm",
          variant: s.intent === "destructive" ? "destructive" : "secondary",
          class: "v-swipe-row__action",
          "aria-label": s.label,
          "data-test-id": `v-swipe-row-action-${s.key}`,
          onClick: (c) => a(n).onAction(s)
        }, {
          default: N(() => [
            re(A(s.label), 1)
          ]),
          _: 2
        }, 1032, ["variant", "aria-label", "data-test-id", "onClick"]))), 128))
      ], 8, bh),
      y("div", {
        ref: (s) => {
          a(n).contentRef.value = s;
        },
        class: "v-swipe-row__content",
        "data-test-id": "v-swipe-row-content",
        style: be(a(n).contentStyle.value),
        tabindex: a(n).hasActions.value && !a(n).config.value.disabled ? 0 : void 0,
        "aria-expanded": a(n).hasActions.value ? a(n).open.value : void 0,
        onKeydown: r[0] || (r[0] = //@ts-ignore
        (...s) => a(n).onContentKeydown && a(n).onContentKeydown(...s)),
        onClickCapture: r[1] || (r[1] = //@ts-ignore
        (...s) => a(n).onContentClickCapture && a(n).onContentClickCapture(...s)),
        onPointerdown: r[2] || (r[2] = //@ts-ignore
        (...s) => a(n).onContentPointerDown && a(n).onContentPointerDown(...s)),
        onPointermove: r[3] || (r[3] = //@ts-ignore
        (...s) => a(n).onContentPointerMove && a(n).onContentPointerMove(...s)),
        onPointerup: r[4] || (r[4] = //@ts-ignore
        (...s) => a(n).onContentPointerUp && a(n).onContentPointerUp(...s)),
        onPointercancel: r[5] || (r[5] = //@ts-ignore
        (...s) => a(n).onContentPointerCancel && a(n).onContentPointerCancel(...s))
      }, [
        F(o.$slots, "default")
      ], 44, ph)
    ], 16));
  }
}), Kn = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 6H17.5C17.77614 6 18 6.22386 18 6.5V18M7.2 16.8L17.4 6.6"/>'
}, yh = ["plain", "card"], _h = ["sm", "md"], kh = ["chevron", "external", "none"];
function wh(e) {
  const l = yh.includes(e.variant) ? e.variant : "card", t = _h.includes(e.size) ? e.size : "md", i = (e.sections ?? []).map((n) => ({
    ...n,
    items: (n.items ?? []).map((o) => ({
      ...o,
      trailing: kh.includes(o.trailing) ? o.trailing : o.href ? "external" : "none"
    }))
  }));
  return { variant: l, size: t, sections: i };
}
const $h = ["aria-label", "data-test-id"], Ch = ["aria-label"], zh = {
  key: 0,
  class: "v-action-list__section-header"
}, Ih = { class: "v-action-list__section-label" }, xh = {
  key: 1,
  class: "v-action-list__items"
}, Lh = {
  key: 0,
  class: "v-action-list__icon",
  "aria-hidden": "true"
}, Sh = { class: "v-action-list__label" }, Ah = {
  key: 1,
  class: "v-action-list__hint"
}, Mh = {
  key: 2,
  class: "v-action-list__content"
}, e7 = /* @__PURE__ */ de({
  __name: "VActionList",
  props: {
    sections: {},
    variant: { default: "card" },
    size: { default: "md" },
    dividers: { type: Boolean, default: !0 },
    ariaLabel: {},
    dataTestId: {}
  },
  emits: ["select", "section-action"],
  setup(e, { emit: l }) {
    const t = e, i = l, n = g(() => wh(t));
    function o(r, s) {
      r.disabled || i("select", r, s);
    }
    return (r, s) => (d(), v("nav", {
      class: ve(["v-action-list", [`v-action-list--${n.value.variant}`, `v-action-list--${n.value.size}`, { "v-action-list--dividers": e.dividers }]]),
      "aria-label": e.ariaLabel,
      "data-test-id": e.dataTestId ?? "v-action-list"
    }, [
      (d(!0), v(X, null, le(n.value.sections, (c) => (d(), v("section", {
        key: c.id,
        class: "v-action-list__section",
        "aria-label": c.label,
        "data-test-id": "v-action-list-section"
      }, [
        c.label || c.actionIcon ? (d(), v("header", zh, [
          y("span", Ih, A(c.label), 1),
          c.actionIcon ? (d(), U(a(ae), {
            key: 0,
            variant: "ghost",
            size: "sm",
            class: "v-action-list__section-action",
            "aria-label": c.actionLabel ?? `${c.label} options`,
            onClick: (u) => i("section-action", c.id)
          }, {
            icon: N(() => [
              L(a(K), {
                icon: c.actionIcon,
                size: "sm"
              }, null, 8, ["icon"])
            ]),
            _: 2
          }, 1032, ["aria-label", "onClick"])) : m("", !0)
        ])) : m("", !0),
        c.items.length ? (d(), v("ul", xh, [
          (d(!0), v(X, null, le(c.items, (u) => (d(), v("li", {
            key: u.value
          }, [
            (d(), U(Ye(u.href ? "a" : "button"), {
              type: u.href ? void 0 : "button",
              href: u.disabled ? void 0 : u.href,
              target: u.href ? "_blank" : void 0,
              rel: u.href ? "noopener noreferrer" : void 0,
              class: ve(["v-action-list__item", { "is-active": u.active, "is-disabled": u.disabled }]),
              "aria-disabled": u.disabled || void 0,
              "aria-current": u.active ? "true" : void 0,
              disabled: u.href ? void 0 : u.disabled,
              "data-test-id": "v-action-list-item",
              "data-value": u.value,
              onClick: (f) => o(u, c)
            }, {
              default: N(() => [
                u.icon ? (d(), v("span", Lh, [
                  L(a(K), {
                    icon: u.icon,
                    size: "sm"
                  }, null, 8, ["icon"])
                ])) : m("", !0),
                y("span", Sh, [
                  F(r.$slots, "label", { item: u }, () => [
                    re(A(u.label), 1)
                  ])
                ]),
                r.$slots[`trailing-${u.value}`] || u.hint ? (d(), v("span", Ah, [
                  F(r.$slots, `trailing-${u.value}`, { item: u }, () => [
                    re(A(u.hint), 1)
                  ])
                ])) : m("", !0),
                u.trailing !== "none" ? (d(), U(a(K), {
                  key: 2,
                  class: "v-action-list__trailing",
                  icon: u.trailing === "external" ? a(Kn) : a(Ze),
                  size: "sm",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])) : m("", !0)
              ]),
              _: 2
            }, 1032, ["type", "href", "target", "rel", "class", "aria-disabled", "aria-current", "disabled", "data-value", "onClick"]))
          ]))), 128))
        ])) : m("", !0),
        r.$slots[`section-${c.id}`] ? (d(), v("div", Mh, [
          F(r.$slots, `section-${c.id}`, { section: c })
        ])) : m("", !0)
      ], 8, Ch))), 128))
    ], 10, $h));
  }
}), Fn = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 2H14M4 7H20M6 7H18V19C18 20.6569 16.6569 22 15 22H9C7.34315 22 6 20.6569 6 19V7Z"/>'
}, tn = {
  width: 24,
  height: 24,
  body: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2Z"/><path d="M8 12L10.6667 15L16 9"/></g>'
}, Vh = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9L3 3.5C3 3.2239 3.2239 3 3.5 3L9 3M9 9L3.6 3.6M21 9L21 3.5C21 3.2239 20.7761 3 20.5 3L15 3M15 9L20.4 3.6M21 15L21 20.5C21 20.7761 20.7761 21 20.5 21L15 21M15 15L20.4 20.4M3 15L3 20.5C3 20.7761 3.2239 21 3.5 21L9 21M9 15L3.6 20.4"/>'
}, Th = ["sm", "md", "lg"], Eh = ["basic", "confirmation", "alert", "form", "fullscreen"], ji = Te, Bh = {
  basic: _t,
  confirmation: Ut,
  alert: Qe,
  form: Ee,
  fullscreen: Vh
}, Dh = {
  neutral: Ut,
  destructive: Fn,
  success: tn
}, Rh = {
  neutral: Qe,
  destructive: Qe,
  success: tn
};
function Ph(e) {
  const l = Th.includes(e.size) ? e.size : "md", t = e.variant, n = t && {
    default: "basic",
    primary: "basic",
    subtle: "basic"
  }[t] || (Eh.includes(t) ? t : "basic"), o = e.intent ?? "neutral", r = !!(e.modelValue ?? e.open ?? !1), s = n === "confirmation" || n === "alert", c = n === "confirmation";
  return {
    size: l,
    variant: n,
    intent: o,
    open: r,
    showClose: e.showClose ?? !0,
    dismissible: e.persistent ? !1 : e.dismissible ?? !0,
    persistent: !!e.persistent,
    disabled: !!e.disabled,
    loading: !!e.loading,
    showConfirmActions: s,
    showCancel: c,
    cancelText: e.cancelText ?? "Cancel",
    confirmText: e.confirmText ?? (n === "alert" ? "OK" : "Confirm"),
    iconData: n === "alert" ? Rh[o] : s ? Dh[o] : Bh[n],
    closeIcon: ji
  };
}
const Oh = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
function Nh(e, l) {
  const t = g(() => Ph(e)), i = g(() => t.value.open), n = T(null), o = `v-dialog-title-${Me()}`, r = `v-dialog-description-${Me()}`;
  let s = null;
  const c = T(!1);
  function u() {
    t.value.disabled || t.value.loading || (c.value = !0);
  }
  function f(x) {
    x.target === n.value && (c.value = !1);
  }
  function h(x) {
    n.value = x ?? null;
  }
  function b() {
    const x = n.value;
    return !x || typeof document > "u" ? [] : Array.from(x.querySelectorAll(Oh)).filter((S) => !(S.hasAttribute("disabled") || S.type === "hidden" || S.hidden || S.getAttribute("aria-hidden") === "true"));
  }
  function _() {
    if (typeof document > "u" || !i.value) return;
    (b()[0] ?? n.value)?.focus({ preventScroll: !0 });
  }
  function $(x) {
    const S = n.value;
    if (!S || !i.value) return;
    const M = b();
    if (M.length === 0) {
      x.preventDefault(), S.focus();
      return;
    }
    const O = M[0], Y = M[M.length - 1], te = document.activeElement, Q = te === O || te === S || !S.contains(te), ne = te === Y || !S.contains(te);
    x.shiftKey && Q ? (x.preventDefault(), Y.focus()) : !x.shiftKey && ne && (x.preventDefault(), O.focus());
  }
  function k(x = "close") {
    t.value.disabled || t.value.loading || (l("update:modelValue", !1), l("update:open", !1), l("open-change", !1), l(x === "dismiss" ? "dismiss" : "close"));
  }
  function w() {
    t.value.disabled || t.value.loading || (l("cancel"), k("close"));
  }
  function z(x) {
    t.value.disabled || t.value.loading || (l("confirm", x), t.value.showConfirmActions && k("close"));
  }
  function B() {
    t.value.dismissible ? k("dismiss") : u();
  }
  function V() {
    k("close");
  }
  function H(x) {
    if (x.key === "Escape" && t.value.dismissible) {
      x.stopPropagation(), k("dismiss");
      return;
    }
    x.key === "Escape" && u(), x.key === "Tab" && $(x);
  }
  De(() => {
    i.value && (s = typeof document > "u" ? null : document.activeElement, Ce(() => _()));
  }), ce(
    i,
    (x, S) => {
      if (!(typeof document > "u")) {
        if (x && !S)
          s = document.activeElement, Ce(() => _());
        else if (!x && S) {
          const M = s;
          M && typeof M.focus == "function" && M.focus({ preventScroll: !0 }), s = null;
        }
      }
    },
    { flush: "post" }
  );
  const I = g(() => ({
    class: [
      "v-dialog",
      `v-dialog--${t.value.size}`,
      `v-dialog--${t.value.variant}`,
      {
        "v-dialog--open": t.value.open,
        "v-dialog--closed": !t.value.open,
        "v-dialog--disabled": t.value.disabled,
        "v-dialog--loading": t.value.loading
      }
    ],
    "data-state": t.value.open ? "open" : "closed",
    "data-size": t.value.size,
    "data-variant": t.value.variant,
    "data-test-id": "v-dialog",
    "data-intent": t.value.showConfirmActions ? t.value.intent : void 0
  })), E = g(() => ({
    class: ["v-dialog__backdrop", { "v-dialog__backdrop--hidden": !t.value.open }],
    "data-test-id": "dialog-backdrop",
    "aria-hidden": "true"
  })), W = g(() => ({
    class: ["v-dialog__panel", { "v-dialog__panel--nudge": c.value }],
    role: t.value.variant === "confirmation" && t.value.intent === "destructive" ? "alertdialog" : "dialog",
    "aria-modal": "true",
    "aria-label": e.ariaLabel || (e.title ? void 0 : "Dialog"),
    "aria-describedby": e.ariaDescribedby,
    "aria-disabled": t.value.disabled || t.value.loading || void 0,
    "aria-busy": t.value.loading || void 0,
    "data-test-id": "dialog-container",
    tabindex: "-1"
  }));
  return {
    config: t,
    isOpen: i,
    rootAttrs: I,
    backdropAttrs: E,
    panelAttrs: W,
    titleId: o,
    descriptionId: r,
    panelRef: n,
    setPanelRef: h,
    requestClose: k,
    onBackdropClick: B,
    onCloseClick: V,
    onCancelClick: w,
    onConfirmClick: z,
    onPanelKeydown: H,
    onNudgeEnd: f,
    focusInitial: _
  };
}
const Hh = ["aria-label", "aria-labelledby", "aria-describedby"], Kh = {
  key: 0,
  class: "v-dialog__header",
  "data-test-id": "dialog-header"
}, Fh = {
  key: 0,
  class: "v-dialog__icon",
  "data-test-id": "dialog-icon",
  "aria-hidden": "true"
}, Uh = { class: "v-dialog__titles" }, Zh = ["id"], jh = ["id"], Gh = ["id"], Wh = ["id"], qh = {
  key: 1,
  class: "v-dialog__content",
  "data-test-id": "dialog-content"
}, Yh = {
  key: 2,
  class: "v-dialog__footer",
  "data-test-id": "dialog-footer"
}, Xh = {
  key: 0,
  class: "v-dialog__footer-extra"
}, Qh = {
  class: "v-dialog__actions",
  "data-test-id": "dialog-actions"
}, Jh = /* @__PURE__ */ de({
  __name: "VDialog",
  props: {
    modelValue: { type: Boolean, default: void 0 },
    open: { type: Boolean, default: void 0 },
    title: { default: void 0 },
    description: { default: void 0 },
    showClose: { type: Boolean, default: !0 },
    dismissible: { type: Boolean, default: !0 },
    persistent: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    size: { default: "md" },
    variant: { default: "basic" },
    intent: { default: "neutral" },
    cancelText: { default: "Cancel" },
    confirmText: { default: "Confirm" },
    ariaLabel: { default: void 0 },
    ariaDescribedby: { default: void 0 },
    closeLabel: { default: "Close dialog" }
  },
  emits: ["update:modelValue", "update:open", "open-change", "close", "dismiss", "confirm", "cancel"],
  setup(e, { emit: l }) {
    const t = e, i = l, n = Ue(), o = Nh(t, i), r = g(
      () => !!n.icon || o.config.value.showConfirmActions || o.config.value.variant !== "basic" && o.config.value.variant !== "form"
    ), s = g(
      () => !!(n.header || t.title || n.title || t.description || n.description || r.value || o.config.value.showClose)
    ), c = g(
      () => !!(n.actions || n.footer || o.config.value.showConfirmActions)
    ), u = g(() => !!n.default || o.config.value.loading);
    return (f, h) => (d(), U(tt, { to: "body" }, [
      L(Ie, {
        name: "v-dialog",
        appear: ""
      }, {
        default: N(() => [
          a(o).isOpen.value ? (d(), v("div", pe(oe({ key: 0 }, a(o).rootAttrs.value)), [
            y("div", oe(a(o).backdropAttrs.value, {
              onClick: h[0] || (h[0] = (b) => a(o).onBackdropClick())
            }), null, 16),
            y("section", oe({
              ref: (b) => a(o).setPanelRef(b)
            }, a(o).panelAttrs.value, {
              "aria-label": e.ariaLabel || (!e.title && !f.$slots.title ? "Dialog" : void 0),
              "aria-labelledby": e.title || f.$slots.title ? a(o).titleId : void 0,
              "aria-describedby": e.ariaDescribedby || (e.description || f.$slots.description ? a(o).descriptionId : void 0),
              onKeydown: h[4] || (h[4] = (b) => a(o).onPanelKeydown(b)),
              onAnimationend: h[5] || (h[5] = (b) => a(o).onNudgeEnd(b)),
              onAnimationcancel: h[6] || (h[6] = (b) => a(o).onNudgeEnd(b))
            }), [
              s.value ? (d(), v("header", Kh, [
                F(f.$slots, "header", {}, () => [
                  r.value ? (d(), v("div", Fh, [
                    F(f.$slots, "icon", {}, () => [
                      L(a(K), {
                        icon: a(o).config.value.iconData,
                        size: "md"
                      }, null, 8, ["icon"])
                    ])
                  ])) : m("", !0),
                  y("div", Uh, [
                    e.title ? (d(), v("h2", {
                      key: 0,
                      id: a(o).titleId,
                      class: "v-dialog__title",
                      "data-test-id": "dialog-title"
                    }, A(e.title), 9, Zh)) : f.$slots.title ? (d(), v("h2", {
                      key: 1,
                      id: a(o).titleId,
                      class: "v-dialog__title",
                      "data-test-id": "dialog-title"
                    }, [
                      F(f.$slots, "title")
                    ], 8, jh)) : m("", !0),
                    e.description ? (d(), v("p", {
                      key: 2,
                      id: a(o).descriptionId,
                      class: "v-dialog__description",
                      "data-test-id": "dialog-description"
                    }, A(e.description), 9, Gh)) : f.$slots.description ? (d(), v("p", {
                      key: 3,
                      id: a(o).descriptionId,
                      class: "v-dialog__description",
                      "data-test-id": "dialog-description"
                    }, [
                      F(f.$slots, "description")
                    ], 8, Wh)) : m("", !0)
                  ]),
                  a(o).config.value.showClose ? (d(), U(ae, {
                    key: 1,
                    type: "button",
                    variant: "ghost",
                    size: "sm",
                    class: "v-dialog__close",
                    "data-test-id": "dialog-close-button",
                    "aria-label": e.closeLabel,
                    disabled: a(o).config.value.disabled || a(o).config.value.loading,
                    onClick: h[1] || (h[1] = (b) => a(o).onCloseClick())
                  }, {
                    default: N(() => [
                      L(a(K), {
                        icon: a(ji),
                        size: "sm"
                      }, null, 8, ["icon"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "disabled"])) : m("", !0)
                ])
              ])) : m("", !0),
              u.value ? (d(), v("div", qh, [
                a(o).config.value.loading ? (d(), U(Le, {
                  key: 0,
                  class: "v-dialog__loader",
                  "data-test-id": "dialog-loader",
                  size: "sm",
                  variant: "circular",
                  label: "",
                  decorative: ""
                })) : m("", !0),
                F(f.$slots, "default")
              ])) : m("", !0),
              c.value ? (d(), v("footer", Yh, [
                f.$slots.footer ? (d(), v("div", Xh, [
                  F(f.$slots, "footer")
                ])) : m("", !0),
                y("div", Qh, [
                  F(f.$slots, "actions", {}, () => [
                    a(o).config.value.showConfirmActions ? (d(), v(X, { key: 0 }, [
                      a(o).config.value.showCancel ? (d(), U(ae, {
                        key: 0,
                        type: "button",
                        variant: "ghost",
                        "data-test-id": "dialog-action-cancel",
                        disabled: a(o).config.value.disabled || a(o).config.value.loading,
                        onClick: h[2] || (h[2] = (b) => a(o).onCancelClick())
                      }, {
                        default: N(() => [
                          re(A(a(o).config.value.cancelText), 1)
                        ]),
                        _: 1
                      }, 8, ["disabled"])) : m("", !0),
                      L(ae, {
                        type: "button",
                        variant: a(o).config.value.intent === "destructive" ? "destructive" : "primary",
                        intent: a(o).config.value.intent === "success" ? "success" : "neutral",
                        loading: a(o).config.value.loading,
                        "data-test-id": "dialog-action-confirm",
                        disabled: a(o).config.value.disabled || a(o).config.value.loading,
                        "aria-busy": a(o).config.value.loading || void 0,
                        onClick: h[3] || (h[3] = (b) => a(o).onConfirmClick(b))
                      }, {
                        default: N(() => [
                          re(A(a(o).config.value.confirmText), 1)
                        ]),
                        _: 1
                      }, 8, ["variant", "intent", "loading", "disabled", "aria-busy"])
                    ], 64)) : m("", !0)
                  ])
                ])
              ])) : m("", !0)
            ], 16, Hh)
          ], 16)) : m("", !0)
        ]),
        _: 3
      })
    ]));
  }
}), em = { class: "v-drawer__tabs" }, tm = { class: "v-drawer__actions" }, t7 = /* @__PURE__ */ de({
  __name: "VDrawer",
  props: {
    modelValue: { type: Boolean, default: void 0 },
    open: { type: Boolean, default: void 0 },
    title: { default: void 0 },
    placement: { default: void 0 },
    side: {},
    size: { default: void 0 },
    width: {},
    showClose: { type: Boolean, default: !0 },
    dismissible: { type: Boolean, default: !0 },
    disabled: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    ariaLabel: { default: void 0 },
    ariaDescribedby: { default: void 0 },
    closeLabel: { default: "Close drawer" },
    variant: {}
  },
  emits: ["update:modelValue", "update:open", "open-change", "close", "dismiss"],
  setup(e, { emit: l }) {
    const t = e, i = l, n = g(() => t.placement ?? t.side ?? "right"), o = g(() => t.size ?? t.width ?? "md"), r = g({
      get: () => !!(t.modelValue ?? t.open ?? !1),
      set: (c) => {
        i("update:modelValue", c), i("update:open", c), i("open-change", c);
      }
    }), s = {
      root: "v-drawer",
      backdrop: "drawer-overlay",
      panel: "drawer-container",
      header: "drawer-header",
      title: "drawer-title",
      content: "drawer-content",
      footer: "drawer-footer",
      close: "drawer-close-button",
      divider: "drawer-divider",
      prepend: "drawer-tabs"
    };
    return (c, u) => (d(), U(Pr, {
      open: r.value,
      "onUpdate:open": u[0] || (u[0] = (f) => r.value = f),
      side: n.value,
      size: o.value,
      title: e.title,
      "show-close": e.showClose,
      "close-label": e.closeLabel,
      dismissible: e.dismissible,
      disabled: e.disabled,
      loading: e.loading,
      "aria-label": e.ariaLabel,
      "aria-describedby": e.ariaDescribedby,
      "root-class": `v-drawer v-drawer--${n.value} v-drawer--${o.value}`,
      "surface-class": "v-drawer__container",
      "test-ids": s,
      "root-data-attrs": { "data-placement": n.value, "data-size": o.value },
      onClose: u[1] || (u[1] = (f) => i("close")),
      onDismiss: u[2] || (u[2] = (f) => i("dismiss"))
    }, ja({
      default: N(() => [
        F(c.$slots, "default")
      ]),
      _: 2
    }, [
      c.$slots.tabs ? {
        name: "prepend",
        fn: N(() => [
          y("div", em, [
            F(c.$slots, "tabs")
          ])
        ]),
        key: "0"
      } : void 0,
      c.$slots.actions ? {
        name: "actions",
        fn: N(() => [
          y("span", tm, [
            F(c.$slots, "actions")
          ])
        ]),
        key: "1"
      } : void 0,
      e.showClose ? {
        name: "close",
        fn: N(() => [
          L(a(K), {
            icon: a(Te),
            size: "sm"
          }, null, 8, ["icon"])
        ]),
        key: "2"
      } : void 0,
      c.$slots.footer ? {
        name: "footer",
        fn: N(() => [
          F(c.$slots, "footer")
        ]),
        key: "3"
      } : void 0
    ]), 1032, ["open", "side", "size", "title", "show-close", "close-label", "dismissible", "disabled", "loading", "aria-label", "aria-describedby", "root-class", "root-data-attrs"]));
  }
}), am = ["sm", "md", "lg"], nm = ["linear", "circular"], lm = ["determinate", "indeterminate", "success", "error"], im = Se, om = je, sm = 45, rm = 2 * Math.PI * sm, Gi = {
  sm: 48,
  md: 64,
  lg: 80
}, dm = {
  sm: 2,
  md: 3,
  lg: 4
};
function um(e) {
  return dm[e] / Gi[e] * 100;
}
function cm(e) {
  return Math.min(100, Math.max(0, e));
}
function vm(e) {
  return e.state && lm.includes(e.state) ? e.state : "determinate";
}
function fm(e, l) {
  return e === "success" ? 100 : e === "indeterminate" ? 0 : cm(l ?? 0);
}
function gm(e, l, t) {
  if (t !== !1) {
    if (typeof t == "string") return t;
    if (e !== "indeterminate")
      return e === "success" ? "100%" : `${l}%`;
  }
}
function hm(e, l, t, i) {
  return t || (typeof i == "string" ? i : e === "indeterminate" ? "Loading" : e === "success" ? "Complete" : e === "error" ? "Error" : `Progress ${l}%`);
}
function mm(e) {
  const l = am.includes(e.size) ? e.size : "md", t = nm.includes(e.variant) ? e.variant : "linear", i = vm(e), n = fm(i, e.value), o = i === "determinate" || i === "success" || i === "error", r = gm(i, n, e.label), s = r !== void 0, c = i === "success", u = i === "error", f = i === "indeterminate" ? "progress-indeterminate" : "progress-value";
  return {
    size: l,
    variant: t,
    state: i,
    value: n,
    valueRatio: n / 100,
    isDeterminate: o,
    labelText: r,
    showLabel: s,
    showSuccessIcon: c,
    showErrorIcon: u,
    completeIcon: im,
    errorIcon: om,
    ariaLabel: hm(i, n, e.ariaLabel, e.label),
    testId: e.dataTestId ?? "progress-container",
    valueTestId: f,
    circularSize: Gi[l],
    ringStrokeWidth: um(l),
    circularCircumference: rm
  };
}
function bm(e) {
  const l = g(() => mm(e)), t = g(() => ({
    class: [
      "v-progress",
      `v-progress--${l.value.variant}`,
      `v-progress--${l.value.size}`,
      `v-progress--${l.value.state}`
    ],
    "data-test-id": l.value.testId,
    "data-variant": l.value.variant,
    "data-size": l.value.size,
    "data-state": l.value.state
  })), i = g(() => ({
    role: "progressbar",
    "aria-valuemin": l.value.isDeterminate ? 0 : void 0,
    "aria-valuemax": l.value.isDeterminate ? 100 : void 0,
    "aria-valuenow": l.value.isDeterminate ? l.value.value : void 0,
    "aria-label": l.value.ariaLabel,
    "aria-valuetext": l.value.isDeterminate ? e.ariaValuetext : void 0,
    "aria-busy": l.value.state === "indeterminate" ? "true" : void 0
  })), n = g(() => ({
    "--v-progress-value": String(l.value.valueRatio)
  })), o = g(() => {
    if (l.value.state === "indeterminate") return {};
    const u = l.value.circularCircumference * (1 - l.value.valueRatio);
    return {
      strokeDasharray: `${l.value.circularCircumference}`,
      strokeDashoffset: `${u}`
    };
  }), r = g(() => ({
    width: `${l.value.circularSize}px`,
    height: `${l.value.circularSize}px`,
    minWidth: `${l.value.circularSize}px`,
    minHeight: `${l.value.circularSize}px`
  })), s = g(() => ({
    width: `${l.value.circularSize}px`,
    height: `${l.value.circularSize}px`,
    minWidth: `${l.value.circularSize}px`,
    minHeight: `${l.value.circularSize}px`
  })), c = g(() => {
    const u = Math.round(Number(e.segments));
    if (!Number.isFinite(u) || u < 2 || l.value.variant !== "linear" || !l.value.isDeterminate) return null;
    const f = Math.min(u, 24);
    return { total: f, on: Math.round(l.value.valueRatio * f) };
  });
  return { config: l, segments: c, rootAttrs: t, progressAttrs: i, linearValueStyle: n, circularValueStyle: o, circularWrapStyle: r, circularSvgStyle: s };
}
const pm = { class: "v-progress__linear" }, ym = {
  key: 0,
  class: "v-progress__status-icon v-progress__status-icon--success",
  "data-test-id": "progress-complete-icon",
  "aria-hidden": "true"
}, _m = {
  key: 1,
  class: "v-progress__status-icon v-progress__status-icon--error",
  "data-test-id": "progress-error-icon",
  "aria-hidden": "true"
}, km = ["data-test-id"], wm = {
  key: 0,
  class: "v-progress__label",
  "data-test-id": "progress-label"
}, $m = ["width", "height"], Cm = ["stroke-width"], zm = ["stroke-width", "data-test-id"], Im = {
  class: "v-progress__circular-center",
  "aria-hidden": "true"
}, xm = {
  key: 0,
  class: "v-progress__status-icon v-progress__status-icon--success",
  "data-test-id": "progress-complete-icon"
}, Lm = {
  key: 1,
  class: "v-progress__status-icon v-progress__status-icon--error",
  "data-test-id": "progress-error-icon"
}, Sm = {
  key: 2,
  class: "v-progress__label",
  "data-test-id": "progress-label"
}, an = /* @__PURE__ */ de({
  __name: "VProgress",
  props: {
    variant: { default: "linear" },
    size: { default: "md" },
    value: { default: 0 },
    state: { default: "determinate" },
    segments: {},
    label: { type: [String, Boolean], default: !0 },
    ariaLabel: {},
    ariaValuetext: {},
    dataTestId: {}
  },
  setup(e) {
    const t = bm(e);
    return (i, n) => (d(), v("div", pe(_e(a(t).rootAttrs.value)), [
      a(t).config.value.variant === "linear" ? (d(), v(X, { key: 0 }, [
        y("div", pm, [
          a(t).config.value.showSuccessIcon ? (d(), v("span", ym, [
            L(a(K), {
              icon: a(t).config.value.completeIcon,
              size: "sm"
            }, null, 8, ["icon"])
          ])) : m("", !0),
          a(t).config.value.showErrorIcon ? (d(), v("span", _m, [
            L(a(K), {
              icon: a(t).config.value.errorIcon,
              size: "sm"
            }, null, 8, ["icon"])
          ])) : m("", !0),
          y("div", oe({
            class: ["v-progress__track", { "v-progress__track--segmented": a(t).segments.value }],
            "data-test-id": "progress-track"
          }, a(t).progressAttrs.value), [
            a(t).segments.value ? (d(!0), v(X, { key: 0 }, le(a(t).segments.value.total, (o) => (d(), v("span", {
              key: o,
              class: ve(["v-progress__segment", { "is-on": o <= a(t).segments.value.on }]),
              "data-test-id": "progress-segment"
            }, null, 2))), 128)) : (d(), v("div", {
              key: 1,
              class: ve(["v-progress__value", { "v-progress__value--indeterminate": a(t).config.value.state === "indeterminate" }]),
              style: be(a(t).linearValueStyle.value),
              "data-test-id": a(t).config.value.valueTestId
            }, null, 14, km))
          ], 16)
        ]),
        a(t).config.value.showLabel ? (d(), v("span", wm, A(a(t).config.value.labelText), 1)) : m("", !0)
      ], 64)) : (d(), v("div", {
        key: 1,
        class: "v-progress__circular-wrap",
        style: be(a(t).circularWrapStyle.value)
      }, [
        (d(), v("svg", oe({
          class: "v-progress__circular",
          "data-test-id": "progress-circular",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "xMidYMid meet",
          width: a(t).config.value.circularSize,
          height: a(t).config.value.circularSize,
          style: a(t).circularSvgStyle.value
        }, a(t).progressAttrs.value), [
          y("circle", {
            class: "v-progress__ring-track",
            "data-test-id": "progress-track",
            cx: "50",
            cy: "50",
            r: "45",
            "stroke-width": a(t).config.value.ringStrokeWidth
          }, null, 8, Cm),
          y("circle", {
            class: ve(["v-progress__ring-value", { "v-progress__ring-value--indeterminate": a(t).config.value.state === "indeterminate" }]),
            cx: "50",
            cy: "50",
            r: "45",
            "stroke-width": a(t).config.value.ringStrokeWidth,
            style: be(a(t).circularValueStyle.value),
            "data-test-id": a(t).config.value.valueTestId
          }, null, 14, zm)
        ], 16, $m)),
        y("span", Im, [
          a(t).config.value.showSuccessIcon ? (d(), v("span", xm, [
            L(a(K), {
              icon: a(t).config.value.completeIcon,
              size: "sm"
            }, null, 8, ["icon"])
          ])) : a(t).config.value.showErrorIcon ? (d(), v("span", Lm, [
            L(a(K), {
              icon: a(t).config.value.errorIcon,
              size: "sm"
            }, null, 8, ["icon"])
          ])) : a(t).config.value.showLabel ? (d(), v("span", Sm, A(a(t).config.value.labelText), 1)) : m("", !0)
        ])
      ], 4))
    ], 16));
  }
}), $n = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5C5 4.447715 5.447715 4 6 4L8 4C8.552285 4 9 4.447715 9 5L9 19C9 19.552285 8.552285 20 8 20L6 20C5.447715 20 5 19.552285 5 19ZM15 5C15 4.447715 15.447715 4 16 4L18 4C18.552285 4 19 4.447715 19 5L19 19C19 19.552285 18.552285 20 18 20L16 20C15.447715 20 15 19.552285 15 19Z"/>'
}, Am = Te, Mm = $n, Vm = {
  info: Xe,
  success: Se,
  warning: Qe,
  error: je
};
function Tm(e) {
  const l = e.loading ? "loading" : e.variant ?? "info";
  return {
    size: e.size ?? "md",
    variant: l,
    duration: e.duration ?? 5e3,
    closable: e.closable ?? !0,
    showProgress: e.showProgress ?? !0,
    loading: !!e.loading || l === "loading",
    disabled: !!e.disabled,
    message: e.message ?? "",
    iconData: l === "loading" ? null : Vm[l],
    closeIcon: Am,
    pauseIcon: Mm,
    testId: l === "loading" ? "toast-loading" : `toast-${l}`
  };
}
let Em = 0;
function Bm(e, l) {
  const t = g(() => Tm(e)), i = T(e.modelValue !== !1), n = T(!1), o = T(!1), r = T(100);
  let s = null, c = null, u = 0, f = 0;
  ce(
    () => e.modelValue,
    (E) => {
      typeof E == "boolean" && (i.value = E);
    }
  );
  const h = () => {
    s && (clearTimeout(s), s = null);
  }, b = () => {
    c && (cancelAnimationFrame(c), c = null);
  }, _ = () => {
    h(), b(), i.value = !1, l("update:modelValue", !1), l("close");
  }, $ = () => {
    if (!ra || t.value.disabled || !t.value.duration || t.value.duration <= 0) return;
    h(), u = performance.now(), f = 0, r.value = 100;
    const E = () => {
      if (n.value) {
        c = requestAnimationFrame(E);
        return;
      }
      const W = f + (performance.now() - u), x = Math.max(0, t.value.duration - W);
      if (r.value = x / t.value.duration * 100, x <= 0) {
        z();
        return;
      }
      c = requestAnimationFrame(E);
    };
    s = setTimeout(() => z(), t.value.duration), c = requestAnimationFrame(E);
  }, k = () => {
    n.value || t.value.disabled || (n.value = !0, h(), f += performance.now() - u);
  }, w = () => {
    if (!n.value || t.value.disabled) return;
    n.value = !1, u = performance.now();
    const E = Math.max(0, t.value.duration - f);
    if (E <= 0) {
      z();
      return;
    }
    s = setTimeout(() => z(), E);
  }, z = () => {
    t.value.disabled || o.value || !i.value || (o.value = !0, h(), b(), setTimeout(_, 120));
  }, B = (E) => {
    E.key === "Escape" && z();
  }, V = g(() => ({
    class: [
      "v-toast",
      `v-toast--${t.value.size}`,
      `v-toast--${t.value.variant}`,
      {
        "v-toast--paused": n.value,
        "v-toast--dismissing": o.value,
        "v-toast--disabled": t.value.disabled,
        "v-toast--expressive": e.motion === "expressive"
      }
    ],
    // Erro interrompe (alert/assertive); os demais avisos esperam a vez (status/polite).
    role: t.value.variant === "error" ? "alert" : "status",
    "aria-live": t.value.variant === "error" ? "assertive" : "polite",
    "aria-atomic": !0,
    "aria-busy": t.value.loading ? !0 : void 0,
    "aria-disabled": t.value.disabled ? !0 : void 0,
    "aria-label": e.ariaLabel || e.message || void 0,
    "data-test-id": "v-toast",
    "data-size": t.value.size,
    "data-variant": t.value.variant,
    "data-state": o.value ? "dismissed" : n.value ? "paused" : t.value.loading ? "loading" : t.value.disabled ? "disabled" : "default"
  })), H = g(() => ({
    class: "v-toast__container",
    "data-test-id": "toast-container",
    "data-variant": t.value.variant
  })), I = g(() => e.dismissLabel ?? "Dismiss notification");
  return ce(
    i,
    (E) => {
      E ? (o.value = !1, $()) : (h(), b());
    },
    { immediate: !0 }
  ), xe(() => {
    h(), b();
  }), {
    config: t,
    visible: i,
    paused: n,
    dismissing: o,
    progress: r,
    rootAttrs: V,
    containerAttrs: H,
    dismissLabel: I,
    dismiss: z,
    pauseTimer: k,
    resumeTimer: w,
    onKeydown: B
  };
}
function Dm() {
  const e = T([]);
  return { items: e, push: (n) => {
    const o = `toast-${++Em}`;
    return e.value = [
      ...e.value,
      {
        id: o,
        message: n.message,
        variant: n.variant ?? "info",
        size: n.size ?? "md",
        duration: n.duration ?? 5e3,
        closable: n.closable ?? !0,
        showProgress: n.showProgress ?? !0
      }
    ], o;
  }, remove: (n) => {
    e.value = e.value.filter((o) => o.id !== n);
  }, clear: () => {
    e.value = [];
  } };
}
function Rm(e, l) {
  const t = T(null), i = g(() => e.motion === "expressive" && !e.disabled), n = T(0), o = li(t, {
    axis: "y",
    rubberBand: !0,
    min: 0,
    max: 0,
    onCommit: (f, h) => {
      const b = t.value?.offsetHeight ?? 0, _ = Math.max(12, b * 0.25);
      (o.snapFromVelocity(f, h) || f > _) && (n.value = Math.max(0, f) + Math.max(24, Math.min(96, Math.abs(h) * 160)), l()), o.reset();
    }
  }), r = g(() => {
    if (i.value) {
      if (n.value)
        return {
          transform: `translateY(${n.value}px)`,
          opacity: "0"
        };
      if (o.offset.value)
        return {
          transform: `translateY(${Math.max(0, o.offset.value)}px)`,
          transition: o.dragging.value ? "none" : void 0
        };
    }
  });
  return {
    isExpressive: i,
    rootRef: t,
    rootStyle: r,
    onPointerDown: (f) => {
      i.value && o.onPointerDown(f);
    },
    onPointerMove: (f) => {
      !i.value || !o.dragging.value || o.onPointerMove(f);
    },
    onPointerUp: (f) => {
      !i.value || !o.dragging.value || o.onPointerUp(f);
    }
  };
}
const Pm = {
  class: "v-toast__icon",
  "data-test-id": "toast-icon",
  "aria-hidden": "true"
}, Om = {
  class: "v-toast__message",
  "data-test-id": "toast-message"
}, Nm = /* @__PURE__ */ de({
  __name: "VToast",
  props: {
    message: {},
    variant: { default: "info" },
    size: { default: "md" },
    duration: { default: 5e3 },
    closable: { type: Boolean, default: !0 },
    showProgress: { type: Boolean, default: !0 },
    loading: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    dismissLabel: {},
    ariaLabel: {},
    modelValue: { type: Boolean, default: !0 },
    motion: { default: Re }
  },
  emits: ["update:modelValue", "close"],
  setup(e, { emit: l }) {
    const t = e, n = Bm(t, l), o = Rm(t, () => n.dismiss()), r = (f) => {
      const h = f, b = h.offsetHeight;
      h.style.transition = "none", h.style.height = "0px", h.style.transition = "", h.style.height = `${b}px`;
    }, s = (f) => {
      const h = f;
      h.style.height = `${h.offsetHeight}px`;
    }, c = (f) => {
      const h = f;
      h.style.height = "0px";
    }, u = (f) => {
      f.style.height = "";
    };
    return (f, h) => (d(), U(Ie, {
      name: a(o).isExpressive.value ? "v-toast-spring" : "v-toast",
      appear: "",
      onEnter: r,
      onAfterEnter: u,
      onEnterCancelled: u,
      onBeforeLeave: s,
      onLeave: c,
      onAfterLeave: u,
      onLeaveCancelled: u
    }, {
      default: N(() => [
        a(n).visible.value ? (d(), v("div", oe({
          key: 0,
          ref: (b) => {
            a(o).rootRef.value = b;
          }
        }, a(n).rootAttrs.value, {
          style: a(o).rootStyle.value,
          onKeydown: h[0] || (h[0] = //@ts-ignore
          (...b) => a(n).onKeydown && a(n).onKeydown(...b)),
          onMouseenter: h[1] || (h[1] = //@ts-ignore
          (...b) => a(n).pauseTimer && a(n).pauseTimer(...b)),
          onMouseleave: h[2] || (h[2] = //@ts-ignore
          (...b) => a(n).resumeTimer && a(n).resumeTimer(...b)),
          onFocusin: h[3] || (h[3] = //@ts-ignore
          (...b) => a(n).pauseTimer && a(n).pauseTimer(...b)),
          onFocusout: h[4] || (h[4] = //@ts-ignore
          (...b) => a(n).resumeTimer && a(n).resumeTimer(...b)),
          onPointerdown: h[5] || (h[5] = //@ts-ignore
          (...b) => a(o).onPointerDown && a(o).onPointerDown(...b)),
          onPointermove: h[6] || (h[6] = //@ts-ignore
          (...b) => a(o).onPointerMove && a(o).onPointerMove(...b)),
          onPointerup: h[7] || (h[7] = //@ts-ignore
          (...b) => a(o).onPointerUp && a(o).onPointerUp(...b)),
          onPointercancel: h[8] || (h[8] = //@ts-ignore
          (...b) => a(o).onPointerUp && a(o).onPointerUp(...b))
        }), [
          y("div", pe(_e(a(n).containerAttrs.value)), [
            y("span", Pm, [
              F(f.$slots, "icon", {}, () => [
                a(n).config.value.loading ? (d(), U(Le, {
                  key: 0,
                  size: "xs",
                  variant: "circular",
                  "inherit-color": "",
                  label: "",
                  decorative: "",
                  "aria-label": "Loading"
                })) : (d(), U(a(K), {
                  key: 1,
                  icon: a(n).config.value.iconData,
                  size: "sm"
                }, null, 8, ["icon"]))
              ])
            ]),
            y("p", Om, [
              F(f.$slots, "default", {}, () => [
                re(A(e.message), 1)
              ])
            ]),
            e.closable ? (d(), U(ae, {
              key: 0,
              variant: "icon",
              size: "sm",
              "data-test-id": "toast-close-button",
              "aria-label": a(n).dismissLabel.value,
              disabled: e.disabled,
              onClick: a(n).dismiss
            }, {
              default: N(() => [
                a(n).paused.value ? (d(), U(a(K), {
                  key: 0,
                  icon: a(n).config.value.pauseIcon,
                  size: "sm"
                }, null, 8, ["icon"])) : (d(), U(a(K), {
                  key: 1,
                  icon: a(n).config.value.closeIcon,
                  size: "sm"
                }, null, 8, ["icon"]))
              ]),
              _: 1
            }, 8, ["aria-label", "disabled", "onClick"])) : m("", !0),
            e.showProgress && !e.loading && e.duration > 0 ? (d(), v("div", {
              key: 1,
              class: ve(["v-toast__progress", { "v-toast__progress--paused": a(n).paused.value }]),
              "aria-hidden": "true"
            }, [
              L(an, {
                size: "sm",
                value: a(n).progress.value,
                label: !1,
                "data-test-id": "toast-progress-bar"
              }, null, 8, ["value"])
            ], 2)) : m("", !0)
          ], 16)
        ], 16)) : m("", !0)
      ]),
      _: 3
    }, 8, ["name"]));
  }
}), Hm = ["data-placement"], a7 = /* @__PURE__ */ de({
  __name: "VToastStack",
  props: {
    placement: { default: "top-right" },
    depth: { type: Boolean, default: !1 }
  },
  setup(e, { expose: l }) {
    const t = Dm();
    return l({
      items: t.items,
      push: t.push,
      remove: t.remove,
      clear: t.clear
    }), (i, n) => (d(), U(tt, { to: "body" }, [
      y("div", {
        class: ve(["v-toast-stack", [`v-toast-stack--${e.placement}`, { "v-toast-stack--depth": e.depth }]]),
        "data-test-id": "v-toast-stack",
        "data-placement": e.placement
      }, [
        (d(!0), v(X, null, le(a(t).items.value, (o) => (d(), U(Nm, {
          key: o.id,
          message: o.message,
          variant: o.variant,
          size: o.size,
          duration: o.duration,
          closable: o.closable,
          "show-progress": o.showProgress,
          onClose: (r) => a(t).remove(o.id)
        }, null, 8, ["message", "variant", "size", "duration", "closable", "show-progress", "onClose"]))), 128))
      ], 10, Hm)
    ]));
  }
}), Za = [
  "height",
  "paddingTop",
  "paddingBottom",
  "marginTop",
  "marginBottom",
  "borderTopWidth",
  "borderBottomWidth"
];
function Wi(e) {
  const l = e;
  l.style.height = `${l.offsetHeight}px`, l.style.overflow = "hidden";
}
function qi(e) {
  const l = e;
  for (const t of Za) l.style[t] = "0px";
}
function Cn(e) {
  const l = e;
  l.style.overflow = "";
  for (const t of Za) l.style[t] = "";
}
function Km(e) {
  const l = e, t = l.offsetHeight;
  l.style.transition = "none", l.style.overflow = "hidden";
  for (const i of Za) l.style[i] = "0px";
  l.style.transition = "";
  for (const i of Za) l.style[i] = "";
  l.style.height = `${t}px`;
}
function ml(e) {
  const l = e;
  l.style.overflow = "", l.style.height = "";
}
const Fm = Te, Um = {
  info: Xe,
  success: tn,
  warning: Qe,
  danger: je,
  neutral: Xe
};
function Zm(e) {
  const l = !!e.disabled, t = !!e.loading, i = e.variant ?? "info";
  return {
    size: e.size ?? "md",
    variant: i,
    layout: e.layout ?? "inline",
    disabled: l,
    loading: t,
    dismissible: !!e.dismissible,
    interactiveDisabled: l || t,
    iconData: Um[i],
    closeIcon: Fm
  };
}
function jm(e, l) {
  const t = g(() => Zm(e)), i = T(e.modelValue !== !1);
  ce(
    () => e.modelValue,
    (c) => {
      typeof c == "boolean" && (i.value = c);
    }
  );
  const n = g(() => ({
    class: [
      "v-alert",
      `v-alert--${t.value.size}`,
      `v-alert--${t.value.variant}`,
      `v-alert--${t.value.layout}`,
      { "v-alert--disabled": t.value.disabled, "v-alert--loading": t.value.loading }
    ],
    "aria-atomic": !0,
    "aria-busy": t.value.loading ? !0 : void 0,
    "aria-disabled": t.value.disabled ? !0 : void 0,
    "aria-label": e.ariaLabel || void 0,
    "data-size": t.value.size,
    "data-state": t.value.loading ? "loading" : t.value.disabled ? "disabled" : "default",
    "data-test-id": "v-alert",
    "data-variant": t.value.variant,
    "data-layout": t.value.layout
  })), o = g(() => t.value.dismissible && !t.value.interactiveDisabled), r = g(() => e.dismissLabel || "Dismiss alert");
  function s() {
    o.value && (i.value = !1, l("update:modelValue", !1), l("dismiss"));
  }
  return { canDismiss: o, config: t, dismiss: s, dismissLabel: r, rootAttrs: n, visible: i };
}
const Gm = {
  key: 0,
  class: "v-alert__icon v-alert__icon--loading",
  "data-test-id": "v-alert-icon"
}, Wm = ["aria-label"], qm = {
  class: "v-alert__content",
  "data-test-id": "v-alert-content"
}, Ym = {
  key: 0,
  class: "v-alert__title",
  "data-test-id": "v-alert-title"
}, Xm = {
  key: 1,
  class: "v-alert__description",
  "data-test-id": "v-alert-description"
}, Qm = {
  key: 2,
  class: "v-alert__message",
  "data-test-id": "v-alert-message"
}, Jm = {
  key: 3,
  class: "v-alert__title",
  "data-test-id": "v-alert-title"
}, eb = {
  key: 2,
  class: "v-alert__action",
  "data-test-id": "v-alert-action"
}, n7 = /* @__PURE__ */ de({
  __name: "VAlert",
  props: {
    modelValue: { type: Boolean, default: void 0 },
    title: {},
    description: {},
    disabled: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    dismissible: { type: Boolean, default: !1 },
    size: { default: "md" },
    variant: { default: "info" },
    layout: { default: "inline" },
    ariaLabel: {},
    dismissLabel: {}
  },
  emits: ["dismiss", "update:modelValue"],
  setup(e, { emit: l }) {
    const t = e, i = l, { canDismiss: n, config: o, dismiss: r, dismissLabel: s, rootAttrs: c, visible: u } = jm(t, i);
    return (f, h) => (d(), U(Ie, {
      name: "v-alert",
      onBeforeLeave: a(Wi),
      onLeave: a(qi),
      onAfterLeave: a(Cn)
    }, {
      default: N(() => [
        a(u) ? (d(), v("div", oe({ key: 0 }, a(c), { role: "alert" }), [
          e.loading ? (d(), v("span", Gm, [
            L(Le, {
              class: "v-alert__loader",
              "data-test-id": "v-alert-spinner",
              size: "xs",
              variant: "circular",
              "inherit-color": "",
              label: "",
              decorative: "",
              "aria-label": "Loading"
            })
          ])) : (d(), v("span", {
            key: 1,
            class: "v-alert__icon",
            "data-test-id": "v-alert-icon",
            role: "img",
            "aria-label": `${a(o).variant} alert`
          }, [
            F(f.$slots, "icon", {}, () => [
              L(a(K), {
                icon: a(o).iconData,
                size: "sm"
              }, null, 8, ["icon"])
            ])
          ], 8, Wm)),
          y("div", qm, [
            f.$slots.title || e.title ? (d(), v("span", Ym, [
              F(f.$slots, "title", {}, () => [
                re(A(e.title), 1)
              ])
            ])) : m("", !0),
            f.$slots.description || e.description ? (d(), v("span", Xm, [
              F(f.$slots, "description", {}, () => [
                re(A(e.description), 1)
              ])
            ])) : m("", !0),
            f.$slots.default ? (d(), v("span", Qm, [
              F(f.$slots, "default")
            ])) : !e.title && !e.description && !f.$slots.title && !f.$slots.description ? (d(), v("span", Jm, " Alert ")) : m("", !0)
          ]),
          f.$slots.action ? (d(), v("div", eb, [
            F(f.$slots, "action")
          ])) : m("", !0),
          e.dismissible ? (d(), U(a(ae), {
            key: 3,
            variant: "ghost",
            size: "sm",
            class: "v-alert__close",
            "data-test-id": "v-alert-close",
            "aria-label": a(s),
            disabled: !a(n),
            "aria-disabled": a(n) ? void 0 : "true",
            onClick: a(r)
          }, {
            default: N(() => [
              L(a(K), {
                icon: a(o).closeIcon,
                size: "sm"
              }, null, 8, ["icon"])
            ]),
            _: 1
          }, 8, ["aria-label", "disabled", "aria-disabled", "onClick"])) : m("", !0)
        ], 16)) : m("", !0)
      ]),
      _: 3
    }, 8, ["onBeforeLeave", "onLeave", "onAfterLeave"]));
  }
}), tb = Ze, l7 = ot, ab = ["sm", "md", "lg"], nb = ["default", "divided", "bordered", "leading-icon"];
function lb(e) {
  const l = ab.includes(e.size) ? e.size : "md", t = e.variant, n = {
    primary: "default",
    subtle: "divided"
  }[t ?? ""] ?? (nb.includes(t) ? t : "default");
  return {
    size: l,
    variant: n,
    multiple: !!e.multiple,
    attached: !!e.attached,
    disabled: !!e.disabled
  };
}
const Yi = /* @__PURE__ */ Symbol("VAccordionContext");
function $a(e, l) {
  if (e == null) return [];
  const t = Array.isArray(e) ? e : [e], i = t.filter((n, o) => t.indexOf(n) === o);
  return l ? i : i.slice(0, 1);
}
function bl(e, l) {
  return l ? e : e[0] ?? null;
}
function ib(e, l) {
  const t = g(() => lb(e)), i = T($a(e.modelValue, t.value.multiple)), n = An([]);
  ce(
    () => [e.modelValue, e.multiple],
    ([$, k]) => {
      $ !== void 0 ? i.value = $a($, !!k) : !k && i.value.length > 1 && (i.value = i.value.slice(0, 1));
    }
  );
  const o = g(
    () => e.modelValue === void 0 ? i.value : $a(e.modelValue, t.value.multiple)
  ), r = ($) => {
    const k = $a(bl($, t.value.multiple), t.value.multiple);
    i.value = k;
    const w = bl(k, t.value.multiple);
    l("update:modelValue", w), l("open-change", w);
  }, s = ($) => {
    n.value.some((k) => k.value.value === $.value.value) || (n.value = [...n.value, $]);
  }, c = ($) => {
    n.value = n.value.filter((k) => k.value.value !== $);
  }, u = ($) => o.value.some((k) => k === $), f = ($) => {
    const k = o.value, w = u($) ? k.filter((z) => z !== $) : t.value.multiple ? [...k, $] : [$];
    r(w);
  }, h = ($, k) => {
    const w = n.value;
    if (w.length === 0) return;
    const z = w.findIndex((V) => V.value.value === k);
    let B;
    $.key === "ArrowDown" || $.key === "ArrowRight" ? B = z < 0 ? 0 : (z + 1) % w.length : $.key === "ArrowUp" || $.key === "ArrowLeft" ? B = z < 0 ? w.length - 1 : (z - 1 + w.length) % w.length : $.key === "Home" ? B = 0 : $.key === "End" && (B = w.length - 1), B !== void 0 && ($.preventDefault(), Ce(() => w[B]?.triggerRef.value?.focus()));
  }, b = g(() => ({
    class: [
      "v-accordion",
      `v-accordion--${t.value.size}`,
      `v-accordion--${t.value.variant}`,
      ...t.value.attached ? ["v-accordion--attached"] : []
    ],
    role: "group",
    "aria-label": e.ariaLabel,
    "aria-disabled": t.value.disabled ? "true" : void 0,
    "data-test-id": "v-accordion",
    "data-accordion": "accordion",
    "data-variant": t.value.variant,
    "data-size": t.value.size,
    "data-state": "default"
  }));
  return jt(Yi, {
    config: t,
    registerItem: s,
    unregisterItem: c,
    isOpen: u,
    toggle: f,
    onTriggerKeydown: h
  }), { config: t, rootAttrs: b, openValues: o };
}
const i7 = /* @__PURE__ */ de({
  __name: "VAccordion",
  props: {
    modelValue: {},
    multiple: { type: Boolean, default: !1 },
    size: { default: "md" },
    variant: { default: "default" },
    ariaLabel: {},
    attached: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "open-change"],
  setup(e, { emit: l }) {
    const n = ib(e, l);
    return (o, r) => (d(), v("div", pe(_e(a(n).rootAttrs.value)), [
      F(o.$slots, "default")
    ], 16));
  }
}), ob = {
  size: "md",
  variant: "default",
  multiple: !1,
  attached: !1,
  disabled: !1
}, sb = {
  config: { value: ob },
  registerItem: () => {
  },
  unregisterItem: () => {
  },
  isOpen: () => !1,
  toggle: () => {
  },
  onTriggerKeydown: () => {
  }
};
function rb(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "item";
}
function db(e) {
  const l = Gt(Yi, sb), t = Me(), i = T(null), n = g(() => e.value ?? e.id ?? t), o = g(() => rb(e.id ?? String(n.value))), r = g(() => `v-accordion-item-${o.value}`), s = g(() => `${r.value}-trigger`), c = g(() => `${r.value}-panel`), u = g(() => l.isOpen(n.value)), f = g(() => !!e.disabled || l.config.value.disabled), h = {
    value: n,
    triggerRef: i
  };
  De(() => l.registerItem(h)), xe(() => l.unregisterItem(n.value));
  const b = g(() => ({
    id: r.value,
    class: [
      "v-accordion__item",
      { "v-accordion__item--expanded": u.value },
      { "v-accordion__item--disabled": f.value }
    ],
    "data-test-id": `accordion-item-${o.value}`,
    "data-accordion-item": o.value,
    "data-state": u.value ? "expanded" : "collapsed",
    "data-disabled": f.value ? "" : void 0
  })), _ = g(() => ({
    id: s.value,
    type: "button",
    class: "v-accordion__trigger",
    "aria-expanded": u.value,
    "aria-disabled": f.value,
    "aria-controls": c.value,
    "aria-label": e.ariaLabel,
    "data-test-id": `accordion-trigger-${o.value}`,
    "data-accordion-trigger": o.value,
    "data-state": u.value ? "expanded" : "collapsed"
  })), $ = g(() => ({
    class: "v-accordion__panel-wrap",
    "aria-hidden": !u.value,
    inert: !u.value || void 0,
    "data-test-id": `accordion-panel-wrap-${o.value}`
  })), k = g(() => ({
    id: c.value,
    class: "v-accordion__panel",
    role: "region",
    "aria-labelledby": s.value,
    "aria-hidden": !u.value,
    "data-test-id": `accordion-panel-${o.value}`
  })), w = g(() => e.ariaLabel ?? e.title), z = () => {
    f.value || l.toggle(n.value);
  }, B = (V) => l.onTriggerKeydown(V, n.value);
  return {
    config: g(() => l.config.value),
    itemAttrs: b,
    triggerAttrs: _,
    panelWrapAttrs: $,
    panelAttrs: k,
    triggerRef: i,
    value: n,
    itemId: r,
    isOpen: u,
    isDisabled: f,
    ariaLabel: w,
    toggle: z,
    onKeydown: B
  };
}
const ub = {
  key: 0,
  class: "v-accordion__leading-icon",
  "data-test-id": "accordion-leading-icon",
  "aria-hidden": "true"
}, cb = {
  class: "v-accordion__title",
  "data-test-id": "accordion-title"
}, vb = {
  class: "v-accordion__indicator",
  "data-test-id": "accordion-indicator",
  "aria-hidden": "true"
}, fb = { class: "v-accordion__panel-clip" }, gb = {
  class: "v-accordion__content",
  "data-test-id": "accordion-content"
}, o7 = /* @__PURE__ */ de({
  __name: "VAccordionItem",
  props: {
    id: {},
    value: {},
    title: {},
    ariaLabel: {},
    disabled: { type: Boolean }
  },
  setup(e) {
    const l = e, t = db(l);
    return (i, n) => (d(), v("div", pe(_e(a(t).itemAttrs.value)), [
      y("button", oe({
        ref: a(t).triggerRef
      }, a(t).triggerAttrs.value, {
        onClick: n[0] || (n[0] = //@ts-ignore
        (...o) => a(t).toggle && a(t).toggle(...o)),
        onKeydown: n[1] || (n[1] = //@ts-ignore
        (...o) => a(t).onKeydown && a(t).onKeydown(...o))
      }), [
        a(t).config.value.variant === "leading-icon" && i.$slots.icon ? (d(), v("span", ub, [
          F(i.$slots, "icon")
        ])) : m("", !0),
        y("span", cb, [
          F(i.$slots, "title", {}, () => [
            re(A(l.title ?? "Section title"), 1)
          ])
        ]),
        y("span", vb, [
          L(a(K), {
            icon: a(tb),
            size: "sm",
            class: ve([
              "v-accordion__chevron-icon",
              "v-accordion__chevron-icon--indicator",
              { "v-accordion__chevron-icon--expanded": a(t).isOpen.value }
            ])
          }, null, 8, ["icon", "class"])
        ])
      ], 16),
      y("div", pe(_e(a(t).panelWrapAttrs.value)), [
        y("div", fb, [
          y("section", pe(_e(a(t).panelAttrs.value)), [
            y("div", gb, [
              F(i.$slots, "default")
            ])
          ], 16)
        ])
      ], 16)
    ], 16));
  }
}), hb = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20L6 20C4.3431 20 3 18.6569 3 17L3 7C3 5.3431 4.3431 4 6 4L8.6716 4C9.202 4 9.7107 4.2107 10.0858 4.5858L11.4142 5.9142C11.7893 6.2893 12.298 6.5 12.8284 6.5L18 6.5C19.6569 6.5 21 7.8431 21 9.5L21 10M18 14V20M15 17H21"/>'
}, mb = {
  plus: Oe
}, bb = {
  default: Pe,
  results: et,
  files: Ee,
  notifications: _t,
  create: hb
}, pb = {
  default: {
    title: "No projects yet",
    description: "Get started by creating your first project.",
    action: { label: "Create project", icon: "plus" }
  },
  results: {
    title: "No results",
    description: "We couldn't find anything matching your search.",
    action: { label: "Try a different search" }
  },
  files: {
    title: "No files",
    description: "You haven't uploaded any files yet.",
    action: { label: "Upload a file", icon: "plus" }
  },
  notifications: {
    title: "No notifications",
    description: "New mentions, replies and approvals will show up here.",
    action: { label: "View settings" }
  },
  create: {
    title: "Create your first project",
    description: "Get started by creating a project to organize your work.",
    action: { label: "Create project", icon: "plus" }
  }
};
function yb(e) {
  const l = e.variant ?? "default", t = pb[l];
  return {
    size: e.size ?? "md",
    variant: l,
    compact: !!e.compact,
    showIllustration: e.showIllustration ?? !0,
    disabled: !!(e.disabled || e.loading),
    loading: !!e.loading,
    title: e.title ?? t.title,
    description: e.description ?? t.description,
    action: e.action ?? t.action,
    iconData: bb[l],
    headingLevel: e.headingLevel ?? 2
  };
}
function _b(e) {
  if (e)
    return mb[e];
}
function kb(e, l) {
  const t = g(() => yb(e)), i = g(() => _b(t.value.action?.icon)), n = g(() => ({
    class: [
      "v-empty-state",
      `v-empty-state--${t.value.size}`,
      `v-empty-state--${t.value.variant}`,
      {
        "v-empty-state--compact": t.value.compact,
        "v-empty-state--no-illustration": !t.value.showIllustration,
        "v-empty-state--disabled": t.value.disabled,
        "v-empty-state--loading": t.value.loading
      }
    ],
    role: "region",
    "aria-disabled": t.value.disabled || void 0,
    "aria-busy": t.value.loading || void 0,
    "aria-label": e.ariaLabel,
    "data-test-id": "v-empty-state",
    "data-variant": t.value.variant,
    "data-size": t.value.size,
    "data-state": t.value.loading ? "loading" : t.value.disabled ? "disabled" : t.value.compact ? "compact" : t.value.showIllustration ? "default" : "no-illustration"
  }));
  return { config: t, actionIcon: i, rootAttrs: n, onActionClick: () => {
    t.value.disabled || l("action");
  } };
}
const wb = {
  key: 0,
  class: "v-empty-state__illustration",
  "data-test-id": "v-empty-state-illustration",
  "aria-hidden": "true"
}, $b = {
  class: "v-empty-state__icon",
  "data-test-id": "v-empty-state-icon"
}, Cb = { class: "v-empty-state__content" }, zb = {
  key: 1,
  class: "v-empty-state__description",
  "data-test-id": "v-empty-state-description"
}, Ib = {
  key: 2,
  class: "v-empty-state__actions"
}, Xi = /* @__PURE__ */ de({
  __name: "VEmptyState",
  props: {
    title: {},
    description: {},
    action: {},
    size: { default: "md" },
    variant: { default: "default" },
    compact: { type: Boolean, default: !1 },
    showIllustration: { type: Boolean, default: !0 },
    disabled: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    ariaLabel: {},
    headingLevel: { default: 2 }
  },
  emits: ["action"],
  setup(e, { emit: l }) {
    const n = kb(e, l);
    return (o, r) => (d(), v("div", pe(_e(a(n).rootAttrs.value)), [
      a(n).config.value.showIllustration || o.$slots.illustration || o.$slots.icon ? (d(), v("div", wb, [
        F(o.$slots, "illustration", {}, () => [
          y("span", $b, [
            F(o.$slots, "icon", {}, () => [
              L(a(K), {
                icon: a(n).config.value.iconData,
                size: "lg"
              }, null, 8, ["icon"])
            ])
          ])
        ])
      ])) : m("", !0),
      y("div", Cb, [
        a(n).config.value.title || o.$slots.title ? (d(), U(Ye(`h${a(n).config.value.headingLevel}`), {
          key: 0,
          class: "v-empty-state__title",
          "data-test-id": "v-empty-state-title"
        }, {
          default: N(() => [
            F(o.$slots, "title", {}, () => [
              re(A(a(n).config.value.title), 1)
            ])
          ]),
          _: 3
        })) : m("", !0),
        a(n).config.value.description || o.$slots.description ? (d(), v("p", zb, [
          F(o.$slots, "description", {}, () => [
            re(A(a(n).config.value.description), 1)
          ])
        ])) : m("", !0),
        a(n).config.value.action || o.$slots.action ? (d(), v("div", Ib, [
          F(o.$slots, "action", {}, () => [
            a(n).config.value.action ? (d(), U(a(ae), {
              key: 0,
              variant: "primary",
              class: "v-empty-state__action",
              "data-test-id": "v-empty-state-action",
              disabled: a(n).config.value.disabled,
              onClick: a(n).onActionClick
            }, {
              default: N(() => [
                a(n).actionIcon.value ? (d(), U(a(K), {
                  key: 0,
                  icon: a(n).actionIcon.value,
                  size: "sm",
                  class: "v-empty-state__action-icon"
                }, null, 8, ["icon"])) : m("", !0),
                y("span", null, A(a(n).config.value.action.label), 1)
              ]),
              _: 1
            }, 8, ["disabled", "onClick"])) : m("", !0)
          ])
        ])) : m("", !0)
      ]),
      a(n).config.value.loading ? (d(), U(Le, {
        key: 1,
        class: "v-empty-state__loader",
        size: "xs",
        variant: "circular",
        "inherit-color": "",
        label: "",
        decorative: ""
      })) : m("", !0)
    ], 16));
  }
}), pl = Yt, Ca = Se, yl = qa, xb = {
  xs: "var(--v-avatar-size-xs)",
  sm: "var(--v-avatar-size-sm)",
  md: "var(--v-avatar-size-md)",
  lg: "var(--v-avatar-size-lg)",
  xl: "var(--v-avatar-size-xl)"
}, Lb = {
  pro: qa,
  selected: Se,
  check: Se
};
function Sb(e) {
  const l = e.size ?? "md", t = e.shape ?? "circle", i = !!e.selectable, n = !!e.src && !e.loading, o = !!e.initials && !n, r = !n && !o, s = e.badge ? Lb[e.badge] : void 0, c = e.status ? `avatar-status-${e.status}` : void 0;
  return {
    size: l,
    shape: t,
    interactive: i,
    disabled: !!e.loading,
    hasImage: n,
    hasInitials: o,
    showIcon: r,
    badgeIcon: s,
    statusTestId: c,
    dimension: xb[l],
    smallIndicators: l === "xs" || l === "sm",
    ariaLabel: e.ariaLabel ?? (e.decorative ? void 0 : [e.alt, e.initials, e.status ? `${e.status}` : void 0].filter(Boolean).join(", ")),
    testId: e.dataTestId ?? "avatar",
    sizeTestId: `avatar-size-${l}`
  };
}
function Ab(e, l) {
  const t = g(() => Sb(e)), i = T(e.selected ?? !1), n = T(!1);
  ce(
    () => e.selected,
    (f) => {
      f !== void 0 && (i.value = f);
    }
  ), ce(
    () => e.src,
    () => {
      n.value = !1;
    }
  );
  const o = g(
    () => e.loading || n.value || !e.src && !e.initials
  ), r = g(() => ({
    class: [
      "v-avatar",
      `v-avatar--${t.value.size}`,
      `v-avatar--${t.value.shape}`,
      {
        "v-avatar--interactive": t.value.interactive,
        "v-avatar--loading": e.loading,
        "v-avatar--fallback": o.value && !e.loading
      }
    ],
    "data-test-id": t.value.testId,
    "data-size": t.value.size,
    "data-shape": t.value.shape,
    "data-state": e.loading ? "loading" : i.value ? "selected" : o.value ? "fallback" : "default",
    role: e.decorative ? "presentation" : t.value.interactive ? "button" : "img",
    "aria-hidden": e.decorative ? "true" : void 0,
    "aria-label": e.decorative ? void 0 : t.value.ariaLabel,
    "aria-pressed": t.value.interactive ? String(i.value) : void 0,
    "aria-busy": e.loading ? "true" : void 0,
    tabindex: t.value.interactive ? 0 : void 0
  }));
  function s() {
    n.value = !0;
  }
  function c(f) {
    if (!t.value.interactive || t.value.disabled) return;
    f.preventDefault(), f.stopPropagation();
    const h = e.selected !== void 0 ? !e.selected : !i.value;
    i.value = h, l("update:selected", h), l("select", f), l("click", f);
  }
  function u(f) {
    !t.value.interactive || t.value.disabled || (f.key === "Enter" || f.key === " ") && (f.preventDefault(), c(f));
  }
  return {
    config: t,
    selected: i,
    imageFailed: n,
    showFallback: o,
    rootAttrs: r,
    onImageError: s,
    handleClick: c,
    handleKeydown: u
  };
}
const Mb = ["data-test-id"], Vb = ["src", "alt"], Tb = {
  key: 1,
  class: "v-avatar__initials",
  "data-test-id": "avatar-initials",
  "aria-hidden": "true"
}, Eb = {
  key: 2,
  class: "v-avatar__icon",
  "data-test-id": "avatar-icon",
  "aria-hidden": "true"
}, Bb = {
  key: 3,
  class: "v-avatar__loader",
  "data-test-id": "avatar-state-loading",
  "aria-hidden": "true"
}, Db = {
  key: 4,
  class: "v-avatar__selected-mark",
  "data-test-id": "avatar-state-selected",
  "aria-hidden": "true"
}, Rb = ["data-test-id", "aria-hidden"], Pb = ["data-test-id"], Ob = ["src", "alt"], Nb = {
  key: 1,
  class: "v-avatar__initials",
  "data-test-id": "avatar-initials",
  "aria-hidden": "true"
}, Hb = {
  key: 2,
  class: "v-avatar__icon",
  "data-test-id": "avatar-icon",
  "aria-hidden": "true"
}, Kb = {
  key: 3,
  class: "v-avatar__loader",
  "data-test-id": "avatar-state-loading",
  "aria-hidden": "true"
}, Fb = {
  key: 4,
  class: "v-avatar__selected-mark",
  "data-test-id": "avatar-state-selected",
  "aria-hidden": "true"
}, Ub = ["data-test-id", "aria-hidden"], Jt = /* @__PURE__ */ de({
  __name: "VAvatar",
  props: {
    src: {},
    alt: {},
    initials: {},
    size: { default: "md" },
    shape: { default: "circle" },
    status: {},
    badge: {},
    selectable: { type: Boolean, default: !1 },
    selected: { type: Boolean },
    loading: { type: Boolean, default: !1 },
    decorative: { type: Boolean, default: !1 },
    ariaLabel: {},
    dataTestId: {}
  },
  emits: ["click", "select", "update:selected"],
  setup(e, { emit: l }) {
    const t = e, i = l, {
      config: n,
      selected: o,
      imageFailed: r,
      rootAttrs: s,
      handleClick: c,
      handleKeydown: u,
      onImageError: f
    } = Ab(t, i), h = {
      xs: "xs",
      sm: "xs",
      md: "sm",
      lg: "md",
      xl: "lg"
    }, b = g(
      () => h[n.value.size] ?? "sm"
    ), _ = T(!1);
    function $(w) {
      w instanceof HTMLImageElement && (_.value = !w.complete);
    }
    function k() {
      _.value = !1;
    }
    return (w, z) => a(n).interactive ? (d(), v("button", oe({
      key: 0,
      type: "button"
    }, a(s), {
      class: { "v-avatar--selected": a(o) || t.badge === "selected" || t.badge === "check" },
      onClick: z[1] || (z[1] = //@ts-ignore
      (...B) => a(c) && a(c)(...B)),
      onKeydown: z[2] || (z[2] = //@ts-ignore
      (...B) => a(u) && a(u)(...B))
    }), [
      y("span", {
        class: ve(["v-avatar__container", { "v-avatar__container--square": a(n).shape === "square" }]),
        "data-test-id": a(n).sizeTestId
      }, [
        t.src && !a(r) && !t.loading ? (d(), v("img", {
          key: 0,
          ref: $,
          class: ve(["v-avatar__image", { "v-avatar__image--pending": _.value }]),
          "data-test-id": "avatar-image",
          src: t.src,
          alt: t.decorative ? "" : t.alt,
          onLoad: k,
          onError: z[0] || (z[0] = //@ts-ignore
          (...B) => a(f) && a(f)(...B))
        }, null, 42, Vb)) : t.initials && !t.loading ? (d(), v("span", Tb, A(t.initials), 1)) : t.loading ? m("", !0) : (d(), v("span", Eb, [
          L(a(K), {
            icon: a(pl),
            size: "sm"
          }, null, 8, ["icon"])
        ])),
        t.loading ? (d(), v("span", Bb, [
          L(a(Le), {
            size: b.value,
            variant: "circular",
            label: "",
            "inherit-color": "",
            decorative: "",
            "data-test-id": "avatar-spinner"
          }, null, 8, ["size"])
        ])) : m("", !0),
        a(o) && !t.badge ? (d(), v("span", Db, [
          L(a(K), {
            icon: a(Ca),
            size: "sm"
          }, null, 8, ["icon"])
        ])) : m("", !0)
      ], 10, Mb),
      t.status ? (d(), v("span", {
        key: 0,
        class: ve(["v-avatar__status", [
          `v-avatar__status--${t.status}`,
          { "v-avatar__status--sm": a(n).smallIndicators }
        ]]),
        "data-test-id": a(n).statusTestId ?? "avatar-status",
        "aria-hidden": t.decorative ? "true" : void 0
      }, null, 10, Rb)) : m("", !0),
      t.badge ? (d(), v("span", {
        key: 1,
        class: ve(["v-avatar__badge", { "v-avatar__badge--sm": a(n).smallIndicators }]),
        "data-test-id": "avatar-badge",
        "aria-hidden": "true"
      }, [
        L(a(K), {
          icon: t.badge === "pro" ? a(yl) : a(Ca),
          size: "sm"
        }, null, 8, ["icon"])
      ], 2)) : m("", !0)
    ], 16)) : (d(), v("div", oe({ key: 1 }, a(s), {
      class: { "v-avatar--selected": a(o) || t.badge === "selected" || t.badge === "check" }
    }), [
      y("span", {
        class: ve(["v-avatar__container", { "v-avatar__container--square": a(n).shape === "square" }]),
        "data-test-id": a(n).sizeTestId
      }, [
        t.src && !a(r) && !t.loading ? (d(), v("img", {
          key: 0,
          ref: $,
          class: ve(["v-avatar__image", { "v-avatar__image--pending": _.value }]),
          "data-test-id": "avatar-image",
          src: t.src,
          alt: t.decorative ? "" : t.alt,
          onLoad: k,
          onError: z[3] || (z[3] = //@ts-ignore
          (...B) => a(f) && a(f)(...B))
        }, null, 42, Ob)) : t.initials && !t.loading ? (d(), v("span", Nb, A(t.initials), 1)) : t.loading ? m("", !0) : (d(), v("span", Hb, [
          L(a(K), {
            icon: a(pl),
            size: "sm"
          }, null, 8, ["icon"])
        ])),
        t.loading ? (d(), v("span", Kb, [
          L(a(Le), {
            size: b.value,
            variant: "circular",
            label: "",
            "inherit-color": "",
            decorative: "",
            "data-test-id": "avatar-spinner"
          }, null, 8, ["size"])
        ])) : m("", !0),
        a(o) && !t.badge ? (d(), v("span", Fb, [
          L(a(K), {
            icon: a(Ca),
            size: "sm"
          }, null, 8, ["icon"])
        ])) : m("", !0)
      ], 10, Pb),
      t.status ? (d(), v("span", {
        key: 0,
        class: ve(["v-avatar__status", [
          `v-avatar__status--${t.status}`,
          { "v-avatar__status--sm": a(n).smallIndicators }
        ]]),
        "data-test-id": a(n).statusTestId ?? "avatar-status",
        "aria-hidden": t.decorative ? "true" : void 0
      }, null, 10, Ub)) : m("", !0),
      t.badge ? (d(), v("span", {
        key: 1,
        class: ve(["v-avatar__badge", { "v-avatar__badge--sm": a(n).smallIndicators }]),
        "data-test-id": "avatar-badge",
        "aria-hidden": "true"
      }, [
        L(a(K), {
          icon: t.badge === "pro" ? a(yl) : a(Ca),
          size: "sm"
        }, null, 8, ["icon"])
      ], 2)) : m("", !0)
    ], 16));
  }
}), Zb = Te, jb = qe, Gb = {
  avatar: Xe,
  system: Xe,
  success: Se,
  actionable: Kn,
  default: Xe
};
function Wb(e) {
  const l = e.variant ?? "default";
  return {
    size: e.size ?? "md",
    variant: l,
    unread: !!e.unread,
    disabled: !!(e.disabled || e.loading),
    loading: !!e.loading,
    dismissible: !!e.dismissible,
    showMenu: e.showMenu ?? !0,
    hasAvatar: !!e.avatar,
    iconData: Gb[l],
    closeIcon: Zb,
    menuIcon: jb
  };
}
const Qi = /* @__PURE__ */ Symbol("VNotificationInList");
function qb(e, l) {
  const t = Gt(Qi, !1), i = g(() => Wb(e)), n = g(() => ({
    class: [
      "v-notification-item",
      `v-notification-item--${i.value.size}`,
      `v-notification-item--${i.value.variant}`,
      {
        "v-notification-item--unread": i.value.unread,
        "v-notification-item--disabled": i.value.disabled,
        "v-notification-item--loading": i.value.loading
      }
    ],
    // listitem só dentro de uma lista; sozinho (feed, card) o item é um article
    role: t ? "listitem" : "article",
    tabindex: i.value.disabled ? void 0 : 0,
    "aria-disabled": i.value.disabled || void 0,
    "aria-busy": i.value.loading || void 0,
    "aria-label": e.ariaLabel,
    "data-test-id": "v-notification-item",
    "data-variant": i.value.variant,
    "data-size": i.value.size,
    "data-state": i.value.loading ? "loading" : i.value.disabled ? "disabled" : i.value.unread ? "unread" : "read"
  })), o = () => {
    i.value.disabled || (l("click"), i.value.unread && l("update:unread", !1));
  };
  return { config: i, rootAttrs: n, onItemClick: o, onItemKeydown: (f) => {
    i.value.disabled || (f.key === "Enter" || f.key === " ") && (f.preventDefault(), o());
  }, onDismiss: (f) => {
    f.stopPropagation(), !i.value.disabled && l("dismiss");
  }, onMenu: (f) => {
    f.stopPropagation(), !i.value.disabled && l("menu");
  }, onAction: (f, h) => {
    f.stopPropagation(), !i.value.disabled && l("action", h);
  } };
}
const Yb = {
  class: "v-notification-item__leading",
  "data-test-id": "v-notification-avatar"
}, Xb = { class: "v-notification-item__content" }, Qb = { class: "v-notification-item__header" }, Jb = {
  key: 0,
  class: "v-notification-item__title",
  "data-test-id": "v-notification-title"
}, ep = { class: "v-notification-item__meta" }, tp = {
  key: 0,
  class: "v-notification-item__time",
  "data-test-id": "v-notification-time"
}, ap = {
  key: 0,
  class: "v-notification-item__unread-dot",
  "data-test-id": "v-notification-unread-dot",
  "aria-hidden": "true"
}, np = {
  key: 0,
  class: "v-notification-item__preview",
  "data-test-id": "v-notification-preview"
}, lp = {
  key: 1,
  class: "v-notification-item__inline-actions"
}, ip = { class: "v-notification-item__trailing" }, _l = /* @__PURE__ */ de({
  __name: "VNotificationItem",
  props: {
    avatar: {},
    avatarAlt: {},
    title: {},
    preview: {},
    time: {},
    unread: { type: Boolean, default: !1 },
    variant: { default: "default" },
    size: { default: "md" },
    disabled: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    dismissible: { type: Boolean, default: !1 },
    showMenu: { type: Boolean, default: !0 },
    actions: {},
    ariaLabel: {},
    dismissLabel: { default: "Dismiss notification" },
    menuLabel: { default: "Notification options" }
  },
  emits: ["click", "dismiss", "menu", "action", "update:unread"],
  setup(e, { emit: l }) {
    const n = qb(e, l);
    return (o, r) => (d(), v("div", oe(a(n).rootAttrs.value, {
      onClick: r[0] || (r[0] = //@ts-ignore
      (...s) => a(n).onItemClick && a(n).onItemClick(...s)),
      onKeydown: r[1] || (r[1] = //@ts-ignore
      (...s) => a(n).onItemKeydown && a(n).onItemKeydown(...s))
    }), [
      y("div", Yb, [
        F(o.$slots, "avatar", {}, () => [
          L(Jt, {
            src: a(n).config.value.hasAvatar ? e.avatar : void 0,
            alt: e.avatarAlt || e.title || "Notification avatar",
            size: "sm"
          }, null, 8, ["src", "alt"])
        ])
      ]),
      y("div", Xb, [
        y("div", Qb, [
          e.title || o.$slots.title ? (d(), v("p", Jb, [
            F(o.$slots, "title", {}, () => [
              re(A(e.title), 1)
            ])
          ])) : m("", !0),
          y("div", ep, [
            e.time || o.$slots.time ? (d(), v("time", tp, [
              F(o.$slots, "time", {}, () => [
                re(A(e.time), 1)
              ])
            ])) : m("", !0),
            L(Ie, { name: "v-notification-item-dot" }, {
              default: N(() => [
                a(n).config.value.unread ? (d(), v("span", ap)) : m("", !0)
              ]),
              _: 1
            })
          ])
        ]),
        e.preview || o.$slots.preview ? (d(), v("p", np, [
          F(o.$slots, "preview", {}, () => [
            re(A(e.preview), 1)
          ])
        ])) : m("", !0),
        e.actions && e.actions.length || o.$slots.actions ? (d(), v("div", lp, [
          F(o.$slots, "actions", {}, () => [
            (d(!0), v(X, null, le(e.actions, (s) => (d(), U(ae, {
              key: s.key ?? s.label,
              variant: s.variant ?? "ghost",
              size: "sm",
              "data-test-id": `v-notification-action-${s.key ?? s.label.toLowerCase().replace(/\s+/g, "-")}`,
              disabled: a(n).config.value.disabled,
              onClick: (c) => a(n).onAction(c, s.key ?? s.label)
            }, {
              default: N(() => [
                re(A(s.label), 1)
              ]),
              _: 2
            }, 1032, ["variant", "data-test-id", "disabled", "onClick"]))), 128))
          ])
        ])) : m("", !0)
      ]),
      y("div", ip, [
        a(n).config.value.dismissible ? (d(), U(ae, {
          key: 0,
          variant: "icon",
          size: "sm",
          "data-test-id": "v-notification-dismiss",
          "aria-label": e.dismissLabel,
          disabled: a(n).config.value.disabled,
          onClick: a(n).onDismiss
        }, {
          default: N(() => [
            L(a(K), {
              icon: a(n).config.value.closeIcon,
              size: "sm"
            }, null, 8, ["icon"])
          ]),
          _: 1
        }, 8, ["aria-label", "disabled", "onClick"])) : m("", !0),
        a(n).config.value.showMenu ? (d(), U(ae, {
          key: 1,
          variant: "icon",
          size: "sm",
          "data-test-id": "v-notification-menu",
          "aria-label": e.menuLabel,
          disabled: a(n).config.value.disabled,
          onClick: a(n).onMenu
        }, {
          default: N(() => [
            L(a(K), {
              icon: a(n).config.value.menuIcon,
              size: "sm"
            }, null, 8, ["icon"])
          ]),
          _: 1
        }, 8, ["aria-label", "disabled", "onClick"])) : m("", !0)
      ]),
      a(n).config.value.loading ? (d(), U(Le, {
        key: 0,
        class: "v-notification-item__loader",
        size: "xs",
        variant: "circular",
        "inherit-color": "",
        label: "",
        decorative: ""
      })) : m("", !0)
    ], 16));
  }
}), op = _t, sp = Te, rp = qe, dp = [
  { key: "all", label: "All" },
  { key: "unread", label: "Unread" },
  { key: "mentions", label: "Mentions" },
  { key: "updates", label: "Updates" }
];
function up(e) {
  const l = e.variant ?? "default", t = e.notifications ?? [];
  return {
    size: e.size ?? "md",
    variant: l,
    placement: e.placement ?? "bottom-end",
    disabled: !!(e.disabled || e.loading),
    loading: !!e.loading,
    activeTab: e.activeTab ?? "all",
    searchQuery: e.searchQuery ?? "",
    notifications: t,
    unreadCount: t.filter((i) => i.unread).length,
    headerTitle: e.headerTitle ?? "Notifications",
    markAllLabel: e.markAllLabel ?? "Mark all as read",
    viewAllLabel: e.viewAllLabel ?? "View all notifications",
    emptyLabel: e.emptyLabel ?? "No notifications yet.",
    triggerLabel: e.triggerLabel ?? "Open notifications",
    closeLabel: e.closeLabel ?? "Close notifications",
    motion: e.motion ?? Re,
    expressiveLabel: e.expressiveLabel ?? "Notifications on",
    bellIcon: op,
    closeIcon: sp,
    menuIcon: rp,
    tabs: dp,
    showTrigger: l !== "feed",
    showPanelInline: l === "feed",
    isDrawer: l === "drawer"
  };
}
function cp(e, l) {
  const t = g(() => up(e)), i = Wt(), n = Me(), o = `v-notification-center-panel-${n}`, r = `v-notification-center-live-${n}`, s = T(null), c = T(null), u = T(!!e.modelValue), f = T({ visibility: "hidden" });
  let h = null;
  ce(
    () => e.modelValue,
    (p) => {
      p !== void 0 && (u.value = p);
    }
  );
  const b = g(() => {
    let p = t.value.notifications;
    t.value.activeTab === "unread" ? p = p.filter((j) => j.unread) : t.value.activeTab !== "all" && (p = p.filter((j) => j.tab === t.value.activeTab));
    const C = t.value.searchQuery.trim().toLowerCase();
    return C && (p = p.filter((j) => `${j.title} ${j.preview ?? ""}`.toLowerCase().includes(C))), p;
  }), _ = g(() => {
    const p = /* @__PURE__ */ new Map();
    for (const C of b.value) {
      const j = C.group ?? "today", ie = p.get(j) ?? [];
      ie.push(C), p.set(j, ie);
    }
    return p;
  }), $ = g(() => {
    const p = t.value.unreadCount;
    return p === 0 ? "No unread notifications" : `${p} unread notification${p === 1 ? "" : "s"}`;
  }), k = g(
    () => t.value.motion === "expressive" && !Ga(t.value.motion, i.value)
  ), w = g(
    () => k.value && (u.value || t.value.unreadCount > 0)
  ), z = g(() => ({
    class: [
      "v-notification-center",
      `v-notification-center--${t.value.size}`,
      `v-notification-center--${t.value.variant}`,
      {
        "v-notification-center--open": u.value,
        "v-notification-center--disabled": t.value.disabled,
        "v-notification-center--loading": t.value.loading,
        "v-notification-center--expressive": k.value
      }
    ],
    "data-test-id": "v-notification-center",
    "data-variant": t.value.variant,
    "data-size": t.value.size,
    "data-state": t.value.loading ? "loading" : t.value.disabled ? "disabled" : b.value.length === 0 ? "empty" : u.value ? "open" : t.value.unreadCount > 0 ? "unread" : "default"
  })), B = g(() => ({
    class: [
      "v-notification-center__trigger",
      {
        "v-notification-center__trigger--open": u.value,
        "v-notification-center__trigger--expressive": k.value,
        "v-notification-center__trigger--ring": w.value
      }
    ],
    "data-test-id": "v-notification-center-trigger",
    "data-size": t.value.size,
    "data-unread-count": String(t.value.unreadCount),
    "aria-haspopup": "dialog",
    "aria-expanded": u.value,
    "aria-controls": u.value ? o : void 0,
    "aria-label": e.triggerLabel ?? t.value.triggerLabel,
    "aria-disabled": t.value.disabled || void 0
  })), V = g(() => ({
    id: o,
    class: [
      "v-notification-center__panel",
      `v-notification-center__panel--${t.value.placement}`,
      { "v-notification-center__panel--drawer": t.value.isDrawer }
    ],
    role: t.value.isDrawer ? "dialog" : "region",
    "aria-label": e.ariaLabel ?? t.value.headerTitle,
    tabindex: -1,
    "data-test-id": t.value.showPanelInline ? void 0 : "v-notification-center-panel",
    style: t.value.showPanelInline ? void 0 : f.value
  })), H = (p) => {
    t.value.disabled || (u.value = p, l("update:modelValue", p));
  }, I = () => {
    if (t.value.showPanelInline || t.value.isDrawer) return;
    const p = s.value, C = c.value;
    if (!p || !C || typeof window > "u") return;
    const j = p.getBoundingClientRect(), ie = C.getBoundingClientRect(), ue = 8, J = 8, R = 512;
    let q = j.bottom + ue, D = j.right - ie.width;
    t.value.placement.startsWith("top") && (q = j.top - ie.height - ue), t.value.placement.endsWith("start") && (D = j.left);
    const G = t.value.placement.startsWith("top") ? j.top - ue - J : window.innerHeight - j.bottom - ue - J, fe = window.innerWidth - ie.width - J, he = window.innerHeight - ie.height - J;
    D = Math.max(J, Math.min(D, fe)), q = Math.max(J, Math.min(q, he)), !t.value.placement.startsWith("top") && q + ie.height > window.innerHeight - J && (q = Math.max(J, j.top - ie.height - ue)), f.value = {
      position: "fixed",
      top: `${q}px`,
      left: `${D}px`,
      zIndex: "var(--v-popover-z-index)",
      margin: 0,
      visibility: "visible",
      maxHeight: `${Math.max(160, Math.min(R, G))}px`
    };
  }, E = () => {
    const p = h;
    h = null, p && typeof document < "u" && document.contains(p) && p.focus();
  }, W = (p) => {
    if (!u.value || t.value.showPanelInline) return;
    const C = p.target;
    s.value?.contains(C) || c.value?.contains(C) || H(!1);
  }, x = (p) => {
    !u.value || p.key !== "Escape" || t.value.showPanelInline || (p.preventDefault(), H(!1));
  }, S = () => {
    typeof document > "u" || (document.addEventListener("pointerdown", W), document.addEventListener("keydown", x), window.addEventListener("resize", I), t.value.isDrawer && (document.body.style.overflow = "hidden"));
  }, M = () => {
    typeof document > "u" || (document.removeEventListener("pointerdown", W), document.removeEventListener("keydown", x), window.removeEventListener("resize", I), document.body.style.overflow = "");
  }, O = () => {
    if (!(t.value.disabled || t.value.showPanelInline)) {
      if (u.value) {
        H(!1);
        return;
      }
      h = document.activeElement, H(!0);
    }
  }, Y = () => {
    t.value.showPanelInline || H(!1);
  }, te = (p) => {
    l("update:activeTab", p);
  }, Q = (p) => {
    const C = p.target.value;
    l("update:searchQuery", C);
  }, ne = (p) => {
    l("update:searchQuery", p);
  }, Z = (p) => {
    s.value = p && typeof p == "object" && "$el" in p ? p.$el : p;
  }, se = g(
    () => t.value.tabs.map((p) => ({
      value: p.key,
      label: p.key === "unread" && t.value.unreadCount > 0 ? `${p.label} (${t.value.unreadCount})` : p.label
    }))
  ), me = () => {
    l("mark-all-read");
  }, ge = () => {
    l("view-all");
  }, P = (p) => {
    l("item-click", p);
  };
  return ce(u, async (p) => {
    if (!t.value.showPanelInline) {
      if (p) {
        S(), await Ce(), I();
        return;
      }
      M(), E();
    }
  }), xe(() => {
    M();
  }), {
    config: t,
    isExpressive: k,
    shouldRingBell: w,
    open: u,
    liveId: r,
    triggerRef: s,
    panelRef: c,
    filteredNotifications: b,
    groupedNotifications: _,
    liveMessage: $,
    rootAttrs: z,
    triggerAttrs: B,
    panelAttrs: V,
    toggleOpen: O,
    closePanel: Y,
    onTabClick: te,
    onSearchInput: Q,
    onSearchValue: ne,
    setTriggerRef: Z,
    tabOptions: se,
    onMarkAllRead: me,
    onViewAll: ge,
    onItemClick: P,
    updatePosition: I
  };
}
const vp = ["id"], fp = {
  class: "v-notification-center__bell",
  "data-test-id": "v-notification-center-bell",
  "aria-hidden": "true"
}, gp = {
  key: 0,
  class: "v-notification-center__trigger-label",
  "data-test-id": "v-notification-center-trigger-label"
}, hp = {
  class: "v-notification-center__header",
  "data-test-id": "v-notification-center-header"
}, mp = { class: "v-notification-center__title" }, bp = { class: "v-notification-center__header-actions" }, pp = {
  key: 0,
  class: "v-notification-center__tabs"
}, yp = { class: "v-notification-center__search" }, _p = {
  key: 1,
  class: "v-notification-center__loading",
  "data-test-id": "v-notification-center-loading",
  role: "status",
  "aria-live": "polite",
  "aria-label": "Loading notifications"
}, kp = {
  key: 2,
  class: "v-notification-center__empty",
  "data-test-id": "v-notification-center-empty"
}, wp = {
  key: 3,
  class: "v-notification-center__list",
  role: "list",
  "aria-label": "Notifications"
}, $p = ["data-test-id"], Cp = { class: "v-notification-center__group-title" }, zp = { class: "v-notification-center__footer" }, s7 = /* @__PURE__ */ de({
  __name: "VNotificationCenter",
  props: {
    modelValue: { type: Boolean },
    notifications: { default: () => [] },
    size: { default: "md" },
    variant: { default: "default" },
    placement: { default: "bottom-end" },
    activeTab: { default: "all" },
    searchQuery: { default: "" },
    disabled: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    ariaLabel: {},
    triggerLabel: {},
    headerTitle: {},
    markAllLabel: {},
    viewAllLabel: {},
    emptyLabel: {},
    closeLabel: {},
    motion: { default: Re },
    expressiveLabel: {}
  },
  emits: ["update:modelValue", "mark-all-read", "view-all", "item-click", "update:activeTab", "update:searchQuery"],
  setup(e, { emit: l }) {
    jt(Qi, !0);
    const n = cp(e, l);
    return (o, r) => (d(), v("div", pe(_e(a(n).rootAttrs.value)), [
      y("span", {
        id: a(n).liveId,
        class: "v-notification-center__sr-only",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true"
      }, A(a(n).liveMessage.value), 9, vp),
      a(n).config.value.showTrigger ? (d(), U(a(ae), oe({
        key: 0,
        ref: a(n).setTriggerRef,
        variant: "ghost",
        shape: "default"
      }, a(n).triggerAttrs.value, {
        disabled: a(n).config.value.disabled,
        onClick: a(n).toggleOpen
      }), {
        default: N(() => [
          y("span", fp, [
            L(a(K), {
              icon: a(n).config.value.bellIcon,
              size: e.size === "sm" ? "sm" : e.size === "lg" ? "lg" : "md"
            }, null, 8, ["icon", "size"])
          ]),
          a(n).isExpressive.value && a(n).open.value ? (d(), v("span", gp, A(a(n).config.value.expressiveLabel), 1)) : m("", !0),
          a(n).config.value.unreadCount > 0 ? (d(), U(a(Fe), {
            key: 1,
            class: "v-notification-center__badge",
            variant: "danger",
            size: "xs",
            "data-test-id": "v-notification-center-badge",
            "aria-hidden": "true"
          }, {
            default: N(() => [
              re(A(a(n).config.value.unreadCount > 9 ? "9+" : a(n).config.value.unreadCount), 1)
            ]),
            _: 1
          })) : m("", !0)
        ]),
        _: 1
      }, 16, ["disabled", "onClick"])) : m("", !0),
      (d(), U(Ye(a(n).config.value.showPanelInline ? "div" : "Teleport"), {
        to: a(n).config.value.showPanelInline ? void 0 : "body"
      }, {
        default: N(() => [
          L(Ie, {
            name: a(n).config.value.showPanelInline ? void 0 : "v-notification-center",
            appear: "",
            onAfterEnter: a(n).updatePosition
          }, {
            default: N(() => [
              a(n).config.value.showPanelInline || a(n).open.value ? (d(), v("div", oe({
                key: 0,
                ref: a(n).panelRef
              }, a(n).panelAttrs.value), [
                y("header", hp, [
                  y("h2", mp, A(a(n).config.value.headerTitle), 1),
                  y("div", bp, [
                    L(a(ae), {
                      variant: "ghost",
                      size: "sm",
                      class: "v-notification-center__mark-all",
                      "data-test-id": "v-notification-center-mark-all",
                      disabled: a(n).config.value.disabled || a(n).config.value.unreadCount === 0,
                      onClick: a(n).onMarkAllRead
                    }, {
                      default: N(() => [
                        re(A(a(n).config.value.markAllLabel), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled", "onClick"]),
                    L(a(ae), {
                      variant: "icon",
                      size: "sm",
                      class: "v-notification-center__menu",
                      "data-test-id": "v-notification-center-menu",
                      "aria-label": "Notification center options",
                      disabled: a(n).config.value.disabled
                    }, {
                      default: N(() => [
                        L(a(K), {
                          icon: a(n).config.value.menuIcon,
                          size: "sm"
                        }, null, 8, ["icon"])
                      ]),
                      _: 1
                    }, 8, ["disabled"]),
                    a(n).config.value.showPanelInline ? m("", !0) : (d(), U(a(ae), {
                      key: 0,
                      variant: "icon",
                      size: "sm",
                      class: "v-notification-center__close",
                      "data-test-id": "v-notification-center-close",
                      "aria-label": a(n).config.value.closeLabel,
                      onClick: a(n).closePanel
                    }, {
                      default: N(() => [
                        L(a(K), {
                          icon: a(n).config.value.closeIcon,
                          size: "sm"
                        }, null, 8, ["icon"])
                      ]),
                      _: 1
                    }, 8, ["aria-label", "onClick"]))
                  ])
                ]),
                a(n).config.value.variant === "grouped" || a(n).config.value.variant === "default" || a(n).config.value.isDrawer ? (d(), v("div", pp, [
                  L(a(h1), {
                    "model-value": a(n).config.value.activeTab,
                    options: a(n).tabOptions.value,
                    disabled: a(n).config.value.disabled,
                    size: "sm",
                    "full-width": "",
                    "aria-label": "Notification filters",
                    "onUpdate:modelValue": r[0] || (r[0] = (s) => a(n).onTabClick(s))
                  }, null, 8, ["model-value", "options", "disabled"])
                ])) : m("", !0),
                y("div", yp, [
                  L(a(Qt), {
                    "model-value": a(n).config.value.searchQuery,
                    label: "Search notifications",
                    "aria-label": "Search notifications",
                    placeholder: "Search notifications…",
                    "input-test-id": "v-notification-center-search",
                    size: "sm",
                    disabled: a(n).config.value.disabled,
                    "onUpdate:modelValue": r[1] || (r[1] = (s) => a(n).onSearchValue(s))
                  }, null, 8, ["model-value", "disabled"])
                ]),
                a(n).config.value.loading ? (d(), v("div", _p, [...r[2] || (r[2] = [
                  y("span", { class: "v-notification-center__skeleton" }, null, -1),
                  y("span", { class: "v-notification-center__skeleton" }, null, -1),
                  y("span", { class: "v-notification-center__skeleton" }, null, -1)
                ])])) : a(n).filteredNotifications.value.length === 0 ? (d(), v("div", kp, [
                  L(Xi, {
                    variant: "notifications",
                    title: a(n).config.value.emptyLabel,
                    "show-illustration": !1,
                    compact: ""
                  }, null, 8, ["title"])
                ])) : (d(), v("div", wp, [
                  a(n).config.value.variant === "grouped" || a(n).config.value.isDrawer ? (d(!0), v(X, { key: 0 }, le(a(n).groupedNotifications.value, ([s, c]) => (d(), v("section", {
                    key: s,
                    class: "v-notification-center__group",
                    "data-test-id": `v-notification-center-group-${s}`
                  }, [
                    y("h3", Cp, A(s), 1),
                    (d(!0), v(X, null, le(c, (u) => (d(), U(_l, {
                      key: u.id,
                      size: "sm",
                      title: u.title,
                      preview: u.preview,
                      time: u.time,
                      unread: u.unread,
                      variant: u.variant,
                      avatar: u.avatar,
                      "avatar-alt": u.avatarAlt,
                      "show-menu": !0,
                      "data-test-id": `v-notification-center-item-${u.id}`,
                      onClick: (f) => a(n).onItemClick(u.id)
                    }, null, 8, ["title", "preview", "time", "unread", "variant", "avatar", "avatar-alt", "data-test-id", "onClick"]))), 128))
                  ], 8, $p))), 128)) : (d(), U(Mt, {
                    key: 1,
                    name: "v-notification-center-item"
                  }, {
                    default: N(() => [
                      (d(!0), v(X, null, le(a(n).filteredNotifications.value, (s) => (d(), U(_l, {
                        key: s.id,
                        size: "sm",
                        title: s.title,
                        preview: s.preview,
                        time: s.time,
                        unread: s.unread,
                        variant: s.variant,
                        avatar: s.avatar,
                        "avatar-alt": s.avatarAlt,
                        "show-menu": !0,
                        "data-test-id": `v-notification-center-item-${s.id}`,
                        onClick: (c) => a(n).onItemClick(s.id)
                      }, null, 8, ["title", "preview", "time", "unread", "variant", "avatar", "avatar-alt", "data-test-id", "onClick"]))), 128))
                    ]),
                    _: 1
                  }))
                ])),
                y("footer", zp, [
                  L(a(ae), {
                    variant: "ghost",
                    size: "sm",
                    class: "v-notification-center__view-all",
                    "data-test-id": "v-notification-center-view-all",
                    disabled: a(n).config.value.disabled,
                    onClick: a(n).onViewAll
                  }, {
                    default: N(() => [
                      re(A(a(n).config.value.viewAllLabel) + " → ", 1)
                    ]),
                    _: 1
                  }, 8, ["disabled", "onClick"])
                ])
              ], 16)) : m("", !0)
            ]),
            _: 1
          }, 8, ["name", "onAfterEnter"])
        ]),
        _: 1
      }, 8, ["to"]))
    ], 16));
  }
}), Ip = Te, xp = {
  info: Xe,
  success: tn,
  warning: Qe,
  error: je,
  neutral: Di
}, Lp = {
  info: "status",
  success: "status",
  warning: "alert",
  error: "alert",
  neutral: "status"
};
function Sp(e) {
  const l = e.variant ?? "info";
  return {
    variant: l,
    size: e.size ?? "md",
    disabled: !!e.disabled,
    loading: !!e.loading,
    closable: !!e.closable,
    closeOnEscape: e.closeOnEscape ?? !0,
    iconData: xp[l],
    closeIcon: Ip,
    role: Lp[l]
  };
}
function Ap(e, l) {
  const t = g(() => Sp(e)), i = T(e.modelValue === !1);
  ce(
    () => e.modelValue,
    (s) => {
      s !== void 0 && (i.value = s === !1);
    }
  );
  const n = g(() => ({
    class: [
      "v-banner",
      `v-banner--${t.value.variant}`,
      `v-banner--${t.value.size}`,
      { "v-banner--disabled": t.value.disabled, "v-banner--loading": t.value.loading }
    ],
    role: t.value.role,
    "aria-live": t.value.role === "alert" ? "assertive" : "polite",
    "aria-atomic": !0,
    "aria-disabled": t.value.disabled || void 0,
    "aria-busy": t.value.loading || void 0,
    "aria-label": e.ariaLabel,
    tabindex: "-1",
    "data-test-id": "v-banner",
    "data-variant": t.value.variant,
    "data-size": t.value.size,
    "data-state": i.value ? "dismissed" : t.value.loading ? "loading" : t.value.disabled ? "disabled" : "default"
  })), o = (s) => {
    if (!t.value.closable || t.value.disabled || t.value.loading || i.value) return;
    const c = s?.currentTarget instanceof HTMLElement ? s.currentTarget.closest('[data-test-id="v-banner"]') : null, u = c && typeof document < "u" ? Array.from(document.querySelectorAll('a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])')).find((f) => f === c || c.contains(f) || f.hasAttribute("disabled") ? !1 : !!(c.compareDocumentPosition(f) & Node.DOCUMENT_POSITION_FOLLOWING)) : void 0;
    i.value = !0, l("update:modelValue", !1), l("close"), u && Ce(() => u.focus());
  };
  return { config: t, dismissed: i, rootAttrs: n, dismiss: o, handleKeydown: (s) => {
    s.key === "Escape" && t.value.closeOnEscape && o(s);
  } };
}
const Mp = {
  class: "v-banner__icon",
  "data-test-id": "v-banner-icon",
  "aria-hidden": "true"
}, Vp = {
  class: "v-banner__content",
  "data-test-id": "v-banner-content"
}, Tp = {
  key: 0,
  class: "v-banner__title",
  "data-test-id": "v-banner-title"
}, Ep = {
  key: 1,
  class: "v-banner__description",
  "data-test-id": "v-banner-description"
}, Bp = {
  key: 2,
  class: "v-banner__body",
  "data-test-id": "v-banner-body"
}, Dp = {
  key: 0,
  class: "v-banner__actions",
  "data-test-id": "v-banner-actions"
}, Rp = { class: "v-banner__dismissed-text" }, r7 = /* @__PURE__ */ de({
  __name: "VBanner",
  props: {
    modelValue: { type: Boolean, default: null },
    title: {},
    description: {},
    variant: { default: "info" },
    size: { default: "md" },
    closable: { type: Boolean, default: !1 },
    closeOnEscape: { type: Boolean, default: !0 },
    disabled: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    ariaLabel: {},
    dismissLabel: { default: "Dismiss banner" },
    dismissedText: { default: "Banner dismissed" }
  },
  emits: ["update:modelValue", "close"],
  setup(e, { emit: l }) {
    const t = e, n = Ap(t, l);
    return (o, r) => (d(), U(Ie, {
      name: "v-banner",
      mode: "out-in"
    }, {
      default: N(() => [
        a(n).dismissed.value ? (d(), v("div", oe({ key: 1 }, a(n).rootAttrs.value, {
          class: "v-banner--dismissed",
          "data-test-id": "v-banner-dismissed-placeholder",
          role: "status",
          "aria-live": "polite"
        }), [
          y("span", Rp, A(t.dismissedText), 1)
        ], 16)) : (d(), v("div", oe({ key: 0 }, a(n).rootAttrs.value, {
          onKeydown: r[0] || (r[0] = //@ts-ignore
          (...s) => a(n).handleKeydown && a(n).handleKeydown(...s))
        }), [
          y("span", Mp, [
            F(o.$slots, "icon", {}, () => [
              L(a(K), {
                icon: a(n).config.value.iconData,
                size: "sm"
              }, null, 8, ["icon"])
            ])
          ]),
          y("div", Vp, [
            t.title || o.$slots.title ? (d(), v("div", Tp, [
              F(o.$slots, "title", {}, () => [
                re(A(t.title), 1)
              ])
            ])) : m("", !0),
            t.description || o.$slots.description ? (d(), v("div", Ep, [
              F(o.$slots, "description", {}, () => [
                re(A(t.description), 1)
              ])
            ])) : m("", !0),
            !t.title && !t.description && !o.$slots.title && !o.$slots.description ? (d(), v("div", Bp, [
              F(o.$slots, "default", {}, () => [
                r[1] || (r[1] = re("Banner", -1))
              ])
            ])) : m("", !0)
          ]),
          o.$slots.action ? (d(), v("div", Dp, [
            F(o.$slots, "action")
          ])) : m("", !0),
          a(n).config.value.closable ? (d(), U(a(ae), {
            key: 1,
            variant: "ghost",
            size: "sm",
            class: "v-banner__dismiss",
            "data-test-id": "v-banner-dismiss",
            "aria-label": t.dismissLabel,
            disabled: a(n).config.value.disabled || a(n).config.value.loading,
            onClick: a(n).dismiss
          }, {
            default: N(() => [
              L(a(K), {
                icon: a(n).config.value.closeIcon,
                size: "sm"
              }, null, 8, ["icon"])
            ]),
            _: 1
          }, 8, ["aria-label", "disabled", "onClick"])) : m("", !0),
          a(n).config.value.loading ? (d(), U(Le, {
            key: 2,
            class: "v-banner__loader",
            "data-test-id": "v-banner-loader",
            size: "xs",
            variant: "circular",
            "inherit-color": "",
            label: "",
            decorative: "",
            "aria-label": "Loading"
          })) : m("", !0)
        ], 16))
      ]),
      _: 3
    }));
  }
}), kl = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2Z"/>'
}, Pp = ["sm", "md", "lg"], Op = ["idle", "running", "success", "error"], Np = {
  idle: kl,
  running: kl,
  success: Se,
  error: Te
};
function Hp(e) {
  const l = Pp.includes(e.size) ? e.size : "md", t = Op.includes(e.state) ? e.state : "idle";
  return {
    size: l,
    state: t,
    label: e.label ?? t,
    iconData: Np[t],
    spinning: t === "running"
  };
}
function Kp(e) {
  const l = g(() => Hp(e)), t = g(() => e.motion === "expressive"), i = g(() => ({
    class: [
      "v-status-mark",
      `v-status-mark--${l.value.size}`,
      `v-status-mark--${l.value.state}`,
      {
        "v-status-mark--expressive": t.value,
        "v-status-mark--spinning": l.value.spinning
      }
    ],
    role: "status",
    "aria-live": "polite",
    "aria-label": l.value.label,
    "data-test-id": "v-status-mark",
    "data-state": l.value.state,
    "data-size": l.value.size
  }));
  return { config: l, rootAttrs: i };
}
const Fp = {
  class: "v-status-mark__glyph",
  "aria-hidden": "true",
  "data-test-id": "v-status-mark-glyph"
}, Up = {
  key: 0,
  class: "v-status-mark__label",
  "data-test-id": "v-status-mark-label"
}, d7 = /* @__PURE__ */ de({
  __name: "VStatusMark",
  props: {
    state: { default: "idle" },
    size: { default: "md" },
    label: {},
    motion: { default: Re }
  },
  setup(e) {
    const t = Kp(e);
    return (i, n) => (d(), v("span", pe(_e(a(t).rootAttrs.value)), [
      y("span", Fp, [
        a(t).config.value.spinning ? (d(), U(a(Le), {
          key: 0,
          class: "v-status-mark__spinner",
          variant: "ring",
          size: "md",
          "inherit-color": "",
          decorative: "",
          label: ""
        })) : m("", !0),
        L(a(K), {
          icon: a(t).config.value.iconData,
          size: "sm"
        }, null, 8, ["icon"])
      ]),
      e.label ? (d(), v("span", Up, A(e.label), 1)) : m("", !0)
    ], 16));
  }
}), Ji = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.2117 13.9407C3.071 13.3034 3 12.6527 3 12C3 7.0294 7.0294 3 12 3C14.4831 3 16.8559 4.0259 18.5568 5.8349M19.7143 3L19.2707 6.105C19.2317 6.3784 18.9784 6.5683 18.705 6.5293L15.6 6.0857M20.7883 10.0593C20.929 10.6966 21 11.3473 21 12C21 16.9706 16.9706 21 12 21C9.5169 21 7.1441 19.9741 5.4432 18.1651M4.2857 21L4.7293 17.895C4.7683 17.6216 5.0216 17.4317 5.295 17.4707L8.4 17.9143"/>'
}, Zp = ["pending", "success", "error"], jp = Se, Gp = je, Wp = Ji;
function qp(e) {
  return {
    status: Zp.includes(e.status) ? e.status : "pending",
    label: e.label ?? "Running tool",
    durationMs: e.durationMs ?? 0,
    motion: e.motion ?? Re,
    retryLabel: e.retryLabel ?? "Retry",
    successIcon: jp,
    errorIcon: Gp,
    retryIcon: Wp
  };
}
function Yp(e, l) {
  const t = g(() => qp(e)), i = Wt(), n = T(0);
  let o = null;
  const r = g(() => Ga(t.value.motion, i.value)), s = g(() => t.value.motion === "expressive" && !r.value), c = g(() => t.value.status === "pending"), u = g(() => t.value.status === "success"), f = g(() => t.value.status === "error"), h = g(() => c.value ? n.value : t.value.durationMs > 0 ? t.value.durationMs : n.value), b = g(() => `${Math.max(0, Math.round(h.value))}ms`), _ = () => {
    o && clearInterval(o), o = null;
  }, $ = () => {
    if (_(), n.value = 0, !c.value) return;
    const B = performance.now();
    o = setInterval(() => {
      n.value = performance.now() - B;
    }, 50);
  };
  ce(
    () => t.value.status,
    (B) => {
      B === "pending" ? $() : _();
    },
    { immediate: !0 }
  ), xe(_);
  const k = g(() => ({
    class: [
      "v-agent-chip",
      `v-agent-chip--${t.value.status}`,
      {
        "v-agent-chip--expressive": s.value,
        "v-agent-chip--pending": c.value,
        "v-agent-chip--success": u.value,
        "v-agent-chip--error": f.value
      }
    ],
    role: "status",
    // Fixo: região viva que liga e desliga perde o anúncio do desfecho (pending → done).
    "aria-live": "polite",
    "aria-busy": c.value || void 0,
    "aria-label": e.ariaLabel ?? `${t.value.label}, ${t.value.status}`,
    "data-test-id": "v-agent-chip",
    "data-status": t.value.status,
    "data-state": t.value.status
  })), w = g(() => ({
    type: "button",
    class: "v-agent-chip__retry",
    "aria-label": t.value.retryLabel,
    "data-test-id": "v-agent-chip-retry"
  }));
  return {
    config: t,
    rootAttrs: k,
    retryAttrs: w,
    formattedDuration: b,
    isPending: c,
    isSuccess: u,
    isError: f,
    isExpressive: s,
    onRetry: () => {
      l("retry");
    }
  };
}
const Xp = {
  key: 0,
  class: "v-agent-chip__fill",
  "aria-hidden": "true"
}, Qp = {
  class: "v-agent-chip__label",
  "data-test-id": "v-agent-chip-label"
}, Jp = {
  class: "v-agent-chip__duration",
  "data-test-id": "v-agent-chip-duration"
}, e2 = {
  key: 1,
  class: "v-agent-chip__icon",
  "data-test-id": "v-agent-chip-success-icon",
  "aria-hidden": "true"
}, t2 = {
  class: "v-agent-chip__icon",
  "data-test-id": "v-agent-chip-error-icon",
  "aria-hidden": "true"
}, u7 = /* @__PURE__ */ de({
  __name: "VAgentChip",
  props: {
    label: { default: "Running tool" },
    status: { default: "pending" },
    durationMs: { default: 0 },
    motion: { default: Re },
    ariaLabel: {},
    retryLabel: {}
  },
  emits: ["retry"],
  setup(e, { emit: l }) {
    const n = Yp(e, l);
    return (o, r) => (d(), v("span", pe(_e(a(n).rootAttrs.value)), [
      a(n).isPending.value ? (d(), v("span", Xp)) : m("", !0),
      y("span", Qp, [
        F(o.$slots, "default", {}, () => [
          re(A(a(n).config.value.label), 1)
        ])
      ]),
      y("span", Jp, A(a(n).formattedDuration.value), 1),
      a(n).isSuccess.value ? (d(), v("span", e2, [
        L(a(K), {
          icon: a(n).config.value.successIcon,
          size: "sm"
        }, null, 8, ["icon"])
      ])) : m("", !0),
      a(n).isError.value ? (d(), v(X, { key: 2 }, [
        y("span", t2, [
          L(a(K), {
            icon: a(n).config.value.errorIcon,
            size: "sm"
          }, null, 8, ["icon"])
        ]),
        L(a(ae), oe(a(n).retryAttrs.value, {
          variant: "ghost",
          size: "sm",
          onClick: a(n).onRetry
        }), {
          default: N(() => [
            L(a(K), {
              icon: a(n).config.value.retryIcon,
              size: "sm"
            }, null, 8, ["icon"])
          ]),
          _: 1
        }, 16, ["onClick"])
      ], 64)) : m("", !0)
    ], 16));
  }
}), a2 = Se, n2 = Ze;
function l2(e) {
  const l = e.steps ?? [], t = e.duration ?? 0;
  return {
    label: e.label ?? "Thinking",
    steps: l,
    duration: t,
    motion: e.motion ?? Re,
    defaultExpanded: e.defaultExpanded ?? !1,
    glyphIcon: a2,
    chevronIcon: n2,
    isComplete: t > 0
  };
}
let i2 = 0;
function o2(e, l) {
  const t = `v-thought-line-trace-${++i2}`, i = g(() => l2(e)), n = Wt(), o = T(e.defaultExpanded ?? !1), r = T(0);
  let s = null;
  const c = g(() => Ga(i.value.motion, n.value)), u = g(() => i.value.motion === "expressive" && !c.value), f = g(() => !i.value.isComplete), h = g(() => i.value.isComplete ? i.value.duration : r.value), b = g(() => {
    const V = Math.max(0, h.value) / 1e3;
    return V >= 10 ? `${V.toFixed(0)}s` : `${V.toFixed(1)}s`;
  }), _ = g(() => f.value ? i.value.label : `Thought for ${b.value}`), $ = () => {
    s && clearInterval(s), s = null;
  }, k = () => {
    if ($(), i.value.isComplete) return;
    const V = performance.now();
    s = setInterval(() => {
      r.value = performance.now() - V;
    }, 50);
  };
  ce(
    () => i.value.isComplete,
    (V) => {
      V ? $() : k();
    },
    { immediate: !0 }
  ), ce(
    () => e.defaultExpanded,
    (V) => {
      V !== void 0 && (o.value = V);
    }
  ), xe($);
  const w = g(() => ({
    class: [
      "v-thought-line",
      {
        "v-thought-line--expanded": o.value,
        "v-thought-line--thinking": f.value,
        "v-thought-line--complete": i.value.isComplete,
        "v-thought-line--expressive": u.value
      }
    ],
    "data-test-id": "v-thought-line",
    "data-state": i.value.isComplete ? "complete" : "thinking"
  })), z = g(() => ({
    type: "button",
    class: "v-thought-line__header",
    "data-test-id": "v-thought-line-header",
    "aria-expanded": o.value,
    "aria-controls": o.value ? t : void 0,
    // sem aria-label próprio, o nome vem do texto visível (rótulo + tempo), como pede label-content-name-match
    "aria-label": e.ariaLabel
  }));
  return {
    config: i,
    rootAttrs: w,
    headerAttrs: z,
    expanded: o,
    traceId: t,
    summaryLabel: _,
    formattedDuration: b,
    isThinking: f,
    isExpressive: u,
    toggleExpanded: () => {
      o.value = !o.value, l("update:expanded", o.value);
    }
  };
}
const s2 = {
  class: "v-thought-line__glyph",
  "data-test-id": "v-thought-line-glyph",
  "aria-hidden": "true"
}, r2 = {
  class: "v-thought-line__label",
  "data-test-id": "v-thought-line-label"
}, d2 = {
  key: 0,
  class: "v-thought-line__timer",
  "data-test-id": "v-thought-line-timer"
}, u2 = {
  key: 1,
  class: "v-thought-line__chevron",
  "data-test-id": "v-thought-line-chevron",
  "aria-hidden": "true"
}, c2 = ["id"], v2 = ["data-test-id"], c7 = /* @__PURE__ */ de({
  __name: "VThoughtLine",
  props: {
    label: { default: "Thinking" },
    steps: { default: () => [] },
    duration: { default: 0 },
    motion: { default: Re },
    defaultExpanded: { type: Boolean, default: !1 },
    ariaLabel: {}
  },
  emits: ["update:expanded"],
  setup(e, { emit: l }) {
    const n = o2(e, l);
    return (o, r) => (d(), v("div", pe(_e(a(n).rootAttrs.value)), [
      L(ae, oe(a(n).headerAttrs.value, {
        variant: "ghost",
        onClick: a(n).toggleExpanded
      }), {
        default: N(() => [
          y("span", s2, [
            a(n).isThinking.value ? (d(), U(Le, {
              key: 0,
              size: "xs",
              variant: "circular",
              "inherit-color": "",
              label: "",
              decorative: ""
            })) : (d(), U(a(K), {
              key: 1,
              icon: a(n).config.value.glyphIcon,
              size: "sm"
            }, null, 8, ["icon"]))
          ]),
          y("span", r2, A(a(n).summaryLabel.value), 1),
          a(n).isThinking.value ? (d(), v("span", d2, A(a(n).formattedDuration.value), 1)) : m("", !0),
          a(n).config.value.steps.length > 0 ? (d(), v("span", u2, [
            L(a(K), {
              icon: a(n).config.value.chevronIcon,
              size: "sm"
            }, null, 8, ["icon"])
          ])) : m("", !0)
        ]),
        _: 1
      }, 16, ["onClick"]),
      L(Ie, {
        name: "v-thought-line-trace",
        onEnter: a(Km),
        onAfterEnter: a(ml),
        onEnterCancelled: a(ml),
        onBeforeLeave: a(Wi),
        onLeave: a(qi),
        onAfterLeave: a(Cn),
        onLeaveCancelled: a(Cn)
      }, {
        default: N(() => [
          a(n).expanded.value && a(n).config.value.steps.length > 0 ? (d(), v("div", {
            key: 0,
            id: a(n).traceId,
            class: "v-thought-line__trace",
            "data-test-id": "v-thought-line-trace"
          }, [
            (d(!0), v(X, null, le(a(n).config.value.steps, (s, c) => (d(), v("p", {
              key: s.id ?? `${s.label}-${c}`,
              class: "v-thought-line__step",
              style: be({ "--v-thought-index": c }),
              "data-test-id": `v-thought-line-step-${c}`
            }, A(s.label), 13, v2))), 128))
          ], 8, c2)) : m("", !0)
        ]),
        _: 1
      }, 8, ["onEnter", "onAfterEnter", "onEnterCancelled", "onBeforeLeave", "onLeave", "onAfterLeave", "onLeaveCancelled"])
    ], 16));
  }
}), wl = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.962848 15.333333L12 22L6.037152 15.333333C4.725272 13.866607 4 11.96782 4 10C4 5.581722 7.581722 2 12 2C16.418278 2 20 5.581722 20 10C20 11.96782 19.274728 13.866607 17.962848 15.333333ZM15 10C15 11.6569 13.6569 13 12 13C10.3431 13 9 11.6569 9 10C9 8.3431 10.3431 7 12 7C13.6569 7 15 8.3431 15 10Z"/>'
}, f2 = Te, g2 = je, h2 = Se, m2 = ["sm", "md", "lg"], b2 = ["text", "email", "url", "search", "tel"], p2 = {
  search: et,
  calendar: vt,
  user: Yt,
  mail: Lt,
  email: Lt,
  "map-pin": wl,
  pin: wl,
  link: Xa
};
function y2(e) {
  if (e)
    return p2[e.toLowerCase()];
}
function _2(e) {
  const l = m2.includes(e.size) ? e.size : "md", t = b2.includes(e.type) ? e.type : "text", i = !!e.disabled, n = !!e.readonly, o = !!e.clearable, r = !!e.errorMessage, s = !!e.successMessage && !r, c = y2(e.leadingIcon);
  let u = "default";
  return r ? u = "error" : s ? u = "success" : e.prefix || e.suffix ? u = "prefix-suffix" : e.leadingIcon || c ? u = "leading-icon" : e.placeholder && (u = "placeholder"), {
    size: l,
    type: t,
    disabled: i,
    readonly: n,
    clearable: o,
    hasError: r,
    hasSuccess: s,
    leadingIconData: c,
    variant: u,
    clearIcon: f2,
    errorIcon: g2,
    successIcon: h2
  };
}
function k2(e, l) {
  const t = Ue(), i = g(() => _2(e)), n = T(null), o = T(!1), r = Me(), s = g(() => e.id ?? `v-text-input-${r}`), c = g(() => `${s.value}-helper`), u = g(() => `${s.value}-error`), f = g(() => `${s.value}-success`), h = g(() => `${s.value}-prefix`), b = g(() => `${s.value}-suffix`), _ = g(() => !!(e.modelValue && e.modelValue.length > 0)), $ = g(() => !!(e.leadingIcon || t["leading-icon"])), k = g(
    () => i.value.clearable && _.value && !i.value.disabled && !i.value.readonly
  ), w = g(() => {
    const O = [];
    return e.helperText && !i.value.hasError && !i.value.hasSuccess && O.push(c.value), e.prefix && O.push(h.value), e.suffix && O.push(b.value), i.value.hasError && O.push(u.value), i.value.hasSuccess && O.push(f.value), O.length ? O.join(" ") : void 0;
  }), z = g(() => i.value.disabled ? "disabled" : i.value.hasError ? "invalid" : _.value ? "filled" : o.value ? "focus" : "default"), B = g(() => e.clearLabel ? e.clearLabel : e.label ? `Clear ${e.label}` : "Clear input"), V = g(() => ({
    class: [
      "v-text-input",
      `v-text-input--${i.value.size}`,
      `v-text-input--${i.value.variant}`,
      {
        "v-text-input--disabled": i.value.disabled,
        "v-text-input--readonly": i.value.readonly,
        "v-text-input--has-value": _.value,
        "v-text-input--focused": o.value,
        "v-text-input--has-leading-icon": $.value,
        "v-text-input--has-prefix": !!e.prefix,
        "v-text-input--has-suffix": !!e.suffix,
        "v-text-input--clearable": i.value.clearable
      }
    ],
    "data-test-id": "v-text-input",
    "data-variant": i.value.variant,
    "data-size": i.value.size,
    "data-state": z.value
  })), H = g(() => ({
    class: "v-text-input__control"
  })), I = g(() => ({
    id: s.value,
    class: "v-text-input__input",
    "data-test-id": "v-text-input-field",
    type: i.value.type,
    name: e.name,
    value: e.modelValue ?? "",
    placeholder: e.placeholder,
    disabled: i.value.disabled || void 0,
    readonly: i.value.readonly || void 0,
    required: e.required || void 0,
    autocomplete: e.autocomplete,
    spellcheck: e.spellcheck,
    autocapitalize: e.autocapitalize,
    "aria-invalid": i.value.hasError ? !0 : void 0,
    "aria-describedby": w.value,
    "aria-required": e.required || void 0
  })), E = (O) => {
    const Y = O.target;
    l("update:modelValue", Y.value);
  }, W = (O) => {
    o.value = !0, l("focus", O);
  }, x = (O) => {
    o.value = !1, l("blur", O);
  }, S = () => {
    k.value && (l("update:modelValue", ""), l("clear"), n.value?.focus());
  };
  return {
    config: i,
    inputRef: n,
    rootAttrs: V,
    controlAttrs: H,
    inputAttrs: I,
    inputId: s,
    helperId: c,
    errorId: u,
    successId: f,
    prefixId: h,
    suffixId: b,
    hasValue: _,
    hasLeadingIcon: $,
    showClear: k,
    clearAriaLabel: B,
    onInput: E,
    onFocus: W,
    onBlur: x,
    clear: S,
    onClearKeydown: (O) => {
      (O.key === "Enter" || O.key === " ") && (O.preventDefault(), S());
    }
  };
}
const w2 = ["for"], $2 = {
  key: 0,
  class: "v-text-input__required",
  "aria-hidden": "true"
}, C2 = { class: "v-text-input__control-shell" }, z2 = {
  key: 0,
  class: "v-text-input__leading-icon",
  "data-test-id": "v-text-input-leading-icon",
  "aria-hidden": "true"
}, I2 = ["id"], x2 = ["id"], L2 = {
  key: 3,
  class: "v-text-input__trailing",
  "data-test-id": "v-text-input-trailing"
}, S2 = {
  key: 0,
  class: "v-text-input__status-icon v-text-input__status-icon--error",
  "aria-hidden": "true"
}, A2 = {
  key: 1,
  class: "v-text-input__status-icon v-text-input__status-icon--success",
  "aria-hidden": "true"
}, M2 = ["id"], V2 = ["id"], T2 = ["id"], $l = /* @__PURE__ */ de({
  __name: "VTextInput",
  props: {
    modelValue: { default: "" },
    label: {},
    helperText: {},
    errorMessage: {},
    successMessage: {},
    placeholder: {},
    disabled: { type: Boolean, default: !1 },
    readonly: { type: Boolean, default: !1 },
    required: { type: Boolean, default: !1 },
    size: { default: "md" },
    clearable: { type: Boolean, default: !1 },
    clearLabel: {},
    leadingIcon: {},
    prefix: {},
    suffix: {},
    name: {},
    id: {},
    autocomplete: {},
    type: { default: "text" },
    spellcheck: { type: Boolean },
    autocapitalize: {}
  },
  emits: ["update:modelValue", "clear", "focus", "blur"],
  setup(e, { emit: l }) {
    const t = e, i = l, {
      config: n,
      inputRef: o,
      rootAttrs: r,
      controlAttrs: s,
      inputAttrs: c,
      inputId: u,
      helperId: f,
      errorId: h,
      successId: b,
      prefixId: _,
      suffixId: $,
      hasLeadingIcon: k,
      showClear: w,
      clearAriaLabel: z,
      onInput: B,
      onFocus: V,
      onBlur: H,
      clear: I,
      onClearKeydown: E
    } = k2(t, i);
    return (W, x) => (d(), v("div", pe(_e(a(r))), [
      t.label ? (d(), v("label", {
        key: 0,
        class: "v-text-input__label",
        for: a(u),
        "data-test-id": "v-text-input-label"
      }, [
        re(A(t.label) + " ", 1),
        t.required ? (d(), v("span", $2, "*")) : m("", !0)
      ], 8, w2)) : m("", !0),
      y("div", C2, [
        y("div", pe(_e(a(s))), [
          a(k) ? (d(), v("span", z2, [
            F(W.$slots, "leading-icon", {}, () => [
              a(n).leadingIconData ? (d(), U(a(K), {
                key: 0,
                icon: a(n).leadingIconData,
                size: "sm"
              }, null, 8, ["icon"])) : m("", !0)
            ])
          ])) : m("", !0),
          t.prefix ? (d(), v("span", {
            key: 1,
            id: a(_),
            class: "v-text-input__prefix",
            "data-test-id": "v-text-input-prefix",
            "aria-hidden": "true"
          }, A(t.prefix), 9, I2)) : m("", !0),
          y("input", oe({
            ref_key: "inputRef",
            ref: o
          }, a(c), {
            onInput: x[0] || (x[0] = //@ts-ignore
            (...S) => a(B) && a(B)(...S)),
            onFocus: x[1] || (x[1] = //@ts-ignore
            (...S) => a(V) && a(V)(...S)),
            onBlur: x[2] || (x[2] = //@ts-ignore
            (...S) => a(H) && a(H)(...S))
          }), null, 16),
          t.suffix ? (d(), v("span", {
            key: 2,
            id: a($),
            class: "v-text-input__suffix",
            "data-test-id": "v-text-input-suffix",
            "aria-hidden": "true"
          }, A(t.suffix), 9, x2)) : m("", !0),
          a(n).hasError || a(n).hasSuccess || a(w) ? (d(), v("div", L2, [
            a(n).hasError ? (d(), v("span", S2, [
              L(a(K), {
                icon: a(n).errorIcon,
                size: "sm"
              }, null, 8, ["icon"])
            ])) : a(n).hasSuccess ? (d(), v("span", A2, [
              L(a(K), {
                icon: a(n).successIcon,
                size: "sm"
              }, null, 8, ["icon"])
            ])) : m("", !0),
            a(w) ? (d(), U(a(ae), {
              key: 2,
              class: "v-text-input__clear",
              variant: "ghost",
              size: "sm",
              "data-test-id": "v-text-input-clear",
              "aria-label": a(z),
              onClick: a(I),
              onKeydown: a(E)
            }, {
              default: N(() => [
                L(a(K), {
                  icon: a(n).clearIcon,
                  size: "sm"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["aria-label", "onClick", "onKeydown"])) : m("", !0)
          ])) : m("", !0)
        ], 16)
      ]),
      t.helperText && !a(n).hasError && !a(n).hasSuccess ? (d(), v("p", {
        key: 1,
        id: a(f),
        class: "v-text-input__helper",
        "data-test-id": "v-text-input-helper"
      }, A(t.helperText), 9, M2)) : m("", !0),
      a(n).hasError ? (d(), v("p", {
        key: 2,
        id: a(h),
        class: "v-text-input__error",
        "data-test-id": "v-text-input-error",
        role: "alert",
        "aria-live": "assertive"
      }, [
        L(a(K), {
          icon: a(n).errorIcon,
          size: "sm",
          class: "v-text-input__error-icon"
        }, null, 8, ["icon"]),
        y("span", null, A(t.errorMessage), 1)
      ], 8, V2)) : m("", !0),
      a(n).hasSuccess ? (d(), v("p", {
        key: 3,
        id: a(b),
        class: "v-text-input__success",
        "data-test-id": "v-text-input-success",
        role: "status",
        "aria-live": "polite"
      }, [
        L(a(K), {
          icon: a(n).successIcon,
          size: "sm",
          class: "v-text-input__success-icon"
        }, null, 8, ["icon"]),
        y("span", null, A(t.successMessage), 1)
      ], 8, T2)) : m("", !0)
    ], 16));
  }
}), E2 = ["sm", "md", "lg"], B2 = ["horizontal", "vertical"];
function D2(e) {
  const l = E2.includes(e.size) ? e.size : "md", t = B2.includes(e.orientation) ? e.orientation : "horizontal", i = e.min ?? 0, n = e.max ?? 100, o = e.step ?? 1, r = !!e.disabled, s = !!e.range, c = e.showValue !== !1, u = e.showTooltip !== !1, f = !!e.snapToMarks, h = R2(e.marks);
  let b = "single";
  return r ? b = "disabled" : t === "vertical" ? b = "vertical" : h.length ? b = "marks" : s && (b = "range"), {
    size: l,
    orientation: t,
    min: i,
    max: n,
    step: o,
    disabled: r,
    range: s,
    showValue: c,
    showTooltip: u,
    snapToMarks: f,
    marks: h,
    variant: b
  };
}
function R2(e) {
  return e ? Array.isArray(e) ? e.map((l) => ({ value: l })) : Object.entries(e).map(([l, t]) => ({
    value: Number(l),
    label: t
  })) : [];
}
function xt(e, l, t) {
  return Math.min(t, Math.max(l, e));
}
function P2(e, l, t, i) {
  const n = Math.round((e - t) / l), o = t + n * l, r = N2(l);
  return xt(Number(o.toFixed(r)), t, i);
}
function O2(e, l, t, i) {
  if (!l.length) return e;
  let n = l[0], o = Math.abs(e - n);
  for (const r of l) {
    const s = Math.abs(e - r);
    s < o && (n = r, o = s);
  }
  return xt(n, t, i);
}
function N2(e) {
  const l = String(e), t = l.indexOf(".");
  return t === -1 ? 0 : l.length - t - 1;
}
function H2(e) {
  return Array.isArray(e) ? `${e[0]} – ${e[1]}` : String(e);
}
function za(e, l, t) {
  return t === l ? 0 : (e - l) / (t - l) * 100;
}
function K2(e, l, t, i) {
  if (i) {
    const o = Array.isArray(e.modelValue) ? e.modelValue : [l, t], r = xt(o[0] ?? l, l, t), s = xt(o[1] ?? t, l, t);
    return r <= s ? [r, s] : [s, r];
  }
  const n = Array.isArray(e.modelValue) ? e.modelValue[0] : e.modelValue;
  return xt(n ?? l, l, t);
}
function F2(e, l) {
  const t = g(() => D2(e)), i = Me(), n = g(() => e.id ?? `v-slider-${i}`), o = T(null), r = T(null), s = T(!1), c = T(null), u = T(null), f = T(0);
  let h = 0, b = 0;
  const _ = g(() => e.motion === "expressive"), $ = g(() => K2(e, t.value.min, t.value.max, t.value.range)), k = g(() => t.value.marks.map((p) => p.value)), w = g(() => Array.isArray($.value) ? $.value[0] : $.value), z = g(() => Array.isArray($.value) ? $.value[0] : $.value), B = g(() => Array.isArray($.value) ? $.value[1] : $.value), V = g(() => t.value.disabled ? "disabled" : s.value ? "dragging" : c.value ? "focus" : u.value ? "hover" : "default"), H = g(() => H2($.value)), I = (p, C) => {
    let j = P2(p, t.value.step, t.value.min, t.value.max);
    if (t.value.snapToMarks && k.value.length && (j = O2(j, k.value, t.value.min, t.value.max)), !t.value.range) return j;
    const ie = $.value;
    if (C === "min") {
      const J = ie[1];
      return [Math.min(j, J), J];
    }
    const ue = ie[0];
    return [ue, Math.max(j, ue)];
  }, E = (p, C = !1) => {
    l("update:modelValue", p), C && l("change", p);
  }, W = (p, C, j, ie = !1) => {
    const ue = o.value;
    if (!ue || t.value.disabled) return;
    const J = ue.getBoundingClientRect(), R = t.value.orientation === "vertical" ? 1 - (C - J.top) / J.height : (p - J.left) / J.width, q = xt(R, 0, 1), D = t.value.min + q * (t.value.max - t.value.min);
    E(I(D, j), ie);
  }, x = (p) => {
    if (t.value.disabled) return;
    const C = o.value;
    if (!C) return;
    C.setPointerCapture(p.pointerId);
    const j = t.value.range ? O(p.clientX, p.clientY) : "single";
    r.value = j, s.value = !0, W(p.clientX, p.clientY, j);
  }, S = (p) => {
    if (!(!s.value || !r.value)) {
      if (_.value) {
        const C = performance.now(), j = Math.max(1, C - b), ie = Math.abs(p.clientX - h) / j;
        f.value = Math.min(1, ie * 0.08), h = p.clientX, b = C;
      }
      W(p.clientX, p.clientY, r.value);
    }
  }, M = (p) => {
    !s.value || !r.value || (W(p.clientX, p.clientY, r.value, !0), s.value = !1, r.value = null, f.value = 0, o.value?.releasePointerCapture(p.pointerId));
  }, O = (p, C) => {
    const j = o.value;
    if (!j) return "min";
    const ie = j.getBoundingClientRect(), ue = t.value.orientation === "vertical" ? 1 - (C - ie.top) / ie.height : (p - ie.left) / ie.width, J = t.value.min + xt(ue, 0, 1) * (t.value.max - t.value.min), [R, q] = $.value;
    return Math.abs(J - R) <= Math.abs(J - q) ? "min" : "max";
  }, Y = (p, C, j = !1) => {
    if (t.value.disabled) return;
    const ie = j ? (t.value.max - t.value.min) / 10 : t.value.step, ue = p === "max" ? B.value : p === "min" ? z.value : w.value;
    E(I(ue + C * ie, p), !0);
  }, te = (p, C) => {
    if (t.value.disabled) return;
    const j = t.value.orientation === "horizontal", ie = j ? ["ArrowLeft"] : ["ArrowDown"], ue = j ? ["ArrowRight"] : ["ArrowUp"];
    if (ie.includes(p.key)) {
      p.preventDefault(), Y(C, -1);
      return;
    }
    if (ue.includes(p.key)) {
      p.preventDefault(), Y(C, 1);
      return;
    }
    if (p.key === "Home") {
      p.preventDefault(), E(I(t.value.min, C), !0);
      return;
    }
    if (p.key === "End") {
      p.preventDefault(), E(I(t.value.max, C), !0);
      return;
    }
    if (p.key === "PageDown") {
      p.preventDefault(), Y(C, -1, !0);
      return;
    }
    p.key === "PageUp" && (p.preventDefault(), Y(C, 1, !0));
  }, Q = (p) => {
    const C = za(p, t.value.min, t.value.max);
    return t.value.orientation === "vertical" ? { bottom: `${C}%` } : { left: `${C}%` };
  }, ne = g(
    () => e.trackBackground ? { background: e.trackBackground } : void 0
  ), Z = g(() => {
    if (t.value.range) {
      const C = za(z.value, t.value.min, t.value.max), j = za(B.value, t.value.min, t.value.max);
      return t.value.orientation === "vertical" ? { bottom: `${C}%`, height: `${j - C}%` } : { left: `${C}%`, width: `${j - C}%` };
    }
    const p = za(w.value, t.value.min, t.value.max);
    return t.value.orientation === "vertical" ? { height: `${p}%` } : { width: `${p}%` };
  }), se = (p) => t.value.showTooltip && (s.value && r.value === p || c.value === p || u.value === p), me = g(
    () => t.value.orientation === "vertical" ? "right" : "top"
  ), ge = (p, C) => ({
    role: "slider",
    tabindex: t.value.disabled ? -1 : 0,
    "aria-disabled": t.value.disabled || void 0,
    "aria-orientation": t.value.orientation,
    "aria-valuemin": t.value.min,
    "aria-valuemax": t.value.max,
    "aria-valuenow": C,
    "aria-valuetext": String(C),
    "aria-label": e.ariaLabel ?? (p === "min" ? "Minimum value" : p === "max" ? "Maximum value" : "Slider value"),
    "data-test-id": p === "min" ? "v-slider-thumb-min" : p === "max" ? "v-slider-thumb-max" : "v-slider-thumb",
    style: Q(C),
    onFocus: () => {
      c.value = p;
    },
    onBlur: () => {
      c.value === p && (c.value = null);
    },
    onMouseenter: () => {
      u.value = p;
    },
    onMouseleave: () => {
      u.value === p && (u.value = null);
    },
    onKeydown: (j) => te(j, p)
  }), P = g(() => ({
    id: n.value,
    class: [
      "v-slider",
      `v-slider--${t.value.size}`,
      `v-slider--${t.value.orientation}`,
      {
        "v-slider--range": t.value.range,
        "v-slider--disabled": t.value.disabled,
        "v-slider--dragging": s.value,
        "v-slider--expressive": _.value
      }
    ],
    "data-test-id": "v-slider",
    "data-variant": t.value.variant,
    "data-size": t.value.size,
    "data-state": V.value,
    "data-orientation": t.value.orientation
  }));
  return xe(() => {
    s.value = !1, r.value = null;
  }), {
    config: t,
    trackRef: o,
    rootAttrs: P,
    fillStyle: Z,
    trackStyle: ne,
    values: $,
    singleValue: w,
    minValue: z,
    maxValue: B,
    valueLabel: H,
    dataState: V,
    dragging: s,
    activeThumb: r,
    showThumbTooltip: se,
    tooltipPlacement: me,
    thumbAttrs: ge,
    onTrackPointerDown: x,
    onTrackPointerMove: S,
    onTrackPointerUp: M,
    wakeIntensity: f,
    isExpressive: _
  };
}
const U2 = {
  key: 0,
  class: "v-slider__value",
  "data-test-id": "v-slider-value"
}, Z2 = { class: "v-slider__control" }, j2 = {
  key: 0,
  class: "v-slider__marks",
  "aria-hidden": "true"
}, G2 = ["data-test-id"], W2 = {
  key: 0,
  class: "v-slider__mark-label"
}, q2 = {
  key: 1,
  class: "v-slider__mark-label"
}, Cl = /* @__PURE__ */ de({
  __name: "VSlider",
  props: {
    modelValue: { default: 0 },
    min: { default: 0 },
    max: { default: 100 },
    step: { default: 1 },
    range: { type: Boolean, default: !1 },
    marks: {},
    orientation: { default: "horizontal" },
    disabled: { type: Boolean, default: !1 },
    size: { default: "md" },
    showValue: { type: Boolean, default: !0 },
    showTooltip: { type: Boolean, default: !0 },
    snapToMarks: { type: Boolean, default: !1 },
    ariaLabel: {},
    id: {},
    motion: { default: Re },
    trackBackground: {}
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: l }) {
    const t = e, i = l, {
      config: n,
      trackRef: o,
      rootAttrs: r,
      fillStyle: s,
      trackStyle: c,
      singleValue: u,
      minValue: f,
      maxValue: h,
      valueLabel: b,
      dragging: _,
      activeThumb: $,
      showThumbTooltip: k,
      tooltipPlacement: w,
      thumbAttrs: z,
      onTrackPointerDown: B,
      onTrackPointerMove: V,
      onTrackPointerUp: H,
      wakeIntensity: I,
      isExpressive: E
    } = F2(t, i);
    return (W, x) => (d(), v("div", pe(_e(a(r))), [
      a(n).showValue ? (d(), v("span", U2, A(a(b)), 1)) : m("", !0),
      y("div", Z2, [
        y("div", {
          ref: (S) => {
            o.value = S;
          },
          class: "v-slider__track",
          "data-test-id": "v-slider-track",
          style: be(a(c)),
          onPointerdown: x[0] || (x[0] = //@ts-ignore
          (...S) => a(B) && a(B)(...S)),
          onPointermove: x[1] || (x[1] = //@ts-ignore
          (...S) => a(V) && a(V)(...S)),
          onPointerup: x[2] || (x[2] = //@ts-ignore
          (...S) => a(H) && a(H)(...S)),
          onPointercancel: x[3] || (x[3] = //@ts-ignore
          (...S) => a(H) && a(H)(...S))
        }, [
          y("div", {
            class: "v-slider__fill",
            "data-test-id": "v-slider-fill",
            style: be(a(s))
          }, null, 4),
          a(E) ? (d(), v("div", {
            key: 0,
            class: "v-slider__wake",
            "aria-hidden": "true",
            style: be({ opacity: a(I) })
          }, [
            (d(), v(X, null, le(5, (S) => y("span", {
              key: S,
              class: "v-slider__wake-bar",
              style: be({ "--v-slider-wake-index": String(S) })
            }, null, 4)), 64))
          ], 4)) : m("", !0),
          a(n).range ? (d(), v(X, { key: 2 }, [
            L(a(Ta), {
              class: "v-slider__thumb-anchor",
              size: "sm",
              content: String(a(f)),
              placement: a(w),
              motion: e.motion,
              open: a(k)("min")
            }, {
              default: N(() => [
                y("button", oe({
                  type: "button",
                  class: ["v-slider__thumb v-slider__thumb--min", { "v-slider__thumb--dragging": a(_) && a($) === "min" }]
                }, a(z)("min", a(f))), null, 16)
              ]),
              _: 1
            }, 8, ["content", "placement", "motion", "open"]),
            L(a(Ta), {
              class: "v-slider__thumb-anchor",
              size: "sm",
              content: String(a(h)),
              placement: a(w),
              motion: e.motion,
              open: a(k)("max")
            }, {
              default: N(() => [
                y("button", oe({
                  type: "button",
                  class: ["v-slider__thumb v-slider__thumb--max", { "v-slider__thumb--dragging": a(_) && a($) === "max" }]
                }, a(z)("max", a(h))), null, 16)
              ]),
              _: 1
            }, 8, ["content", "placement", "motion", "open"])
          ], 64)) : (d(), U(a(Ta), {
            key: 1,
            class: "v-slider__thumb-anchor",
            size: "sm",
            content: String(a(u)),
            placement: a(w),
            motion: e.motion,
            open: a(k)("single")
          }, {
            default: N(() => [
              y("button", oe({
                type: "button",
                class: ["v-slider__thumb", { "v-slider__thumb--dragging": a(_) && a($) === "single" }]
              }, a(z)("single", a(u))), null, 16)
            ]),
            _: 1
          }, 8, ["content", "placement", "motion", "open"]))
        ], 36),
        a(n).marks.length ? (d(), v("div", j2, [
          (d(!0), v(X, null, le(a(n).marks, (S) => (d(), v("span", {
            key: S.value,
            class: "v-slider__mark",
            "data-test-id": `v-slider-mark-${S.value}`,
            style: be(a(z)("single", S.value).style)
          }, [
            x[4] || (x[4] = y("span", { class: "v-slider__mark-dot" }, null, -1)),
            S.label ? (d(), v("span", W2, A(S.label), 1)) : (d(), v("span", q2, A(S.value), 1))
          ], 12, G2))), 128))
        ])) : m("", !0)
      ])
    ], 16));
  }
}), zl = { r: 99, g: 102, b: 241, a: 1 };
function Ct(e, l, t) {
  return Math.min(t, Math.max(l, e));
}
function Y2({ h: e, s: l, l: t, a: i = 1 }) {
  const n = l / 100, o = t / 100, r = (1 - Math.abs(2 * o - 1)) * n, s = r * (1 - Math.abs(e / 60 % 2 - 1)), c = o - r / 2;
  let u, f, h;
  return e < 60 ? [u, f, h] = [r, s, 0] : e < 120 ? [u, f, h] = [s, r, 0] : e < 180 ? [u, f, h] = [0, r, s] : e < 240 ? [u, f, h] = [0, s, r] : e < 300 ? [u, f, h] = [s, 0, r] : [u, f, h] = [r, 0, s], {
    r: Math.round((u + c) * 255),
    g: Math.round((f + c) * 255),
    b: Math.round((h + c) * 255),
    a: i
  };
}
function vn({ r: e, g: l, b: t, a: i = 1 }) {
  const n = e / 255, o = l / 255, r = t / 255, s = Math.max(n, o, r), c = Math.min(n, o, r), u = s - c;
  let f = 0, h = 0;
  const b = (s + c) / 2;
  if (u !== 0) {
    switch (h = u / (1 - Math.abs(2 * b - 1)), s) {
      case n:
        f = (o - r) / u % 6;
        break;
      case o:
        f = (r - n) / u + 2;
        break;
      default:
        f = (n - o) / u + 4;
    }
    f *= 60, f < 0 && (f += 360);
  }
  return { h: f, s: h * 100, l: b * 100, a: i };
}
function dt(e, l = !1) {
  const t = (n) => Ct(Math.round(n), 0, 255).toString(16).padStart(2, "0"), i = `#${t(e.r)}${t(e.g)}${t(e.b)}`.toUpperCase();
  return !l || e.a >= 1 ? i : `${i}${t(e.a * 255)}`.toUpperCase();
}
function zn(e) {
  const l = e.trim().replace(/^#/, "");
  if (![3, 4, 6, 8].includes(l.length) || !/^[0-9a-fA-F]+$/.test(l)) return null;
  const t = (s) => s.length === 1 ? s + s : (s.length === 2, s);
  let i, n, o, r = 255;
  return l.length === 3 || l.length === 4 ? (i = parseInt(t(l[0]), 16), n = parseInt(t(l[1]), 16), o = parseInt(t(l[2]), 16), l.length === 4 && (r = parseInt(t(l[3]), 16))) : (i = parseInt(l.slice(0, 2), 16), n = parseInt(l.slice(2, 4), 16), o = parseInt(l.slice(4, 6), 16), l.length === 8 && (r = parseInt(l.slice(6, 8), 16))), { r: i, g: n, b: o, a: r / 255 };
}
function In(e) {
  return e ? zn(e) ?? { ...zl } : { ...zl };
}
function X2(e) {
  return e.a >= 1 ? dt(e) : `rgba(${e.r}, ${e.g}, ${e.b}, ${e.a})`;
}
function Q2(e) {
  return (0.299 * e.r + 0.587 * e.g + 0.114 * e.b) / 255 > 0.62 ? "#111827" : "#FFFFFF";
}
function J2(e) {
  const l = e.trim();
  return l.startsWith("#") ? `#${l.slice(1).replace(/[^0-9a-fA-F]/g, "").slice(0, 8)}` : `#${l.replace(/[^0-9a-fA-F]/g, "").slice(0, 8)}`;
}
const ey = Se, ty = Ze, ay = Vt, ny = ["#6366F1", "#8B5CF6", "#EC4899", "#F97316", "#22C55E", "#94A3B8"], ly = ["sm", "md", "lg"], iy = ["popover", "inline", "hex", "opacity", "preset"];
function oy(e) {
  const l = ly.includes(e.size) ? e.size : "md", t = iy.includes(e.variant) ? e.variant : "popover", i = !!e.disabled, n = e.showAlpha !== !1 && (t === "opacity" || e.showAlpha === !0), o = e.presets?.length ? e.presets : ny, r = e.inlineSwatches?.length ? e.inlineSwatches : o.slice(0, 4);
  return {
    size: l,
    variant: t,
    disabled: i,
    label: e.label,
    showAlpha: n,
    presets: o,
    inlineSwatches: r,
    checkIcon: ey,
    chevronDownIcon: ty,
    chevronUpIcon: ay
  };
}
const Ia = "var(--v-color-border)";
function sy(e, l) {
  const t = g(() => oy(e)), i = T(null), n = T(null), o = T(!1), r = T(""), s = T(""), c = T([]), u = T(""), f = T(null), h = T(In(e.modelValue)), b = T(vn(h.value)), _ = T(b.value.s), $ = T(100 - b.value.l), { placement: k, style: w } = wt(i, n, o, {
    side: "bottom",
    align: "start",
    gap: 8
  }), z = (p) => {
    h.value = In(p), b.value = vn(h.value);
    const C = Math.max(h.value.r, h.value.g, h.value.b) / 255, j = Math.min(h.value.r, h.value.g, h.value.b) / 255;
    _.value = C === 0 ? 0 : (C - j) / C * 100, $.value = Ct(100 - C * 100, 0, 100), r.value = dt(h.value, t.value.showAlpha);
  };
  z(e.modelValue), ce(
    () => e.modelValue,
    (p) => {
      p !== dt(h.value, t.value.showAlpha) && z(p);
    }
  );
  const B = g(() => X2(h.value)), V = g(() => ({
    backgroundColor: B.value,
    color: Q2(h.value)
  })), H = g(() => ({
    backgroundImage: `linear-gradient(45deg, ${Ia} 25%, transparent 25%), linear-gradient(-45deg, ${Ia} 25%, transparent 25%), linear-gradient(45deg, transparent 75%, ${Ia} 75%), linear-gradient(-45deg, transparent 75%, ${Ia} 75%)`,
    backgroundSize: "8px 8px",
    backgroundPosition: "0 0, 0 4px, 4px -4px, -4px 0"
  })), I = g(() => t.value.disabled ? "disabled" : o.value ? "open" : e.selected || f.value === dt(h.value) ? "selected" : "default"), E = g(() => ({
    class: [
      "v-color-picker",
      `v-color-picker--${t.value.variant}`,
      `v-color-picker--${t.value.size}`,
      { "v-color-picker--open": o.value, "v-color-picker--disabled": t.value.disabled }
    ],
    "data-test-id": "v-color-picker",
    "data-variant": t.value.variant,
    "data-size": t.value.size,
    "data-state": I.value
  })), W = (p) => {
    u.value = `Selected color ${p}`;
  }, x = () => {
    const p = dt(h.value, t.value.showAlpha);
    r.value = p, l("update:modelValue", p), l("change", p), W(p);
  }, S = (p) => {
    b.value = {
      h: p.h ?? b.value.h,
      s: p.s ?? b.value.s,
      l: p.l ?? b.value.l,
      a: p.a ?? b.value.a
    }, h.value = Y2(b.value), x();
  }, M = (p, C) => {
    _.value = Ct(p, 0, 100), $.value = Ct(C, 0, 100);
    const j = 1 - $.value / 100, ie = _.value / 100, ue = j * (1 - ie / 2), J = ue === 0 || ue === 1 ? 0 : (j - ue) / Math.min(ue, 1 - ue);
    S({ s: J * 100, l: ue * 100 });
  }, O = (p) => {
    S({ h: Ct(p, 0, 100) * 3.6 });
  }, Y = (p) => {
    h.value = { ...h.value, a: Ct(p, 0, 100) / 100 }, b.value.a = h.value.a, x();
  }, te = (p, C = !0) => {
    const j = zn(p);
    if (j && (h.value = j, b.value = vn(j), _.value = b.value.s, $.value = Ct(100 - b.value.l, 0, 100), f.value = dt(j), x(), C)) {
      const ie = dt(j);
      c.value = [ie, ...c.value.filter((ue) => ue !== ie)].slice(0, 6);
    }
  }, Q = () => {
    const p = J2(r.value);
    if (!zn(p)) {
      s.value = "Invalid HEX value", r.value = dt(h.value, t.value.showAlpha);
      return;
    }
    s.value = "", te(p, !0);
  }, ne = () => {
    c.value = [];
  }, Z = (p) => {
    t.value.disabled || (o.value = p, l("open-change", p));
  }, se = () => Z(!o.value), me = (p) => {
    const C = p.target;
    i.value?.contains(C) || n.value?.contains(C) || Z(!1);
  };
  ce(o, (p) => {
    p ? document.addEventListener("mousedown", me) : document.removeEventListener("mousedown", me);
  }), xe(() => {
    document.removeEventListener("mousedown", me);
  });
  const ge = (p) => {
    t.value.disabled || ((p.key === "Enter" || p.key === " ") && (p.preventDefault(), se()), p.key === "Escape" && o.value && (p.preventDefault(), Z(!1)));
  }, P = g(() => `hsl(${b.value.h} 100% 50%)`);
  return {
    config: t,
    triggerRef: i,
    panelRef: n,
    open: o,
    rootAttrs: E,
    placement: k,
    overlayStyle: w,
    previewStyle: V,
    checkerStyle: H,
    saturationBg: P,
    satX: _,
    satY: $,
    hexInput: r,
    hexError: s,
    recent: c,
    liveMessage: u,
    rgb: h,
    hsl: b,
    currentCss: B,
    toggle: se,
    setOpen: Z,
    setColor: te,
    updateFromSaturation: M,
    updateHue: O,
    updateAlpha: Y,
    commitHex: Q,
    clearRecent: ne,
    onTriggerKeydown: ge,
    rgbToHex: dt
  };
}
const ry = {
  key: 0,
  class: "v-color-picker__label"
}, dy = {
  key: 1,
  class: "v-color-picker__inline-row"
}, uy = ["data-test-id", "disabled", "aria-label", "onClick"], cy = { class: "v-color-picker__trigger-row" }, vy = ["disabled", "aria-expanded", "aria-disabled", "aria-label"], fy = ["data-placement"], gy = { class: "v-color-picker__sliders" }, hy = { class: "v-color-picker__fields" }, my = {
  class: "v-color-picker__preview",
  "data-test-id": "v-color-picker-preview"
}, by = {
  key: 0,
  class: "v-color-picker__alpha-field"
}, py = {
  key: 0,
  class: "v-color-picker__hex-error",
  role: "alert"
}, yy = {
  key: 1,
  class: "v-color-picker__recent",
  "data-test-id": "v-color-picker-recent"
}, _y = ["aria-label", "onClick"], ky = {
  class: "v-color-picker__live",
  "aria-live": "polite"
}, wy = "var(--v-color-picker-hue-spectrum)", v7 = /* @__PURE__ */ de({
  __name: "VColorPicker",
  props: {
    modelValue: { default: "#6366F1" },
    variant: { default: "popover" },
    size: { default: "md" },
    disabled: { type: Boolean, default: !1 },
    showAlpha: { type: Boolean, default: !1 },
    presets: {},
    recentColors: {},
    label: {},
    inlineSwatches: {},
    selected: { type: Boolean }
  },
  emits: ["update:modelValue", "change", "open-change"],
  setup(e, { emit: l }) {
    const t = e, i = l, {
      config: n,
      triggerRef: o,
      panelRef: r,
      open: s,
      rootAttrs: c,
      placement: u,
      overlayStyle: f,
      previewStyle: h,
      checkerStyle: b,
      saturationBg: _,
      satX: $,
      satY: k,
      hexInput: w,
      hexError: z,
      recent: B,
      liveMessage: V,
      hsl: H,
      toggle: I,
      setColor: E,
      updateFromSaturation: W,
      updateHue: x,
      updateAlpha: S,
      commitHex: M,
      clearRecent: O,
      onTriggerKeydown: Y,
      rgbToHex: te,
      rgb: Q
    } = sy(t, i), ne = (P) => te(In(P)) === te(Q.value), Z = [0, 25, 50, 75, 100].map((P) => ({ value: `${P}%`, label: `${P}%` })), se = g(() => `linear-gradient(to right, transparent, ${te(Q.value)})`);
    function me(P, p) {
      const C = p.getBoundingClientRect(), j = (P.clientX - C.left) / C.width * 100, ie = (P.clientY - C.top) / C.height * 100;
      return { x: j, y: ie };
    }
    function ge(P) {
      const p = P.currentTarget, C = (J) => {
        const { x: R, y: q } = me(J, p);
        W(R, q);
      }, j = () => {
        p.releasePointerCapture(P.pointerId), p.removeEventListener("pointermove", C), p.removeEventListener("pointerup", j);
      };
      p.setPointerCapture(P.pointerId), p.addEventListener("pointermove", C), p.addEventListener("pointerup", j);
      const { x: ie, y: ue } = me(P, p);
      W(ie, ue);
    }
    return (P, p) => (d(), v("div", pe(_e(a(c))), [
      a(n).label ? (d(), v("span", ry, A(a(n).label), 1)) : m("", !0),
      a(n).variant === "inline" || a(n).variant === "preset" ? (d(), v("div", dy, [
        (d(!0), v(X, null, le(a(n).variant === "preset" ? a(n).presets : a(n).inlineSwatches, (C, j) => (d(), v("button", {
          key: `${C}-${j}`,
          type: "button",
          class: ve(["v-color-picker__swatch", { "v-color-picker__swatch--selected": ne(C) }]),
          style: be({ backgroundColor: C }),
          "data-test-id": a(n).variant === "preset" ? `v-color-picker-preset-${j}` : "v-color-picker-trigger",
          disabled: a(n).disabled || void 0,
          "aria-label": `Select color ${C}`,
          onClick: (ie) => a(E)(C)
        }, [
          ne(C) ? (d(), U(a(K), {
            key: 0,
            icon: a(n).checkIcon,
            size: "sm"
          }, null, 8, ["icon"])) : m("", !0)
        ], 14, uy))), 128))
      ])) : (d(), v("div", {
        key: 2,
        ref_key: "triggerRef",
        ref: o,
        class: "v-color-picker__anchor"
      }, [
        y("div", cy, [
          y("button", {
            type: "button",
            class: "v-color-picker__trigger",
            "data-test-id": "v-color-picker-trigger",
            style: be({ color: a(h).color }),
            disabled: a(n).disabled || void 0,
            "aria-expanded": a(s),
            "aria-haspopup": "dialog",
            "aria-disabled": a(n).disabled || void 0,
            "aria-label": `${a(n).label || "Choose color"}: ${t.modelValue}`,
            onClick: p[0] || (p[0] = //@ts-ignore
            (...C) => a(I) && a(I)(...C)),
            onKeydown: p[1] || (p[1] = //@ts-ignore
            (...C) => a(Y) && a(Y)(...C))
          }, [
            y("span", {
              class: "v-color-picker__trigger-checker",
              style: be(a(b)),
              "aria-hidden": "true"
            }, null, 4),
            y("span", {
              class: "v-color-picker__trigger-fill",
              style: be({ backgroundColor: a(h).backgroundColor })
            }, null, 4),
            t.selected ? (d(), U(a(K), {
              key: 0,
              class: "v-color-picker__trigger-selected",
              icon: a(n).checkIcon,
              size: "sm"
            }, null, 8, ["icon"])) : m("", !0)
          ], 44, vy),
          a(n).variant === "hex" ? (d(), v("div", {
            key: 0,
            class: "v-color-picker__hex-inline",
            onKeydown: p[3] || (p[3] = bn(Ne(
              //@ts-ignore
              (...C) => a(M) && a(M)(...C),
              ["prevent"]
            ), ["enter"]))
          }, [
            L(a($l), {
              "model-value": a(w),
              size: "sm",
              label: "HEX",
              "data-test-id": "v-color-picker-hex-input",
              disabled: a(n).disabled,
              "onUpdate:modelValue": p[2] || (p[2] = (C) => w.value = C),
              onBlur: a(M)
            }, null, 8, ["model-value", "disabled", "onBlur"])
          ], 32)) : m("", !0),
          L(a(ae), {
            class: "v-color-picker__chevron",
            variant: "ghost",
            size: "sm",
            disabled: a(n).disabled,
            "aria-label": "Toggle color picker",
            onClick: a(I)
          }, {
            default: N(() => [
              L(a(K), {
                icon: a(s) ? a(n).chevronUpIcon : a(n).chevronDownIcon,
                size: "sm"
              }, null, 8, ["icon"])
            ]),
            _: 1
          }, 8, ["disabled", "onClick"])
        ]),
        (d(), U(tt, { to: "body" }, [
          L(Ie, { name: "v-overlay" }, {
            default: N(() => [
              a(s) ? (d(), v("div", {
                key: 0,
                ref_key: "panelRef",
                ref: r,
                class: "v-color-picker__popover",
                "data-placement": a(u),
                "data-test-id": "v-color-picker-popover",
                role: "dialog",
                "aria-label": "Color picker",
                style: be(a(f))
              }, [
                y("div", {
                  class: "v-color-picker__saturation",
                  "data-test-id": "v-color-picker-saturation",
                  style: be({ backgroundColor: a(_) }),
                  onPointerdown: ge
                }, [
                  p[9] || (p[9] = y("span", { class: "v-color-picker__saturation-white" }, null, -1)),
                  p[10] || (p[10] = y("span", { class: "v-color-picker__saturation-black" }, null, -1)),
                  y("span", {
                    class: "v-color-picker__handle",
                    "data-test-id": "v-color-picker-saturation-handle",
                    style: be({ left: `${a($)}%`, top: `${a(k)}%` })
                  }, null, 4)
                ], 36),
                y("div", gy, [
                  L(a(Cl), {
                    class: "v-color-picker__hue",
                    "data-test-id": "v-color-picker-hue",
                    size: "sm",
                    "aria-label": "Hue",
                    "model-value": a(H).h / 3.6,
                    min: 0,
                    max: 100,
                    "track-background": wy,
                    "onUpdate:modelValue": p[4] || (p[4] = (C) => a(x)(Number(C)))
                  }, null, 8, ["model-value"]),
                  a(n).showAlpha || a(n).variant === "opacity" ? (d(), U(a(Cl), {
                    key: 0,
                    class: "v-color-picker__opacity",
                    "data-test-id": "v-color-picker-opacity",
                    size: "sm",
                    "aria-label": "Opacity",
                    "model-value": a(H).a * 100,
                    min: 0,
                    max: 100,
                    "track-background": se.value,
                    "onUpdate:modelValue": p[5] || (p[5] = (C) => a(S)(Number(C)))
                  }, null, 8, ["model-value", "track-background"])) : m("", !0)
                ]),
                y("div", hy, [
                  y("span", my, [
                    y("span", {
                      class: "v-color-picker__trigger-checker",
                      style: be(a(b)),
                      "aria-hidden": "true"
                    }, null, 4),
                    y("span", {
                      class: "v-color-picker__trigger-fill",
                      style: be({ backgroundColor: a(h).backgroundColor })
                    }, null, 4)
                  ]),
                  y("div", {
                    class: "v-color-picker__hex-field",
                    onKeydown: p[7] || (p[7] = bn(Ne(
                      //@ts-ignore
                      (...C) => a(M) && a(M)(...C),
                      ["prevent"]
                    ), ["enter"]))
                  }, [
                    L(a($l), {
                      "model-value": a(w),
                      size: "sm",
                      label: "HEX",
                      "data-test-id": "v-color-picker-hex-input",
                      disabled: a(n).disabled,
                      "onUpdate:modelValue": p[6] || (p[6] = (C) => w.value = C),
                      onBlur: a(M)
                    }, null, 8, ["model-value", "disabled", "onBlur"])
                  ], 32),
                  a(n).showAlpha || a(n).variant === "opacity" ? (d(), v("div", by, [
                    L(a(Hn), {
                      "data-test-id": "v-color-picker-alpha-select",
                      size: "sm",
                      label: "Opacity",
                      options: a(Z),
                      "model-value": `${Math.round(a(H).a * 100)}%`,
                      disabled: a(n).disabled,
                      "onUpdate:modelValue": p[8] || (p[8] = (C) => a(S)(Number(C.replace("%", ""))))
                    }, null, 8, ["options", "model-value", "disabled"])
                  ])) : m("", !0)
                ]),
                a(z) ? (d(), v("p", py, A(a(z)), 1)) : m("", !0),
                a(B).length ? (d(), v("div", yy, [
                  (d(!0), v(X, null, le(a(B), (C) => (d(), v("button", {
                    key: C,
                    type: "button",
                    class: "v-color-picker__recent-swatch",
                    style: be({ backgroundColor: C }),
                    "aria-label": `Recent color ${C}`,
                    onClick: (j) => a(E)(C)
                  }, null, 12, _y))), 128)),
                  L(a(ae), {
                    class: "v-color-picker__recent-clear",
                    variant: "ghost",
                    size: "sm",
                    "data-test-id": "v-color-picker-recent-clear",
                    onClick: a(O)
                  }, {
                    default: N(() => [...p[11] || (p[11] = [
                      re(" Clear ", -1)
                    ])]),
                    _: 1
                  }, 8, ["onClick"])
                ])) : m("", !0)
              ], 12, fy)) : m("", !0)
            ]),
            _: 1
          })
        ]))
      ], 512)),
      y("span", ky, A(a(V)), 1)
    ], 16));
  }
}), eo = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], $y = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
function He(e) {
  const l = new Date(e);
  return l.setHours(0, 0, 0, 0), l;
}
function nt(e, l) {
  return e.getFullYear() === l.getFullYear() && e.getMonth() === l.getMonth() && e.getDate() === l.getDate();
}
function Pt(e, l) {
  const t = new Date(e);
  return t.setDate(1), t.setMonth(t.getMonth() + l), t;
}
function oa(e, l) {
  const t = new Date(e);
  return t.setDate(t.getDate() + l), t;
}
function to(e) {
  return `${eo[e.getMonth()]} ${e.getFullYear()}`;
}
function ao() {
  return [...$y];
}
function no(e, l) {
  const t = new Date(e, l, 1), i = t.getDay(), n = oa(t, -i);
  return Array.from({ length: 42 }, (o, r) => oa(n, r));
}
function xn(e, l, t) {
  if (!l || !t) return !1;
  const i = He(e).getTime(), n = He(l).getTime(), o = He(t).getTime(), r = Math.min(n, o), s = Math.max(n, o);
  return i >= r && i <= s;
}
function ut(e, l = "MMM d, yyyy") {
  const t = (n) => String(n).padStart(2, "0"), i = {
    yyyy: String(e.getFullYear()),
    MMM: eo[e.getMonth()],
    MM: t(e.getMonth() + 1),
    M: String(e.getMonth() + 1),
    dd: t(e.getDate()),
    d: String(e.getDate()),
    HH: t(e.getHours()),
    mm: t(e.getMinutes())
  };
  return l.replace(/yyyy|MMM|MM|M|dd|d|HH|mm/g, (n) => i[n] ?? n);
}
function Ft(e, l = "MMM d, yyyy", t = " – ") {
  return !e.start && !e.end ? "" : e.start && !e.end ? ut(e.start, l) : !e.start && e.end ? ut(e.end, l) : e.start && e.end && nt(e.start, e.end) ? ut(e.start, l) : `${ut(e.start, l)}${t}${ut(e.end, l)}`;
}
function sa(e, l = {}) {
  const t = He(e).getTime();
  return !!(l.min && t < He(l.min).getTime() || l.max && t > He(l.max).getTime() || l.disabledWeekdays?.includes(e.getDay()) || l.disabledDates?.some((i) => nt(i, e)));
}
function lo(e, l = /* @__PURE__ */ new Date()) {
  const t = He(l);
  switch (e) {
    case "7d":
      return { start: oa(t, -6), end: t };
    case "30d":
      return { start: oa(t, -29), end: t };
    case "90d":
      return { start: oa(t, -89), end: t };
    case "this-month":
      return { start: new Date(t.getFullYear(), t.getMonth(), 1), end: t };
    case "last-month": {
      const i = new Date(t.getFullYear(), t.getMonth() - 1, 1), n = new Date(t.getFullYear(), t.getMonth(), 0);
      return { start: i, end: n };
    }
    default:
      return { start: null, end: null };
  }
}
function io(e) {
  const l = (t) => String(t).padStart(2, "0");
  return `${e.getFullYear()}-${l(e.getMonth() + 1)}-${l(e.getDate())}`;
}
const Cy = vt, zy = Te, Iy = Ze, xy = Vt, Ly = Xt, Sy = ot, Ay = [
  { label: "Last 7 days", value: "7d" },
  { label: "Last 30 days", value: "30d" },
  { label: "This month", value: "this-month" }
], My = ["sm", "md", "lg"], Vy = ["default", "with-icon", "with-preset", "range"];
function Ty(e) {
  const l = My.includes(e.size) ? e.size : "md", t = Vy.includes(e.variant) ? e.variant : e.range ? "range" : e.showLeadingIcon ? "with-icon" : "default", i = !!e.disabled, n = e.showToday !== !1, o = e.clearable !== !1, r = t === "with-icon" || t === "range" || !!e.showLeadingIcon;
  return {
    size: l,
    variant: t,
    disabled: i,
    showToday: n,
    clearable: o,
    showLeadingIcon: r,
    placeholder: e.placeholder ?? "Select date",
    format: e.format ?? "MMM d, yyyy",
    presets: e.presets ?? Ay,
    calendarIcon: Cy,
    clearIcon: zy,
    chevronDownIcon: Iy,
    chevronUpIcon: xy,
    prevIcon: Ly,
    nextIcon: Sy
  };
}
function Ey(e, l) {
  const t = g(() => Ty(e)), i = Me(), n = g(() => `datepicker-input-${i}`), o = T(null), r = T(null), s = T(!1), c = T(!1), u = T(""), f = T(He(e.modelValue ?? /* @__PURE__ */ new Date())), h = T({ start: null, end: null }), { placement: b, style: _ } = wt(o, r, s, {
    side: "bottom",
    align: "start"
  }), $ = g(() => e.modelValue ? He(e.modelValue) : null), k = g(() => e.rangeValue ?? h.value), w = g(() => !!($.value || k.value.start || k.value.end)), z = g(() => e.range || t.value.variant === "range" ? Ft(k.value, t.value.format) : $.value ? ut($.value, t.value.format) : ""), B = g(() => t.value.disabled ? "disabled" : s.value ? "open" : w.value ? "filled" : c.value ? "focus" : "default"), V = g(() => ({
    class: [
      "v-date-picker",
      `v-date-picker--${t.value.size}`,
      `v-date-picker--${t.value.variant}`,
      {
        "v-date-picker--open": s.value,
        "v-date-picker--disabled": t.value.disabled,
        "v-date-picker--has-value": w.value
      }
    ],
    "data-test-id": "v-date-picker",
    "data-size": t.value.size,
    "data-variant": t.value.variant,
    "data-state": B.value
  })), H = g(() => no(f.value.getFullYear(), f.value.getMonth())), I = g(() => ao()), E = g(() => to(f.value)), W = g(() => He(/* @__PURE__ */ new Date())), x = (p) => {
    u.value = p;
  }, S = async (p) => {
    t.value.disabled || (s.value = p, l("open-change", p));
  }, M = () => S(!s.value), O = (p) => {
    if (sa(p, {
      min: e.min,
      max: e.max,
      disabledDates: e.disabledDates
    })) {
      x(`${ut(p, t.value.format)} unavailable`);
      return;
    }
    if (e.range || t.value.variant === "range") {
      const j = k.value;
      if (!j.start || j.start && j.end)
        h.value = { start: He(p), end: null };
      else if (j.start && !j.end) {
        const ie = j.start, ue = He(p);
        h.value = ue.getTime() < ie.getTime() ? { start: ue, end: ie } : { start: ie, end: ue }, l("update:rangeValue", h.value), x(Ft(h.value, t.value.format));
      }
      return;
    }
    const C = He(p);
    l("update:modelValue", C), l("change", C), x(ut(C, t.value.format));
  }, Y = () => {
    S(!1);
  }, te = () => {
    if (e.range || t.value.variant === "range") {
      h.value = { start: null, end: null }, l("update:rangeValue", h.value), x("Date range cleared");
      return;
    }
    l("update:modelValue", null), l("change", null), x("Date cleared");
  }, Q = () => {
    f.value = W.value, O(W.value);
  }, ne = () => {
    f.value = Pt(f.value, -1);
  }, Z = () => {
    f.value = Pt(f.value, 1);
  }, se = (p) => {
    h.value = lo(p), l("update:rangeValue", h.value), x(Ft(h.value, t.value.format));
  }, me = (p) => {
    const C = p.getMonth() === f.value.getMonth(), j = $.value && nt(p, $.value), ie = xn(p, k.value.start, k.value.end), ue = sa(p, {
      min: e.min,
      max: e.max,
      disabledDates: e.disabledDates
    }), J = nt(p, W.value), R = e.eventDates?.some((q) => nt(q, p));
    return {
      "v-date-picker__day--outside": !C,
      "v-date-picker__day--selected": j || !1,
      "v-date-picker__day--in-range": ie,
      "v-date-picker__day--disabled": ue,
      "v-date-picker__day--today": J,
      "v-date-picker__day--event": R
    };
  }, ge = (p) => $.value && nt(p, $.value) ? "datepicker-day-selected" : xn(p, k.value.start, k.value.end) ? "datepicker-day-in-range" : sa(p, { min: e.min, max: e.max, disabledDates: e.disabledDates }) ? "datepicker-day-disabled" : nt(p, W.value) ? "datepicker-day-today" : e.eventDates?.some((C) => nt(C, p)) ? "datepicker-day-event" : "datepicker-day", P = (p) => {
    const C = p.target;
    o.value?.contains(C) || r.value?.contains(C) || S(!1);
  };
  return ce(s, (p) => {
    p ? document.addEventListener("mousedown", P) : document.removeEventListener("mousedown", P);
  }), xe(() => {
    document.removeEventListener("mousedown", P);
  }), {
    config: t,
    inputId: n,
    triggerRef: o,
    panelRef: r,
    open: s,
    focused: c,
    rootAttrs: V,
    placement: b,
    overlayStyle: _,
    displayValue: z,
    calendarDays: H,
    weekdayLabels: I,
    monthLabel: E,
    liveMessage: u,
    hasValue: w,
    toggle: M,
    setOpen: S,
    selectDate: O,
    applyDone: Y,
    clearValue: te,
    goToday: Q,
    prevMonth: ne,
    nextMonth: Z,
    applyPreset: se,
    dayClasses: me,
    dayTestId: ge,
    toDateKey: io
  };
}
const By = ["for"], Dy = {
  class: "v-date-picker__field",
  "data-test-id": "datepicker-input"
}, Ry = {
  key: 0,
  class: "v-date-picker__leading-icon",
  "data-test-id": "datepicker-leading-icon",
  "aria-hidden": "true"
}, Py = ["id", "disabled", "aria-expanded"], Oy = ["data-placement"], Ny = { class: "v-date-picker__calendar-header" }, Hy = {
  class: "v-date-picker__weekdays",
  "aria-hidden": "true"
}, Ky = {
  class: "v-date-picker__days",
  role: "grid"
}, Fy = ["data-test-id", "aria-selected", "aria-disabled", "onClick"], Uy = { class: "v-date-picker__footer" }, Zy = {
  key: 1,
  class: "v-date-picker__presets"
}, jy = {
  class: "v-date-picker__live",
  "aria-live": "polite"
}, f7 = /* @__PURE__ */ de({
  __name: "VDatePicker",
  props: {
    modelValue: { default: null },
    range: { type: Boolean, default: !1 },
    rangeValue: {},
    variant: { default: "default" },
    size: { default: "md" },
    disabled: { type: Boolean, default: !1 },
    placeholder: {},
    label: {},
    format: {},
    showToday: { type: Boolean, default: !0 },
    showLeadingIcon: { type: Boolean },
    clearable: { type: Boolean, default: !0 },
    min: {},
    max: {},
    disabledDates: {},
    eventDates: {},
    preset: {},
    presets: {}
  },
  emits: ["update:modelValue", "update:rangeValue", "change", "open-change"],
  setup(e, { emit: l }) {
    const t = e, i = l, {
      config: n,
      inputId: o,
      triggerRef: r,
      panelRef: s,
      open: c,
      focused: u,
      rootAttrs: f,
      placement: h,
      overlayStyle: b,
      displayValue: _,
      calendarDays: $,
      weekdayLabels: k,
      monthLabel: w,
      liveMessage: z,
      hasValue: B,
      toggle: V,
      selectDate: H,
      applyDone: I,
      clearValue: E,
      goToday: W,
      prevMonth: x,
      nextMonth: S,
      applyPreset: M,
      dayClasses: O,
      dayTestId: Y,
      toDateKey: te
    } = Ey(t, i);
    return (Q, ne) => (d(), v("div", pe(_e(a(f))), [
      t.label ? (d(), v("label", {
        key: 0,
        class: "v-date-picker__label",
        for: a(o)
      }, A(t.label), 9, By)) : m("", !0),
      y("div", {
        ref_key: "triggerRef",
        ref: r,
        class: "v-date-picker__anchor"
      }, [
        y("div", Dy, [
          a(n).showLeadingIcon ? (d(), v("span", Ry, [
            L(a(K), {
              icon: a(n).calendarIcon,
              size: "sm"
            }, null, 8, ["icon"])
          ])) : m("", !0),
          y("button", {
            id: a(o),
            type: "button",
            class: "v-date-picker__value",
            disabled: a(n).disabled || void 0,
            "aria-expanded": a(c),
            "aria-haspopup": "dialog",
            onClick: ne[0] || (ne[0] = //@ts-ignore
            (...Z) => a(V) && a(V)(...Z)),
            onFocus: ne[1] || (ne[1] = (Z) => u.value = !0),
            onBlur: ne[2] || (ne[2] = (Z) => u.value = !1)
          }, A(a(_) || a(n).placeholder), 41, Py),
          a(n).clearable && a(B) ? (d(), U(a(ae), {
            key: 1,
            variant: "icon",
            size: "sm",
            class: "v-date-picker__clear",
            "data-test-id": "datepicker-clear-button",
            "aria-label": "Clear date",
            onClick: Ne(a(E), ["stop"])
          }, {
            icon: N(() => [
              L(a(K), {
                icon: a(n).clearIcon,
                size: "sm"
              }, null, 8, ["icon"])
            ]),
            _: 1
          }, 8, ["onClick"])) : m("", !0),
          L(a(ae), {
            variant: "icon",
            size: "sm",
            class: "v-date-picker__trigger",
            "data-test-id": "datepicker-trigger",
            disabled: a(n).disabled || void 0,
            "aria-label": "Open calendar",
            onClick: a(V)
          }, {
            icon: N(() => [
              L(a(K), {
                icon: a(c) ? a(n).chevronUpIcon : a(n).chevronDownIcon,
                size: "sm"
              }, null, 8, ["icon"])
            ]),
            _: 1
          }, 8, ["disabled", "onClick"])
        ]),
        (d(), U(tt, { to: "body" }, [
          L(Ie, { name: "v-overlay" }, {
            default: N(() => [
              a(c) ? (d(), v("div", {
                key: 0,
                ref_key: "panelRef",
                ref: s,
                class: "v-date-picker__calendar",
                "data-placement": a(h),
                "data-test-id": "datepicker-calendar",
                role: "dialog",
                "aria-label": "Choose date",
                style: be(a(b))
              }, [
                y("div", Ny, [
                  L(a(ae), {
                    variant: "icon",
                    size: "sm",
                    "data-test-id": "datepicker-month-prev",
                    "aria-label": "Previous month",
                    onClick: a(x)
                  }, {
                    icon: N(() => [
                      L(a(K), {
                        icon: a(n).prevIcon,
                        size: "sm"
                      }, null, 8, ["icon"])
                    ]),
                    _: 1
                  }, 8, ["onClick"]),
                  y("strong", null, A(a(w)), 1),
                  L(a(ae), {
                    variant: "icon",
                    size: "sm",
                    "data-test-id": "datepicker-month-next",
                    "aria-label": "Next month",
                    onClick: a(S)
                  }, {
                    icon: N(() => [
                      L(a(K), {
                        icon: a(n).nextIcon,
                        size: "sm"
                      }, null, 8, ["icon"])
                    ]),
                    _: 1
                  }, 8, ["onClick"])
                ]),
                y("div", Hy, [
                  (d(!0), v(X, null, le(a(k), (Z) => (d(), v("span", { key: Z }, A(Z), 1))), 128))
                ]),
                y("div", Ky, [
                  (d(!0), v(X, null, le(a($), (Z) => (d(), v("button", {
                    key: a(te)(Z),
                    type: "button",
                    class: ve(["v-date-picker__day", a(O)(Z)]),
                    "data-test-id": a(Y)(Z),
                    "aria-selected": a(O)(Z)["v-date-picker__day--selected"] || void 0,
                    "aria-disabled": a(O)(Z)["v-date-picker__day--disabled"] || void 0,
                    onClick: (se) => a(H)(Z)
                  }, A(Z.getDate()), 11, Fy))), 128))
                ]),
                y("div", Uy, [
                  a(n).showToday ? (d(), U(a(ae), {
                    key: 0,
                    variant: "ghost",
                    size: "sm",
                    "data-test-id": "datepicker-today-button",
                    onClick: a(W)
                  }, {
                    default: N(() => [...ne[3] || (ne[3] = [
                      re(" Today ", -1)
                    ])]),
                    _: 1
                  }, 8, ["onClick"])) : m("", !0),
                  L(a(ae), {
                    variant: "ghost",
                    size: "sm",
                    "data-test-id": "datepicker-clear-action",
                    onClick: a(E)
                  }, {
                    default: N(() => [...ne[4] || (ne[4] = [
                      re(" Clear ", -1)
                    ])]),
                    _: 1
                  }, 8, ["onClick"]),
                  L(a(ae), {
                    size: "sm",
                    variant: "primary",
                    "data-test-id": "datepicker-done-button",
                    onClick: a(I)
                  }, {
                    default: N(() => [...ne[5] || (ne[5] = [
                      re(" Done ", -1)
                    ])]),
                    _: 1
                  }, 8, ["onClick"])
                ])
              ], 12, Oy)) : m("", !0)
            ]),
            _: 1
          })
        ]))
      ], 512),
      a(n).variant === "with-preset" ? (d(), v("div", Zy, [
        (d(!0), v(X, null, le(a(n).presets, (Z) => (d(), U(a(ae), {
          key: Z.value,
          variant: "ghost",
          size: "sm",
          shape: "pill",
          onClick: (se) => a(M)(Z.value)
        }, {
          default: N(() => [
            re(A(Z.label), 1)
          ]),
          _: 2
        }, 1032, ["onClick"]))), 128))
      ])) : m("", !0),
      y("span", jy, A(a(z)), 1)
    ], 16));
  }
}), Gy = vt, Wy = Te, qy = Ze, Yy = Vt, Xy = Xt, Qy = ot, Jy = [
  { label: "Last 7 days", range: "7d" },
  { label: "Last 30 days", range: "30d" },
  { label: "Last 90 days", range: "90d" },
  { label: "This month", range: "this-month" },
  { label: "Last month", range: "last-month" },
  { label: "Custom range", range: "custom" }
], e0 = ["sm", "md", "lg"], t0 = ["default", "presets", "inline", "compact", "with-time"];
function a0(e) {
  const l = e0.includes(e.size) ? e.size : "md", t = t0.includes(e.variant) ? e.variant : "default", i = !!e.disabled, n = t === "with-time" || !!e.enableTime;
  return {
    size: l,
    variant: t,
    disabled: i,
    enableTime: n,
    placeholder: e.placeholder ?? "Select date range",
    format: e.format ?? "MMM d, yyyy",
    compactFormat: e.compactFormat ?? "MM/dd",
    presets: e.presets ?? Jy,
    calendarIcon: Gy,
    clearIcon: Wy,
    chevronDownIcon: qy,
    chevronUpIcon: Yy,
    prevIcon: Xy,
    nextIcon: Qy
  };
}
const Dt = { start: null, end: null };
function n0(e, l) {
  const t = g(() => a0(e)), i = T(null), n = T(null), o = T(!1), r = T(!1), s = T(""), c = T(null), u = T(He(/* @__PURE__ */ new Date())), f = T(e.modelValue ?? { ...Dt }), h = T(null), { placement: b, style: _ } = wt(i, n, o, {
    side: "bottom",
    align: "start",
    gap: 8
  });
  ce(
    () => e.modelValue,
    (p) => {
      f.value = p ?? { ...Dt };
    },
    { deep: !0 }
  );
  const $ = g(() => e.modelValue ?? Dt), k = g(() => !!($.value.start || $.value.end)), w = g(() => t.value.variant === "compact" ? t.value.compactFormat : t.value.variant === "inline" ? "MMM d" : t.value.enableTime ? `${t.value.format} HH:mm` : t.value.format), z = g(() => c.value && t.value.variant === "presets" ? t.value.presets.find((C) => C.range === c.value)?.label ?? "" : Ft($.value, w.value)), B = g(() => {
    if (f.value.start && h.value && !f.value.end) {
      const p = f.value.start, C = h.value;
      return C.getTime() < p.getTime() ? { start: C, end: p } : { start: p, end: C };
    }
    return f.value;
  }), V = g(() => t.value.disabled ? "disabled" : o.value ? "open" : k.value ? "range-selected" : r.value ? "focus" : "default"), H = g(() => ({
    class: [
      "v-date-range-picker",
      `v-date-range-picker--${t.value.size}`,
      `v-date-range-picker--${t.value.variant}`,
      {
        "v-date-range-picker--open": o.value,
        "v-date-range-picker--disabled": t.value.disabled,
        "v-date-range-picker--has-value": k.value
      }
    ],
    "data-test-id": "v-date-range-picker",
    "data-size": t.value.size,
    "data-variant": t.value.variant,
    "data-state": V.value
  })), I = g(() => [u.value, Pt(u.value, 1)]), E = g(() => ao()), W = g(() => He(/* @__PURE__ */ new Date())), x = (p) => {
    s.value = p;
  }, S = async (p) => {
    t.value.disabled || (o.value = p, l("open-change", p), p && (f.value = { ...e.modelValue ?? Dt }));
  }, M = () => S(!o.value), O = (p) => {
    if (sa(p, { min: e.min, max: e.max, disabledDates: e.disabledDates })) {
      x(`${ut(p, w.value)} unavailable`);
      return;
    }
    const C = He(p);
    if (!f.value.start || f.value.start && f.value.end) {
      f.value = { start: C, end: null }, c.value = "custom";
      return;
    }
    const j = f.value.start, ie = C;
    f.value = ie.getTime() < j.getTime() ? { start: ie, end: j } : { start: j, end: ie }, c.value = "custom";
  }, Y = (p) => {
    if (p === "custom") {
      c.value = p;
      return;
    }
    c.value = p, f.value = lo(p), x(Ft(f.value, w.value));
  }, te = () => {
    l("update:modelValue", f.value), l("change", f.value), l("apply", f.value), x(Ft(f.value, w.value)), S(!1);
  }, Q = () => {
    f.value = { ...e.modelValue ?? Dt }, l("cancel"), S(!1);
  }, ne = () => {
    f.value = { ...Dt }, c.value = null, l("update:modelValue", null), l("change", null), x("Date range cleared");
  }, Z = () => {
    u.value = Pt(u.value, -1);
  }, se = () => {
    u.value = Pt(u.value, 1);
  }, me = (p) => {
    const C = B.value;
    return {
      "v-date-range-picker__day--selected": C.start && nt(p, C.start) || C.end && nt(p, C.end),
      "v-date-range-picker__day--in-range": xn(p, C.start, C.end),
      "v-date-range-picker__day--disabled": sa(p, {
        min: e.min,
        max: e.max,
        disabledDates: e.disabledDates
      }),
      "v-date-range-picker__day--today": nt(p, W.value),
      "v-date-range-picker__day--outside": p.getMonth() !== u.value.getMonth() && p.getMonth() !== Pt(u.value, 1).getMonth()
    };
  }, ge = (p) => ({
    "7d": "v-date-range-picker-preset-7d",
    "30d": "v-date-range-picker-preset-30d",
    "90d": "v-date-range-picker-preset-90d",
    "this-month": "v-date-range-picker-preset-this-month",
    "last-month": "v-date-range-picker-preset-last-month",
    custom: "v-date-range-picker-preset-custom"
  })[p] ?? `v-date-range-picker-preset-${p}`, P = (p) => {
    const C = p.target;
    i.value?.contains(C) || n.value?.contains(C) || Q();
  };
  return ce(o, (p) => {
    p ? document.addEventListener("mousedown", P) : document.removeEventListener("mousedown", P);
  }), xe(() => {
    document.removeEventListener("mousedown", P);
  }), {
    config: t,
    triggerRef: i,
    panelRef: n,
    open: o,
    focused: r,
    rootAttrs: H,
    placement: b,
    overlayStyle: _,
    displayValue: z,
    monthPanels: I,
    weekdayLabels: E,
    liveMessage: s,
    hasValue: k,
    activePreset: c,
    hoverDay: h,
    toggle: M,
    selectDay: O,
    applyPreset: Y,
    applyRange: te,
    cancel: Q,
    clearRange: ne,
    prevMonth: Z,
    nextMonth: se,
    dayClasses: me,
    getCalendarDays: no,
    getMonthLabel: to,
    toDateKey: io,
    presetTestId: ge
  };
}
const l0 = {
  key: 0,
  class: "v-date-range-picker__label"
}, i0 = { class: "v-date-range-picker__field" }, o0 = {
  class: "v-date-range-picker__leading-icon",
  "data-test-id": "v-date-range-picker-leading-icon",
  "aria-hidden": "true"
}, s0 = {
  class: "v-date-range-picker__value",
  "data-test-id": "v-date-range-picker-start"
}, r0 = ["data-placement"], d0 = { class: "v-date-range-picker__body" }, u0 = {
  key: 0,
  class: "v-date-range-picker__presets",
  "data-test-id": "v-date-range-picker-presets"
}, c0 = { class: "v-date-range-picker__calendars" }, v0 = { class: "v-date-range-picker__nav" }, f0 = { class: "v-date-range-picker__months" }, g0 = {
  class: "v-date-range-picker__weekdays",
  "aria-hidden": "true"
}, h0 = {
  class: "v-date-range-picker__days",
  role: "grid"
}, m0 = { class: "v-date-range-picker__footer" }, b0 = {
  class: "v-date-range-picker__live",
  "aria-live": "polite"
}, p0 = /* @__PURE__ */ de({
  __name: "VDateRangePicker",
  props: {
    modelValue: { default: null },
    variant: { default: "default" },
    size: { default: "md" },
    disabled: { type: Boolean, default: !1 },
    placeholder: {},
    label: {},
    format: {},
    compactFormat: {},
    enableTime: { type: Boolean },
    presets: {},
    min: {},
    max: {},
    disabledDates: {}
  },
  emits: ["update:modelValue", "change", "open-change", "apply", "cancel"],
  setup(e, { emit: l }) {
    const t = e, i = l, {
      config: n,
      triggerRef: o,
      panelRef: r,
      open: s,
      focused: c,
      rootAttrs: u,
      placement: f,
      overlayStyle: h,
      displayValue: b,
      monthPanels: _,
      weekdayLabels: $,
      liveMessage: k,
      hasValue: w,
      activePreset: z,
      hoverDay: B,
      toggle: V,
      selectDay: H,
      applyPreset: I,
      applyRange: E,
      cancel: W,
      clearRange: x,
      prevMonth: S,
      nextMonth: M,
      dayClasses: O,
      getCalendarDays: Y,
      getMonthLabel: te,
      toDateKey: Q,
      presetTestId: ne
    } = n0(t, i);
    return (Z, se) => (d(), v("div", pe(_e(a(u))), [
      t.label ? (d(), v("label", l0, A(t.label), 1)) : m("", !0),
      y("div", {
        ref_key: "triggerRef",
        ref: o,
        class: "v-date-range-picker__anchor"
      }, [
        y("div", i0, [
          L(a(ae), {
            variant: "ghost",
            size: "md",
            class: "v-date-range-picker__trigger",
            "data-test-id": "v-date-range-picker-input",
            "aria-haspopup": "dialog",
            "aria-expanded": a(s),
            disabled: a(n).disabled,
            onClick: a(V),
            onFocus: se[0] || (se[0] = (me) => c.value = !0),
            onBlur: se[1] || (se[1] = (me) => c.value = !1)
          }, {
            default: N(() => [
              y("span", o0, [
                L(a(K), {
                  icon: a(n).calendarIcon,
                  size: "sm"
                }, null, 8, ["icon"])
              ]),
              y("span", s0, A(a(b) || a(n).placeholder), 1),
              L(a(K), {
                icon: a(s) ? a(n).chevronUpIcon : a(n).chevronDownIcon,
                size: "sm",
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ]),
            _: 1
          }, 8, ["aria-expanded", "disabled", "onClick"]),
          a(w) ? (d(), U(a(ae), {
            key: 0,
            variant: "ghost",
            size: "sm",
            class: "v-date-range-picker__clear",
            "data-test-id": "v-date-range-picker-clear",
            "aria-label": "Clear date range",
            onClick: Ne(a(x), ["stop"])
          }, {
            default: N(() => [
              L(a(K), {
                icon: a(n).clearIcon,
                size: "sm"
              }, null, 8, ["icon"])
            ]),
            _: 1
          }, 8, ["onClick"])) : m("", !0)
        ]),
        (d(), U(tt, { to: "body" }, [
          L(Ie, { name: "v-overlay" }, {
            default: N(() => [
              a(s) ? (d(), v("div", {
                key: 0,
                ref_key: "panelRef",
                ref: r,
                class: "v-date-range-picker__popover",
                "data-placement": a(f),
                "data-test-id": "v-date-range-picker-popover",
                role: "dialog",
                "aria-label": "Choose date range",
                style: be(a(h))
              }, [
                y("div", d0, [
                  a(n).variant === "presets" || a(n).presets.length ? (d(), v("aside", u0, [
                    (d(!0), v(X, null, le(a(n).presets, (me) => (d(), U(a(ae), {
                      key: me.range,
                      variant: "ghost",
                      size: "sm",
                      class: ve(["v-date-range-picker__preset", { "v-date-range-picker__preset--active": a(z) === me.range }]),
                      "data-test-id": a(ne)(me.range),
                      onClick: (ge) => a(I)(me.range)
                    }, {
                      default: N(() => [
                        re(A(me.label), 1)
                      ]),
                      _: 2
                    }, 1032, ["class", "data-test-id", "onClick"]))), 128))
                  ])) : m("", !0),
                  y("div", c0, [
                    y("div", v0, [
                      L(a(ae), {
                        variant: "ghost",
                        size: "sm",
                        class: "v-date-range-picker__nav-btn",
                        "data-test-id": "v-date-range-picker-calendar-prev",
                        "aria-label": "Previous month",
                        onClick: a(S)
                      }, {
                        default: N(() => [
                          L(a(K), {
                            icon: a(n).prevIcon,
                            size: "sm"
                          }, null, 8, ["icon"])
                        ]),
                        _: 1
                      }, 8, ["onClick"]),
                      L(a(ae), {
                        variant: "ghost",
                        size: "sm",
                        class: "v-date-range-picker__nav-btn",
                        "data-test-id": "v-date-range-picker-calendar-next",
                        "aria-label": "Next month",
                        onClick: a(M)
                      }, {
                        default: N(() => [
                          L(a(K), {
                            icon: a(n).nextIcon,
                            size: "sm"
                          }, null, 8, ["icon"])
                        ]),
                        _: 1
                      }, 8, ["onClick"])
                    ]),
                    y("div", f0, [
                      (d(!0), v(X, null, le(a(_), (me, ge) => (d(), v("section", {
                        key: ge,
                        class: "v-date-range-picker__month"
                      }, [
                        y("header", null, A(a(te)(me)), 1),
                        y("div", g0, [
                          (d(!0), v(X, null, le(a($), (P) => (d(), v("span", {
                            key: `${ge}-${P}`
                          }, A(P), 1))), 128))
                        ]),
                        y("div", h0, [
                          (d(!0), v(X, null, le(a(Y)(me.getFullYear(), me.getMonth()), (P) => (d(), U(a(ae), {
                            key: `${ge}-${a(Q)(P)}`,
                            variant: "ghost",
                            size: "sm",
                            class: ve(["v-date-range-picker__day", a(O)(P)]),
                            "data-test-id": `v-date-range-picker-day-${a(Q)(P)}`,
                            "aria-selected": a(O)(P)["v-date-range-picker__day--selected"] || void 0,
                            "aria-disabled": a(O)(P)["v-date-range-picker__day--disabled"] || void 0,
                            onClick: (p) => a(H)(P),
                            onMouseenter: (p) => B.value = P,
                            onMouseleave: se[2] || (se[2] = (p) => B.value = null)
                          }, {
                            default: N(() => [
                              re(A(P.getDate()), 1)
                            ]),
                            _: 2
                          }, 1032, ["class", "data-test-id", "aria-selected", "aria-disabled", "onClick", "onMouseenter"]))), 128))
                        ])
                      ]))), 128))
                    ])
                  ])
                ]),
                y("footer", m0, [
                  L(a(ae), {
                    variant: "ghost",
                    size: "sm",
                    "data-test-id": "v-date-range-picker-cancel",
                    onClick: a(W)
                  }, {
                    default: N(() => [...se[3] || (se[3] = [
                      re("Cancel", -1)
                    ])]),
                    _: 1
                  }, 8, ["onClick"]),
                  L(a(ae), {
                    variant: "primary",
                    size: "sm",
                    "data-test-id": "v-date-range-picker-apply",
                    onClick: a(E)
                  }, {
                    default: N(() => [...se[4] || (se[4] = [
                      re("Apply", -1)
                    ])]),
                    _: 1
                  }, 8, ["onClick"])
                ])
              ], 12, r0)) : m("", !0)
            ]),
            _: 1
          })
        ]))
      ], 512),
      y("span", b0, A(a(k)), 1)
    ], 16));
  }
}), oo = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14V3M8 7L12 3L16 7M4 18V19C4 20.1046 4.89543 21 6 21H18C19.1046 21 20 20.1046 20 19V18"/>'
}, y0 = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12L13 12C14.6569 12 16 13.3431 16 15L16 18C16 19.6569 14.6569 21 13 21L5 21C3.3431 21 2 19.6569 2 18L2 15C2 13.3431 3.3431 12 5 12ZM16 15L20.5528 12.7236C21.2177 12.3912 22 12.8747 22 13.618L22 19.382C22 20.1253 21.2177 20.6088 20.5528 20.2764L16 18M8 5.5C8 6.8807 6.8807 8 5.5 8C4.1193 8 3 6.8807 3 5.5C3 4.1193 4.1193 3 5.5 3C6.8807 3 8 4.1193 8 5.5ZM17 5.5C17 6.8807 15.8807 8 14.5 8C13.1193 8 12 6.8807 12 5.5C12 4.1193 13.1193 3 14.5 3C15.8807 3 17 4.1193 17 5.5Z"/>'
}, _0 = oo, k0 = Te, w0 = Se, $0 = je, C0 = ["sm", "md", "lg"], z0 = ["dropzone", "button", "compact", "image"];
function I0(e) {
  return e.startsWith("image/") ? qt : e.startsWith("video/") ? y0 : en;
}
function so(e) {
  return e < 1024 ? `${e} B` : e < 1024 * 1024 ? `${(e / 1024).toFixed(1)} KB` : `${(e / (1024 * 1024)).toFixed(1)} MB`;
}
function x0(e) {
  const l = C0.includes(e.size) ? e.size : "md", t = z0.includes(e.variant) ? e.variant : "dropzone", i = !!e.disabled, n = e.multiple !== !1, o = e.autoUpload !== !1, r = e.simulateUpload !== !1;
  return {
    size: l,
    variant: t,
    disabled: i,
    multiple: n,
    autoUpload: o,
    simulateUpload: r,
    accept: e.accept ?? "",
    maxSize: e.maxSize,
    helperText: e.helperText ?? "Max 10 MB per file.",
    label: e.label,
    buttonLabel: e.buttonLabel ?? "Choose files",
    dropzoneTitle: e.dropzoneTitle ?? "Drag and drop files here or click to browse",
    dropzoneHint: e.dropzoneHint ?? "Supports images, documents and more.",
    uploadIcon: _0,
    removeIcon: k0,
    successIcon: w0,
    errorIcon: $0
  };
}
let Il = 0;
function xl() {
  return Il += 1, `v-file-upload-${Il}`;
}
function L0(e, l, t) {
  if (t && e.size > t)
    return `File exceeds max size of ${so(t)}`;
  if (!l) return null;
  const i = l.split(",").map((o) => o.trim()).filter(Boolean);
  return i.length ? i.some((o) => o.startsWith(".") ? e.name.toLowerCase().endsWith(o.toLowerCase()) : o.endsWith("/*") ? e.type.startsWith(o.slice(0, -1)) : e.type === o) ? null : "File type not supported" : null;
}
function S0(e, l) {
  const t = g(() => x0(e)), i = Me(), n = g(() => `v-file-upload-input-${i}`), o = g(() => `${n.value}-helper`), r = T(null), s = T(!1), c = T([]), u = g(() => e.modelValue ?? []), f = () => {
    const S = new Map(c.value.map((M) => [M.file, M]));
    c.value = u.value.map((M) => {
      const O = S.get(M);
      return O || {
        id: xl(),
        file: M,
        name: M.name,
        size: M.size,
        progress: 0,
        status: "pending"
      };
    });
  };
  f(), ce(u, f);
  const h = (S) => {
    l("update:modelValue", S), l("change", S);
  }, b = g(() => t.value.disabled ? "disabled" : c.value.some((S) => S.status === "uploading") ? "uploading" : c.value.some((S) => S.status === "error") ? "error" : c.value.length && c.value.every((S) => S.status === "complete") ? "success" : s.value ? "drag-over" : "idle"), _ = g(() => ({
    class: [
      "v-file-upload",
      `v-file-upload--${t.value.variant}`,
      `v-file-upload--${t.value.size}`,
      `v-file-upload--${b.value}`,
      { "v-file-upload--disabled": t.value.disabled }
    ],
    "data-test-id": "file-upload",
    "data-variant": t.value.variant,
    "data-size": t.value.size,
    "data-state": b.value
  })), $ = g(() => t.value.helperText ? o.value : void 0), k = () => {
    t.value.disabled || r.value?.click();
  }, w = (S) => {
    if (!t.value.autoUpload || (S.status = "uploading", l("upload", S), !t.value.simulateUpload)) return;
    const M = window.setInterval(() => {
      S.progress = Math.min(100, S.progress + 18), S.progress >= 100 && (window.clearInterval(M), S.status = "complete");
    }, 120);
  }, z = (S) => {
    if (t.value.disabled) return;
    const M = Array.from(S), O = t.value.multiple ? [...u.value] : [];
    for (const Y of M) {
      const te = L0(Y, t.value.accept, t.value.maxSize);
      if (te) {
        if (l("error", { file: Y, message: te }), !t.value.multiple) {
          const Q = {
            id: xl(),
            file: Y,
            name: Y.name,
            size: Y.size,
            progress: 0,
            status: "error",
            errorMessage: te
          };
          c.value = [Q], h([]);
          return;
        }
        continue;
      }
      t.value.multiple || (O.length = 0), O.push(Y);
    }
    h(O), c.value.forEach((Y) => {
      Y.status === "pending" && w(Y);
    });
  };
  return {
    config: t,
    inputId: n,
    helperId: o,
    inputRef: r,
    items: c,
    rootAttrs: _,
    describedBy: $,
    zoneState: b,
    openPicker: k,
    onInputChange: (S) => {
      const M = S.target;
      M.files?.length && z(M.files), M.value = "";
    },
    onDrop: (S) => {
      S.preventDefault(), s.value = !1, S.dataTransfer?.files?.length && z(S.dataTransfer.files);
    },
    onDragOver: (S) => {
      S.preventDefault(), t.value.disabled || (s.value = !0);
    },
    onDragLeave: (S) => {
      const M = S?.currentTarget, O = S?.relatedTarget;
      M instanceof Node && O instanceof Node && M.contains(O) || (s.value = !1);
    },
    onKeydown: (S) => {
      t.value.disabled || (S.key === "Enter" || S.key === " ") && (S.preventDefault(), k());
    },
    removeItem: (S) => {
      c.value = c.value.filter((O) => O.id !== S.id);
      const M = u.value.filter((O) => O !== S.file);
      h(M), l("remove", S.file);
    },
    resolveIcon: (S) => I0(S),
    formatFileSize: so
  };
}
const A0 = ["for"], M0 = ["id", "accept", "multiple", "disabled", "aria-describedby"], V0 = ["aria-disabled", "aria-describedby"], T0 = {
  class: "v-file-upload__icon",
  "data-test-id": "file-upload-icon",
  "aria-hidden": "true"
}, E0 = {
  class: "v-file-upload__content",
  "data-test-id": "file-upload-content"
}, B0 = { class: "v-file-upload__title" }, D0 = { class: "v-file-upload__hint" }, R0 = ["id"], P0 = {
  key: 3,
  class: "v-file-upload__image-grid",
  "data-test-id": "file-upload-image-preview"
}, O0 = { class: "v-file-upload__item-name" }, N0 = {
  class: "v-file-upload__item-icon",
  "aria-hidden": "true"
}, H0 = { class: "v-file-upload__item-body" }, K0 = {
  class: "v-file-upload__item-name",
  "data-test-id": "file-upload-file-name"
}, F0 = {
  class: "v-file-upload__item-size",
  "data-test-id": "file-upload-file-size"
}, U0 = {
  key: 1,
  class: "v-file-upload__status v-file-upload__status--complete",
  "data-test-id": "file-upload-status-complete"
}, Z0 = {
  key: 2,
  class: "v-file-upload__status v-file-upload__status--error",
  "data-test-id": "file-upload-status-error"
}, g7 = /* @__PURE__ */ de({
  __name: "VFileUpload",
  props: {
    modelValue: { default: () => [] },
    variant: { default: "dropzone" },
    size: { default: "md" },
    accept: {},
    multiple: { type: Boolean, default: !0 },
    disabled: { type: Boolean, default: !1 },
    maxSize: {},
    helperText: {},
    label: {},
    buttonLabel: {},
    dropzoneTitle: {},
    dropzoneHint: {},
    autoUpload: { type: Boolean, default: !0 },
    simulateUpload: { type: Boolean, default: !0 }
  },
  emits: ["update:modelValue", "change", "upload", "error", "remove"],
  setup(e, { emit: l }) {
    const t = e, i = l, {
      config: n,
      inputId: o,
      helperId: r,
      inputRef: s,
      items: c,
      rootAttrs: u,
      describedBy: f,
      openPicker: h,
      onInputChange: b,
      onDrop: _,
      onDragOver: $,
      onDragLeave: k,
      onKeydown: w,
      removeItem: z,
      resolveIcon: B,
      formatFileSize: V
    } = S0(t, i);
    return (H, I) => (d(), v("div", pe(_e(a(u))), [
      a(n).label ? (d(), v("label", {
        key: 0,
        class: "v-file-upload__label",
        for: a(o)
      }, A(a(n).label), 9, A0)) : m("", !0),
      y("input", {
        id: a(o),
        ref_key: "inputRef",
        ref: s,
        class: "v-file-upload__native-input",
        type: "file",
        "data-test-id": "file-upload-input",
        accept: a(n).accept || void 0,
        multiple: a(n).multiple || void 0,
        disabled: a(n).disabled || void 0,
        "aria-describedby": a(f),
        tabindex: "-1",
        onChange: I[0] || (I[0] = //@ts-ignore
        (...E) => a(b) && a(b)(...E))
      }, null, 40, M0),
      a(n).variant === "dropzone" ? (d(), v("div", {
        key: 1,
        class: "v-file-upload__dropzone",
        "data-test-id": "file-upload-dropzone",
        role: "button",
        tabindex: "0",
        "aria-disabled": a(n).disabled || void 0,
        "aria-describedby": a(f),
        onClick: I[1] || (I[1] = //@ts-ignore
        (...E) => a(h) && a(h)(...E)),
        onKeydown: I[2] || (I[2] = //@ts-ignore
        (...E) => a(w) && a(w)(...E)),
        onDragover: I[3] || (I[3] = //@ts-ignore
        (...E) => a($) && a($)(...E)),
        onDragleave: I[4] || (I[4] = //@ts-ignore
        (...E) => a(k) && a(k)(...E)),
        onDrop: I[5] || (I[5] = //@ts-ignore
        (...E) => a(_) && a(_)(...E))
      }, [
        y("span", T0, [
          F(H.$slots, "icon", {}, () => [
            L(a(K), {
              icon: a(n).uploadIcon,
              size: "lg"
            }, null, 8, ["icon"])
          ])
        ]),
        y("div", E0, [
          F(H.$slots, "default", {}, () => [
            y("p", B0, A(a(n).dropzoneTitle), 1),
            y("p", D0, A(a(n).dropzoneHint), 1)
          ])
        ]),
        a(n).helperText ? (d(), v("p", {
          key: 0,
          id: a(r),
          class: "v-file-upload__helper",
          "data-test-id": "file-upload-helper-text"
        }, A(a(n).helperText), 9, R0)) : m("", !0)
      ], 40, V0)) : a(n).variant === "button" ? (d(), U(a(ae), {
        key: 2,
        "data-test-id": "file-upload-button-trigger",
        size: a(n).size,
        variant: "primary",
        disabled: a(n).disabled,
        onClick: a(h)
      }, {
        icon: N(() => [
          L(a(K), {
            icon: a(n).uploadIcon,
            size: "sm"
          }, null, 8, ["icon"])
        ]),
        default: N(() => [
          re(" " + A(a(n).buttonLabel), 1)
        ]),
        _: 1
      }, 8, ["size", "disabled", "onClick"])) : a(n).variant === "image" ? (d(), v("div", P0, [
        (d(!0), v(X, null, le(a(c), (E) => (d(), U(a(ae), {
          key: E.id,
          class: "v-file-upload__image-tile",
          variant: "ghost",
          size: "sm",
          "aria-label": `Remove ${E.name}`,
          onClick: (W) => a(z)(E)
        }, {
          default: N(() => [
            y("span", O0, A(E.name), 1)
          ]),
          _: 2
        }, 1032, ["aria-label", "onClick"]))), 128)),
        L(a(ae), {
          variant: "icon",
          size: "sm",
          class: "v-file-upload__image-add",
          "data-test-id": "file-upload-dropzone",
          disabled: a(n).disabled,
          onClick: a(h)
        }, {
          default: N(() => [
            L(a(K), {
              icon: a(n).uploadIcon,
              size: "md"
            }, null, 8, ["icon"])
          ]),
          _: 1
        }, 8, ["disabled", "onClick"])
      ])) : m("", !0),
      a(c).length && a(n).variant !== "image" ? (d(), U(Mt, {
        key: 4,
        tag: "ul",
        name: "v-file-upload__row",
        class: ve(["v-file-upload__list", { "v-file-upload__list--compact": a(n).variant === "compact" }]),
        "data-test-id": a(n).variant === "compact" ? "file-upload-compact-list" : void 0
      }, {
        default: N(() => [
          (d(!0), v(X, null, le(a(c), (E) => (d(), v("li", {
            key: E.id,
            class: "v-file-upload__item",
            "data-test-id": "file-upload-file-item"
          }, [
            y("span", N0, [
              L(a(K), {
                icon: a(B)(E.file.type),
                size: "sm"
              }, null, 8, ["icon"])
            ]),
            y("div", H0, [
              y("span", K0, A(E.name), 1),
              y("span", F0, A(a(V)(E.size)), 1),
              E.status === "uploading" ? (d(), U(a(an), {
                key: 0,
                class: "v-file-upload__progress",
                size: "sm",
                value: E.progress,
                label: !1,
                "data-test-id": "file-upload-progress-bar"
              }, null, 8, ["value"])) : E.status === "complete" ? (d(), v("p", U0, [
                L(a(K), {
                  icon: a(n).successIcon,
                  size: "sm"
                }, null, 8, ["icon"]),
                I[6] || (I[6] = re(" Upload complete ", -1))
              ])) : E.status === "error" ? (d(), v("p", Z0, [
                L(a(K), {
                  icon: a(n).errorIcon,
                  size: "sm"
                }, null, 8, ["icon"]),
                re(" Failed to upload / " + A(E.errorMessage ?? "File type not supported"), 1)
              ])) : m("", !0)
            ]),
            L(a(ae), {
              variant: "icon",
              size: "sm",
              class: "v-file-upload__remove",
              "data-test-id": "file-upload-remove-button",
              "aria-label": `Remove ${E.name}`,
              onClick: (W) => a(z)(E)
            }, {
              default: N(() => [
                L(a(K), {
                  icon: a(n).removeIcon,
                  size: "sm"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["aria-label", "onClick"])
          ]))), 128))
        ]),
        _: 1
      }, 8, ["class", "data-test-id"])) : m("", !0)
    ], 16));
  }
}), j0 = je, G0 = ["sm", "md", "lg"];
function W0(e) {
  const l = G0.includes(e.size) ? e.size : "md", t = !!e.disabled, i = !!e.readonly, n = !!e.errorMessage, o = !!e.autoResize, r = typeof e.counter == "number" && e.counter > 0 ? e.counter : void 0;
  let s = "default";
  return n ? s = "error" : e.helperText ? s = "helper" : r ? s = "counter" : o && (s = "auto-resize"), {
    size: l,
    disabled: t,
    readonly: i,
    hasError: n,
    autoResize: o,
    counter: r,
    variant: s,
    errorIcon: j0,
    rows: e.rows ?? (l === "sm" ? 3 : l === "lg" ? 5 : 4),
    resize: e.resize ?? "vertical"
  };
}
function q0(e, l) {
  const t = g(() => W0(e)), i = T(null), n = T(!1), o = Me(), r = g(() => e.id ?? `v-textarea-${o}`), s = g(() => `${r.value}-helper`), c = g(() => `${r.value}-error`), u = g(() => `${r.value}-counter`), f = g(() => (e.modelValue ?? "").length), h = g(() => t.value.counter ? f.value > t.value.counter : !1), b = g(() => {
    const x = [];
    return e.helperText && !t.value.hasError && x.push(s.value), t.value.hasError && x.push(c.value), t.value.counter && x.push(u.value), x.length ? x.join(" ") : void 0;
  }), _ = g(() => t.value.disabled ? "disabled" : t.value.readonly ? "readonly" : t.value.hasError || h.value ? "invalid" : e.modelValue && e.modelValue.length > 0 ? "filled" : n.value ? "focus" : "default"), $ = g(() => t.value.counter ? `${f.value} / ${t.value.counter}` : ""), k = g(() => ({
    class: [
      "v-textarea",
      `v-textarea--${t.value.size}`,
      `v-textarea--${t.value.variant}`,
      {
        "v-textarea--disabled": t.value.disabled,
        "v-textarea--readonly": t.value.readonly,
        "v-textarea--error": t.value.hasError || h.value,
        "v-textarea--focused": n.value,
        "v-textarea--auto-resize": t.value.autoResize,
        "v-textarea--has-counter": !!t.value.counter
      }
    ],
    "data-test-id": "v-textarea",
    "data-variant": t.value.variant,
    "data-size": t.value.size,
    "data-state": _.value
  })), w = g(() => ({
    class: "v-textarea__control"
  })), z = g(() => ({
    id: r.value,
    class: "v-textarea__input",
    "data-test-id": "v-textarea-input",
    name: e.name,
    value: e.modelValue ?? "",
    placeholder: e.placeholder,
    disabled: t.value.disabled || void 0,
    readonly: t.value.readonly || void 0,
    required: e.required || void 0,
    rows: t.value.rows,
    spellcheck: e.spellcheck,
    "aria-invalid": t.value.hasError || h.value ? !0 : void 0,
    "aria-describedby": b.value,
    "aria-required": e.required || void 0,
    style: { resize: t.value.autoResize ? "none" : t.value.resize }
  })), B = 260;
  let V;
  const H = () => {
    if (!t.value.autoResize || !i.value) return;
    const x = i.value, S = x.style.height;
    x.style.transition = "none", x.style.height = "auto";
    const M = `${x.scrollHeight}px`;
    x.style.height = S, x.style.transition = "", M !== S && (x.style.overflowY = "hidden", x.style.height = M, window.clearTimeout(V), V = window.setTimeout(() => {
      x.style.overflowY = "";
    }, B));
  }, I = (x) => {
    const S = x.target;
    l("update:modelValue", S.value), Ce(H);
  }, E = (x) => {
    n.value = !0, l("focus", x);
  }, W = (x) => {
    n.value = !1, l("blur", x);
  };
  return ce(
    () => e.modelValue,
    () => {
      Ce(H);
    }
  ), De(() => {
    H();
  }), {
    config: t,
    textareaRef: i,
    rootAttrs: k,
    controlAttrs: w,
    textareaAttrs: z,
    inputId: r,
    helperId: s,
    errorId: c,
    counterId: u,
    counterText: $,
    isOverLimit: h,
    onInput: I,
    onFocus: E,
    onBlur: W
  };
}
const Y0 = ["for"], X0 = {
  key: 0,
  class: "v-textarea__required",
  "aria-hidden": "true"
}, Q0 = { class: "v-textarea__control-shell" }, J0 = {
  key: 1,
  class: "v-textarea__footer"
}, e_ = ["id"], t_ = ["id"], a_ = ["id"], h7 = /* @__PURE__ */ de({
  __name: "VTextarea",
  props: {
    modelValue: { default: "" },
    label: {},
    helperText: {},
    errorMessage: {},
    placeholder: {},
    disabled: { type: Boolean, default: !1 },
    readonly: { type: Boolean, default: !1 },
    required: { type: Boolean, default: !1 },
    size: { default: "md" },
    counter: {},
    autoResize: { type: Boolean, default: !1 },
    rows: { default: void 0 },
    name: {},
    id: {},
    spellcheck: { type: Boolean },
    resize: { default: "vertical" }
  },
  emits: ["update:modelValue", "focus", "blur"],
  setup(e, { emit: l }) {
    const t = e, i = l, {
      config: n,
      textareaRef: o,
      rootAttrs: r,
      controlAttrs: s,
      textareaAttrs: c,
      inputId: u,
      helperId: f,
      errorId: h,
      counterId: b,
      counterText: _,
      isOverLimit: $,
      onInput: k,
      onFocus: w,
      onBlur: z
    } = q0(t, i);
    return (B, V) => (d(), v("div", pe(_e(a(r))), [
      t.label ? (d(), v("label", {
        key: 0,
        class: "v-textarea__label",
        for: a(u),
        "data-test-id": "v-textarea-label"
      }, [
        re(A(t.label) + " ", 1),
        t.required ? (d(), v("span", X0, "*")) : m("", !0)
      ], 8, Y0)) : m("", !0),
      y("div", Q0, [
        y("div", pe(_e(a(s))), [
          y("textarea", oe({
            ref_key: "textareaRef",
            ref: o
          }, a(c), {
            onInput: V[0] || (V[0] = //@ts-ignore
            (...H) => a(k) && a(k)(...H)),
            onFocus: V[1] || (V[1] = //@ts-ignore
            (...H) => a(w) && a(w)(...H)),
            onBlur: V[2] || (V[2] = //@ts-ignore
            (...H) => a(z) && a(z)(...H))
          }), null, 16)
        ], 16)
      ]),
      t.helperText || a(n).counter || a(n).hasError ? (d(), v("div", J0, [
        t.helperText && !a(n).hasError ? (d(), v("p", {
          key: 0,
          id: a(f),
          class: "v-textarea__helper",
          "data-test-id": "v-textarea-helper"
        }, A(t.helperText), 9, e_)) : m("", !0),
        a(n).hasError ? (d(), v("p", {
          key: 1,
          id: a(h),
          class: "v-textarea__error",
          "data-test-id": "v-textarea-error",
          role: "alert",
          "aria-live": "assertive"
        }, [
          L(a(K), {
            icon: a(n).errorIcon,
            size: "sm",
            class: "v-textarea__error-icon"
          }, null, 8, ["icon"]),
          y("span", null, A(t.errorMessage), 1)
        ], 8, t_)) : m("", !0),
        a(n).counter ? (d(), v("p", {
          key: 2,
          id: a(b),
          class: ve(["v-textarea__counter", { "v-textarea__counter--over": a($) }]),
          "data-test-id": "v-textarea-counter",
          "aria-live": "polite"
        }, A(a(_)), 11, a_)) : m("", !0)
      ])) : m("", !0)
    ], 16));
  }
}), n_ = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 11.8771L11.5875 5.17385C11.8153 4.94205 12.1847 4.94205 12.4125 5.17385L19 11.8771M12 19V5.94129"/>'
}, l_ = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.6716 6.8536L8.0126 14.5125C7.3292 15.1959 7.3292 16.304 8.0126 16.9874C8.696 17.6708 9.8041 17.6708 10.4875 16.9874L18.5 8.9749C19.8668 7.608 19.8668 5.392 18.5 4.0251C17.1332 2.6583 14.9171 2.6583 13.5503 4.0251L5.5377 12.0377C3.4875 14.0879 3.4874 17.4119 5.5377 19.4623C7.5881 21.5126 10.9121 21.5125 12.9623 19.4623L20 12.4246"/>'
}, ro = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5C9 3.343146 10.343146 2 12 2L12 2C13.656854 2 15 3.343146 15 5L15 11C15 12.656854 13.656854 14 12 14L12 14C10.343146 14 9 12.656854 9 11ZM19 11C19 14.865993 15.865993 18 12 18C8.134007 18 5 14.865993 5 11M12 18V22M8 22H16"/>'
}, i_ = n_, o_ = va, s_ = l_, r_ = ro;
function d_(e) {
  return {
    modelValue: e.modelValue ?? "",
    busy: !!e.busy,
    placeholder: e.placeholder ?? "Ask anything…",
    motion: e.motion ?? Re,
    disabled: !!e.disabled,
    loading: !!e.loading,
    sendLabel: e.sendLabel ?? "Send prompt",
    stopLabel: e.stopLabel ?? "Stop generation",
    attachLabel: e.attachLabel ?? "Attach file",
    sendIcon: i_,
    stopIcon: o_,
    attachIcon: s_
  };
}
function u_() {
  return typeof window > "u" ? !1 : !!(window.SpeechRecognition || window.webkitSpeechRecognition);
}
function c_() {
  if (typeof window > "u") return null;
  const e = window.SpeechRecognition ?? window.webkitSpeechRecognition;
  return e ? new e() : null;
}
function v_(e) {
  const l = T(!1);
  let t = null;
  const i = () => t || (t = c_(), t ? (t.continuous = !0, t.interimResults = !0, t.lang = e.lang ?? "pt-BR", t.onresult = (r) => {
    for (let s = r.resultIndex; s < r.results.length; s += 1) {
      const c = r.results[s], u = c[0]?.transcript?.trim();
      u && e.onResult(u, c.isFinal);
    }
  }, t.onerror = (r) => {
    e.onError?.(r.error || "speech-recognition-failed"), o();
  }, t.onend = () => {
    l.value = !1;
  }, t) : null), n = () => {
    const r = i();
    if (!r)
      return e.onError?.("not-supported"), !1;
    if (l.value) return !0;
    try {
      return r.start(), l.value = !0, !0;
    } catch {
      return e.onError?.("start-failed"), l.value = !1, !1;
    }
  }, o = () => {
    if (!(!t || !l.value)) {
      try {
        t.stop();
      } catch {
        t.abort();
      }
      l.value = !1;
    }
  };
  return xe(() => {
    if (t && l.value)
      try {
        t.abort();
      } catch {
      }
    t = null, l.value = !1;
  }), {
    listening: l,
    isSupported: u_(),
    start: n,
    stop: o
  };
}
function f_(e, l, t, i) {
  const n = T(0), o = T(null);
  let r = null, s = "";
  const c = (I) => {
    const E = I.trim();
    if (!E) return;
    const W = l.value, x = W.length > 0 && !/\s$/.test(W);
    i("update:modelValue", `${W}${x ? " " : ""}${E}`);
  }, u = v_({
    lang: e.dictationLang,
    onResult: (I, E) => {
      if (E) {
        c(I), s = l.value;
        return;
      }
      const W = s, x = W.length > 0 && !/\s$/.test(W);
      i("update:modelValue", `${W}${x ? " " : ""}${I}`);
    },
    onError: (I) => {
      o.value = I, i("dictation-error", I), V();
    }
  }), f = g(() => u.listening.value), h = g(() => e.dictation !== !1), b = g(() => h.value && f.value && t.value), _ = g(() => u.isSupported), $ = g(() => ({
    type: "button",
    class: [
      "v-prompt-bar__voice",
      {
        "v-prompt-bar__voice--recording": f.value,
        "v-prompt-bar__voice--expanded": b.value,
        "v-prompt-bar__voice--unsupported": !_.value
      }
    ],
    "data-test-id": "v-prompt-bar-voice",
    "aria-label": e.dictationLabel ?? (_.value ? "Dictation" : "Dictation unavailable"),
    "aria-pressed": f.value,
    disabled: e.disabled || !_.value || void 0,
    title: o.value ?? void 0
  })), k = r_, w = [0, 1, 2, 3, 4], z = () => {
    r && clearInterval(r), r = null;
  }, B = () => {
    f.value || e.disabled || !_.value || (o.value = null, s = l.value, u.start() && (n.value = 0, z(), r = setInterval(() => {
      n.value += 0.1;
    }, 100), i("dictation-start")));
  }, V = () => {
    !f.value && !r || (u.stop(), z(), s = l.value, i("dictation-stop"));
  }, H = () => {
    f.value ? V() : B();
  };
  return xe(() => {
    V();
  }), {
    showVoice: h,
    voiceExpanded: b,
    voiceAttrs: $,
    micIcon: k,
    bars: w,
    elapsed: n,
    recording: f,
    isSupported: _,
    dictationError: o,
    toggle: H
  };
}
const Ll = 144;
function g_(e, l) {
  const t = g(() => d_(e)), i = T(null), n = g(() => e.modelValue ?? ""), o = Wt(), r = g(() => Ga(t.value.motion, o.value)), s = g(() => t.value.motion === "expressive" && !r.value), c = g(() => !t.value.disabled && !t.value.busy && !t.value.loading && t.value.modelValue.trim().length > 0), u = g(() => ({
    class: [
      "v-prompt-bar",
      {
        "v-prompt-bar--busy": t.value.busy,
        "v-prompt-bar--disabled": t.value.disabled,
        "v-prompt-bar--expressive": s.value
      }
    ],
    "data-test-id": "v-prompt-bar",
    "data-state": t.value.busy ? "busy" : t.value.disabled ? "disabled" : "idle"
  })), f = g(() => ({
    class: "v-prompt-bar__input",
    "data-test-id": "v-prompt-bar-input",
    value: t.value.modelValue,
    placeholder: t.value.placeholder,
    rows: 1,
    disabled: t.value.disabled,
    "aria-label": e.ariaLabel ?? t.value.placeholder,
    "aria-busy": t.value.busy || t.value.loading || void 0
  })), h = g(() => ({
    type: "button",
    class: "v-prompt-bar__attach",
    "data-test-id": "v-prompt-bar-attach",
    "aria-label": t.value.attachLabel,
    disabled: t.value.disabled || void 0
  })), b = g(() => ({
    type: "button",
    class: [
      "v-prompt-bar__action",
      {
        "v-prompt-bar__action--busy": t.value.busy,
        "v-prompt-bar__action--ready": c.value
      }
    ],
    "data-test-id": t.value.busy ? "v-prompt-bar-stop" : "v-prompt-bar-send",
    "aria-label": t.value.busy ? t.value.stopLabel : t.value.sendLabel,
    loading: t.value.loading && !t.value.busy,
    disabled: t.value.disabled || !t.value.busy && !c.value || void 0
  })), _ = () => {
    const E = i.value;
    if (!E || E.clientWidth === 0 && typeof ResizeObserver < "u") return;
    const W = Number.parseFloat(getComputedStyle(E).minHeight) || 32;
    E.style.height = `${W}px`;
    const x = E.scrollHeight, S = Math.min(Math.max(x, W), Ll);
    E.style.height = `${S}px`, E.style.overflowY = x > Ll ? "auto" : "hidden";
  }, $ = (E) => {
    l("update:modelValue", E.target.value), Ce(_);
  }, k = (E) => {
    if (!(E.key !== "Enter" || E.shiftKey) && !(E.isComposing || E.keyCode === 229)) {
      if (E.preventDefault(), t.value.busy) {
        z();
        return;
      }
      w();
    }
  }, w = () => {
    c.value && l("send");
  }, z = () => {
    t.value.busy && l("stop");
  }, B = () => {
    t.value.busy ? z() : w();
  }, V = f_(e, n, s, l), H = g(() => V.elapsed.value.toFixed(1));
  ce(n, () => {
    Ce(_);
  });
  let I = null;
  return De(() => {
    const E = i.value;
    E && (typeof ResizeObserver < "u" && (I = new ResizeObserver(() => {
      _();
    }), I.observe(E)), requestAnimationFrame(() => {
      _();
    }));
  }), rt(() => {
    I?.disconnect(), I = null;
  }), {
    config: t,
    textareaRef: i,
    rootAttrs: u,
    textareaAttrs: f,
    attachAttrs: h,
    actionAttrs: b,
    canSend: c,
    isExpressive: s,
    showVoice: V.showVoice,
    voiceExpanded: V.voiceExpanded,
    voiceAttrs: V.voiceAttrs,
    micIcon: V.micIcon,
    voiceBars: V.bars,
    voiceElapsed: H,
    onVoiceToggle: V.toggle,
    onInput: $,
    onKeydown: k,
    onActionClick: B
  };
}
const h_ = { class: "v-prompt-bar__actions" }, m_ = {
  key: 1,
  class: "v-prompt-bar__voice-eq",
  "aria-hidden": "true"
}, b_ = {
  key: 2,
  class: "v-prompt-bar__voice-time"
}, p_ = {
  class: "v-prompt-bar__action-icon v-prompt-bar__action-icon--send",
  "aria-hidden": "true"
}, y_ = {
  class: "v-prompt-bar__action-icon v-prompt-bar__action-icon--stop",
  "aria-hidden": "true"
}, m7 = /* @__PURE__ */ de({
  __name: "VPromptBar",
  props: {
    modelValue: { default: "" },
    busy: { type: Boolean, default: !1 },
    placeholder: { default: "Ask anything…" },
    motion: { default: Re },
    disabled: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    sendLabel: {},
    stopLabel: {},
    attachLabel: {},
    ariaLabel: {},
    dictation: { type: Boolean, default: !0 },
    dictationLabel: {},
    dictationLang: {}
  },
  emits: ["update:modelValue", "send", "stop", "dictation-start", "dictation-stop", "dictation-error"],
  setup(e, { emit: l }) {
    const t = e, i = l, {
      config: n,
      textareaRef: o,
      rootAttrs: r,
      textareaAttrs: s,
      attachAttrs: c,
      actionAttrs: u,
      showVoice: f,
      voiceExpanded: h,
      voiceAttrs: b,
      micIcon: _,
      voiceBars: $,
      voiceElapsed: k,
      onVoiceToggle: w,
      onInput: z,
      onKeydown: B,
      onActionClick: V
    } = g_(t, i);
    return (H, I) => (d(), v("div", pe(_e(a(r))), [
      F(H.$slots, "attachment", {}, () => [
        L(ae, oe(a(c), { variant: "ghost" }), {
          default: N(() => [
            L(a(K), {
              icon: a(n).attachIcon,
              size: "sm"
            }, null, 8, ["icon"])
          ]),
          _: 1
        }, 16)
      ]),
      y("textarea", oe({
        ref_key: "textareaRef",
        ref: o
      }, a(s), {
        onInput: I[0] || (I[0] = //@ts-ignore
        (...E) => a(z) && a(z)(...E)),
        onKeydown: I[1] || (I[1] = //@ts-ignore
        (...E) => a(B) && a(B)(...E))
      }), null, 16),
      y("div", h_, [
        a(f) ? (d(), U(ae, oe({ key: 0 }, a(b), {
          variant: "ghost",
          onClick: a(w)
        }), {
          default: N(() => [
            a(h) ? (d(), v("span", m_, [
              (d(!0), v(X, null, le(a($), (E) => (d(), v("span", {
                key: E,
                class: "v-prompt-bar__voice-bar",
                style: be({ animationDelay: `calc(var(--v-motion-fast) * ${E})` })
              }, null, 4))), 128))
            ])) : (d(), U(a(K), {
              key: 0,
              icon: a(_),
              size: "sm"
            }, null, 8, ["icon"])),
            a(h) ? (d(), v("span", b_, A(a(k)) + "s ", 1)) : m("", !0)
          ]),
          _: 1
        }, 16, ["onClick"])) : m("", !0),
        L(ae, oe(a(u), {
          variant: "primary",
          onClick: a(V)
        }), {
          default: N(() => [
            y("span", p_, [
              L(a(K), {
                icon: a(n).sendIcon,
                size: "sm"
              }, null, 8, ["icon"])
            ]),
            y("span", y_, [
              L(a(K), {
                icon: a(n).stopIcon,
                size: "sm"
              }, null, 8, ["icon"])
            ])
          ]),
          _: 1
        }, 16, ["onClick"])
      ])
    ], 16));
  }
}), __ = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.035 18.035C16.3283 19.2786 14.2337 20 12 20C7.206 20 3.0523 16.6771 2 12C2.562 9.5021 4.0086 7.3904 5.965 5.965M9.8779 4.2211C10.565 4.076 11.2752 4 12 4C16.794 4 20.9477 7.3229 22 12C21.7487 13.1169 21.3206 14.1566 20.7491 15.0922M14.1213 14.1213C13.5785 14.6642 12.8285 15 12 15C10.3431 15 9 13.6569 9 12C9 11.1716 9.3358 10.4216 9.8787 9.8787M2 2L22 22"/>'
}, k_ = Ya, w_ = __, $_ = je, C_ = Se, z_ = ["sm", "md", "lg"], I_ = [
  { id: "length", label: "At least 8 characters", test: (e) => e.length >= 8 },
  { id: "number", label: "Include a number", test: (e) => /\d/.test(e) },
  { id: "special", label: "Include a special character", test: (e) => /[^A-Za-z0-9]/.test(e) },
  { id: "uppercase", label: "Include an uppercase letter", test: (e) => /[A-Z]/.test(e) }
];
function x_(e) {
  if (!e) return "weak";
  let l = 0;
  return e.length >= 8 && (l += 1), /\d/.test(e) && (l += 1), /[^A-Za-z0-9]/.test(e) && (l += 1), /[A-Z]/.test(e) && (l += 1), l <= 1 ? "weak" : l <= 3 ? "medium" : "strong";
}
function L_(e) {
  return e === "weak" ? "Weak password" : e === "medium" ? "Good" : "Great password!";
}
function S_(e) {
  return e === "weak" ? 1 : e === "medium" ? 2 : 3;
}
function A_(e) {
  const l = z_.includes(e.size) ? e.size : "md", t = !!e.disabled, i = !!e.readonly, n = !!e.errorMessage, o = !!e.showStrength, r = !!e.requirements, s = x_(e.modelValue ?? "");
  let c = "show-hide";
  return n ? c = "error" : r ? c = "requirements" : o && (c = "strength"), {
    size: l,
    disabled: t,
    readonly: i,
    hasError: n,
    showStrength: o,
    showRequirements: r,
    strength: s,
    strengthLabel: L_(s),
    strengthSegments: S_(s),
    requirements: I_,
    variant: c,
    showIcon: k_,
    hideIcon: w_,
    errorIcon: $_,
    checkIcon: C_
  };
}
function M_(e, l) {
  const t = g(() => A_(e)), i = T(null), n = T(!1), o = T(!1), r = Me(), s = g(() => e.id ?? `v-password-input-${r}`), c = g(() => `${s.value}-helper`), u = g(() => `${s.value}-error`), f = g(() => `${s.value}-requirements`), h = g(() => `${s.value}-meter`), b = g(() => !!(e.modelValue && e.modelValue.length > 0)), _ = g(() => o.value ? "text" : "password"), $ = g(() => {
    const O = [];
    return e.helperText && !t.value.hasError && O.push(c.value), t.value.hasError && O.push(u.value), t.value.showRequirements && O.push(f.value), t.value.showStrength && O.push(h.value), O.length ? O.join(" ") : void 0;
  }), k = g(() => t.value.disabled ? "disabled" : t.value.hasError ? "invalid" : o.value ? "revealed" : n.value ? "focus" : "default"), w = g(() => o.value ? e.maskLabel ?? "Hide password" : e.revealLabel ?? "Show password"), z = g(() => ({
    class: [
      "v-password-input",
      `v-password-input--${t.value.size}`,
      `v-password-input--${t.value.variant}`,
      {
        "v-password-input--disabled": t.value.disabled,
        "v-password-input--readonly": t.value.readonly,
        "v-password-input--error": t.value.hasError,
        "v-password-input--focused": n.value,
        "v-password-input--revealed": o.value,
        "v-password-input--has-value": b.value
      }
    ],
    "data-test-id": "v-password-input",
    "data-variant": t.value.variant,
    "data-size": t.value.size,
    "data-state": k.value
  })), B = g(() => ({
    class: "v-password-input__control"
  })), V = g(() => ({
    id: s.value,
    class: "v-password-input__input",
    "data-test-id": "v-password-input-field",
    type: _.value,
    name: e.name,
    value: e.modelValue ?? "",
    placeholder: e.placeholder,
    disabled: t.value.disabled || void 0,
    readonly: t.value.readonly || void 0,
    required: e.required || void 0,
    autocomplete: e.autocomplete ?? "current-password",
    "aria-invalid": t.value.hasError ? !0 : void 0,
    "aria-describedby": $.value,
    "aria-required": e.required || void 0
  })), H = g(() => ({
    type: "button",
    class: "v-password-input__toggle",
    "data-test-id": o.value ? "v-password-input-toggle-hide" : "v-password-input-toggle-show",
    "aria-label": w.value,
    "aria-pressed": o.value,
    disabled: t.value.disabled || void 0
  })), I = (O) => {
    const Y = O.target;
    l("update:modelValue", Y.value);
  }, E = (O) => {
    n.value = !0, l("focus", O);
  }, W = (O) => {
    n.value = !1, l("blur", O);
  }, x = () => {
    t.value.disabled || (o.value = !o.value, l("toggle-visibility", o.value), i.value?.focus());
  }, S = (O) => {
    (O.key === "Enter" || O.key === " ") && (O.preventDefault(), x());
  }, M = g(
    () => t.value.requirements.map((O) => ({
      ...O,
      met: O.test(e.modelValue ?? "")
    }))
  );
  return {
    config: t,
    inputRef: i,
    rootAttrs: z,
    controlAttrs: B,
    inputAttrs: V,
    toggleAttrs: H,
    inputId: s,
    helperId: c,
    errorId: u,
    requirementsId: f,
    meterId: h,
    revealed: o,
    hasValue: b,
    requirementResults: M,
    onInput: I,
    onFocus: E,
    onBlur: W,
    toggleVisibility: x,
    onToggleKeydown: S
  };
}
const V_ = ["for"], T_ = {
  key: 0,
  class: "v-password-input__required",
  "aria-hidden": "true"
}, E_ = { class: "v-password-input__control-shell" }, B_ = {
  class: "v-password-input__trailing",
  "data-test-id": "v-password-input-trailing"
}, D_ = ["id", "data-strength"], R_ = {
  class: "v-password-input__meter-track",
  "aria-hidden": "true"
}, P_ = ["data-strength"], O_ = {
  class: "v-password-input__meter-label",
  "data-test-id": "v-password-input-meter-label"
}, N_ = ["id"], H_ = ["data-test-id"], K_ = ["id"], F_ = ["id"], b7 = /* @__PURE__ */ de({
  __name: "VPasswordInput",
  props: {
    modelValue: { default: "" },
    label: {},
    helperText: {},
    errorMessage: {},
    placeholder: {},
    disabled: { type: Boolean, default: !1 },
    readonly: { type: Boolean, default: !1 },
    required: { type: Boolean, default: !1 },
    size: { default: "md" },
    showStrength: { type: Boolean, default: !1 },
    requirements: { type: Boolean, default: !1 },
    name: {},
    id: {},
    autocomplete: {},
    revealLabel: {},
    maskLabel: {}
  },
  emits: ["update:modelValue", "focus", "blur", "toggle-visibility"],
  setup(e, { emit: l }) {
    const t = e, i = l, {
      config: n,
      inputRef: o,
      rootAttrs: r,
      controlAttrs: s,
      inputAttrs: c,
      toggleAttrs: u,
      helperId: f,
      errorId: h,
      requirementsId: b,
      meterId: _,
      revealed: $,
      hasValue: k,
      requirementResults: w,
      onInput: z,
      onFocus: B,
      onBlur: V,
      toggleVisibility: H,
      onToggleKeydown: I
    } = M_(t, i);
    return (E, W) => (d(), v("div", pe(_e(a(r))), [
      t.label ? (d(), v("label", {
        key: 0,
        class: "v-password-input__label",
        for: a(c).id,
        "data-test-id": "v-password-input-label"
      }, [
        re(A(t.label) + " ", 1),
        t.required ? (d(), v("span", T_, "*")) : m("", !0)
      ], 8, V_)) : m("", !0),
      y("div", E_, [
        y("div", pe(_e(a(s))), [
          y("input", oe({
            ref_key: "inputRef",
            ref: o
          }, a(c), {
            onInput: W[0] || (W[0] = //@ts-ignore
            (...x) => a(z) && a(z)(...x)),
            onFocus: W[1] || (W[1] = //@ts-ignore
            (...x) => a(B) && a(B)(...x)),
            onBlur: W[2] || (W[2] = //@ts-ignore
            (...x) => a(V) && a(V)(...x))
          }), null, 16),
          y("div", B_, [
            L(a(ae), oe(a(u), {
              variant: "ghost",
              size: "sm",
              "data-test-id": "v-password-input-toggle",
              onClick: a(H),
              onKeydown: a(I)
            }), {
              default: N(() => [
                L(a(K), {
                  icon: a($) ? a(n).hideIcon : a(n).showIcon,
                  size: "sm"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 16, ["onClick", "onKeydown"])
          ])
        ], 16)
      ]),
      a(n).showStrength && a(k) ? (d(), v("div", {
        key: 1,
        id: a(_),
        class: "v-password-input__meter",
        "data-test-id": "v-password-input-meter",
        "data-strength": a(n).strength,
        role: "status",
        "aria-live": "polite"
      }, [
        y("div", R_, [
          (d(), v(X, null, le(3, (x) => y("span", {
            key: x,
            class: ve(["v-password-input__meter-segment", { "v-password-input__meter-segment--active": x <= a(n).strengthSegments }]),
            "data-strength": a(n).strength
          }, null, 10, P_)), 64))
        ]),
        y("span", O_, A(a(n).strengthLabel), 1)
      ], 8, D_)) : m("", !0),
      a(n).showRequirements ? (d(), v("ul", {
        key: 2,
        id: a(b),
        class: "v-password-input__requirements",
        "data-test-id": "v-password-input-requirements"
      }, [
        (d(!0), v(X, null, le(a(w), (x) => (d(), v("li", {
          key: x.id,
          class: ve(["v-password-input__requirement", { "v-password-input__requirement--met": x.met }]),
          "data-test-id": `v-password-input-requirement-${x.id}`
        }, [
          L(a(K), {
            icon: a(n).checkIcon,
            size: "sm",
            class: ve(["v-password-input__requirement-icon", { "v-password-input__requirement-icon--met": x.met }])
          }, null, 8, ["icon", "class"]),
          y("span", null, A(x.label), 1)
        ], 10, H_))), 128))
      ], 8, N_)) : m("", !0),
      t.helperText && !a(n).hasError ? (d(), v("p", {
        key: 3,
        id: a(f),
        class: "v-password-input__helper",
        "data-test-id": "v-password-input-helper"
      }, A(t.helperText), 9, K_)) : m("", !0),
      a(n).hasError ? (d(), v("p", {
        key: 4,
        id: a(h),
        class: "v-password-input__error",
        "data-test-id": "v-password-input-error",
        role: "alert",
        "aria-live": "assertive"
      }, [
        L(a(K), {
          icon: a(n).errorIcon,
          size: "sm",
          class: "v-password-input__error-icon"
        }, null, 8, ["icon"]),
        y("span", null, A(t.errorMessage), 1)
      ], 8, F_)) : m("", !0)
    ], 16));
  }
}), U_ = Vt, Z_ = Ze, j_ = je, G_ = ["sm", "md", "lg"];
function fn(e, l, t) {
  let i = e;
  return typeof l == "number" && (i = Math.max(l, i)), typeof t == "number" && (i = Math.min(t, i)), i;
}
function Sl(e) {
  const l = e.trim();
  if (!l || l === "-" || l === ".") return null;
  const t = Number(l);
  return Number.isFinite(t) ? t : null;
}
function W_(e) {
  const l = G_.includes(e.size) ? e.size : "md", t = !!e.disabled, i = !!e.readonly, n = !!e.errorMessage, o = typeof e.step == "number" && e.step > 0 ? e.step : 1, r = typeof e.min == "number" ? e.min : void 0, s = typeof e.max == "number" ? e.max : void 0, c = n ? "error" : e.prefix ? "currency" : e.suffix ? "percentage" : typeof r == "number" || typeof s == "number" ? "min-max" : "default";
  return {
    size: l,
    disabled: t,
    readonly: i,
    hasError: n,
    step: o,
    min: r,
    max: s,
    variant: c,
    incrementIcon: U_,
    decrementIcon: Z_,
    errorIcon: j_
  };
}
function q_(e, l, t) {
  const i = T(!1), n = g(() => e.motion === "none" ? !1 : e.interaction === "scrub" ? !0 : e.motion === "expressive" && e.interaction !== "default");
  let o = 0, r = 0;
  return {
    isScrub: n,
    scrubbing: i,
    onScrubPointerDown: (f) => {
      if (!n.value || f.button !== 0 || f.target?.closest?.(".v-number-input__stepper")) return;
      const h = f.currentTarget.closest(".v-number-input__control");
      h && (o = f.clientX, r = l.value ?? e.min ?? 0, i.value = !0, h.setPointerCapture(f.pointerId));
    },
    onScrubPointerMove: (f) => {
      if (!i.value) return;
      const h = f.clientX - o, b = e.step ?? 1;
      let _ = r + Math.round(h / 4) * b;
      typeof e.min == "number" && typeof e.max == "number" && (_ = ni(_, e.min, e.max)), t(_);
    },
    onScrubPointerUp: (f) => {
      if (!i.value) return;
      i.value = !1;
      const h = f.currentTarget;
      h.hasPointerCapture(f.pointerId) && h.releasePointerCapture(f.pointerId);
      const b = l.value;
      b != null && (typeof e.min == "number" && b < e.min && t(e.min), typeof e.max == "number" && b > e.max && t(e.max));
    }
  };
}
function Y_(e, l) {
  const t = g(() => W_(e)), i = T(null), n = T(!1), o = T(null), r = T(""), s = Me(), c = g(() => e.id ?? `v-number-input-${s}`), u = g(() => `${c.value}-helper`), f = g(() => `${c.value}-error`), h = g(() => `${c.value}-prefix`), b = g(() => `${c.value}-suffix`);
  let _ = null, $ = null;
  const k = 400, w = 80, z = () => {
    if (e.modelValue === null || e.modelValue === void 0 || Number.isNaN(e.modelValue)) {
      r.value = "";
      return;
    }
    r.value = String(e.modelValue);
  };
  z(), ce(
    () => e.modelValue,
    () => {
      n.value || z();
    }
  );
  const B = g(() => {
    const p = [];
    return e.helperText && !t.value.hasError && p.push(u.value), e.prefix && p.push(h.value), e.suffix && p.push(b.value), t.value.hasError && p.push(f.value), p.length ? p.join(" ") : void 0;
  }), V = g(() => t.value.disabled || t.value.readonly ? !1 : typeof t.value.max != "number" ? !0 : (e.modelValue ?? t.value.min ?? 0) + t.value.step <= t.value.max), H = g(() => t.value.disabled || t.value.readonly ? !1 : typeof t.value.min != "number" ? !0 : (e.modelValue ?? t.value.min ?? 0) - t.value.step >= t.value.min), I = g(() => t.value.disabled ? "disabled" : t.value.hasError ? "invalid" : o.value ? "pressed-stepper" : n.value ? "focus" : "default"), E = q_(
    e,
    Lo(() => e.modelValue),
    (p) => {
      l("update:modelValue", p), p !== null && (r.value = String(p));
    }
  ), W = g(() => ({
    class: [
      "v-number-input",
      `v-number-input--${t.value.size}`,
      `v-number-input--${t.value.variant}`,
      {
        "v-number-input--disabled": t.value.disabled,
        "v-number-input--readonly": t.value.readonly,
        "v-number-input--error": t.value.hasError,
        "v-number-input--focused": n.value,
        "v-number-input--has-prefix": !!e.prefix,
        "v-number-input--has-suffix": !!e.suffix,
        "v-number-input--scrub": E.isScrub.value,
        "v-number-input--scrubbing": E.scrubbing.value
      }
    ],
    "data-test-id": "v-number-input",
    "data-variant": t.value.variant,
    "data-size": t.value.size,
    "data-state": I.value
  })), x = g(() => ({
    class: "v-number-input__control"
  })), S = g(() => ({
    id: c.value,
    class: "v-number-input__input",
    "data-test-id": "v-number-input-field",
    type: "text",
    inputmode: "decimal",
    role: "spinbutton",
    name: e.name,
    value: r.value,
    placeholder: e.placeholder,
    disabled: t.value.disabled || void 0,
    readonly: t.value.readonly || void 0,
    required: e.required || void 0,
    min: t.value.min,
    max: t.value.max,
    step: t.value.step,
    "aria-valuemin": t.value.min,
    "aria-valuemax": t.value.max,
    "aria-valuenow": e.modelValue ?? void 0,
    "aria-invalid": t.value.hasError ? !0 : void 0,
    "aria-describedby": B.value,
    "aria-required": e.required || void 0
  })), M = (p) => {
    const C = Sl(p);
    if (C === null) {
      l("update:modelValue", null), r.value = "";
      return;
    }
    const j = fn(C, t.value.min, t.value.max);
    l("update:modelValue", j), r.value = String(j);
  }, O = (p) => {
    const C = p.target;
    r.value = C.value;
    const j = Sl(C.value);
    j !== null ? l("update:modelValue", fn(j, t.value.min, t.value.max)) : C.value.trim() || l("update:modelValue", null);
  }, Y = (p) => {
    n.value = !0, l("focus", p);
  }, te = (p) => {
    n.value = !1, M(r.value), l("blur", p);
  }, Q = (p) => {
    if (t.value.disabled || t.value.readonly) return;
    const C = e.modelValue ?? t.value.min ?? 0, j = fn(C + p * t.value.step, t.value.min, t.value.max);
    l("update:modelValue", j), r.value = String(j), l(p === 1 ? "increment" : "decrement"), i.value?.focus();
  }, ne = () => {
    o.value = null, $ && (clearTimeout($), $ = null), _ && (clearInterval(_), _ = null);
  }, Z = (p) => {
    ne(), o.value = p === 1 ? "increment" : "decrement", Q(p), $ = setTimeout(() => {
      $ = null, _ = setInterval(() => Q(p), w);
    }, k);
  }, se = (p) => {
    p === 1 && !V.value || p === -1 && !H.value || Z(p);
  }, me = () => {
    ne();
  }, ge = (p, C) => {
    C.detail === 0 && (p === 1 && !V.value || p === -1 && !H.value || Q(p));
  }, P = (p) => {
    p.key === "ArrowUp" ? (p.preventDefault(), V.value && Q(1)) : p.key === "ArrowDown" && (p.preventDefault(), H.value && Q(-1));
  };
  return xe(() => {
    ne();
  }), {
    config: t,
    inputRef: i,
    rootAttrs: W,
    controlAttrs: x,
    inputAttrs: S,
    inputId: c,
    helperId: u,
    errorId: f,
    prefixId: h,
    suffixId: b,
    canIncrement: V,
    canDecrement: H,
    onInput: O,
    onFocus: Y,
    onBlur: te,
    onInputKeydown: P,
    onStepPointerDown: se,
    onStepPointerUp: me,
    onStepClick: ge,
    scrub: E
  };
}
const X_ = ["for"], Q_ = {
  key: 0,
  class: "v-number-input__scrub-hint",
  "aria-hidden": "true"
}, J_ = {
  key: 1,
  class: "v-number-input__required",
  "aria-hidden": "true"
}, ek = { class: "v-number-input__control-shell" }, tk = ["id"], ak = ["id"], nk = {
  class: "v-number-input__stepper",
  "data-test-id": "v-number-input-stepper"
}, lk = ["id"], ik = ["id"], p7 = /* @__PURE__ */ de({
  __name: "VNumberInput",
  props: {
    modelValue: { default: null },
    label: {},
    helperText: {},
    errorMessage: {},
    placeholder: {},
    disabled: { type: Boolean, default: !1 },
    readonly: { type: Boolean, default: !1 },
    required: { type: Boolean, default: !1 },
    size: { default: "md" },
    min: {},
    max: {},
    step: { default: 1 },
    prefix: {},
    suffix: {},
    name: {},
    id: {},
    motion: { default: Re },
    interaction: { default: "scrub" }
  },
  emits: ["update:modelValue", "focus", "blur", "increment", "decrement"],
  setup(e, { emit: l }) {
    const t = e, i = l, {
      config: n,
      inputRef: o,
      rootAttrs: r,
      controlAttrs: s,
      inputAttrs: c,
      helperId: u,
      errorId: f,
      prefixId: h,
      suffixId: b,
      canIncrement: _,
      canDecrement: $,
      scrub: k,
      onInput: w,
      onFocus: z,
      onBlur: B,
      onInputKeydown: V,
      onStepPointerDown: H,
      onStepPointerUp: I,
      onStepClick: E
    } = Y_(t, i);
    return (W, x) => (d(), v("div", pe(_e(a(r))), [
      t.label ? (d(), v("label", {
        key: 0,
        class: "v-number-input__label",
        for: a(c).id,
        "data-test-id": "v-number-input-label"
      }, [
        re(A(t.label) + " ", 1),
        a(k).isScrub ? (d(), v("span", Q_, "↔ arraste")) : m("", !0),
        t.required ? (d(), v("span", J_, "*")) : m("", !0)
      ], 8, X_)) : m("", !0),
      y("div", ek, [
        y("div", oe(a(s), {
          onPointerdown: x[8] || (x[8] = //@ts-ignore
          (...S) => a(k).onScrubPointerDown && a(k).onScrubPointerDown(...S)),
          onPointermove: x[9] || (x[9] = //@ts-ignore
          (...S) => a(k).onScrubPointerMove && a(k).onScrubPointerMove(...S)),
          onPointerup: x[10] || (x[10] = //@ts-ignore
          (...S) => a(k).onScrubPointerUp && a(k).onScrubPointerUp(...S)),
          onPointercancel: x[11] || (x[11] = //@ts-ignore
          (...S) => a(k).onScrubPointerUp && a(k).onScrubPointerUp(...S))
        }), [
          t.prefix ? (d(), v("span", {
            key: 0,
            id: a(h),
            class: "v-number-input__prefix",
            "data-test-id": "v-number-input-prefix",
            "aria-hidden": "true"
          }, A(t.prefix), 9, tk)) : m("", !0),
          y("input", oe({
            ref_key: "inputRef",
            ref: o
          }, a(c), {
            onInput: x[0] || (x[0] = //@ts-ignore
            (...S) => a(w) && a(w)(...S)),
            onFocus: x[1] || (x[1] = //@ts-ignore
            (...S) => a(z) && a(z)(...S)),
            onBlur: x[2] || (x[2] = //@ts-ignore
            (...S) => a(B) && a(B)(...S)),
            onKeydown: x[3] || (x[3] = //@ts-ignore
            (...S) => a(V) && a(V)(...S))
          }), null, 16),
          t.suffix ? (d(), v("span", {
            key: 1,
            id: a(b),
            class: "v-number-input__suffix",
            "data-test-id": "v-number-input-suffix",
            "aria-hidden": "true"
          }, A(t.suffix), 9, ak)) : m("", !0),
          y("div", nk, [
            L(a(ae), {
              type: "button",
              variant: "ghost",
              size: t.size === "lg" ? "md" : "sm",
              class: "v-number-input__stepper-btn v-number-input__stepper-btn--increment",
              "data-test-id": "v-number-input-increment",
              disabled: !a(_),
              "aria-label": "Increment value",
              onPointerdown: x[4] || (x[4] = (S) => a(H)(1)),
              onClick: x[5] || (x[5] = (S) => a(E)(1, S)),
              onPointerup: a(I),
              onPointerleave: a(I),
              onPointercancel: a(I)
            }, {
              default: N(() => [
                L(a(K), {
                  icon: a(n).incrementIcon,
                  size: "sm"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["size", "disabled", "onPointerup", "onPointerleave", "onPointercancel"]),
            L(a(ae), {
              type: "button",
              variant: "ghost",
              size: t.size === "lg" ? "md" : "sm",
              class: "v-number-input__stepper-btn v-number-input__stepper-btn--decrement",
              "data-test-id": "v-number-input-decrement",
              disabled: !a($),
              "aria-label": "Decrement value",
              onPointerdown: x[6] || (x[6] = (S) => a(H)(-1)),
              onClick: x[7] || (x[7] = (S) => a(E)(-1, S)),
              onPointerup: a(I),
              onPointerleave: a(I),
              onPointercancel: a(I)
            }, {
              default: N(() => [
                L(a(K), {
                  icon: a(n).decrementIcon,
                  size: "sm"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["size", "disabled", "onPointerup", "onPointerleave", "onPointercancel"])
          ])
        ], 16)
      ]),
      t.helperText && !a(n).hasError ? (d(), v("p", {
        key: 1,
        id: a(u),
        class: "v-number-input__helper",
        "data-test-id": "v-number-input-helper"
      }, A(t.helperText), 9, lk)) : m("", !0),
      a(n).hasError ? (d(), v("p", {
        key: 2,
        id: a(f),
        class: "v-number-input__error",
        "data-test-id": "v-number-input-error",
        role: "alert",
        "aria-live": "assertive"
      }, [
        L(a(K), {
          icon: a(n).errorIcon,
          size: "sm",
          class: "v-number-input__error-icon"
        }, null, 8, ["icon"]),
        y("span", null, A(t.errorMessage), 1)
      ], 8, ik)) : m("", !0)
    ], 16));
  }
}), Un = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12H19"/>'
}, ok = Se, sk = Un, rk = je, dk = Xe, uk = ["sm", "md", "lg"];
function ck(e) {
  const l = uk.includes(e.size) ? e.size : "md", t = !!e.disabled, i = !!e.errorMessage, n = !!e.modelValue, o = !!(e.indeterminate && !n);
  return {
    size: l,
    disabled: t,
    hasError: i,
    checked: n,
    indeterminate: o,
    checkIcon: ok,
    indeterminateIcon: sk,
    errorIcon: rk,
    helperIcon: dk
  };
}
function vk(e, l) {
  const t = Ue(), i = g(() => ck(e)), n = T(null), o = Me(), r = g(() => e.id ?? `v-checkbox-${o}`), s = g(() => `${r.value}-helper`), c = g(() => `${r.value}-error`), u = g(() => `${r.value}-description`), f = g(() => !!(e.label || t.label || t.default)), h = g(
    () => i.value.indeterminate ? i.value.indeterminateIcon : i.value.checkIcon
  ), b = g(() => i.value.disabled ? "disabled" : i.value.indeterminate ? "indeterminate" : i.value.checked ? "checked" : "unchecked"), _ = g(() => {
    const E = [];
    return e.description && E.push(u.value), e.helperText && !i.value.hasError && E.push(s.value), i.value.hasError && E.push(c.value), E.length ? E.join(" ") : void 0;
  }), $ = g(() => i.value.indeterminate ? "mixed" : i.value.checked ? "true" : "false"), k = g(() => e.motion === "expressive"), w = g(() => e.strikeThrough === !1 || e.strikeThrough === "none" ? "none" : e.strikeThrough === !0 || e.strikeThrough === void 0 ? "left" : e.strikeThrough), z = g(() => ({
    class: [
      "v-checkbox",
      `v-checkbox--${i.value.size}`,
      {
        "v-checkbox--checked": i.value.checked,
        "v-checkbox--indeterminate": i.value.indeterminate,
        "v-checkbox--disabled": i.value.disabled,
        "v-checkbox--error": i.value.hasError,
        "v-checkbox--has-description": !!e.description,
        "v-checkbox--expressive": k.value,
        [`v-checkbox--strike-${w.value}`]: k.value && w.value !== "none"
      }
    ],
    "data-test-id": "v-checkbox",
    "data-size": i.value.size,
    "data-state": b.value
  })), B = g(() => ({
    id: r.value,
    class: "v-checkbox__input",
    "data-test-id": "v-checkbox-input",
    type: "checkbox",
    name: e.name,
    value: e.value,
    checked: i.value.checked,
    disabled: i.value.disabled || void 0,
    required: e.required || void 0,
    "aria-checked": $.value,
    "aria-invalid": i.value.hasError ? !0 : void 0,
    "aria-describedby": _.value,
    "aria-disabled": i.value.disabled || void 0
  })), V = () => {
    n.value && (n.value.indeterminate = i.value.indeterminate);
  };
  ce(() => [i.value.indeterminate, i.value.checked], V, { flush: "post" });
  const H = (E) => {
    if (i.value.disabled) return;
    const W = E.target;
    l("update:modelValue", W.checked), l("change", W.checked), V();
  }, I = (E) => {
    E.stopPropagation();
  };
  return {
    config: i,
    inputRef: n,
    rootAttrs: z,
    inputAttrs: B,
    inputId: r,
    helperId: s,
    errorId: c,
    descriptionId: u,
    hasLabel: f,
    activeIcon: h,
    isExpressive: k,
    strikeThroughMode: w,
    doneOpacity: g(() => e.doneOpacity ?? 0.62),
    onChange: H,
    onLinkClick: I,
    syncIndeterminate: V
  };
}
const fk = 0.2;
function gk(e, l) {
  const t = T(e.value ? 1 : 0), i = Wt();
  let n = null, o = 0;
  const r = T("left"), s = g(
    () => Vo(t.value, l.doneOpacity.value, l.strikeLag.value)
  ), c = g(() => ({
    transform: `scale(${s.value.boxScale})`
  })), u = g(() => ({
    transform: `scale(${s.value.fillScale})`
  })), f = g(() => ({
    strokeDashoffset: `${s.value.tickOffset}`
  })), h = g(() => ({
    opacity: String(s.value.wordOpacity)
  })), b = g(() => ({
    transform: `scaleX(${s.value.ruleScale})`
  })), _ = ($) => {
    if (n && cancelAnimationFrame(n), !ra || i.value || !l.expressive.value) {
      t.value = $, o = 0;
      return;
    }
    const k = 200 / fk, w = Math.max(0.7, Mo(l.bounce.value)), z = 2 * Math.sqrt(k) * w, B = () => {
      const V = ai(t.value, $, o, k, z);
      if (t.value = V.value, o = V.velocity, Math.abs(V.value - $) < 2e-3 && Math.abs(o) < 0.02) {
        t.value = $, o = 0, n = null;
        return;
      }
      n = requestAnimationFrame(B);
    };
    n = requestAnimationFrame(B);
  };
  return ce(e, ($) => _($ ? 1 : 0), { immediate: !0 }), xe(() => {
    n && cancelAnimationFrame(n);
  }), { readings: s, boxStyle: c, fillStyle: u, tickStyle: f, labelStyle: h, ruleStyle: b, strikeMode: r };
}
const hk = {
  key: 1,
  class: "v-checkbox__tick",
  "aria-hidden": "true"
}, mk = {
  viewBox: "0 0 24 24",
  class: "v-checkbox__tick-svg"
}, bk = {
  key: 2,
  class: "v-checkbox__icon",
  "data-test-id": "v-checkbox-icon"
}, pk = {
  key: 0,
  class: "v-checkbox__content"
}, yk = ["href"], _k = ["id"], kk = ["id"], wk = ["id"], Al = /* @__PURE__ */ de({
  inheritAttrs: !1,
  __name: "VCheckbox",
  props: {
    modelValue: { type: Boolean, default: !1 },
    indeterminate: { type: Boolean, default: !1 },
    motion: { default: Re },
    strikeThrough: { type: [Boolean, String] },
    doneOpacity: { default: 0.62 },
    label: {},
    description: {},
    helperText: {},
    errorMessage: {},
    disabled: { type: Boolean, default: !1 },
    size: { default: "md" },
    name: {},
    id: {},
    value: { type: [String, Number, Boolean] },
    required: { type: Boolean, default: !1 },
    linkHref: {},
    linkLabel: {}
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: l }) {
    const t = e, i = l, {
      config: n,
      inputRef: o,
      rootAttrs: r,
      inputAttrs: s,
      helperId: c,
      errorId: u,
      descriptionId: f,
      hasLabel: h,
      activeIcon: b,
      isExpressive: _,
      strikeThroughMode: $,
      doneOpacity: k,
      onChange: w,
      onLinkClick: z,
      syncIndeterminate: B
    } = vk(t, i), V = g(() => n.value.checked), H = gk(V, {
      expressive: _,
      doneOpacity: k,
      strikeLag: g(() => 0.12),
      bounce: g(() => 0.2)
    }), { boxStyle: I, fillStyle: E, tickStyle: W, labelStyle: x, ruleStyle: S } = H;
    De(B);
    const M = ti(), O = ["aria-label", "aria-labelledby", "ariaLabel", "ariaLabelledby"], Y = g(() => Object.fromEntries(Object.entries(M).filter(([Q]) => !O.includes(Q)))), te = g(() => ({
      "aria-label": M["aria-label"] ?? M.ariaLabel,
      "aria-labelledby": M["aria-labelledby"] ?? M.ariaLabelledby
    }));
    return (Q, ne) => (d(), v("div", oe({ class: "v-checkbox-field" }, Y.value), [
      y("label", pe(_e(a(r))), [
        y("input", oe({
          ref_key: "inputRef",
          ref: o
        }, { ...a(s), ...te.value }, {
          onChange: ne[0] || (ne[0] = //@ts-ignore
          (...Z) => a(w) && a(w)(...Z))
        }), null, 16),
        y("span", {
          class: "v-checkbox__box",
          "data-test-id": "v-checkbox-box",
          "aria-hidden": "true",
          style: be(a(_) ? a(I) : void 0)
        }, [
          a(_) ? (d(), v("span", {
            key: 0,
            class: "v-checkbox__fill",
            style: be(a(E))
          }, null, 4)) : m("", !0),
          a(_) && (a(n).checked || a(n).indeterminate) ? (d(), v("span", hk, [
            (d(), v("svg", mk, [
              y("path", {
                class: "v-checkbox__tick-path",
                style: be(a(W)),
                pathLength: "1",
                d: "M5 12.5 L10 17.5 L19 7.5",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2.5",
                "stroke-linecap": "round",
                "stroke-linejoin": "round"
              }, null, 4)
            ]))
          ])) : a(n).checked || a(n).indeterminate ? (d(), v("span", bk, [
            L(a(K), {
              icon: a(b),
              size: "sm"
            }, null, 8, ["icon"])
          ])) : m("", !0)
        ], 4),
        a(h) ? (d(), v("span", pk, [
          y("span", {
            class: "v-checkbox__label",
            "data-test-id": "v-checkbox-label",
            style: be(a(_) && a(n).checked ? a(x) : void 0)
          }, [
            F(Q.$slots, "label", {}, () => [
              t.linkHref && t.linkLabel ? (d(), v(X, { key: 0 }, [
                re(A(t.label) + " ", 1),
                y("a", {
                  href: t.linkHref,
                  class: "v-checkbox__link",
                  "data-test-id": "v-checkbox-terms-link",
                  onClick: ne[1] || (ne[1] = //@ts-ignore
                  (...Z) => a(z) && a(z)(...Z))
                }, A(t.linkLabel), 9, yk)
              ], 64)) : (d(), v(X, { key: 1 }, [
                re(A(t.label), 1)
              ], 64))
            ]),
            a(_) && a($) !== "none" && a(n).checked ? (d(), v("span", {
              key: 0,
              class: "v-checkbox__rule",
              style: be(a(S)),
              "aria-hidden": "true"
            }, null, 4)) : m("", !0)
          ], 4),
          t.description ? (d(), v("span", {
            key: 0,
            id: a(f),
            class: "v-checkbox__description",
            "data-test-id": "v-checkbox-description"
          }, A(t.description), 9, _k)) : m("", !0)
        ])) : m("", !0)
      ], 16),
      t.helperText && !a(n).hasError ? (d(), v("p", {
        key: 0,
        id: a(c),
        class: "v-checkbox__helper",
        "data-test-id": "v-checkbox-helper"
      }, [
        L(a(K), {
          icon: a(n).helperIcon,
          size: "sm",
          class: "v-checkbox__helper-icon"
        }, null, 8, ["icon"]),
        y("span", null, A(t.helperText), 1)
      ], 8, kk)) : m("", !0),
      a(n).hasError ? (d(), v("p", {
        key: 1,
        id: a(u),
        class: "v-checkbox__error",
        "data-test-id": "v-checkbox-error",
        role: "alert",
        "aria-live": "assertive"
      }, [
        L(a(K), {
          icon: a(n).errorIcon,
          size: "sm",
          class: "v-checkbox__error-icon"
        }, null, 8, ["icon"]),
        y("span", null, A(t.errorMessage), 1)
      ], 8, wk)) : m("", !0)
    ], 16));
  }
}), $k = Se, Ck = je, zk = ["sm", "md", "lg"];
function Ik(e) {
  const l = zk.includes(e.size) ? e.size : "md", t = e.length ?? 6, i = !!e.disabled, n = !!e.masked, o = !!e.autoSubmit, r = !!e.errorMessage, s = !!e.success && !r, c = e.resendCooldown ?? 0, u = c > 0 || !!e.resendLabel, f = e.helperText, h = e.resendLabel ?? "Resend code", b = e.separatorIndex;
  let _ = "default";
  return n ? _ = "masked" : o ? _ = "auto-submit" : u && (_ = "resend"), {
    size: l,
    length: t,
    disabled: i,
    masked: n,
    autoSubmit: o,
    hasError: r,
    hasSuccess: s,
    resendCooldown: c,
    hasResend: u,
    helperText: f,
    resendLabel: h,
    separatorIndex: b,
    variant: _,
    successIcon: $k,
    errorIcon: Ck
  };
}
function xa(e, l) {
  return e.replace(/\D/g, "").slice(0, l);
}
function xk(e) {
  const l = Math.floor(e / 60), t = e % 60;
  return `${String(l).padStart(2, "0")}:${String(t).padStart(2, "0")}`;
}
function Lk(e, l) {
  const t = g(() => Ik(e)), i = Me(), n = g(() => e.id ?? `v-otp-input-${i}`), o = g(() => `${n.value}-hidden`), r = g(() => `${n.value}-helper`), s = g(() => `${n.value}-error`), c = T(null), u = T(!1), f = T(!1), h = T(t.value.resendCooldown);
  let b = null;
  const _ = g(() => xa(e.modelValue ?? "", t.value.length)), $ = g(() => Math.min(_.value.length, t.value.length - 1)), k = g(() => t.value.disabled ? "disabled" : t.value.hasError ? "error" : t.value.hasSuccess ? "success" : _.value.length ? _.value.length === t.value.length ? "filled" : u.value ? "active" : "filled" : u.value ? "active" : "empty"), w = g(() => {
    const Q = [];
    return e.helperText && Q.push(r.value), t.value.hasError && Q.push(s.value), Q.length ? Q.join(" ") : void 0;
  }), z = g(() => {
    const Q = _.value.split("");
    for (; Q.length < t.value.length; ) Q.push("");
    return Q;
  }), B = (Q) => Q ? t.value.masked ? "•" : Q : "", V = (Q, ne = !1) => {
    const Z = xa(Q, t.value.length);
    l("update:modelValue", Z), (ne || Z.length === t.value.length) && l("complete", Z);
  }, H = () => c.value?.focus(), I = (Q) => {
    const ne = Q.target.value;
    V(ne, t.value.autoSubmit && xa(ne, t.value.length).length === t.value.length);
  }, E = (Q) => {
    if (!t.value.disabled) {
      if (Q.key === "ArrowLeft") {
        Q.preventDefault();
        return;
      }
      Q.key === "ArrowRight" && Q.preventDefault();
    }
  }, W = (Q) => {
    const ne = Q.clipboardData?.getData("text") ?? "";
    if (!ne) return;
    Q.preventDefault();
    const Z = xa(ne, t.value.length);
    V(Z, t.value.autoSubmit && Z.length === t.value.length);
  }, x = () => H(), S = () => {
    f.value = !0, window.setTimeout(() => {
      f.value = !1;
    }, 280);
  };
  ce(() => e.errorMessage, (Q) => {
    Q && S();
  });
  const M = () => {
    h.value = t.value.resendCooldown, h.value && (b && clearInterval(b), b = setInterval(() => {
      h.value = Math.max(0, h.value - 1), h.value === 0 && b && (clearInterval(b), b = null);
    }, 1e3));
  }, O = () => {
    h.value > 0 || t.value.disabled || (l("resend"), M());
  };
  De(() => {
    t.value.resendCooldown && M();
  }), xe(() => {
    b && clearInterval(b);
  });
  const Y = g(() => ({
    id: n.value,
    class: [
      "v-otp-input",
      `v-otp-input--${t.value.size}`,
      {
        "v-otp-input--disabled": t.value.disabled,
        "v-otp-input--error": t.value.hasError,
        "v-otp-input--success": t.value.hasSuccess,
        "v-otp-input--shaking": f.value,
        "v-otp-input--expressive": e.motion === "expressive"
      }
    ],
    "data-test-id": "v-otp-input",
    "data-length": String(t.value.length),
    "data-variant": t.value.variant,
    "data-state": k.value
  })), te = g(() => ({
    id: o.value,
    class: "v-otp-input__hidden",
    "data-test-id": "v-otp-hidden-input",
    value: _.value,
    inputmode: "numeric",
    autocomplete: "one-time-code",
    maxlength: t.value.length,
    disabled: t.value.disabled || void 0,
    "aria-label": e.ariaLabel ?? "Verification code",
    "aria-invalid": t.value.hasError ? "true" : void 0,
    "aria-describedby": w.value
  }));
  return {
    config: t,
    hiddenRef: c,
    rootAttrs: Y,
    hiddenAttrs: te,
    slotChars: z,
    activeIndex: $,
    helperId: r,
    errorId: s,
    countdown: h,
    shaking: f,
    displayChar: B,
    formatCountdown: xk,
    onHiddenInput: I,
    onHiddenKeydown: E,
    onHiddenPaste: W,
    onSlotClick: x,
    onResend: O,
    onFocus: (Q) => {
      u.value = !0, l("focus", Q);
    },
    onBlur: (Q) => {
      u.value = !1, l("blur", Q);
    }
  };
}
function Sk(e, l, t) {
  const i = Array.from({ length: e }, () => {
    const o = T(0), r = Va(o, { stiffness: 300, damping: 30 });
    return { target: o, spring: r };
  });
  return ce(
    () => l(),
    (o) => {
      i.forEach((r, s) => {
        const c = s < o ? 1 : 0;
        r.target.value = t() ? c : 0;
      });
    },
    { immediate: !0 }
  ), { slotStyle: (o) => g(() => t() ? {
    transform: `scale(${0.96 + i[o].spring.value.value * 0.04})`
  } : void 0) };
}
const Ak = {
  key: 0,
  class: "v-otp-input__separator",
  "aria-hidden": "true"
}, Mk = ["data-test-id", "data-filled", "data-active", "data-state"], Vk = ["id"], Tk = ["id"], Ek = {
  key: 2,
  class: "v-otp-input__success",
  "data-test-id": "v-otp-success",
  role: "status",
  "aria-live": "polite"
}, Bk = {
  key: 3,
  class: "v-otp-input__resend-wrap"
}, Dk = {
  key: 0,
  class: "v-otp-input__countdown",
  "data-test-id": "v-otp-resend-countdown"
}, y7 = /* @__PURE__ */ de({
  __name: "VOtpInput",
  props: {
    modelValue: { default: "" },
    length: { default: 6 },
    masked: { type: Boolean, default: !1 },
    autoSubmit: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    errorMessage: {},
    success: { type: Boolean, default: !1 },
    size: { default: "md" },
    separatorIndex: {},
    helperText: {},
    resendLabel: { default: "Resend code" },
    resendCooldown: { default: 0 },
    ariaLabel: { default: "Verification code" },
    id: {},
    motion: { default: Re }
  },
  emits: ["update:modelValue", "complete", "resend", "focus", "blur"],
  setup(e, { emit: l }) {
    const t = e, i = l, {
      config: n,
      hiddenRef: o,
      rootAttrs: r,
      hiddenAttrs: s,
      slotChars: c,
      activeIndex: u,
      helperId: f,
      errorId: h,
      countdown: b,
      displayChar: _,
      formatCountdown: $,
      onHiddenInput: k,
      onHiddenKeydown: w,
      onHiddenPaste: z,
      onSlotClick: B,
      onResend: V,
      onFocus: H,
      onBlur: I
    } = Lk(t, i), E = Sk(
      t.length,
      () => c.value.filter(Boolean).length,
      () => t.motion === "expressive"
    ), W = (x) => E.slotStyle(x).value;
    return (x, S) => (d(), v("div", pe(_e(a(r))), [
      y("div", {
        class: "v-otp-input__slots",
        onClick: S[0] || (S[0] = //@ts-ignore
        (...M) => a(B) && a(B)(...M))
      }, [
        (d(!0), v(X, null, le(a(c), (M, O) => (d(), v(X, { key: O }, [
          a(n).separatorIndex === O ? (d(), v("span", Ak, " - ")) : m("", !0),
          y("span", {
            class: ve(["v-otp-input__slot", {
              "v-otp-input__slot--active": a(u) === O && !a(n).disabled,
              "v-otp-input__slot--filled": !!M
            }]),
            style: be(W(O)),
            "data-test-id": `v-otp-slot-${O}`,
            "data-filled": M ? "true" : "false",
            "data-active": a(u) === O ? "true" : "false",
            "data-state": M ? "filled" : a(u) === O ? "active" : "empty",
            "aria-hidden": "true"
          }, A(a(_)(M)), 15, Mk)
        ], 64))), 128))
      ]),
      y("input", oe({
        ref: (M) => {
          o.value = M;
        }
      }, a(s), {
        onInput: S[1] || (S[1] = //@ts-ignore
        (...M) => a(k) && a(k)(...M)),
        onKeydown: S[2] || (S[2] = //@ts-ignore
        (...M) => a(w) && a(w)(...M)),
        onPaste: S[3] || (S[3] = //@ts-ignore
        (...M) => a(z) && a(z)(...M)),
        onFocus: S[4] || (S[4] = //@ts-ignore
        (...M) => a(H) && a(H)(...M)),
        onBlur: S[5] || (S[5] = //@ts-ignore
        (...M) => a(I) && a(I)(...M))
      }), null, 16),
      a(n).helperText && !a(n).hasError ? (d(), v("p", {
        key: 0,
        id: a(f),
        class: "v-otp-input__helper"
      }, A(a(n).helperText), 9, Vk)) : m("", !0),
      a(n).hasError ? (d(), v("p", {
        key: 1,
        id: a(h),
        class: "v-otp-input__error",
        "data-test-id": "v-otp-error",
        role: "alert",
        "aria-live": "assertive"
      }, [
        L(a(K), {
          icon: a(n).errorIcon,
          size: "sm"
        }, null, 8, ["icon"]),
        y("span", null, A(t.errorMessage), 1)
      ], 8, Tk)) : m("", !0),
      a(n).hasSuccess ? (d(), v("p", Ek, [
        L(a(K), {
          icon: a(n).successIcon,
          size: "sm"
        }, null, 8, ["icon"]),
        S[6] || (S[6] = y("span", null, "Code verified", -1))
      ])) : m("", !0),
      a(n).hasResend ? (d(), v("div", Bk, [
        L(a(ae), {
          class: "v-otp-input__resend",
          variant: "ghost",
          size: "sm",
          "data-test-id": "v-otp-resend",
          disabled: a(b) > 0 || a(n).disabled,
          onClick: a(V)
        }, {
          default: N(() => [
            re(A(a(n).resendLabel), 1)
          ]),
          _: 1
        }, 8, ["disabled", "onClick"]),
        a(b) > 0 ? (d(), v("span", Dk, " in " + A(a($)(a(b))), 1)) : m("", !0)
      ])) : m("", !0)
    ], 16));
  }
}), Rk = ba, Pk = ma, Ok = ["sm", "md", "lg"];
function Nk(e) {
  const l = Ok.includes(e.size) ? e.size : "md", t = !!e.disabled, i = !!e.modelValue, n = e.showIcon !== !1;
  return {
    size: l,
    disabled: t,
    checked: i,
    showIcon: n,
    onIcon: Rk,
    offIcon: Pk
  };
}
function Hk(e, l) {
  const t = Ue(), i = g(() => Nk(e)), n = Me(), o = g(() => e.id ?? `v-switch-${n}`), r = g(() => `${o.value}-description`), s = g(() => !!(e.label || t.label || t.default)), c = g(() => i.value.checked ? i.value.onIcon : i.value.offIcon), u = g(() => i.value.disabled ? "disabled" : i.value.checked ? "on" : "off"), f = g(() => e.description ? r.value : void 0), h = g(() => ({
    class: [
      "v-switch",
      `v-switch--${i.value.size}`,
      {
        "v-switch--on": i.value.checked,
        "v-switch--disabled": i.value.disabled,
        "v-switch--labeled": s.value,
        "v-switch--with-description": !!e.description,
        "v-switch--expressive": e.motion === "expressive"
      }
    ],
    "data-test-id": "v-switch",
    "data-size": i.value.size,
    "data-state": u.value
  })), b = g(() => ({
    id: o.value,
    class: "v-switch__input",
    "data-test-id": "v-switch-input",
    type: "checkbox",
    role: "switch",
    name: e.name,
    checked: i.value.checked,
    disabled: i.value.disabled || void 0,
    "aria-checked": i.value.checked,
    "aria-label": e.ariaLabel || (s.value ? void 0 : "Toggle switch"),
    "aria-describedby": f.value,
    "aria-disabled": i.value.disabled || void 0
  }));
  return {
    config: i,
    rootAttrs: h,
    inputAttrs: b,
    descriptionId: r,
    hasLabel: s,
    activeIcon: c,
    onChange: (k) => {
      if (i.value.disabled) return;
      const w = k.target;
      l("update:modelValue", w.checked), l("change", w.checked), Ce(() => {
        w.checked = i.value.checked;
      });
    },
    onKeydown: (k) => {
      i.value.disabled || k.key === "Enter" && (k.preventDefault(), l("update:modelValue", !i.value.checked), l("change", !i.value.checked));
    }
  };
}
function Kk(e, l, t) {
  const i = T(null), n = T(null), o = T(1), r = T(!1), s = g(() => e.motion === "expressive" && !l.value.disabled), c = () => {
    const k = n.value, w = i.value;
    if (!k || !w) return 24;
    const z = getComputedStyle(k), B = Number.parseFloat(z.paddingLeft) + Number.parseFloat(z.paddingRight);
    return Math.max(0, k.offsetWidth - w.offsetWidth - B);
  }, u = li(i, {
    axis: "x",
    onUpdate: (k, w) => {
      o.value = 1 + Math.min(Math.abs(w) * 0.015, 0.12);
    },
    onCommit: (k, w) => {
      r.value = k !== 0;
      const z = c(), V = (l.value.checked ? z : 0) + k;
      (!l.value.checked && u.snapFromVelocity(V, w) || l.value.checked && u.snapFromVelocity(z - V, -w) || Math.abs(k) > z * 0.35) && (t("update:modelValue", !l.value.checked), t("change", !l.value.checked)), u.reset(), o.value = 1;
    }
  }), f = g(() => {
    if (!s.value || !u.dragging.value) return;
    const k = c(), w = l.value.checked ? k : 0;
    return {
      transform: `translateX(${Math.min(k, Math.max(0, w + u.offset.value))}px) scaleX(${o.value})`,
      transition: "none"
    };
  });
  return {
    isExpressive: s,
    thumbRef: i,
    trackRef: n,
    thumbStyle: f,
    consumeDragClick: () => {
      const k = r.value;
      return r.value = !1, k;
    },
    onThumbPointerDown: (k) => {
      s.value && (r.value = !1, k.preventDefault(), u.onPointerDown(k));
    },
    onThumbPointerMove: (k) => {
      !s.value || !u.dragging.value || u.onPointerMove(k);
    },
    onThumbPointerUp: (k) => {
      !s.value || !u.dragging.value || u.onPointerUp(k);
    }
  };
}
const Fk = {
  key: 0,
  class: "v-switch__content"
}, Uk = {
  class: "v-switch__label",
  "data-test-id": "v-switch-label"
}, Zk = ["id"], _7 = /* @__PURE__ */ de({
  __name: "VSwitch",
  props: {
    modelValue: { type: Boolean, default: !1 },
    label: {},
    description: {},
    disabled: { type: Boolean, default: !1 },
    size: { default: "md" },
    name: {},
    id: {},
    showIcon: { type: Boolean, default: !1 },
    ariaLabel: {},
    motion: { default: Re }
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: l }) {
    const t = e, i = l, {
      config: n,
      rootAttrs: o,
      inputAttrs: r,
      descriptionId: s,
      hasLabel: c,
      activeIcon: u,
      onChange: f,
      onKeydown: h
    } = Hk(t, i), b = Kk(t, n, i), _ = ($) => {
      if (b.consumeDragClick()) {
        $.target.checked = n.value.checked;
        return;
      }
      f($);
    };
    return ($, k) => (d(), v("label", pe(_e(a(o))), [
      y("input", oe(a(r), {
        onChange: _,
        onKeydown: k[0] || (k[0] = //@ts-ignore
        (...w) => a(h) && a(h)(...w))
      }), null, 16),
      y("span", {
        ref: (w) => {
          a(b).trackRef.value = w;
        },
        class: "v-switch__track",
        "data-test-id": "v-switch-track",
        "aria-hidden": "true"
      }, [
        L(Ie, { name: "v-switch__icon" }, {
          default: N(() => [
            a(n).showIcon ? (d(), v("span", {
              key: a(n).checked ? "on" : "off",
              class: ve(["v-switch__icon", { "v-switch__icon--off": !a(n).checked }]),
              "data-test-id": "v-switch-icon"
            }, [
              L(a(K), {
                icon: a(u),
                size: "sm"
              }, null, 8, ["icon"])
            ], 2)) : m("", !0)
          ]),
          _: 1
        }),
        y("span", {
          ref: (w) => {
            a(b).thumbRef.value = w;
          },
          class: "v-switch__thumb",
          "data-test-id": "v-switch-thumb",
          style: be(a(b).thumbStyle.value),
          onPointerdown: k[1] || (k[1] = //@ts-ignore
          (...w) => a(b).onThumbPointerDown && a(b).onThumbPointerDown(...w)),
          onPointermove: k[2] || (k[2] = //@ts-ignore
          (...w) => a(b).onThumbPointerMove && a(b).onThumbPointerMove(...w)),
          onPointerup: k[3] || (k[3] = //@ts-ignore
          (...w) => a(b).onThumbPointerUp && a(b).onThumbPointerUp(...w)),
          onPointercancel: k[4] || (k[4] = //@ts-ignore
          (...w) => a(b).onThumbPointerUp && a(b).onThumbPointerUp(...w))
        }, null, 36)
      ], 512),
      a(c) ? (d(), v("span", Fk, [
        y("span", Uk, [
          F($.$slots, "label", {}, () => [
            re(A(t.label), 1)
          ])
        ]),
        t.description ? (d(), v("span", {
          key: 0,
          id: a(s),
          class: "v-switch__description",
          "data-test-id": "v-switch-description"
        }, A(t.description), 9, Zk)) : m("", !0)
      ])) : m("", !0)
    ], 16));
  }
}), jk = Te, Gk = Oe, Wk = ["sm", "md", "lg"];
function qk(e) {
  const l = Wk.includes(e.size) ? e.size : "md", t = !!e.disabled, i = !!e.readonly, n = e.closable !== !1 && !i, o = !!e.multiline, r = e.suggestions ?? [], s = r.length > 0, c = e.placeholder ?? "Add a tag…", u = e.emptyText ?? "No tags yet.", f = e.delimiters ?? ["enter", "comma"], h = !!e.allowDuplicates;
  let b = "default";
  return i ? b = "readonly" : o ? b = "multiline" : s && (b = "suggestions"), {
    size: l,
    tagSize: l === "sm" ? "sm" : "md",
    disabled: t,
    readonly: i,
    closable: n,
    multiline: o,
    suggestions: r,
    hasSuggestions: s,
    placeholder: c,
    emptyText: u,
    delimiters: f,
    allowDuplicates: h,
    variant: b,
    removeIcon: jk,
    addIcon: Gk
  };
}
function Yk(e) {
  return e.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function Xk(e, l) {
  const t = g(() => qk(e)), i = Me(), n = g(() => e.id ?? `v-tag-input-${i}`), o = g(() => `${n.value}-field`), r = g(() => `${n.value}-suggestions`), s = g(() => `${n.value}-live`), c = T(null), u = T(null), f = T(null), h = T(null), b = T(""), _ = T(!1), $ = T(!1), k = T(-1), w = T([]), z = T([]), B = T(""), V = g(() => e.modelValue ?? []), H = g(() => {
    const R = b.value.trim().toLowerCase();
    return R ? t.value.suggestions.filter((q) => q.toLowerCase().includes(R)) : t.value.suggestions;
  }), I = g(() => t.value.disabled ? "disabled" : $.value && k.value >= 0 ? "selected-suggestion" : _.value && b.value ? "typing" : _.value ? "focus" : V.value.length ? "default" : "empty"), E = g(() => {
    const R = [s.value];
    return $.value && R.push(r.value), R.join(" ");
  }), W = g(() => !(t.value.disabled || t.value.readonly || e.maxTags !== void 0 && V.value.length >= e.maxTags)), x = (R) => {
    B.value = R;
  }, S = (R) => {
    const q = R.trim();
    return !(!q || !t.value.allowDuplicates && V.value.includes(q) || e.validateTag && !e.validateTag(q));
  }, M = (R) => {
    const q = R.trim();
    if (!W.value || !S(q)) return !1;
    const D = [...V.value, q];
    return l("update:modelValue", D), l("add", q), x(`Tag ${q} added`), b.value = "", k.value = -1, !0;
  }, O = async (R, q) => {
    if (t.value.disabled || t.value.readonly || !t.value.closable) return;
    const D = q !== void 0 && V.value[q] === R ? q : V.value.lastIndexOf(R);
    D < 0 || z.value.includes(D) || (w.value = [...w.value, R], z.value = [...z.value, D], await Ce(), window.setTimeout(() => {
      const G = V.value[D] === R ? D : V.value.lastIndexOf(R), fe = G < 0 ? V.value : V.value.filter((ze, Ae) => Ae !== G);
      l("update:modelValue", fe), l("remove", R), x(`Tag ${R} removed`);
      const he = w.value.indexOf(R);
      he >= 0 && (w.value = w.value.filter((ze, Ae) => Ae !== he)), z.value = z.value.filter((ze) => ze !== D).map((ze) => G >= 0 && ze > G ? ze - 1 : ze), c.value?.focus();
    }, 120));
  }, Y = g(() => {
    const R = /* @__PURE__ */ new Map();
    return V.value.map((q, D) => {
      const G = R.get(q) ?? 0;
      return R.set(q, G + 1), { tag: q, index: D, key: G ? `${q}::${G}` : q };
    });
  }), te = (R) => {
    const q = R.split(/[,;\n]+/).map((G) => G.trim()).filter(Boolean);
    let D = 0;
    for (const G of q)
      M(G) && (D += 1);
    return D;
  }, Q = () => {
    b.value.trim() && M(b.value);
  }, ne = (R) => {
    b.value = R.target.value, $.value = t.value.hasSuggestions && _.value, k.value = H.value.length ? 0 : -1;
  }, Z = (R) => {
    _.value = !0, t.value.hasSuggestions && ($.value = !0), l("focus", R);
  }, se = (R) => {
    _.value = !1, window.setTimeout(() => {
      u.value?.contains(document.activeElement) || ($.value = !1, k.value = -1);
    }, 0), l("blur", R);
  }, me = (R) => {
    if (t.value.disabled || t.value.readonly) return;
    if (R.key === "Backspace" && !b.value && V.value.length) {
      R.preventDefault(), O(V.value[V.value.length - 1], V.value.length - 1);
      return;
    }
    if ($.value && H.value.length) {
      if (R.key === "ArrowDown") {
        R.preventDefault(), k.value = Math.min(k.value + 1, H.value.length - 1);
        return;
      }
      if (R.key === "ArrowUp") {
        R.preventDefault(), k.value = Math.max(k.value - 1, 0);
        return;
      }
      if (R.key === "Enter" && k.value >= 0) {
        R.preventDefault(), M(H.value[k.value]), $.value = !1;
        return;
      }
      if (R.key === "Escape") {
        R.preventDefault(), $.value = !1, k.value = -1;
        return;
      }
    }
    (R.key === "Enter" && t.value.delimiters.includes("enter") || R.key === "," && t.value.delimiters.includes("comma") || R.key === "Tab" && t.value.delimiters.includes("tab") && b.value.trim()) && (R.preventDefault(), Q());
  }, ge = (R) => {
    const q = R.clipboardData?.getData("text") ?? "";
    !q.includes(",") && !q.includes(";") && !q.includes(`
`) || (R.preventDefault(), te(q));
  }, P = (R) => {
    M(R), $.value = !1, c.value?.focus();
  }, p = (R) => {
    const q = R.target;
    !u.value?.contains(q) && !h.value?.contains(q) && ($.value = !1, k.value = -1);
  };
  De(() => document.addEventListener("mousedown", p)), xe(() => document.removeEventListener("mousedown", p));
  const { placement: C, style: j } = wt(f, h, $, {
    matchTriggerWidth: !0,
    side: "bottom",
    align: "start"
  }), ie = g(() => ({
    id: n.value,
    class: [
      "v-tag-input",
      `v-tag-input--${t.value.size}`,
      {
        "v-tag-input--disabled": t.value.disabled,
        "v-tag-input--readonly": t.value.readonly,
        "v-tag-input--multiline": t.value.multiline,
        "v-tag-input--focused": _.value,
        "v-tag-input--open": $.value
      }
    ],
    "data-test-id": "v-tag-input",
    "data-variant": t.value.variant,
    "data-size": t.value.size,
    "data-state": I.value
  })), ue = g(() => ({
    id: o.value,
    class: "v-tag-input__field",
    "data-test-id": "v-tag-input-field",
    value: b.value,
    placeholder: t.value.placeholder,
    disabled: t.value.disabled || void 0,
    readonly: t.value.readonly || void 0,
    role: "combobox",
    "aria-expanded": $.value,
    "aria-controls": $.value ? r.value : void 0,
    "aria-autocomplete": "list",
    // o componente não tem <label> visível: o combobox precisa de nome próprio
    "aria-label": e.ariaLabel ?? t.value.placeholder ?? "Tags",
    "aria-describedby": E.value,
    "aria-disabled": t.value.disabled || void 0
  }));
  return {
    config: t,
    rootRef: u,
    inputRef: c,
    anchorRef: f,
    panelRef: h,
    placement: C,
    overlayStyle: j,
    rootAttrs: ie,
    inputAttrs: ue,
    tags: V,
    query: b,
    open: $,
    highlightedIndex: k,
    leavingTags: w,
    leavingIndexes: z,
    tagEntries: Y,
    liveMessage: B,
    liveId: s,
    listboxId: r,
    filteredSuggestions: H,
    tagTestId: (R) => `v-tag-${Yk(R)}`,
    onInput: ne,
    onFocus: Z,
    onBlur: se,
    onKeydown: me,
    onPaste: ge,
    removeTag: O,
    onSuggestionClick: P,
    addTag: M
  };
}
const Qk = {
  key: 0,
  class: "v-tag-input__empty",
  "data-test-id": "v-tag-empty"
}, Jk = ["id", "data-placement"], ew = ["aria-selected", "data-active", "data-highlighted", "data-test-id", "onMousedown"], tw = { class: "v-tag-input__option-label" }, aw = ["id"], k7 = /* @__PURE__ */ de({
  __name: "VTagInput",
  props: {
    modelValue: { default: () => [] },
    suggestions: { default: () => [] },
    placeholder: { default: "Add a tag…" },
    ariaLabel: {},
    disabled: { type: Boolean, default: !1 },
    readonly: { type: Boolean, default: !1 },
    closable: { type: Boolean, default: !0 },
    multiline: { type: Boolean, default: !1 },
    maxTags: {},
    delimiters: { default: () => ["enter", "comma"] },
    allowDuplicates: { type: Boolean, default: !1 },
    validateTag: {},
    id: {},
    size: { default: "md" },
    emptyText: { default: "No tags yet." }
  },
  emits: ["update:modelValue", "add", "remove", "focus", "blur"],
  setup(e, { emit: l }) {
    const t = e, i = l, {
      config: n,
      rootRef: o,
      inputRef: r,
      anchorRef: s,
      panelRef: c,
      placement: u,
      overlayStyle: f,
      rootAttrs: h,
      inputAttrs: b,
      tags: _,
      open: $,
      highlightedIndex: k,
      leavingIndexes: w,
      tagEntries: z,
      liveMessage: B,
      liveId: V,
      listboxId: H,
      filteredSuggestions: I,
      tagTestId: E,
      onInput: W,
      onFocus: x,
      onBlur: S,
      onKeydown: M,
      onPaste: O,
      removeTag: Y,
      onSuggestionClick: te
    } = Xk(t, i);
    return (Q, ne) => (d(), v("div", oe({
      ref: (Z) => {
        o.value = Z;
      }
    }, a(h)), [
      !a(_).length && !a(n).readonly && a(n).emptyText ? (d(), v("p", Qk, A(a(n).emptyText), 1)) : m("", !0),
      y("div", {
        ref: (Z) => {
          s.value = Z;
        },
        class: "v-tag-input__inner"
      }, [
        L(Mt, { name: "v-tag-input__tag" }, {
          default: N(() => [
            (d(!0), v(X, null, le(a(z), (Z) => (d(), U(a(zt), {
              key: Z.key,
              variant: "soft",
              removable: a(n).closable && !a(n).readonly,
              size: a(n).tagSize,
              disabled: a(n).disabled,
              leaving: a(w).includes(Z.index),
              dataTestId: "v-tag",
              removeTestId: "v-tag-remove",
              removeLabel: `Remove ${Z.tag}`,
              "data-test-tag": a(E)(Z.tag),
              onRemove: (se) => a(Y)(Z.tag, Z.index)
            }, {
              default: N(() => [
                re(A(Z.tag), 1)
              ]),
              _: 2
            }, 1032, ["removable", "size", "disabled", "leaving", "removeLabel", "data-test-tag", "onRemove"]))), 128)),
            a(n).readonly ? m("", !0) : (d(), v("input", oe({
              key: "__field",
              ref: (Z) => {
                r.value = Z;
              }
            }, a(b), {
              onInput: ne[0] || (ne[0] = //@ts-ignore
              (...Z) => a(W) && a(W)(...Z)),
              onFocus: ne[1] || (ne[1] = //@ts-ignore
              (...Z) => a(x) && a(x)(...Z)),
              onBlur: ne[2] || (ne[2] = //@ts-ignore
              (...Z) => a(S) && a(S)(...Z)),
              onKeydown: ne[3] || (ne[3] = //@ts-ignore
              (...Z) => a(M) && a(M)(...Z)),
              onPaste: ne[4] || (ne[4] = //@ts-ignore
              (...Z) => a(O) && a(O)(...Z))
            }), null, 16))
          ]),
          _: 1
        })
      ], 512),
      (d(), U(tt, { to: "body" }, [
        L(Ie, { name: "v-overlay" }, {
          default: N(() => [
            a($) && a(I).length ? (d(), v("ul", {
              key: 0,
              id: a(H),
              ref: (Z) => {
                c.value = Z;
              },
              class: ve(["v-tag-input__panel", `v-tag-input__panel--${a(n).size}`]),
              style: be(a(f)),
              "data-placement": a(u),
              "data-test-id": "v-tag-suggestions",
              role: "listbox"
            }, [
              (d(!0), v(X, null, le(a(I), (Z, se) => (d(), v("li", {
                key: Z,
                class: "v-tag-input__option",
                role: "option",
                "aria-selected": a(k) === se ? "true" : "false",
                "data-active": a(k) === se ? "true" : void 0,
                "data-highlighted": a(k) === se ? "true" : void 0,
                "data-test-id": `v-tag-suggestion-${Z}`,
                onMousedown: Ne((me) => a(te)(Z), ["prevent"])
              }, [
                y("span", tw, A(Z), 1),
                L(a(ae), {
                  variant: "icon",
                  size: "sm",
                  tabindex: "-1",
                  "aria-label": `Add ${Z}`,
                  "data-test-id": `v-tag-suggestion-add-${Z}`
                }, {
                  default: N(() => [
                    L(a(K), {
                      icon: a(n).addIcon,
                      size: "sm"
                    }, null, 8, ["icon"])
                  ]),
                  _: 1
                }, 8, ["aria-label", "data-test-id"])
              ], 40, ew))), 128))
            ], 14, Jk)) : m("", !0)
          ]),
          _: 1
        })
      ])),
      y("span", {
        id: a(V),
        class: "v-tag-input__live",
        "aria-live": "polite",
        "aria-atomic": "true"
      }, A(a(B)), 9, aw)
    ], 16));
  }
}), nw = je, lw = ["sm", "md", "lg"], iw = ["vertical", "horizontal", "card"];
function ow(e) {
  const l = lw.includes(e.size) ? e.size : "md", t = iw.includes(e.layout) ? e.layout : "vertical", i = !!e.disabled, n = !!e.errorMessage, o = e.modelValue ?? "", r = e.name ?? e.id ?? "v-radiogroup", s = (e.options ?? []).map((c) => ({
    ...c,
    disabled: i || !!c.disabled,
    selected: c.value === o
  }));
  return {
    size: l,
    layout: t,
    disabled: i,
    hasError: n,
    selected: o,
    groupName: r,
    options: s,
    errorIcon: nw
  };
}
function sw(e, l) {
  const t = g(() => ow(e)), i = Me(), n = g(() => e.id ?? `v-radiogroup-${i}`), o = g(() => `${n.value}-description`), r = g(() => `${n.value}-error`), s = T(null), c = g(() => e.motion === "expressive"), u = g(() => {
    const w = [];
    return e.description && w.push(o.value), t.value.hasError && w.push(r.value), w.length ? w.join(" ") : void 0;
  }), f = g(() => ({
    class: [
      "v-radiogroup",
      `v-radiogroup--${t.value.size}`,
      `v-radiogroup--${t.value.layout}`,
      {
        "v-radiogroup--disabled": t.value.disabled,
        "v-radiogroup--error": t.value.hasError,
        "v-radiogroup--expressive": c.value
      }
    ],
    "data-test-id": "v-radiogroup",
    "data-size": t.value.size,
    "data-layout": t.value.layout,
    "data-state": t.value.hasError ? "invalid" : t.value.disabled ? "disabled" : "default",
    "aria-invalid": t.value.hasError ? !0 : void 0,
    "aria-describedby": u.value,
    "aria-required": e.required || void 0
  })), h = (w) => `${n.value}-input-${w}`, b = (w) => `${n.value}-description-${w}`;
  return {
    config: t,
    groupId: n,
    descriptionId: o,
    errorId: r,
    rootAttrs: f,
    optionInputId: h,
    optionDescriptionId: b,
    optionDescribedBy: (w, z) => {
      if (z)
        return b(w);
    },
    onChange: (w, z = !1) => {
      t.value.disabled || z || (l("update:modelValue", w), l("change", w), c.value && (s.value = w, window.setTimeout(() => {
        s.value = null;
      }, 320)));
    },
    optionClass: (w, z, B) => ({
      "v-radiogroup__option--selected": z,
      "v-radiogroup__option--disabled": B,
      "v-radiogroup__option--swell": s.value === w
    })
  };
}
const rw = {
  key: 0,
  class: "v-radiogroup__legend",
  "data-test-id": "v-radiogroup-legend"
}, dw = ["id"], uw = {
  class: "v-radiogroup__options",
  "data-test-id": "v-radiogroup-options"
}, cw = ["data-test-id"], vw = ["id", "data-test-id", "name", "value", "checked", "disabled", "aria-describedby", "aria-invalid", "onChange"], fw = { class: "v-radiogroup__content" }, gw = ["data-test-id"], hw = ["id", "data-test-id"], mw = ["id"], w7 = /* @__PURE__ */ de({
  __name: "VRadioGroup",
  props: {
    modelValue: { default: "" },
    options: { default: () => [] },
    label: {},
    description: {},
    errorMessage: {},
    disabled: { type: Boolean, default: !1 },
    size: { default: "md" },
    layout: { default: "vertical" },
    name: {},
    id: {},
    required: { type: Boolean, default: !1 },
    motion: { default: Re }
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: l }) {
    const t = e, i = l, {
      config: n,
      descriptionId: o,
      errorId: r,
      rootAttrs: s,
      optionInputId: c,
      optionDescriptionId: u,
      optionDescribedBy: f,
      onChange: h,
      optionClass: b
    } = sw(t, i);
    return (_, $) => (d(), v("fieldset", pe(_e(a(s))), [
      t.label ? (d(), v("legend", rw, A(t.label), 1)) : m("", !0),
      t.description ? (d(), v("p", {
        key: 1,
        id: a(o),
        class: "v-radiogroup__group-description",
        "data-test-id": "v-radiogroup-description"
      }, A(t.description), 9, dw)) : m("", !0),
      y("div", uw, [
        (d(!0), v(X, null, le(a(n).options, (k) => (d(), v("label", {
          key: k.value,
          class: ve(["v-radiogroup__option", a(b)(k.value, k.selected, k.disabled)]),
          "data-test-id": `v-radiogroup-option-${k.value}`
        }, [
          y("input", {
            id: a(c)(k.value),
            class: "v-radiogroup__input",
            "data-test-id": `v-radiogroup-input-${k.value}`,
            type: "radio",
            name: a(n).groupName,
            value: k.value,
            checked: k.selected,
            disabled: k.disabled || void 0,
            "aria-describedby": a(f)(k.value, k.description),
            "aria-invalid": a(n).hasError ? !0 : void 0,
            onChange: (w) => a(h)(k.value, k.disabled)
          }, null, 40, vw),
          $[0] || ($[0] = y("span", {
            class: "v-radiogroup__ring",
            "aria-hidden": "true"
          }, [
            y("span", { class: "v-radiogroup__dot" })
          ], -1)),
          y("span", fw, [
            y("span", {
              class: "v-radiogroup__label",
              "data-test-id": `v-radiogroup-label-${k.value}`
            }, A(k.label), 9, gw),
            k.description ? (d(), v("span", {
              key: 0,
              id: a(u)(k.value),
              class: "v-radiogroup__option-description",
              "data-test-id": `v-radiogroup-description-${k.value}`
            }, A(k.description), 9, hw)) : m("", !0)
          ])
        ], 10, cw))), 128))
      ]),
      a(n).hasError ? (d(), v("p", {
        key: 2,
        id: a(r),
        class: "v-radiogroup__error",
        "data-test-id": "v-radiogroup-error",
        role: "alert",
        "aria-live": "assertive"
      }, [
        L(a(K), {
          icon: a(n).errorIcon,
          size: "sm",
          class: "v-radiogroup__error-icon"
        }, null, 8, ["icon"]),
        y("span", null, A(t.errorMessage), 1)
      ], 8, mw)) : m("", !0)
    ], 16));
  }
}), bw = {
  width: 24,
  height: 24,
  body: '<path fill="currentColor" d="M5 6C5 4.8436 5.6646 3.7902 6.7083 3.2923C7.752 2.7944 8.989 2.9407 9.8877 3.6684L18.2585 10.4456C18.7275 10.8253 19 11.3965 19 12C19 12.6035 18.7275 13.1747 18.2585 13.5544L9.8877 20.3316C8.989 21.0593 7.752 21.2056 6.7083 20.7077C5.6646 20.2098 5 19.1564 5 18Z"/>'
}, pw = ["recording", "paused", "ready", "playing"], yw = ["sm", "md"];
function _w(e) {
  const l = Math.max(0, Math.floor(e || 0)), t = Math.floor(l / 60), i = l % 60;
  return `${t}:${String(i).padStart(2, "0")}`;
}
function kw(e) {
  const l = pw.includes(e.state) ? e.state : "ready", t = yw.includes(e.size) ? e.size : "md", i = Math.max(8, Math.floor(e.bars ?? 32)), n = l === "recording" || l === "paused", o = e.levels ?? [], r = n ? o.slice(-i) : ww(o, i), s = Math.max(0, e.elapsed ?? 0), c = Math.max(0, e.duration ?? 0), u = !n && c > 0 ? Math.min(1, s / c) : 0, f = Math.round(u * i), h = Array.from({ length: i }, (b, _) => {
    const $ = r[_];
    return {
      key: _,
      empty: $ === void 0,
      height: $ === void 0 ? 0 : Math.max(0.12, Math.min(1, $)),
      played: !n && _ < f
    };
  });
  return {
    state: l,
    size: t,
    capturing: n,
    time: _w(s),
    progress: u,
    waveform: h
  };
}
function ww(e, l) {
  if (e.length <= l) return e;
  const t = e.length / l;
  return Array.from({ length: l }, (i, n) => {
    const o = Math.floor(n * t), r = Math.max(o + 1, Math.floor((n + 1) * t));
    return Math.max(...e.slice(o, r));
  });
}
const $w = ["aria-label", "data-test-id", "data-state"], Cw = { class: "v-audio-recorder__pill" }, zw = {
  class: "v-audio-recorder__time",
  "data-test-id": "v-audio-recorder-time"
}, Iw = {
  key: 0,
  class: "v-audio-recorder__rec-dot",
  "aria-hidden": "true"
}, xw = {
  role: "timer",
  "aria-live": "off"
}, Lw = ["aria-label"], Sw = { class: "v-audio-recorder__actions" }, $7 = /* @__PURE__ */ de({
  __name: "VAudioRecorder",
  props: {
    state: { default: "ready" },
    elapsed: { default: 0 },
    duration: { default: 0 },
    levels: {},
    bars: { default: 32 },
    size: { default: "md" },
    closable: { type: Boolean, default: !0 },
    disabled: { type: Boolean, default: !1 },
    ariaLabel: { default: "Voice note" },
    dataTestId: {}
  },
  emits: ["discard", "pause", "resume", "save", "play", "stop", "close"],
  setup(e, { emit: l }) {
    const t = e, i = l, n = g(() => kw(t)), o = g(() => {
      switch (n.value.state) {
        case "recording":
        case "paused":
          return { icon: Se, label: "Save recording", event: "save" };
        case "playing":
          return { icon: $n, label: "Pause playback", event: "stop" };
        default:
          return { icon: bw, label: "Play recording", event: "play" };
      }
    });
    function r() {
      const c = o.value.event;
      i(c === "save" ? "save" : c === "stop" ? "stop" : "play");
    }
    function s() {
      n.value.state === "recording" ? i("pause") : i("resume");
    }
    return (c, u) => (d(), v("div", {
      class: ve(["v-audio-recorder", [`v-audio-recorder--${n.value.size}`, `v-audio-recorder--${n.value.state}`, { "is-disabled": e.disabled }]]),
      role: "group",
      "aria-label": e.ariaLabel,
      "data-test-id": e.dataTestId ?? "v-audio-recorder",
      "data-state": n.value.state
    }, [
      y("div", Cw, [
        y("span", zw, [
          n.value.capturing ? (d(), v("span", Iw)) : m("", !0),
          y("span", xw, A(n.value.time), 1)
        ]),
        y("span", {
          class: "v-audio-recorder__wave",
          role: "img",
          "aria-label": n.value.capturing ? "Live audio level" : `Playback ${Math.round(n.value.progress * 100)}%`
        }, [
          (d(!0), v(X, null, le(n.value.waveform, (f) => (d(), v("span", {
            key: f.key,
            class: ve(["v-audio-recorder__bar", { "is-empty": f.empty, "is-played": f.played }]),
            style: be(f.empty ? void 0 : { height: `${f.height * 100}%` })
          }, null, 6))), 128))
        ], 8, Lw),
        y("span", Sw, [
          L(ae, {
            variant: "ghost",
            class: "v-audio-recorder__btn",
            "aria-label": "Discard recording",
            disabled: e.disabled,
            "data-test-id": "v-audio-recorder-discard",
            onClick: u[0] || (u[0] = (f) => i("discard"))
          }, {
            default: N(() => [
              L(a(K), {
                icon: a(Fn),
                size: "sm"
              }, null, 8, ["icon"])
            ]),
            _: 1
          }, 8, ["disabled"]),
          n.value.capturing ? (d(), U(ae, {
            key: 0,
            variant: "ghost",
            class: "v-audio-recorder__btn",
            "aria-label": n.value.state === "recording" ? "Pause recording" : "Resume recording",
            disabled: e.disabled,
            "data-test-id": "v-audio-recorder-toggle",
            onClick: s
          }, {
            default: N(() => [
              L(a(K), {
                icon: n.value.state === "recording" ? a($n) : a(ro),
                size: "sm"
              }, null, 8, ["icon"])
            ]),
            _: 1
          }, 8, ["aria-label", "disabled"])) : m("", !0),
          L(ae, {
            variant: "primary",
            class: "v-audio-recorder__btn",
            "aria-label": o.value.label,
            disabled: e.disabled,
            "data-test-id": "v-audio-recorder-primary",
            onClick: r
          }, {
            default: N(() => [
              L(a(K), {
                icon: o.value.icon,
                size: "sm"
              }, null, 8, ["icon"])
            ]),
            _: 1
          }, 8, ["aria-label", "disabled"])
        ])
      ]),
      e.closable ? (d(), U(ae, {
        key: 0,
        variant: "ghost",
        class: "v-audio-recorder__btn v-audio-recorder__close",
        "aria-label": "Close",
        "data-test-id": "v-audio-recorder-close",
        onClick: u[1] || (u[1] = (f) => i("close"))
      }, {
        default: N(() => [
          L(a(K), {
            icon: a(Te),
            size: "sm"
          }, null, 8, ["icon"])
        ]),
        _: 1
      })) : m("", !0)
    ], 10, $w));
  }
}), Zn = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12H18.0587M12.1229 5L18.8261 11.5875C19.058 11.8153 19.058 12.1847 18.8261 12.4125L12.1229 19"/>'
}, Aw = ["sm", "md"];
function Ml(e) {
  const l = e?.match(/^(\d{1,2}):(\d{2})/);
  if (!l) return null;
  const t = Number(l[1]), i = Number(l[2]);
  return t > 23 || i > 59 ? null : t * 60 + i;
}
function uo(e, l) {
  const t = Ml(e), i = Ml(l);
  return t === null || i === null ? null : i >= t ? i - t : i + 1440 - t;
}
function Mw(e) {
  if (e === null) return "";
  const l = Math.floor(e / 60), t = e % 60;
  return l ? t ? `${l}h ${t}min` : `${l}h` : `${t}min`;
}
function Vw(e) {
  const l = Aw.includes(e.size) ? e.size : "md", t = uo(e.start, e.end);
  return {
    size: l,
    minutes: t,
    duration: Mw(t),
    stepSeconds: Math.max(1, Math.floor(e.step ?? 5)) * 60
  };
}
const Tw = ["aria-label", "data-test-id"], Ew = { class: "v-time-range__pill" }, Bw = ["value", "step", "aria-label", "disabled"], Dw = ["value", "step", "aria-label", "disabled"], Rw = {
  key: 0,
  class: "v-time-range__duration",
  "data-test-id": "v-time-range-duration"
}, C7 = /* @__PURE__ */ de({
  __name: "VTimeRange",
  props: {
    start: { default: "09:00" },
    end: { default: "10:00" },
    step: { default: 5 },
    showDuration: { type: Boolean, default: !0 },
    closable: { type: Boolean, default: !0 },
    disabled: { type: Boolean, default: !1 },
    size: { default: "md" },
    startLabel: { default: "Start time" },
    endLabel: { default: "End time" },
    dataTestId: {}
  },
  emits: ["update:start", "update:end", "change", "close"],
  setup(e, { emit: l }) {
    const t = e, i = l, n = g(() => Vw(t));
    function o(r, s) {
      const c = s.target.value;
      if (!c) return;
      const u = { start: t.start, end: t.end, [r]: c };
      i(r === "start" ? "update:start" : "update:end", c), i("change", { ...u, minutes: uo(u.start, u.end) ?? 0 });
    }
    return (r, s) => (d(), v("div", {
      class: ve(["v-time-range", [`v-time-range--${n.value.size}`, { "is-disabled": e.disabled }]]),
      role: "group",
      "aria-label": `${e.startLabel} – ${e.endLabel}`,
      "data-test-id": e.dataTestId ?? "v-time-range"
    }, [
      y("div", Ew, [
        L(a(K), {
          class: "v-time-range__icon",
          icon: a(ha),
          size: "sm",
          "aria-hidden": "true"
        }, null, 8, ["icon"]),
        y("input", {
          class: "v-time-range__input",
          type: "time",
          value: e.start,
          step: n.value.stepSeconds,
          "aria-label": e.startLabel,
          disabled: e.disabled,
          "data-test-id": "v-time-range-start",
          onChange: s[0] || (s[0] = (c) => o("start", c))
        }, null, 40, Bw),
        L(a(K), {
          class: "v-time-range__arrow",
          icon: a(Zn),
          size: "sm",
          "aria-hidden": "true"
        }, null, 8, ["icon"]),
        y("input", {
          class: "v-time-range__input",
          type: "time",
          value: e.end,
          step: n.value.stepSeconds,
          "aria-label": e.endLabel,
          disabled: e.disabled,
          "data-test-id": "v-time-range-end",
          onChange: s[1] || (s[1] = (c) => o("end", c))
        }, null, 40, Dw),
        e.showDuration && n.value.duration ? (d(), v("output", Rw, A(n.value.duration), 1)) : m("", !0)
      ]),
      e.closable ? (d(), U(a(ae), {
        key: 0,
        variant: "ghost",
        size: "sm",
        class: "v-time-range__close",
        "aria-label": "Close",
        disabled: e.disabled,
        "data-test-id": "v-time-range-close",
        onClick: s[2] || (s[2] = (c) => i("close"))
      }, {
        default: N(() => [
          L(a(K), {
            icon: a(Te),
            size: "sm",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        _: 1
      }, 8, ["disabled"])) : m("", !0)
    ], 10, Tw));
  }
}), Pw = ["data-test-id"], Ow = {
  key: 0,
  class: "v-avatar-group__overflow",
  "data-test-id": "avatar-group-overflow"
}, z7 = /* @__PURE__ */ de({
  __name: "VGroupAvatar",
  props: {
    members: {},
    max: { default: 3 },
    size: { default: "md" },
    shape: { default: "circle" },
    dataTestId: { default: "avatar-group" }
  },
  setup(e) {
    const l = e, t = g(() => (l.members ?? []).slice(0, l.max)), i = g(() => Math.max(0, (l.members ?? []).length - l.max));
    return (n, o) => (d(), v("div", {
      class: "v-avatar-group",
      "data-test-id": l.dataTestId
    }, [
      (d(!0), v(X, null, le(t.value, (r, s) => (d(), v("div", {
        key: `${r.alt ?? r.initials ?? s}`,
        class: "v-avatar-group__item"
      }, [
        L(Jt, {
          src: r.src,
          alt: r.alt,
          initials: r.initials,
          size: e.size,
          shape: e.shape,
          decorative: ""
        }, null, 8, ["src", "alt", "initials", "size", "shape"])
      ]))), 128)),
      i.value > 0 ? (d(), v("span", Ow, " +" + A(i.value), 1)) : m("", !0)
    ], 8, Pw));
  }
}), aa = {
  check: Se,
  close: Te,
  prev: Xt,
  next: ot,
  empty: qt
};
function Nw(e) {
  const l = e.layout ?? "grid", t = e.size ?? "md", i = e.images ?? [];
  return {
    layout: l,
    size: t,
    images: i,
    selectable: !!e.selectable,
    multiple: !!e.multiple,
    isEmpty: i.length === 0 && !e.loading,
    testId: e.dataTestId ?? "v-image-gallery",
    columns: e.columns ?? (l === "grid" ? 3 : void 0)
  };
}
function Hw(e, l) {
  const t = g(() => Nw(e)), i = T([...e.modelValue ?? []]), n = T(!1), o = T(0), r = T(0), s = T({}), c = T(null);
  ce(
    () => e.modelValue,
    (I) => {
      I && (i.value = [...I]);
    }
  );
  const u = g(() => ({
    class: [
      "v-image-gallery",
      `v-image-gallery--${t.value.layout}`,
      `v-image-gallery--${t.value.size}`,
      { "v-image-gallery--selectable": t.value.selectable }
    ],
    role: "list",
    "data-test-id": t.value.testId,
    "data-layout": t.value.layout,
    "data-selectable": t.value.selectable ? "true" : "false",
    "data-multiple": t.value.multiple ? "true" : "false",
    "aria-multiselectable": t.value.selectable && t.value.multiple ? "true" : void 0,
    style: t.value.columns ? { "--v-gallery-columns": String(t.value.columns) } : void 0
  }));
  function f(I) {
    return i.value.includes(I);
  }
  function h(I) {
    if (!t.value.selectable) return;
    t.value.multiple ? f(I) ? i.value = i.value.filter((W) => W !== I) : i.value = [...i.value, I] : i.value = f(I) ? [] : [I];
    const E = t.value.images[I];
    l("update:modelValue", [...i.value]), E && l("select", { indices: [...i.value], image: E });
  }
  function b(I, E) {
    o.value = I, n.value = !0, c.value = E ?? null, l("open", I);
  }
  function _() {
    n.value = !1, l("close"), Ce(() => c.value?.focus());
  }
  function $() {
    t.value.images.length && (o.value = (o.value - 1 + t.value.images.length) % t.value.images.length);
  }
  function k() {
    t.value.images.length && (o.value = (o.value + 1) % t.value.images.length);
  }
  function w(I, E) {
    const W = E.currentTarget;
    if (t.value.selectable && (E.metaKey || E.ctrlKey || E.shiftKey)) {
      h(I);
      return;
    }
    t.value.selectable && h(I), o.value = I, b(I, W);
  }
  function z(I, E) {
    const W = t.value.columns ?? 3;
    E.key === "ArrowRight" ? (E.preventDefault(), r.value = Math.min(t.value.images.length - 1, I + 1)) : E.key === "ArrowLeft" ? (E.preventDefault(), r.value = Math.max(0, I - 1)) : E.key === "ArrowDown" ? (E.preventDefault(), r.value = Math.min(t.value.images.length - 1, I + W)) : E.key === "ArrowUp" ? (E.preventDefault(), r.value = Math.max(0, I - W)) : (E.key === "Enter" || E.key === " ") && (E.preventDefault(), w(I, E));
  }
  function B(I) {
    I.key === "ArrowLeft" ? (I.preventDefault(), $()) : I.key === "ArrowRight" && (I.preventDefault(), k());
  }
  function V(I) {
    s.value = { ...s.value, [I]: !0 };
  }
  De(() => {
    document.addEventListener("keydown", H);
  }), rt(() => {
    document.removeEventListener("keydown", H);
  });
  function H(I) {
    n.value && B(I);
  }
  return {
    config: t,
    selected: i,
    lightboxOpen: n,
    lightboxIndex: o,
    focusedThumb: r,
    loadedImages: s,
    rootAttrs: u,
    isSelected: f,
    toggleSelection: h,
    openLightbox: b,
    closeLightbox: _,
    goPrev: $,
    goNext: k,
    onThumbClick: w,
    onThumbKeydown: z,
    onLightboxKeydown: B,
    markLoaded: V
  };
}
const Kw = {
  key: 0,
  class: "v-image-gallery__empty",
  "data-test-id": "v-image-gallery-empty",
  role: "status"
}, Fw = ["data-test-id", "aria-selected", "onClick", "onKeydown"], Uw = ["src", "alt", "onLoad"], Zw = {
  key: 0,
  class: "v-image-gallery__loading",
  "data-test-id": "v-image-gallery-loading",
  "aria-hidden": "true"
}, jw = ["data-test-id"], Gw = { class: "v-image-gallery-lightbox__header" }, Ww = { "data-test-id": "v-image-gallery-counter" }, qw = {
  class: "v-image-gallery-lightbox",
  "data-test-id": "v-image-gallery-lightbox"
}, Yw = { class: "v-image-gallery-lightbox__stage" }, Xw = ["src", "alt"], Qw = {
  class: "v-image-gallery-lightbox__filmstrip",
  "data-test-id": "v-image-gallery-filmstrip"
}, Jw = ["data-test-id", "aria-label", "aria-current", "onClick"], e4 = ["src", "alt"], Vl = 5, I7 = /* @__PURE__ */ de({
  __name: "VImageGallery",
  props: {
    images: { default: () => [] },
    layout: { default: "grid" },
    size: { default: "md" },
    selectable: { type: Boolean, default: !1 },
    multiple: { type: Boolean, default: !1 },
    modelValue: {},
    loading: { type: Boolean, default: !1 },
    columns: {},
    dataTestId: {}
  },
  emits: ["select", "update:modelValue", "open", "close"],
  setup(e, { emit: l }) {
    const n = Hw(e, l);
    function o(s) {
      s || n.closeLightbox();
    }
    const r = g(() => {
      const s = n.config.value.images, c = Math.max(0, Math.min(n.lightboxIndex.value - 2, s.length - Vl));
      return s.slice(c, c + Vl).map((u, f) => ({ image: u, index: c + f }));
    });
    return (s, c) => (d(), v("div", pe(_e(a(n).rootAttrs.value)), [
      a(n).config.value.isEmpty ? (d(), v("div", Kw, [
        L(a(K), {
          icon: a(aa).empty,
          size: "lg"
        }, null, 8, ["icon"]),
        c[3] || (c[3] = y("span", null, "No images", -1))
      ])) : (d(!0), v(X, { key: 1 }, le(a(n).config.value.images, (u, f) => (d(), v("div", {
        key: u.id ?? `${u.src}-${f}`,
        class: ve(["v-image-gallery__thumb", {
          "v-image-gallery__thumb--selected": a(n).isSelected(f),
          "v-image-gallery__thumb--loading": !a(n).loadedImages.value[f] && !e.loading
        }]),
        role: "listitem",
        "data-test-id": `v-image-gallery-thumb-${f}`,
        "aria-selected": a(n).config.value.selectable ? String(a(n).isSelected(f)) : void 0,
        tabindex: "0",
        onClick: (h) => a(n).onThumbClick(f, h),
        onKeydown: (h) => a(n).onThumbKeydown(f, h)
      }, [
        y("img", {
          class: "v-image-gallery__image",
          src: u.src,
          alt: u.alt,
          onLoad: (h) => a(n).markLoaded(f)
        }, null, 40, Uw),
        !a(n).loadedImages.value[f] && !e.loading ? (d(), v("span", Zw, [
          L(Le, {
            size: "md",
            label: "",
            "inherit-color": "",
            decorative: ""
          })
        ])) : m("", !0),
        c[4] || (c[4] = y("span", {
          class: "v-image-gallery__overlay",
          "data-test-id": "v-image-gallery-overlay"
        }, " View ", -1)),
        a(n).config.value.selectable && a(n).isSelected(f) ? (d(), v("span", {
          key: 1,
          class: "v-image-gallery__selection",
          "data-test-id": `v-image-gallery-selection-${f}`,
          "aria-hidden": "true"
        }, [
          L(a(K), {
            icon: a(aa).check,
            size: "sm"
          }, null, 8, ["icon"])
        ], 8, jw)) : m("", !0)
      ], 42, Fw))), 128)),
      L(Jh, {
        variant: "fullscreen",
        size: "lg",
        "model-value": a(n).lightboxOpen.value,
        "aria-label": `Image ${a(n).lightboxIndex.value + 1} of ${a(n).config.value.images.length}`,
        "onUpdate:modelValue": o
      }, {
        header: N(() => [
          y("div", Gw, [
            y("span", Ww, A(a(n).lightboxIndex.value + 1) + " / " + A(a(n).config.value.images.length), 1),
            L(ae, {
              variant: "icon",
              size: "sm",
              "aria-label": "Close preview",
              "data-test-id": "v-image-gallery-close",
              onClick: c[0] || (c[0] = (u) => a(n).closeLightbox())
            }, {
              default: N(() => [
                L(a(K), {
                  icon: a(aa).close,
                  size: "sm"
                }, null, 8, ["icon"])
              ]),
              _: 1
            })
          ])
        ]),
        default: N(() => [
          y("div", qw, [
            y("div", Yw, [
              L(ae, {
                variant: "icon",
                size: "lg",
                "aria-label": "Previous image",
                "data-test-id": "v-image-gallery-prev",
                onClick: c[1] || (c[1] = (u) => a(n).goPrev())
              }, {
                default: N(() => [
                  L(a(K), {
                    icon: a(aa).prev,
                    size: "md"
                  }, null, 8, ["icon"])
                ]),
                _: 1
              }),
              a(n).config.value.images[a(n).lightboxIndex.value] ? (d(), v("img", {
                key: a(n).lightboxIndex.value,
                class: "v-image-gallery-lightbox__image",
                src: a(n).config.value.images[a(n).lightboxIndex.value].src,
                alt: a(n).config.value.images[a(n).lightboxIndex.value].alt
              }, null, 8, Xw)) : m("", !0),
              L(ae, {
                variant: "icon",
                size: "lg",
                "aria-label": "Next image",
                "data-test-id": "v-image-gallery-next",
                onClick: c[2] || (c[2] = (u) => a(n).goNext())
              }, {
                default: N(() => [
                  L(a(K), {
                    icon: a(aa).next,
                    size: "md"
                  }, null, 8, ["icon"])
                ]),
                _: 1
              })
            ]),
            y("footer", Qw, [
              (d(!0), v(X, null, le(r.value, ({ image: u, index: f }) => (d(), v("button", {
                key: `film-${u.id ?? f}`,
                type: "button",
                class: ve(["v-image-gallery-lightbox__filmstrip-thumb", { "v-image-gallery-lightbox__filmstrip-thumb--active": f === a(n).lightboxIndex.value }]),
                "data-test-id": `v-image-gallery-filmstrip-thumb-${f}`,
                "aria-label": `Go to image ${f + 1}`,
                "aria-current": f === a(n).lightboxIndex.value ? "true" : void 0,
                onClick: (h) => a(n).lightboxIndex.value = f
              }, [
                y("img", {
                  src: u.src,
                  alt: u.alt
                }, null, 8, e4)
              ], 10, Jw))), 128))
            ])
          ])
        ]),
        _: 1
      }, 8, ["model-value", "aria-label"]),
      F(s.$slots, "lightbox", {
        image: a(n).config.value.images[a(n).lightboxIndex.value]
      })
    ], 16));
  }
}), t4 = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6H20M4 12H20M4 18H20"/>'
}, Ea = {
  asc: Vt,
  desc: Ze,
  unsorted: Tn,
  leading: t4
};
function a4(e) {
  return e === null ? "asc" : e === "asc" ? "desc" : null;
}
function n4(e) {
  const l = e.size ?? "md", t = e.direction ?? null, i = e.disabled ? "disabled" : t === "asc" ? "ascending" : t === "desc" ? "descending" : "unsorted";
  return {
    size: l,
    direction: t,
    stateModifier: i,
    disabled: !!e.disabled,
    showPriority: !!(e.sortPriority && e.sortPriority > 1),
    priority: e.sortPriority,
    indicatorIcon: t === "asc" ? Ea.asc : t === "desc" ? Ea.desc : Ea.unsorted,
    testId: e.dataTestId ?? `table-header-sort--${e.columnKey ?? "column"}`,
    ariaSort: t === "asc" ? "ascending" : t === "desc" ? "descending" : "none"
  };
}
function l4(e, l) {
  const t = g(() => n4(e)), i = g(() => ({
    class: [
      "v-table__sortable-header",
      `v-table__sortable-header--${t.value.size}`,
      `v-table__sortable-header--${t.value.stateModifier}`,
      {
        "v-table__sortable-header--active": t.value.direction !== null,
        "v-table__sortable-header--disabled": t.value.disabled
      }
    ],
    "data-test-id": t.value.testId,
    "data-state": t.value.stateModifier,
    // o columnheader é o <th> que envolve o botão (ele recebe aria-sort); o botão é só o controle
    "data-sort": t.value.ariaSort,
    "aria-disabled": t.value.disabled ? !0 : void 0
  }));
  function n(r) {
    if (t.value.disabled) return;
    const s = a4(t.value.direction);
    l("sort", { direction: s, columnKey: e.columnKey, shiftKey: r.shiftKey });
  }
  function o(r) {
    t.value.disabled || (r.key === "Enter" || r.key === " ") && (r.preventDefault(), n(r));
  }
  return { config: t, rootAttrs: i, handleClick: n, handleKeydown: o };
}
const i4 = {
  key: 0,
  class: "v-table__sortable-header-leading",
  "aria-hidden": "true"
}, o4 = {
  class: "v-table__sortable-header-label",
  "data-test-id": "table-header-sort-label"
}, s4 = {
  class: "v-table__sortable-header-indicator",
  "data-test-id": "table-header-sort-indicator",
  "aria-hidden": "true"
}, r4 = {
  key: 1,
  class: "v-table__sortable-header-priority",
  "data-test-id": "table-header-sort-priority",
  "aria-hidden": "true"
}, d4 = /* @__PURE__ */ de({
  __name: "VSortableHeader",
  props: {
    label: {},
    direction: { default: null },
    sortPriority: {},
    disabled: { type: Boolean, default: !1 },
    size: { default: "md" },
    leadingIcon: { type: Boolean, default: !1 },
    columnKey: {},
    dataTestId: {}
  },
  emits: ["sort"],
  setup(e, { emit: l }) {
    const n = l4(e, l);
    return (o, r) => (d(), v("button", oe({ type: "button" }, a(n).rootAttrs.value, {
      onClick: r[0] || (r[0] = //@ts-ignore
      (...s) => a(n).handleClick && a(n).handleClick(...s)),
      onKeydown: r[1] || (r[1] = //@ts-ignore
      (...s) => a(n).handleKeydown && a(n).handleKeydown(...s))
    }), [
      e.leadingIcon ? (d(), v("span", i4, [
        L(a(K), {
          icon: a(Ea).leading,
          size: "sm"
        }, null, 8, ["icon"])
      ])) : m("", !0),
      y("span", o4, A(e.label), 1),
      y("span", s4, [
        L(Ie, { name: "v-table-sort-indicator" }, {
          default: N(() => [
            (d(), U(a(K), {
              key: a(n).config.value.direction ?? "none",
              icon: a(n).config.value.indicatorIcon,
              size: "sm"
            }, null, 8, ["icon"]))
          ]),
          _: 1
        })
      ]),
      a(n).config.value.showPriority ? (d(), v("span", r4, A(a(n).config.value.priority), 1)) : m("", !0)
    ], 16));
  }
}), co = {
  active: "Active",
  "in-review": "In Review",
  away: "Away",
  inactive: "Inactive",
  match: "Match",
  unused: "Unused"
}, u4 = {
  active: "success",
  "in-review": "primary",
  away: "warning",
  inactive: "neutral",
  match: "success",
  unused: "neutral"
}, Tl = {
  check: Se,
  unused: Un
}, c4 = ["default", "bordered", "striped", "minimal", "comparison"];
function La(e) {
  if (!e || typeof e != "object" || !("ok" in e) || !("label" in e)) return null;
  const l = e;
  return { ok: !!l.ok, label: String(l.label) };
}
function El(e) {
  return typeof e == "string" && e in co;
}
function v4(e, l) {
  return e.cell === "status" ? El(l[e.key]) : e.key === "status" && El(l.status);
}
function f4(e) {
  const l = c4.includes(e.variant) ? e.variant : "default", t = l === "comparison", i = e.size ?? "default", n = e.columns ?? [], o = e.rows ?? [];
  return {
    variant: l,
    size: i,
    columns: n,
    rows: o,
    selectable: t ? !1 : !!e.selectable,
    multiple: !!e.multiple,
    loading: !!e.loading,
    showToolbar: t ? !1 : e.showToolbar ?? !0,
    showActions: t ? !1 : e.showActions ?? !0,
    showPagination: t ? !1 : e.showPagination ?? !0,
    isEmpty: !e.loading && o.length === 0,
    testId: e.dataTestId ?? "table",
    pageSize: e.pageSize ?? 10,
    page: e.page ?? 1,
    total: e.total ?? o.length
  };
}
function g4(e, l) {
  const t = g(() => f4(e)), i = T([...e.selected ?? []]), n = T([...e.sort ?? []]), o = T(e.search ?? ""), r = T(e.page ?? 1), s = T(e.pageSize ?? 10), c = T(e.expandedRow ?? null), u = T(null);
  ce(() => e.selected, (x) => {
    x && (i.value = [...x]);
  }), ce(() => e.sort, (x) => {
    x && (n.value = [...x]);
  }), ce(() => e.search, (x) => {
    x !== void 0 && (o.value = x);
  }), ce(() => e.page, (x) => {
    x !== void 0 && (r.value = x);
  }), ce(() => e.expandedRow, (x) => {
    x !== void 0 && (c.value = x);
  });
  const f = g(() => {
    const x = o.value.trim().toLowerCase();
    return x ? t.value.rows.filter(
      (S) => Object.values(S).some((M) => String(M ?? "").toLowerCase().includes(x))
    ) : t.value.rows;
  }), h = g(() => {
    const x = [...f.value];
    return n.value.length ? x.sort((S, M) => {
      for (const O of [...n.value].sort((Y, te) => (Y.priority ?? 1) - (te.priority ?? 1))) {
        const Y = String(S[O.key] ?? ""), te = String(M[O.key] ?? ""), Q = Y.localeCompare(te, void 0, { numeric: !0, sensitivity: "base" });
        if (Q !== 0) return O.direction === "asc" ? Q : -Q;
      }
      return 0;
    }) : x;
  }), b = g(() => {
    if (!t.value.showPagination) return h.value;
    const x = (r.value - 1) * s.value;
    return h.value.slice(x, x + s.value);
  }), _ = g(
    () => t.value.columns.length + (t.value.selectable ? 1 : 0) + (t.value.showActions ? 1 : 0)
  ), $ = g(
    () => b.value.length > 0 && b.value.every((x) => i.value.includes(x.id))
  ), k = g(() => ({
    class: [
      "v-table",
      `v-table--${t.value.variant}`,
      `v-table--${t.value.size}`,
      { "v-table--loading": t.value.loading }
    ],
    "data-test-id": t.value.testId
  }));
  function w(x) {
    return n.value.find((M) => M.key === x)?.direction ?? null;
  }
  function z(x) {
    const S = n.value.findIndex((M) => M.key === x);
    return S >= 0 ? S + 1 : void 0;
  }
  function B(x, S, M) {
    if (!S)
      n.value = n.value.filter((O) => O.key !== x);
    else if (M) {
      const O = n.value.find((Y) => Y.key === x);
      O ? O.direction = S : n.value.push({ key: x, direction: S, priority: n.value.length + 1 });
    } else
      n.value = [{ key: x, direction: S, priority: 1 }];
    l("update:sort", [...n.value]);
  }
  function V(x) {
    t.value.selectable && (t.value.multiple ? i.value.includes(x) ? i.value = i.value.filter((S) => S !== x) : i.value = [...i.value, x] : i.value = i.value.includes(x) ? [] : [x], l("update:selected", [...i.value]));
  }
  function H() {
    if (t.value.selectable) {
      if ($.value)
        i.value = i.value.filter((x) => !b.value.some((S) => S.id === x));
      else {
        const x = b.value.map((S) => S.id);
        i.value = [.../* @__PURE__ */ new Set([...i.value, ...x])];
      }
      l("update:selected", [...i.value]);
    }
  }
  function I(x) {
    o.value = x, l("update:search", x);
  }
  function E(x, S) {
    l("row-action", { action: S, row: x });
  }
  function W(x, S) {
    l("row-click", { row: x, index: S }), c.value = c.value === x.id ? null : x.id, l("update:expandedRow", c.value);
  }
  return {
    config: t,
    selected: i,
    sortState: n,
    searchValue: o,
    page: r,
    pageSize: s,
    expandedRow: c,
    focusedRow: u,
    filteredRows: f,
    sortedRows: h,
    pagedRows: b,
    columnSpan: _,
    allSelected: $,
    rootAttrs: k,
    getSortDirection: w,
    getSortPriority: z,
    handleSort: B,
    toggleRowSelection: V,
    toggleSelectAll: H,
    onSearch: I,
    onRowClick: W,
    onRowAction: E
  };
}
const h4 = {
  key: 0,
  class: "v-table__toolbar",
  "data-test-id": "table-toolbar"
}, m4 = { class: "v-table__scroll" }, b4 = { class: "v-table__grid" }, p4 = { "data-test-id": "table-header-row" }, y4 = {
  key: 0,
  class: "v-table__cell v-table__cell--checkbox"
}, _4 = ["data-test-id", "aria-sort"], k4 = {
  key: 2,
  class: "v-table__header-label"
}, w4 = {
  key: 1,
  class: "v-table__cell v-table__cell--actions",
  "data-test-id": "table-header-cell--actions"
}, $4 = { "data-test-id": "table-body" }, C4 = ["colspan"], z4 = {
  key: 1,
  "data-test-id": "table-empty-state"
}, I4 = ["colspan"], x4 = ["data-test-id", "onClick", "onFocus"], L4 = {
  key: 0,
  class: "v-table__cell v-table__cell--checkbox"
}, S4 = {
  key: 1,
  class: "v-table__name-cell"
}, A4 = ["data-state"], M4 = { key: 4 }, V4 = {
  key: 1,
  class: "v-table__cell v-table__cell--actions"
}, T4 = {
  key: 0,
  class: "v-table__row v-table__row--expanded-content",
  "data-test-id": "table-row--expanded"
}, E4 = ["colspan"], x7 = /* @__PURE__ */ de({
  __name: "VTable",
  props: {
    columns: { default: () => [] },
    rows: { default: () => [] },
    rowActions: { default: () => [] },
    variant: { default: "default" },
    size: { default: "default" },
    loading: { type: Boolean, default: !1 },
    selectable: { type: Boolean, default: !0 },
    multiple: { type: Boolean, default: !0 },
    selected: {},
    sort: {},
    search: {},
    showToolbar: { type: Boolean, default: !0 },
    showActions: { type: Boolean, default: !0 },
    showPagination: { type: Boolean, default: !0 },
    page: { default: 1 },
    pageSize: { default: 10 },
    total: {},
    expandedRow: {},
    dataTestId: {}
  },
  emits: ["update:selected", "update:sort", "update:search", "update:page", "update:pageSize", "update:expandedRow", "row-click", "row-action", "filter", "add"],
  setup(e, { emit: l }) {
    const t = e, i = l, n = g4(t, i);
    return (o, r) => (d(), v("div", pe(_e(a(n).rootAttrs.value)), [
      a(n).config.value.showToolbar ? (d(), v("div", h4, [
        L(a(Qt), {
          class: "v-table__search",
          "data-test-id": "table-search",
          "model-value": a(n).searchValue.value,
          placeholder: "Search users…",
          size: "md",
          clearable: !0,
          "onUpdate:modelValue": a(n).onSearch
        }, null, 8, ["model-value", "onUpdate:modelValue"]),
        L(ae, {
          variant: "secondary",
          size: "md",
          "data-test-id": "table-filter",
          onClick: r[0] || (r[0] = (s) => i("filter"))
        }, {
          default: N(() => [...r[9] || (r[9] = [
            re("Filter", -1)
          ])]),
          _: 1
        }),
        L(ae, {
          variant: "primary",
          size: "md",
          "data-test-id": "table-add-user",
          onClick: r[1] || (r[1] = (s) => i("add"))
        }, {
          default: N(() => [
            L(a(K), {
              icon: a(Oe),
              size: "sm"
            }, null, 8, ["icon"]),
            r[10] || (r[10] = re(" Add user ", -1))
          ]),
          _: 1
        })
      ])) : m("", !0),
      y("div", m4, [
        y("table", b4, [
          y("thead", p4, [
            y("tr", null, [
              a(n).config.value.selectable ? (d(), v("th", y4, [
                L(Al, {
                  "data-test-id": "table-checkbox--select-all",
                  "model-value": a(n).allSelected.value,
                  indeterminate: a(n).selected.value.length > 0 && !a(n).allSelected.value,
                  size: "sm",
                  "aria-label": "Select all rows",
                  "onUpdate:modelValue": r[2] || (r[2] = (s) => a(n).toggleSelectAll())
                }, null, 8, ["model-value", "indeterminate"])
              ])) : m("", !0),
              (d(!0), v(X, null, le(a(n).config.value.columns, (s) => (d(), v("th", {
                key: s.key,
                class: ve(["v-table__cell v-table__cell--header", [
                  s.priority ? `v-table__cell--priority-${s.priority}` : "",
                  { "v-table__cell--sorted": a(n).getSortDirection(s.key) }
                ]]),
                style: be(s.width ? { width: s.width } : void 0),
                "data-test-id": `table-header-cell--${s.key}`,
                "aria-sort": s.sortable ? { asc: "ascending", desc: "descending" }[a(n).getSortDirection(s.key) ?? ""] ?? "none" : void 0
              }, [
                o.$slots[`header-${s.key}`] ? F(o.$slots, `header-${s.key}`, { column: s }, void 0, void 0, 0) : s.sortable ? (d(), U(d4, {
                  key: 1,
                  label: s.label,
                  "column-key": s.key,
                  direction: a(n).getSortDirection(s.key),
                  "sort-priority": a(n).getSortPriority(s.key),
                  size: a(n).config.value.size === "compact" ? "sm" : a(n).config.value.size === "comfortable" ? "lg" : "md",
                  onSort: r[3] || (r[3] = ({ direction: c, columnKey: u, shiftKey: f }) => u && a(n).handleSort(u, c, f))
                }, null, 8, ["label", "column-key", "direction", "sort-priority", "size"])) : (d(), v("span", k4, A(s.label), 1))
              ], 14, _4))), 128)),
              a(n).config.value.showActions ? (d(), v("th", w4, " Actions ")) : m("", !0)
            ])
          ]),
          y("tbody", $4, [
            a(n).config.value.loading ? (d(), v(X, { key: 0 }, le(3, (s) => y("tr", {
              key: `skeleton-${s}`,
              class: "v-table__row v-table__row--loading",
              "data-test-id": "table-loading-skeleton"
            }, [
              y("td", {
                colspan: a(n).columnSpan.value
              }, [
                L(Ua, {
                  variant: "table-row",
                  size: "md",
                  animated: "",
                  "aria-label": "Loading rows"
                })
              ], 8, C4)
            ])), 64)) : a(n).config.value.isEmpty ? (d(), v("tr", z4, [
              y("td", {
                colspan: a(n).columnSpan.value
              }, [
                L(Xi, {
                  variant: "results",
                  size: "sm",
                  compact: "",
                  title: "No results found"
                })
              ], 8, I4)
            ])) : (d(!0), v(X, { key: 2 }, le(a(n).pagedRows.value, (s, c) => (d(), v(X, {
              key: s.id
            }, [
              y("tr", {
                class: ve(["v-table__row", {
                  "v-table__row--selected": a(n).selected.value.includes(s.id),
                  "v-table__row--expanded": a(n).expandedRow.value === s.id,
                  "v-table__row--focused": a(n).focusedRow.value === s.id,
                  "v-table__row--match": s.tone === "match"
                }]),
                "data-test-id": `table-row${a(n).selected.value.includes(s.id) ? "--selected" : ""}`,
                tabindex: "0",
                onClick: (u) => a(n).onRowClick(s, c),
                onFocus: (u) => a(n).focusedRow.value = s.id,
                onBlur: r[6] || (r[6] = (u) => a(n).focusedRow.value = null)
              }, [
                a(n).config.value.selectable ? (d(), v("td", L4, [
                  L(Al, {
                    "data-test-id": "table-checkbox",
                    "model-value": a(n).selected.value.includes(s.id),
                    size: "sm",
                    "aria-label": `Select ${s.name ?? s.id}`,
                    onClick: r[4] || (r[4] = Ne(() => {
                    }, ["stop"])),
                    "onUpdate:modelValue": (u) => a(n).toggleRowSelection(s.id)
                  }, null, 8, ["model-value", "aria-label", "onUpdate:modelValue"])
                ])) : m("", !0),
                (d(!0), v(X, null, le(a(n).config.value.columns, (u) => (d(), v("td", {
                  key: `${s.id}-${u.key}`,
                  class: ve(["v-table__cell", u.priority ? `v-table__cell--priority-${u.priority}` : void 0]),
                  "data-test-id": "table-cell"
                }, [
                  o.$slots[`cell-${u.key}`] ? F(o.$slots, `cell-${u.key}`, {
                    row: s,
                    value: s[u.key],
                    column: u,
                    index: c
                  }, void 0, void 0, 0) : u.key === "name" ? (d(), v("div", S4, [
                    s.avatar || s.name ? (d(), U(Jt, {
                      key: 0,
                      src: s.avatar,
                      alt: s.avatarAlt ?? String(s.name ?? ""),
                      size: "sm",
                      dataTestId: "table-avatar",
                      decorative: ""
                    }, null, 8, ["src", "alt"])) : m("", !0),
                    y("span", null, A(s.name), 1)
                  ])) : a(La)(s[u.key]) ? (d(), v("span", {
                    key: 2,
                    class: "v-table__mark",
                    "data-state": a(La)(s[u.key])?.ok ? "ok" : "muted",
                    "data-test-id": "table-mark"
                  }, [
                    L(a(K), {
                      icon: a(La)(s[u.key])?.ok ? a(Tl).check : a(Tl).unused,
                      size: "sm"
                    }, null, 8, ["icon"]),
                    re(" " + A(a(La)(s[u.key])?.label), 1)
                  ], 8, A4)) : a(v4)(u, s) ? (d(), U(Fe, {
                    key: 3,
                    variant: a(u4)[s[u.key]],
                    dot: s[u.key] === "active",
                    "data-test-id": `table-status-badge--${s[u.key]}`
                  }, {
                    default: N(() => [
                      re(A(a(co)[s[u.key]]), 1)
                    ]),
                    _: 2
                  }, 1032, ["variant", "dot", "data-test-id"])) : (d(), v("span", M4, A(s[u.key]), 1))
                ], 2))), 128)),
                a(n).config.value.showActions ? (d(), v("td", V4, [
                  y("div", {
                    onClick: r[5] || (r[5] = Ne(() => {
                    }, ["stop"]))
                  }, [
                    L(Ja, {
                      size: "sm",
                      variant: "ghost",
                      "trigger-style": "icon",
                      icon: "more-horizontal",
                      "show-trigger-icon": !0,
                      items: s.actions ?? e.rowActions,
                      disabled: s.disabledActions,
                      "data-test-id": "table-row-actions",
                      "aria-label": `Actions for ${s.name ?? s.id}`,
                      onSelect: (u) => a(n).onRowAction(s, u)
                    }, null, 8, ["items", "disabled", "aria-label", "onSelect"])
                  ])
                ])) : m("", !0)
              ], 42, x4),
              a(n).expandedRow.value === s.id && s.expandedContent ? (d(), v("tr", T4, [
                y("td", {
                  colspan: a(n).columnSpan.value
                }, A(s.expandedContent), 9, E4)
              ])) : m("", !0)
            ], 64))), 128))
          ])
        ])
      ]),
      a(n).config.value.showPagination ? (d(), U(rg, {
        key: 1,
        class: "v-table__pagination",
        "data-test-id": "table-pagination",
        "model-value": a(n).page.value,
        total: a(n).sortedRows.value.length,
        "page-size": a(n).pageSize.value,
        "show-page-size": "",
        "show-result-count": "",
        "onUpdate:modelValue": r[7] || (r[7] = (s) => {
          a(n).page.value = s, i("update:page", s);
        }),
        "onUpdate:pageSize": r[8] || (r[8] = (s) => {
          a(n).pageSize.value = s, i("update:pageSize", s);
        })
      }, null, 8, ["model-value", "total", "page-size"])) : m("", !0)
    ], 16));
  }
}), B4 = {
  search: et,
  calendar: vt,
  refresh: Ji,
  remove: Te
};
function D4(e) {
  const l = e.size ?? "md", t = e.variant ?? "basic", i = e.chips ?? [], n = e.selects ?? [];
  return {
    size: l,
    variant: t,
    chips: i,
    selects: n,
    sticky: !!(e.sticky || t === "sticky"),
    loading: !!e.loading,
    disabled: !!e.disabled,
    searchShortcut: !!e.searchShortcut,
    hasChips: i.length > 0,
    resultsLabel: e.totalCount !== void 0 ? `Showing ${(e.resultsCount ?? 0).toLocaleString("en-US")} of ${e.totalCount.toLocaleString("en-US")} results` : `Showing ${(e.resultsCount ?? 0).toLocaleString("en-US")} results`,
    activeCount: e.activeCount ?? i.length,
    testId: e.dataTestId ?? "filter-bar"
  };
}
function R4(e) {
  switch (e) {
    case "success":
      return "success";
    case "warning":
      return "warning";
    case "danger":
      return "danger";
    default:
      return "neutral";
  }
}
function Sa(e) {
  const l = {};
  for (const t of e ?? [])
    l[t.id] = t.value;
  return l;
}
function P4(e, l) {
  const t = g(() => D4(e)), i = T(e.search ?? ""), n = T(e.dateRange ?? ""), o = T({
    ...Sa(e.selects),
    ...e.filters ?? {}
  }), r = T([...e.chips ?? []]);
  ce(() => e.search, (I) => {
    I !== void 0 && (i.value = I);
  }), ce(() => e.dateRange, (I) => {
    I !== void 0 && (n.value = I);
  }), ce(() => e.filters, (I) => {
    I && (o.value = { ...Sa(e.selects), ...I });
  }), ce(() => e.chips, (I) => {
    I && (r.value = [...I]);
  }), ce(() => e.selects, (I) => {
    o.value = { ...Sa(I), ...o.value };
  }, { deep: !0 });
  const s = g(() => e.activeCount !== void 0 && t.value.variant !== "basic"), c = g(
    () => s.value && t.value.variant === "sticky"
  ), u = g(
    () => s.value && t.value.variant !== "sticky" && !t.value.hasChips
  ), f = g(() => r.value.length <= 3 ? r.value : r.value.slice(0, 3)), h = g(() => Math.max(r.value.length - 3, 0)), b = g(() => ({
    class: [
      "v-filter-bar",
      `v-filter-bar--${t.value.size}`,
      `v-filter-bar--${t.value.variant}`,
      { "v-filter-bar--sticky": t.value.sticky }
    ],
    "data-test-id": t.value.testId,
    "data-variant": t.value.variant
  }));
  function _() {
    l("change");
  }
  function $(I) {
    i.value = I, l("update:search", I), _();
  }
  function k(I, E) {
    o.value = { ...o.value, [I]: E }, l("update:filters", { ...o.value }), _();
  }
  function w(I) {
    n.value = I, l("update:dateRange", I), _();
  }
  function z(I) {
    r.value = r.value.filter((E) => E.id !== I), l("update:chips", [...r.value]), l("chip-remove", I), _();
  }
  function B() {
    const I = Sa(t.value.selects);
    i.value = "", n.value = "", o.value = I, r.value = [], l("update:search", ""), l("update:dateRange", ""), l("update:filters", I), l("update:chips", []), l("clear"), _();
  }
  function V() {
    document.querySelector(`[data-test-id="${t.value.testId}"] [data-test-id="v-searchfield-input"]`)?.focus();
  }
  function H(I) {
    t.value.searchShortcut && ((I.metaKey || I.ctrlKey) && I.key.toLowerCase() === "k" && (I.preventDefault(), V()), I.key === "Escape" && B());
  }
  return De(() => document.addEventListener("keydown", H)), rt(() => document.removeEventListener("keydown", H)), {
    config: t,
    searchValue: i,
    dateRangeValue: n,
    selectValues: o,
    chips: r,
    visibleChips: f,
    overflowChipCount: h,
    showActiveCountInToolbar: c,
    showActiveCountInFooter: u,
    rootAttrs: b,
    chipBadgeVariant: R4,
    onSearchInput: $,
    onSelectChange: k,
    onDateRangeInput: w,
    removeChip: z,
    clearAll: B
  };
}
function jn(e) {
  const l = e;
  l.style.left = `${l.offsetLeft}px`, l.style.top = `${l.offsetTop}px`, l.style.width = `${l.offsetWidth}px`;
}
const O4 = {
  key: 0,
  class: "v-filter-bar__title"
}, N4 = { class: "v-filter-bar__controls" }, H4 = { class: "v-filter-bar__controls-primary" }, K4 = {
  class: "v-filter-bar__search",
  "data-test-id": "filter-bar-search"
}, F4 = ["data-test-id"], U4 = {
  key: 0,
  class: "v-filter-bar__controls-secondary"
}, Z4 = {
  class: "v-filter-bar__date-range",
  "data-test-id": "filter-bar-date-range"
}, j4 = { class: "v-filter-bar__footer" }, Bl = " – ", L7 = /* @__PURE__ */ de({
  __name: "VFilterBar",
  props: {
    search: {},
    filters: {},
    dateRange: {},
    chips: { default: () => [] },
    selects: { default: () => [] },
    resultsCount: {},
    totalCount: {},
    activeCount: {},
    size: { default: "md" },
    variant: { default: "basic" },
    sticky: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    searchShortcut: { type: Boolean, default: !0 },
    title: {},
    dataTestId: {}
  },
  emits: ["update:search", "update:filters", "update:dateRange", "update:chips", "change", "clear", "chip-remove"],
  setup(e, { emit: l }) {
    const n = P4(e, l), o = new Intl.DateTimeFormat(void 0, { month: "short", day: "numeric", year: "numeric" });
    function r(u) {
      if (!u) return null;
      const [f, h] = u.split(Bl), b = f ? new Date(f) : null, _ = h ? new Date(h) : null;
      return {
        start: b && !Number.isNaN(b.getTime()) ? b : null,
        end: _ && !Number.isNaN(_.getTime()) ? _ : null
      };
    }
    function s(u, f) {
      return `${o.format(u)}${Bl}${o.format(f)}`;
    }
    const c = g({
      get: () => r(n.dateRangeValue.value),
      set: (u) => {
        if (!u?.start || !u?.end) {
          n.onDateRangeInput("");
          return;
        }
        n.onDateRangeInput(s(u.start, u.end));
      }
    });
    return (u, f) => (d(), v("section", pe(_e(a(n).rootAttrs.value)), [
      e.title ? (d(), v("header", O4, A(e.title), 1)) : m("", !0),
      y("div", N4, [
        y("div", H4, [
          y("div", K4, [
            L(a(Qt), {
              "model-value": a(n).searchValue.value,
              disabled: e.disabled,
              loading: e.loading,
              size: e.size,
              shortcut: e.searchShortcut,
              clearable: !0,
              placeholder: e.variant === "advanced" ? "Search products, orders, or anything…" : "Search tasks, owners, or keywords…",
              "onUpdate:modelValue": a(n).onSearchInput
            }, null, 8, ["model-value", "disabled", "loading", "size", "shortcut", "placeholder", "onUpdate:modelValue"])
          ]),
          (d(!0), v(X, null, le(a(n).config.value.selects, (h) => (d(), v("div", {
            key: h.id,
            class: "v-filter-bar__select",
            "data-test-id": `filter-bar-select--${h.id}`
          }, [
            L(a(Hn), {
              "model-value": a(n).selectValues.value[h.id] ?? h.value,
              label: h.label,
              options: h.options,
              disabled: e.disabled,
              size: e.size,
              clearable: "",
              "clear-value": h.value,
              "onUpdate:modelValue": (b) => a(n).onSelectChange(h.id, b)
            }, null, 8, ["model-value", "label", "options", "disabled", "size", "clear-value", "onUpdate:modelValue"])
          ], 8, F4))), 128)),
          a(n).showActiveCountInToolbar.value ? (d(), U(a(Fe), {
            key: 0,
            variant: "neutral",
            size: "sm",
            class: "v-filter-bar__active-count",
            "data-test-id": "filter-bar-active-count"
          }, {
            default: N(() => [
              re(A(e.activeCount) + " active ", 1)
            ]),
            _: 1
          })) : m("", !0)
        ]),
        e.variant === "advanced" || e.variant === "basic" ? (d(), v("div", U4, [
          y("div", Z4, [
            L(a(p0), {
              modelValue: c.value,
              "onUpdate:modelValue": f[0] || (f[0] = (h) => c.value = h),
              variant: "inline",
              size: e.size,
              disabled: e.disabled,
              placeholder: "Jan 1 2026 – Jan 31 2026"
            }, null, 8, ["modelValue", "size", "disabled"])
          ])
        ])) : m("", !0)
      ]),
      a(n).config.value.hasChips || e.variant === "chips" ? (d(), U(Mt, {
        key: 1,
        tag: "div",
        name: "v-filter-bar-chip",
        class: "v-filter-bar__chips",
        onBeforeLeave: a(jn)
      }, {
        default: N(() => [
          (d(!0), v(X, null, le(a(n).visibleChips.value, (h) => (d(), U(a(Fe), {
            key: h.id,
            removable: "",
            variant: a(n).chipBadgeVariant(h.severity),
            dot: h.dot,
            size: e.size === "lg" ? "md" : "sm",
            dataTestId: `filter-bar-chip--${h.id}`,
            removeLabel: `Remove filter ${h.label}`,
            onRemove: (b) => a(n).removeChip(h.id)
          }, {
            default: N(() => [
              re(A(h.label), 1)
            ]),
            _: 2
          }, 1032, ["variant", "dot", "size", "dataTestId", "removeLabel", "onRemove"]))), 128)),
          a(n).overflowChipCount.value > 0 ? (d(), U(a(Fe), {
            key: "v-filter-bar-overflow",
            variant: "neutral",
            size: e.size === "lg" ? "md" : "sm",
            "data-test-id": "filter-bar-overflow-count"
          }, {
            default: N(() => [
              re(" +" + A(a(n).overflowChipCount.value), 1)
            ]),
            _: 1
          }, 8, ["size"])) : m("", !0),
          L(a(ae), {
            key: "v-filter-bar-clear",
            variant: "ghost",
            size: "sm",
            class: "v-filter-bar__clear",
            "data-test-id": "filter-bar-clear",
            onClick: f[1] || (f[1] = (h) => a(n).clearAll())
          }, {
            default: N(() => [
              L(a(K), {
                icon: a(B4).refresh,
                size: "sm",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              f[2] || (f[2] = re(" Clear all ", -1))
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["onBeforeLeave"])) : m("", !0),
      y("footer", j4, [
        a(n).showActiveCountInFooter.value ? (d(), U(a(Fe), {
          key: 0,
          variant: "neutral",
          size: "sm",
          "data-test-id": "filter-bar-active-count"
        }, {
          default: N(() => [
            re(A(e.activeCount) + " active ", 1)
          ]),
          _: 1
        })) : m("", !0),
        y("span", {
          class: ve(["v-filter-bar__results", { "v-filter-bar__results--loading": e.loading }]),
          "data-test-id": "filter-bar-results-count"
        }, A(a(n).config.value.resultsLabel), 3)
      ])
    ], 16));
  }
}), G4 = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2 7L8.5 13.5L13.5 8.5L21.4 16.4M16 17H21.5C21.7761 17 22 16.7761 22 16.5V11"/>'
}, W4 = ["sm", "md", "lg"], q4 = ["plain", "outlined", "elevated", "tinted"], Y4 = ["up", "down", "neutral"], X4 = "Loading";
function Q4(e) {
  if (e === void 0 || e === "") return "neutral";
  const l = String(e).trim();
  if (l.startsWith("-") || l.startsWith("−")) return "down";
  const t = Number.parseFloat(l.replace(/[^\d.-]/g, ""));
  return Number.isNaN(t) || t === 0 ? "neutral" : t > 0 ? "up" : "down";
}
function J4(e) {
  const l = W4.includes(e.size) ? e.size : "md", t = q4.includes(e.variant) ? e.variant : "outlined", i = Y4.includes(e.trend) ? e.trend : Q4(e.delta), n = e.delta !== void 0 && e.delta !== "";
  return {
    size: l,
    variant: t,
    trend: i,
    hasDelta: n,
    deltaText: n ? String(e.delta).replace(/^[-−+]/, "") : "",
    stats: e.stats ?? [],
    loadingLabel: e.loadingLabel?.trim() || X4
  };
}
function e5(e) {
  const l = g(() => J4(e)), t = g(() => ({
    class: [
      "v-stat-card",
      `v-stat-card--${l.value.size}`,
      `v-stat-card--${l.value.variant}`,
      { "v-stat-card--loading": e.loading }
    ],
    "aria-busy": e.loading ? "true" : void 0,
    "data-test-id": e.dataTestId ?? "v-stat-card",
    "data-size": l.value.size,
    "data-variant": l.value.variant
  }));
  return { config: l, rootAttrs: t };
}
const t5 = {
  key: 0,
  class: "v-stat-card__header"
}, a5 = {
  key: 0,
  class: "v-stat-card__icon",
  "aria-hidden": "true"
}, n5 = {
  class: "v-stat-card__label",
  "data-test-id": "v-stat-card-label"
}, l5 = {
  key: 1,
  class: "v-stat-card__header-trailing"
}, i5 = { class: "v-stat-card__body" }, o5 = {
  key: 1,
  class: "v-stat-card__value-row"
}, s5 = {
  class: "v-stat-card__value",
  "data-test-id": "v-stat-card-value"
}, r5 = {
  key: 0,
  class: "v-stat-card__delta-row"
}, d5 = {
  key: 0,
  class: "v-stat-card__sr"
}, u5 = {
  key: 0,
  class: "v-stat-card__delta-caption"
}, c5 = {
  key: 0,
  class: "v-stat-card__caption",
  "data-test-id": "v-stat-card-caption"
}, v5 = {
  key: 1,
  class: "v-stat-card__stats",
  "data-test-id": "v-stat-card-stats"
}, f5 = { class: "v-stat-card__stat-label" }, g5 = { class: "v-stat-card__stat-value" }, h5 = {
  key: 0,
  class: "v-stat-card__stat-caption"
}, m5 = {
  key: 2,
  class: "v-stat-card__footer"
}, S7 = /* @__PURE__ */ de({
  __name: "VStatCard",
  props: {
    label: {},
    value: {},
    caption: {},
    delta: {},
    trend: {},
    deltaCaption: {},
    icon: {},
    stats: {},
    size: { default: "md" },
    variant: { default: "outlined" },
    loading: { type: Boolean, default: !1 },
    loadingLabel: {},
    dataTestId: {}
  },
  setup(e) {
    const t = e5(e);
    return (i, n) => (d(), v("section", pe(_e(a(t).rootAttrs.value)), [
      e.label || e.icon || i.$slots.label || i.$slots["header-trailing"] ? (d(), v("header", t5, [
        e.icon ? (d(), v("span", a5, [
          L(a(K), {
            icon: e.icon,
            size: "sm"
          }, null, 8, ["icon"])
        ])) : m("", !0),
        y("span", n5, [
          F(i.$slots, "label", {}, () => [
            re(A(e.label), 1)
          ])
        ]),
        i.$slots["header-trailing"] ? (d(), v("span", l5, [
          F(i.$slots, "header-trailing")
        ])) : m("", !0)
      ])) : m("", !0),
      y("div", i5, [
        L(Ie, {
          name: "v-stat-card-swap",
          mode: "out-in"
        }, {
          default: N(() => [
            e.loading ? (d(), U(a(Ua), {
              key: 0,
              variant: "text",
              size: "lg",
              lines: 1,
              class: "v-stat-card__skeleton",
              "aria-label": a(t).config.value.loadingLabel
            }, null, 8, ["aria-label"])) : (d(), v("div", o5, [
              y("span", s5, [
                L(Ie, { name: "v-stat-card-roll" }, {
                  default: N(() => [
                    (d(), v("span", {
                      key: String(e.value),
                      class: "v-stat-card__value-text"
                    }, [
                      F(i.$slots, "value", {}, () => [
                        re(A(e.value), 1)
                      ])
                    ]))
                  ]),
                  _: 3
                })
              ]),
              F(i.$slots, "value-trailing")
            ]))
          ]),
          _: 3
        }),
        L(Ie, { name: "v-stat-card-delta" }, {
          default: N(() => [
            a(t).config.value.hasDelta || e.deltaCaption ? (d(), v("p", r5, [
              L(Ie, {
                name: "v-stat-card-delta",
                mode: "out-in"
              }, {
                default: N(() => [
                  a(t).config.value.hasDelta ? (d(), U(a(Fe), {
                    key: `${a(t).config.value.trend}-${a(t).config.value.deltaText}`,
                    class: "v-stat-card__delta",
                    variant: a(t).config.value.trend === "up" ? "success" : a(t).config.value.trend === "down" ? "danger" : "neutral",
                    size: "sm",
                    "data-trend": a(t).config.value.trend,
                    "data-test-id": "v-stat-card-delta"
                  }, ja({
                    default: N(() => [
                      a(t).config.value.trend !== "neutral" ? (d(), v("span", d5, A(a(t).config.value.trend), 1)) : m("", !0),
                      re(" " + A(a(t).config.value.deltaText), 1)
                    ]),
                    _: 2
                  }, [
                    a(t).config.value.trend !== "neutral" ? {
                      name: "icon",
                      fn: N(() => [
                        L(a(K), {
                          icon: a(t).config.value.trend === "up" ? a(ga) : a(G4),
                          size: "sm"
                        }, null, 8, ["icon"])
                      ]),
                      key: "0"
                    } : void 0
                  ]), 1032, ["variant", "data-trend"])) : m("", !0)
                ]),
                _: 1
              }),
              e.deltaCaption ? (d(), v("span", u5, A(e.deltaCaption), 1)) : m("", !0)
            ])) : m("", !0)
          ]),
          _: 1
        }),
        e.caption ? (d(), v("p", c5, A(e.caption), 1)) : m("", !0)
      ]),
      F(i.$slots, "default"),
      a(t).config.value.stats.length ? (d(), v("dl", v5, [
        (d(!0), v(X, null, le(a(t).config.value.stats, (o) => (d(), v("div", {
          key: o.label,
          class: "v-stat-card__stat"
        }, [
          y("dt", f5, [
            o.color ? (d(), v("span", {
              key: 0,
              class: "v-stat-card__stat-dot",
              style: be({ background: o.color }),
              "aria-hidden": "true"
            }, null, 4)) : m("", !0),
            re(" " + A(o.label), 1)
          ]),
          y("dd", g5, [
            re(A(o.value) + " ", 1),
            o.caption ? (d(), v("span", h5, A(o.caption), 1)) : m("", !0)
          ])
        ]))), 128))
      ])) : m("", !0),
      i.$slots.footer ? (d(), v("footer", m5, [
        F(i.$slots, "footer")
      ])) : m("", !0)
    ], 16));
  }
}), b5 = ["sm", "md"], p5 = ["inline", "stacked"], y5 = ["max", "first", "all", "none"];
function _5(e) {
  const l = e.items ?? [], t = b5.includes(e.size) ? e.size : "md", i = p5.includes(e.layout) ? e.layout : "inline", n = y5.includes(e.emphasis) ? e.emphasis : "max", o = l.reduce((u, f) => Math.max(u, f.value), 0), r = e.max && e.max > 0 ? e.max : o || 1, s = e.unit ?? "", c = l.map((u, f) => {
    const h = Math.min(1, Math.max(0, u.value / r)), b = u.emphasized ?? (n === "all" || n === "first" && f === 0 || n === "max" && u.value === o && o > 0);
    return {
      ...u,
      key: `${f}-${u.label}`,
      percent: Math.round(h * 1e3) / 10,
      strong: b,
      text: u.display ?? `${u.value}${s}`
    };
  });
  return { size: t, layout: i, emphasis: n, max: r, rows: c };
}
function k5(e) {
  const l = g(() => _5(e)), t = g(() => ({
    class: ["v-bar-list", `v-bar-list--${l.value.size}`, `v-bar-list--${l.value.layout}`],
    "aria-label": e.ariaLabel,
    "data-test-id": e.dataTestId ?? "v-bar-list",
    "data-layout": l.value.layout
  }));
  return { config: l, rootAttrs: t };
}
const w5 = { class: "v-bar-list__label" }, $5 = { class: "v-bar-list__label-text" }, C5 = {
  key: 0,
  class: "v-bar-list__hint"
}, z5 = ["aria-label", "aria-valuemax", "aria-valuenow", "aria-valuetext"], I5 = {
  key: 0,
  class: "v-bar-list__value",
  "data-test-id": "v-bar-list-value"
}, A7 = /* @__PURE__ */ de({
  __name: "VBarList",
  props: {
    items: {},
    max: {},
    unit: {},
    layout: { default: "inline" },
    emphasis: { default: "max" },
    size: { default: "md" },
    showValue: { type: Boolean, default: !0 },
    ariaLabel: {},
    dataTestId: {}
  },
  setup(e) {
    const t = k5(e);
    return (i, n) => (d(), v("ul", pe(_e(a(t).rootAttrs.value)), [
      (d(!0), v(X, null, le(a(t).config.value.rows, (o) => (d(), v("li", {
        key: o.key,
        class: ve(["v-bar-list__item", { "v-bar-list__item--strong": o.strong }]),
        "data-test-id": "v-bar-list-item"
      }, [
        y("span", w5, [
          F(i.$slots, "label", { item: o }, () => [
            y("span", $5, A(o.label), 1),
            o.hint ? (d(), v("span", C5, A(o.hint), 1)) : m("", !0)
          ])
        ]),
        y("span", {
          class: "v-bar-list__track",
          role: "meter",
          "aria-label": o.label,
          "aria-valuemin": "0",
          "aria-valuemax": a(t).config.value.max,
          "aria-valuenow": o.value,
          "aria-valuetext": o.text,
          "data-test-id": "v-bar-list-meter"
        }, [
          L(a(an), {
            class: "v-bar-list__bar",
            size: "sm",
            value: o.percent,
            label: !1,
            "aria-hidden": "true",
            "data-test-id": "v-bar-list-fill",
            style: be(o.color ? { "--v-progress-fill-bg": o.color } : void 0)
          }, null, 8, ["value", "style"])
        ], 8, z5),
        e.showValue ? (d(), v("span", I5, [
          F(i.$slots, "value", { item: o }, () => [
            re(A(o.text), 1)
          ])
        ])) : m("", !0)
      ], 2))), 128))
    ], 16));
  }
}), x5 = ["pill", "solid"], L5 = ["primary", "neutral", "inverse"], S5 = ["active", "all", "none"];
function A5(e) {
  const l = e.data ?? [], t = x5.includes(e.variant) ? e.variant : "pill", i = L5.includes(e.tone) ? e.tone : "primary", n = S5.includes(e.showValue) ? e.showValue : "active", o = l.reduce((b, _) => Math.max(b, _.value), 0), r = typeof e.threshold == "number" && Number.isFinite(e.threshold) && e.threshold > 0 ? e.threshold : 0, s = e.max && e.max > 0 ? e.max : Math.max(o, r) || 1, c = e.active === void 0 ? l.length - 1 : e.active, u = e.height && e.height > 0 ? e.height : 120, f = l.map((b, _) => {
    const $ = Math.min(1, Math.max(0, b.value / s)), k = _ === c;
    return {
      ...b,
      index: _,
      key: `${_}-${b.label}`,
      percent: Math.max($ * 100, 2),
      text: b.display ?? String(b.value),
      active: k,
      valueVisible: n === "all" || n === "active" && k
    };
  }), h = r > 0 && r <= s ? r / s : null;
  return { variant: t, tone: i, showValue: n, max: s, active: c, height: u, bars: f, threshold: h };
}
function M5(e, l) {
  const t = g(() => A5(e)), i = g(() => ({
    class: [
      "v-bar-chart",
      `v-bar-chart--${t.value.variant}`,
      `v-bar-chart--${t.value.tone}`,
      { "v-bar-chart--interactive": e.interactive }
    ],
    role: "img",
    "aria-label": e.ariaLabel ?? t.value.bars.map((o) => `${o.label}: ${o.text}`).join(", "),
    "data-test-id": e.dataTestId ?? "v-bar-chart",
    style: {
      "--v-bar-chart-height": `${t.value.height}px`,
      ...t.value.threshold === null ? {} : { "--v-bar-chart-threshold": String(t.value.threshold) }
    }
  }));
  function n(o) {
    if (!e.interactive) return;
    const r = e.data?.[o];
    r && (l("update:active", o), l("select", r, o));
  }
  return { config: t, rootAttrs: i, activate: n };
}
const V5 = { class: "v-bar-chart__plot" }, T5 = ["data-active"], E5 = {
  key: 0,
  class: "v-bar-chart__value",
  "data-test-id": "v-bar-chart-value"
}, B5 = {
  key: 0,
  class: "v-bar-chart__threshold-label"
}, D5 = {
  key: 0,
  class: "v-bar-chart__labels",
  "aria-hidden": "true"
}, M7 = /* @__PURE__ */ de({
  __name: "VBarChart",
  props: {
    data: {},
    active: { default: void 0 },
    height: { default: 120 },
    variant: { default: "pill" },
    tone: { default: "primary" },
    showValue: { default: "active" },
    showLabels: { type: Boolean, default: !0 },
    interactive: { type: Boolean, default: !1 },
    max: {},
    threshold: {},
    thresholdLabel: {},
    ariaLabel: {},
    dataTestId: {}
  },
  emits: ["update:active", "select"],
  setup(e, { emit: l }) {
    const n = M5(e, l);
    return (o, r) => (d(), v("div", pe(_e(a(n).rootAttrs.value)), [
      y("div", V5, [
        (d(!0), v(X, null, le(a(n).config.value.bars, (s) => (d(), v("div", {
          key: s.key,
          class: ve(["v-bar-chart__column", [{ "v-bar-chart__column--active": s.active }, s.tone ? `v-bar-chart__column--${s.tone}` : null]]),
          "data-test-id": "v-bar-chart-column",
          "data-active": s.active || void 0
        }, [
          y("span", {
            class: "v-bar-chart__slot",
            style: be({ height: `${s.percent}%` })
          }, [
            s.valueVisible ? (d(), v("span", E5, A(s.text), 1)) : m("", !0),
            (d(), U(Ye(e.interactive ? "button" : "span"), {
              type: e.interactive ? "button" : void 0,
              class: "v-bar-chart__bar",
              "aria-label": e.interactive ? `${s.label}: ${s.text}` : void 0,
              "aria-pressed": e.interactive ? s.active : void 0,
              onClick: (c) => a(n).activate(s.index),
              onFocus: (c) => a(n).activate(s.index)
            }, null, 40, ["type", "aria-label", "aria-pressed", "onClick", "onFocus"]))
          ], 4)
        ], 10, T5))), 128)),
        a(n).config.value.threshold !== null ? (d(), v("span", {
          key: 0,
          class: ve(["v-bar-chart__threshold", { "v-bar-chart__threshold--top": (a(n).config.value.threshold ?? 0) > 0.85 }]),
          "data-test-id": "v-bar-chart-threshold",
          "aria-hidden": "true"
        }, [
          e.thresholdLabel ? (d(), v("span", B5, A(e.thresholdLabel), 1)) : m("", !0)
        ], 2)) : m("", !0)
      ]),
      e.showLabels ? (d(), v("div", D5, [
        (d(!0), v(X, null, le(a(n).config.value.bars, (s) => (d(), v("span", {
          key: s.key,
          class: ve(["v-bar-chart__label", { "v-bar-chart__label--active": s.active }])
        }, A(s.label), 3))), 128))
      ])) : m("", !0)
    ], 16));
  }
}), R5 = ["primary", "inverse"];
function P5(e, l) {
  return !e || e <= 0 ? null : Math.round(l / e * 100);
}
function O5(e) {
  const l = e.stages ?? [], t = R5.includes(e.tone) ? e.tone : "primary", i = l.reduce((c, u) => Math.max(c, u.value), 0) || 1, n = e.height && e.height > 0 ? e.height : 120, o = l[0]?.value ?? 0, r = (c) => Math.round(c * 10) / 10, s = l.map((c, u) => {
    const f = l[u + 1], h = l[u - 1];
    return {
      ...c,
      key: `${u}-${c.label}`,
      text: c.display ?? String(c.value),
      percent: Math.max(4, Math.min(100, c.value / i * 100)),
      conversion: f ? P5(c.value, f.value) : null,
      // Perda contra a etapa anterior (negativa quando caiu) e fatia que resta do início, em %.
      dropoff: h && h.value > 0 ? r((c.value - h.value) / h.value * 100) : null,
      share: o > 0 ? r(c.value / o * 100) : null
    };
  });
  return { tone: t, height: n, columns: s };
}
function N5(e) {
  const l = g(() => O5(e)), t = g(() => ({
    class: ["v-funnel-chart", `v-funnel-chart--${l.value.tone}`],
    role: "list",
    "aria-label": e.ariaLabel,
    "data-test-id": e.dataTestId ?? "v-funnel-chart",
    style: {
      "--v-funnel-height": `${l.value.height}px`,
      "--v-funnel-columns": String(Math.max(1, l.value.columns.length))
    }
  }));
  return { config: l, rootAttrs: t };
}
const H5 = { class: "v-funnel-chart__head" }, K5 = { class: "v-funnel-chart__label" }, F5 = { class: "v-funnel-chart__value" }, U5 = {
  key: 0,
  class: "v-funnel-chart__caption"
}, Z5 = {
  key: 1,
  class: "v-funnel-chart__dropoff",
  "data-test-id": "v-funnel-chart-dropoff"
}, j5 = { class: "v-funnel-chart__share" }, G5 = {
  class: "v-funnel-chart__capsule",
  "aria-hidden": "true"
}, V7 = /* @__PURE__ */ de({
  __name: "VFunnelChart",
  props: {
    stages: {},
    height: { default: 120 },
    showConversion: { type: Boolean, default: !0 },
    showDropoff: { type: Boolean, default: !1 },
    shareLabel: { default: "of entry" },
    tone: { default: "primary" },
    ariaLabel: {},
    dataTestId: {}
  },
  setup(e) {
    const t = N5(e);
    return (i, n) => (d(), v("div", pe(_e(a(t).rootAttrs.value)), [
      (d(!0), v(X, null, le(a(t).config.value.columns, (o) => (d(), v("div", {
        key: o.key,
        class: "v-funnel-chart__stage",
        role: "listitem",
        "data-test-id": "v-funnel-chart-stage"
      }, [
        y("div", H5, [
          y("span", K5, A(o.label), 1),
          y("span", F5, A(o.text), 1),
          o.caption ? (d(), v("span", U5, A(o.caption), 1)) : m("", !0),
          e.showDropoff && o.share !== null ? (d(), v("span", Z5, [
            o.dropoff !== null && o.dropoff !== 0 ? (d(), v("span", {
              key: 0,
              class: ve(["v-funnel-chart__delta", { "v-funnel-chart__delta--up": o.dropoff > 0 }])
            }, A(o.dropoff > 0 ? "+" : "−") + A(Math.abs(o.dropoff)) + "%", 3)) : m("", !0),
            y("span", j5, A(o.share) + "% " + A(e.shareLabel), 1)
          ])) : m("", !0)
        ]),
        y("div", G5, [
          y("span", {
            class: "v-funnel-chart__fill",
            style: be({ height: `${o.percent}%` })
          }, null, 4)
        ]),
        e.showConversion && o.conversion !== null ? (d(), U(a(Fe), {
          key: 0,
          class: "v-funnel-chart__conversion",
          variant: "neutral",
          size: "sm",
          dataTestId: "v-funnel-chart-conversion",
          ariaLabel: `${o.conversion}% convert to the next stage`
        }, {
          icon: N(() => [
            L(a(K), {
              icon: a(Zn),
              size: "sm"
            }, null, 8, ["icon"])
          ]),
          default: N(() => [
            re(" " + A(o.conversion) + "% ", 1)
          ]),
          _: 2
        }, 1032, ["ariaLabel"])) : m("", !0)
      ]))), 128))
    ], 16));
  }
}), W5 = ["steps", "feed"], q5 = ["sm", "md"], Y5 = ["complete", "current", "upcoming", "error"];
function X5(e) {
  const l = W5.includes(e.variant) ? e.variant : "steps", t = q5.includes(e.size) ? e.size : "md", i = (e.items ?? []).map((r, s, c) => ({
    ...r,
    state: Y5.includes(r.state) ? r.state : "complete",
    last: s === c.length - 1
  })), n = [];
  for (const r of i) {
    const s = n[n.length - 1];
    l === "feed" && (!s || s.label !== r.group) ? n.push({ key: `${n.length}-${r.group ?? ""}`, label: r.group, items: [r] }) : s ? s.items.push(r) : n.push({ key: "all", items: [r] });
  }
  const o = typeof e.progress == "number" && Number.isFinite(e.progress) ? Math.min(1, Math.max(0, e.progress)) : null;
  return { variant: l, size: t, items: i, sections: n, running: !!e.running, progress: o };
}
function Q5(e) {
  const l = g(() => X5(e)), t = g(() => ({
    class: [
      "v-timeline",
      `v-timeline--${l.value.variant}`,
      `v-timeline--${l.value.size}`,
      { "v-timeline--mono": e.mono, "v-timeline--progress": l.value.progress !== null }
    ],
    "aria-label": e.ariaLabel,
    "data-test-id": e.dataTestId ?? "v-timeline",
    "data-variant": l.value.variant
  }));
  return { config: l, rootAttrs: t };
}
const J5 = {
  key: 0,
  class: "v-timeline__group",
  "data-test-id": "v-timeline-group"
}, e8 = ["aria-current", "data-state"], t8 = {
  class: "v-timeline__marker",
  "aria-hidden": "true"
}, a8 = { class: "v-timeline__content" }, n8 = { class: "v-timeline__title" }, l8 = {
  key: 0,
  class: "v-timeline__sr"
}, i8 = {
  key: 0,
  class: "v-timeline__description"
}, o8 = {
  key: 0,
  class: "v-timeline__time",
  "data-test-id": "v-timeline-time"
}, T7 = /* @__PURE__ */ de({
  __name: "VTimeline",
  props: {
    items: {},
    variant: { default: "steps" },
    size: { default: "md" },
    running: { type: Boolean },
    progress: {},
    mono: { type: Boolean },
    ariaLabel: {},
    dataTestId: {}
  },
  setup(e) {
    const t = Q5(e), i = { complete: Se, current: ha, error: Te, upcoming: void 0 }, n = {
      complete: "Completed",
      current: "In progress",
      upcoming: "Upcoming",
      error: "Failed"
    };
    return (o, r) => (d(), v("div", pe(_e(a(t).rootAttrs.value)), [
      (d(!0), v(X, null, le(a(t).config.value.sections, (s) => (d(), v("section", {
        key: s.key,
        class: "v-timeline__section"
      }, [
        s.label ? (d(), v("h4", J5, A(s.label), 1)) : m("", !0),
        L(Mt, {
          tag: "ol",
          name: "v-timeline-item",
          class: "v-timeline__list",
          onBeforeLeave: a(jn)
        }, {
          default: N(() => [
            (d(!0), v(X, null, le(s.items, (c) => (d(), v("li", {
              key: c.id,
              class: ve(["v-timeline__item", [`v-timeline__item--${c.state}`, { "v-timeline__item--last": c.last }]]),
              "aria-current": c.state === "current" ? "step" : void 0,
              "data-test-id": "v-timeline-item",
              "data-state": c.state,
              style: be(
                c.state === "current" && a(t).config.value.progress !== null ? { "--v-timeline-progress": String(a(t).config.value.progress) } : void 0
              )
            }, [
              y("span", t8, [
                F(o.$slots, "marker", { item: c }, () => [
                  a(t).config.value.variant === "feed" ? (d(), U(a(Jt), {
                    key: 0,
                    size: "xs",
                    src: c.avatar?.src,
                    initials: c.avatar?.initials,
                    decorative: ""
                  }, null, 8, ["src", "initials"])) : c.state === "current" && a(t).config.value.running ? (d(), U(a(Le), {
                    key: 1,
                    class: "v-timeline__running",
                    size: "xs",
                    variant: "circular",
                    "inherit-color": "",
                    label: ""
                  })) : c.icon ?? i[c.state] ? (d(), U(a(K), {
                    key: 2,
                    icon: c.icon ?? i[c.state],
                    size: "sm"
                  }, null, 8, ["icon"])) : m("", !0)
                ])
              ]),
              y("div", a8, [
                y("p", n8, [
                  a(t).config.value.variant === "steps" ? (d(), v("span", l8, A(n[c.state]) + ": ", 1)) : m("", !0),
                  F(o.$slots, "title", { item: c }, () => [
                    re(A(c.title), 1)
                  ])
                ]),
                c.description || o.$slots.description ? (d(), v("p", i8, [
                  F(o.$slots, "description", { item: c }, () => [
                    re(A(c.description), 1)
                  ])
                ])) : m("", !0),
                F(o.$slots, "extra", { item: c })
              ]),
              c.time ? (d(), v("span", o8, A(c.time), 1)) : m("", !0)
            ], 14, e8))), 128))
          ]),
          _: 2
        }, 1032, ["onBeforeLeave"])
      ]))), 128))
    ], 16));
  }
}), s8 = ["inline", "stacked", "grid"], r8 = ["sm", "md"];
function d8(e) {
  const l = s8.includes(e.layout) ? e.layout : "inline", t = r8.includes(e.size) ? e.size : "md", i = Math.max(1, Math.floor(e.columns ?? 2)), n = (e.items ?? []).map((o) => ({ ...o, key: o.key ?? o.label }));
  return { layout: l, size: t, columns: i, rows: n };
}
function u8(e) {
  const l = g(() => d8(e)), t = g(() => ({
    class: [
      "v-description-list",
      `v-description-list--${l.value.layout}`,
      `v-description-list--${l.value.size}`,
      { "v-description-list--dividers": e.dividers }
    ],
    "aria-label": e.ariaLabel,
    "data-test-id": e.dataTestId ?? "v-description-list",
    "data-layout": l.value.layout,
    style: { "--v-description-columns": String(l.value.columns) }
  }));
  return { config: l, rootAttrs: t };
}
const c8 = { class: "v-description-list__label" }, v8 = {
  key: 0,
  class: "v-description-list__hint"
}, f8 = { class: "v-description-list__value" }, g8 = {
  key: 0,
  class: "v-description-list__row v-description-list__row--total",
  "data-test-id": "v-description-list-total"
}, h8 = { class: "v-description-list__label" }, m8 = { class: "v-description-list__value" }, E7 = /* @__PURE__ */ de({
  __name: "VDescriptionList",
  props: {
    items: {},
    layout: { default: "inline" },
    size: { default: "md" },
    dividers: { type: Boolean, default: !1 },
    total: {},
    columns: { default: 2 },
    ariaLabel: {},
    dataTestId: {}
  },
  setup(e) {
    const t = u8(e);
    return (i, n) => (d(), v("dl", pe(_e(a(t).rootAttrs.value)), [
      (d(!0), v(X, null, le(a(t).config.value.rows, (o) => (d(), v("div", {
        key: o.key,
        class: "v-description-list__row",
        "data-test-id": "v-description-list-row"
      }, [
        y("dt", c8, A(o.label), 1),
        o.hint ? (d(), v("dd", v8, A(o.hint), 1)) : m("", !0),
        y("dd", f8, [
          F(i.$slots, `value-${o.key}`, { item: o }, () => [
            F(i.$slots, "value", { item: o }, () => [
              re(A(o.value), 1)
            ])
          ])
        ])
      ]))), 128)),
      e.total ? (d(), v("div", g8, [
        y("dt", h8, A(e.total.label), 1),
        y("dd", m8, [
          L(Ie, {
            name: "v-description-list-roll",
            mode: "out-in"
          }, {
            default: N(() => [
              (d(), v("span", {
                key: String(e.total.value),
                class: "v-description-list__total-value"
              }, A(e.total.value), 1))
            ]),
            _: 1
          })
        ])
      ])) : m("", !0)
    ], 16));
  }
}), b8 = ["sm", "md", "lg"];
function p8(e, l, t) {
  const i = e + l;
  if (i === 0) return Array.from({ length: t }, () => "neutral");
  let n = Math.round(e / i * t), o = Math.round(l / i * t);
  for (e > 0 && n === 0 && (n = 1), l > 0 && o === 0 && (o = 1); n + o > t; )
    n >= o ? n -= 1 : o -= 1;
  return [
    ...Array.from({ length: n }, () => "add"),
    ...Array.from({ length: o }, () => "del"),
    ...Array.from({ length: t - n - o }, () => "neutral")
  ];
}
const Dl = new Intl.NumberFormat("en-US");
function y8(e) {
  const l = b8.includes(e.size) ? e.size : "md", t = Math.max(0, Math.floor(e.additions ?? 0)), i = Math.max(0, Math.floor(e.deletions ?? 0)), n = Math.max(1, Math.floor(e.blockCount ?? 5));
  return {
    size: l,
    additions: t,
    deletions: i,
    additionsText: `+${Dl.format(t)}`,
    deletionsText: `−${Dl.format(i)}`,
    label: `${t} additions, ${i} deletions`,
    blocks: e.blocks ? p8(t, i, n) : []
  };
}
const _8 = ["aria-label", "data-test-id"], k8 = {
  class: "v-diff-stat__add",
  "aria-hidden": "true",
  "data-test-id": "v-diff-stat-add"
}, w8 = {
  class: "v-diff-stat__del",
  "aria-hidden": "true",
  "data-test-id": "v-diff-stat-del"
}, $8 = {
  key: 0,
  class: "v-diff-stat__blocks",
  "aria-hidden": "true"
}, B7 = /* @__PURE__ */ de({
  __name: "VDiffStat",
  props: {
    additions: { default: 0 },
    deletions: { default: 0 },
    size: { default: "md" },
    blocks: { type: Boolean, default: !1 },
    blockCount: { default: 5 },
    dataTestId: {}
  },
  setup(e) {
    const l = e, t = g(() => y8(l));
    return (i, n) => (d(), v("span", {
      class: ve(["v-diff-stat", `v-diff-stat--${t.value.size}`]),
      role: "img",
      "aria-label": t.value.label,
      "data-test-id": e.dataTestId ?? "v-diff-stat"
    }, [
      y("span", k8, A(t.value.additionsText), 1),
      y("span", w8, A(t.value.deletionsText), 1),
      t.value.blocks.length ? (d(), v("span", $8, [
        (d(!0), v(X, null, le(t.value.blocks, (o, r) => (d(), v("span", {
          key: r,
          class: ve(["v-diff-stat__block", `v-diff-stat__block--${o}`])
        }, null, 2))), 128))
      ])) : m("", !0)
    ], 10, _8));
  }
}), C8 = ["sm", "md", "lg"], z8 = ["neutral", "primary", "warning", "danger"];
function I8(e) {
  if (e == null || e === "") return null;
  if (e instanceof Date) return Number.isNaN(e.getTime()) ? null : e;
  if (typeof e == "string") {
    const t = e.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (t) return new Date(Number(t[1]), Number(t[2]) - 1, Number(t[3]));
  }
  const l = new Date(e);
  return Number.isNaN(l.getTime()) ? null : l;
}
function x8(e) {
  const l = C8.includes(e.size) ? e.size : "md", t = z8.includes(e.tone) ? e.tone : "neutral", i = I8(e.date), n = e.locale ?? "en-US", o = e.month ?? (i ? new Intl.DateTimeFormat(n, { month: "short" }).format(i).replace(".", "") : ""), r = e.day !== void 0 ? String(e.day) : i ? String(i.getDate()) : "", s = i ? new Intl.DateTimeFormat(n, { dateStyle: "long" }).format(i) : `${o} ${r}`.trim(), c = i ? `${i.getFullYear()}-${String(i.getMonth() + 1).padStart(2, "0")}-${String(i.getDate()).padStart(2, "0")}` : void 0;
  return { size: l, tone: t, month: o, day: r, label: s, datetime: c };
}
const L8 = ["datetime", "data-test-id"], S8 = {
  class: "v-date-tile__sr",
  "data-test-id": "v-date-tile-label"
}, D7 = /* @__PURE__ */ de({
  __name: "VDateTile",
  props: {
    date: {},
    month: {},
    day: {},
    locale: {},
    size: { default: "md" },
    tone: { default: "neutral" },
    dataTestId: {}
  },
  setup(e) {
    const l = e, t = g(() => x8(l));
    return (i, n) => (d(), v("time", {
      class: ve(["v-date-tile", [`v-date-tile--${t.value.size}`, `v-date-tile--${t.value.tone}`]]),
      datetime: t.value.datetime,
      "data-test-id": e.dataTestId ?? "v-date-tile"
    }, [
      L(Ie, {
        name: "v-date-tile-roll",
        mode: "out-in"
      }, {
        default: N(() => [
          (d(), v("span", {
            key: t.value.month,
            class: "v-date-tile__month",
            "aria-hidden": "true",
            "data-test-id": "v-date-tile-month"
          }, A(t.value.month), 1))
        ]),
        _: 1
      }),
      L(Ie, {
        name: "v-date-tile-roll",
        mode: "out-in"
      }, {
        default: N(() => [
          (d(), v("span", {
            key: t.value.day,
            class: "v-date-tile__day",
            "aria-hidden": "true",
            "data-test-id": "v-date-tile-day"
          }, A(t.value.day), 1))
        ]),
        _: 1
      }),
      y("span", S8, A(t.value.label), 1)
    ], 10, L8));
  }
}), A8 = ["success", "warning", "error", "neutral", "active"];
function M8(e) {
  const l = e.nodes ?? [], t = e.edges ?? [], i = [];
  return l.forEach((n, o) => {
    i.push({ kind: "node", key: `node-${n.id}`, node: n, index: o });
    const r = l[o + 1];
    if (!r) return;
    const s = t[o] ?? {}, c = A8.includes(s.status) ? s.status : "success";
    i.push({ kind: "edge", key: `edge-${n.id}-${r.id}`, edge: { ...s, status: c }, from: n, to: r, index: o });
  }), { segments: i };
}
const V8 = ["data-test-id"], T8 = ["aria-label"], E8 = {
  key: 0,
  class: "v-flow-path__node",
  "data-test-id": "v-flow-path-node"
}, B8 = {
  class: "v-flow-path__node-icon",
  "aria-hidden": "true"
}, D8 = { class: "v-flow-path__node-text" }, R8 = { class: "v-flow-path__node-title" }, P8 = {
  key: 0,
  class: "v-flow-path__node-subtitle"
}, O8 = ["aria-label", "data-status"], N8 = { class: "v-flow-path__metric-value" }, H8 = { class: "v-flow-path__metric-label" }, R7 = /* @__PURE__ */ de({
  __name: "VFlowPath",
  props: {
    nodes: {},
    edges: {},
    animated: { type: Boolean, default: !0 },
    ariaLabel: {},
    dataTestId: {}
  },
  setup(e) {
    const l = e, t = g(() => M8(l));
    return (i, n) => (d(), v("div", {
      class: ve(["v-flow-path", { "v-flow-path--animated": e.animated }]),
      "data-test-id": e.dataTestId ?? "v-flow-path"
    }, [
      y("ol", {
        class: "v-flow-path__list",
        "aria-label": e.ariaLabel
      }, [
        (d(!0), v(X, null, le(t.value.segments, (o) => (d(), v(X, {
          key: o.key
        }, [
          o.kind === "node" ? (d(), v("li", E8, [
            F(i.$slots, "node", {
              node: o.node,
              index: o.index
            }, () => [
              y("span", B8, [
                L(a(K), {
                  icon: o.node.icon ?? a(da),
                  size: "sm"
                }, null, 8, ["icon"])
              ]),
              y("span", D8, [
                y("span", R8, A(o.node.title), 1),
                o.node.subtitle ? (d(), v("span", P8, A(o.node.subtitle), 1)) : m("", !0)
              ])
            ])
          ])) : (d(), v("li", {
            key: 1,
            class: ve(["v-flow-path__edge", `v-flow-path__edge--${o.edge.status}`]),
            "aria-label": `${o.edge.label ?? "Edge"} from ${o.from.title} to ${o.to.title}: ${o.edge.status}`,
            "data-test-id": "v-flow-path-edge",
            "data-status": o.edge.status
          }, [
            n[0] || (n[0] = y("span", {
              class: "v-flow-path__line",
              "aria-hidden": "true"
            }, null, -1)),
            o.edge.metrics?.length || i.$slots.edge ? (d(), U(a(Fe), {
              key: 0,
              class: "v-flow-path__chip",
              variant: "outlined",
              size: "md"
            }, {
              default: N(() => [
                F(i.$slots, "edge", {
                  edge: o.edge,
                  from: o.from,
                  to: o.to
                }, () => [
                  (d(!0), v(X, null, le(o.edge.metrics, (r) => (d(), v("span", {
                    key: r.label,
                    class: "v-flow-path__metric"
                  }, [
                    y("span", N8, A(r.value), 1),
                    y("span", H8, A(r.label), 1)
                  ]))), 128))
                ])
              ]),
              _: 2
            }, 1024)) : m("", !0)
          ], 10, O8))
        ], 64))), 128))
      ], 8, T8)
    ], 10, V8));
  }
}), K8 = ["compact", "default"];
function F8(e, l) {
  const t = e.filter((o) => !o.minWidth || l >= o.minWidth), i = new Set(t.map((o) => o.key)), n = /* @__PURE__ */ new Map();
  for (const o of e)
    i.has(o.key) || !o.collapseInto || !i.has(o.collapseInto) || n.set(o.collapseInto, [...n.get(o.collapseInto) ?? [], o]);
  return { visible: t, collapsed: n };
}
function U8(e, l) {
  const t = K8.includes(e.size) ? e.size : "default", i = e.containerWidth ?? l, { visible: n, collapsed: o } = F8(e.columns ?? [], i), r = new Set(e.collapsed ?? []), s = e.showHeader ?? "auto", c = s === "auto" ? i >= (e.headerMinWidth ?? 640) : s, u = (e.groups ?? []).map((f) => ({
    ...f,
    count: f.count ?? f.rows.length,
    collapsed: e.collapsible !== !1 && r.has(f.id)
  }));
  return { size: t, width: i, visible: n, collapsed: o, groups: u, showHeader: c };
}
function Z8(e, l, t) {
  const i = T(Number.POSITIVE_INFINITY);
  let n;
  De(() => {
    !t.value || typeof ResizeObserver > "u" || (n = new ResizeObserver(([u]) => {
      i.value = Math.round(u.contentRect.width);
    }), n.observe(t.value));
  }), xe(() => n?.disconnect());
  const o = g(() => U8(e, i.value)), r = g(() => ({
    class: [
      "v-grouped-table",
      `v-grouped-table--${o.value.size}`,
      { "v-grouped-table--interactive": e.interactive }
    ],
    "data-test-id": e.dataTestId ?? "v-grouped-table",
    "data-visible-columns": o.value.visible.map((u) => u.key).join(",")
  }));
  function s(u) {
    if (e.collapsible === !1) return;
    const f = new Set(e.collapsed ?? []), h = !f.has(u);
    h ? f.add(u) : f.delete(u), l("update:collapsed", [...f]), l("group-toggle", u, h);
  }
  function c(u, f) {
    e.interactive && l("row-click", u, f);
  }
  return { config: o, rootAttrs: r, toggleGroup: s, onRowActivate: c };
}
const j8 = ["aria-label"], G8 = ["data-col"], W8 = ["data-group"], q8 = { class: "v-grouped-table__group-row" }, Y8 = ["colspan"], X8 = { class: "v-grouped-table__group-label" }, Q8 = ["tabindex", "onClick", "onKeydown"], J8 = ["data-col"], e6 = { class: "v-grouped-table__cell-inner" }, t6 = ["data-inline-col"], P7 = /* @__PURE__ */ de({
  __name: "VGroupedTable",
  props: {
    columns: {},
    groups: {},
    collapsed: {},
    collapsible: { type: Boolean, default: !0 },
    showHeader: { type: [Boolean, String], default: "auto" },
    headerMinWidth: { default: 640 },
    size: { default: "default" },
    interactive: { type: Boolean, default: !1 },
    containerWidth: { default: void 0 },
    ariaLabel: {},
    dataTestId: {}
  },
  emits: ["update:collapsed", "group-toggle", "row-click"],
  setup(e, { emit: l }) {
    const t = e, i = l, n = T(null), o = Z8(t, i, n), r = /* @__PURE__ */ new Set();
    function s(c) {
      r.add(c), o.toggleGroup(c);
    }
    return (c, u) => (d(), v("div", oe({
      ref_key: "root",
      ref: n
    }, a(o).rootAttrs.value), [
      y("table", {
        class: "v-grouped-table__table",
        "aria-label": e.ariaLabel
      }, [
        y("colgroup", null, [
          (d(!0), v(X, null, le(a(o).config.value.visible, (f) => (d(), v("col", {
            key: f.key,
            style: be({ width: f.width })
          }, null, 4))), 128))
        ]),
        y("thead", {
          class: ve({ "v-grouped-table__head--hidden": !a(o).config.value.showHeader })
        }, [
          y("tr", null, [
            (d(!0), v(X, null, le(a(o).config.value.visible, (f) => (d(), v("th", {
              key: f.key,
              scope: "col",
              class: ve(["v-grouped-table__th", `v-grouped-table__cell--${f.align ?? "start"}`]),
              "data-col": f.key
            }, [
              f.icon ? (d(), U(a(K), {
                key: 0,
                icon: f.icon,
                size: "sm",
                "aria-hidden": "true"
              }, null, 8, ["icon"])) : m("", !0),
              y("span", {
                class: ve({ "v-grouped-table__sr": f.iconOnlyHeader && f.icon })
              }, A(f.label), 3)
            ], 10, G8))), 128))
          ])
        ], 2),
        (d(!0), v(X, null, le(a(o).config.value.groups, (f) => (d(), v("tbody", {
          key: f.id,
          class: ve(["v-grouped-table__group", { "v-grouped-table__group--collapsed": f.collapsed }]),
          "data-test-id": "v-grouped-table-group",
          "data-group": f.id
        }, [
          y("tr", q8, [
            y("th", {
              colspan: a(o).config.value.visible.length,
              scope: "rowgroup",
              class: "v-grouped-table__group-cell"
            }, [
              (d(), U(Ye(e.collapsible ? ae : "div"), oe({ ref_for: !0 }, e.collapsible ? { variant: "ghost", "aria-expanded": !f.collapsed } : {}, {
                class: "v-grouped-table__group-toggle",
                "data-test-id": "v-grouped-table-group-toggle",
                onClick: (h) => s(f.id)
              }), {
                default: N(() => [
                  F(c.$slots, "group-header", { group: f }, () => [
                    f.icon ? (d(), v("span", {
                      key: 0,
                      class: "v-grouped-table__group-icon",
                      style: be({ color: f.color }),
                      "aria-hidden": "true"
                    }, [
                      L(a(K), {
                        icon: f.icon,
                        size: "sm"
                      }, null, 8, ["icon"])
                    ], 4)) : m("", !0),
                    y("span", X8, A(f.label), 1),
                    L(a(Fe), {
                      variant: "neutral",
                      size: "sm",
                      class: "v-grouped-table__group-count",
                      "data-test-id": "v-grouped-table-group-count"
                    }, {
                      default: N(() => [
                        re(A(f.count), 1)
                      ]),
                      _: 2
                    }, 1024)
                  ]),
                  e.collapsible ? (d(), U(a(K), {
                    key: 0,
                    class: "v-grouped-table__chevron",
                    icon: a(Ze),
                    size: "sm",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : m("", !0)
                ]),
                _: 2
              }, 1040, ["onClick"]))
            ], 8, Y8)
          ]),
          f.collapsed ? m("", !0) : (d(!0), v(X, { key: 0 }, le(f.rows, (h) => (d(), v("tr", {
            key: h.id,
            class: ve(["v-grouped-table__row", { "v-grouped-table__row--enter": a(r).has(f.id) }]),
            tabindex: e.interactive ? 0 : void 0,
            "data-test-id": "v-grouped-table-row",
            onClick: (b) => a(o).onRowActivate(h, f),
            onKeydown: bn((b) => a(o).onRowActivate(h, f), ["enter"])
          }, [
            (d(!0), v(X, null, le(a(o).config.value.visible, (b) => (d(), v("td", {
              key: b.key,
              class: ve(["v-grouped-table__cell", `v-grouped-table__cell--${b.align ?? "start"}`]),
              "data-col": b.key
            }, [
              y("span", e6, [
                F(c.$slots, `cell-${b.key}`, {
                  row: h,
                  group: f,
                  value: h[b.key]
                }, () => [
                  re(A(h[b.key]), 1)
                ]),
                (d(!0), v(X, null, le(a(o).config.value.collapsed.get(b.key) ?? [], (_) => (d(), v("span", {
                  key: _.key,
                  class: "v-grouped-table__inline",
                  "data-inline-col": _.key
                }, [
                  F(c.$slots, `cell-${_.key}`, {
                    row: h,
                    group: f,
                    value: h[_.key],
                    inline: !0
                  }, () => [
                    re(A(h[_.key]), 1)
                  ])
                ], 8, t6))), 128))
              ])
            ], 10, J8))), 128))
          ], 42, Q8))), 128))
        ], 10, W8))), 128))
      ], 8, j8)
    ], 16));
  }
}), a6 = {
  width: 24,
  height: 24,
  body: '<path fill="currentColor" fill-rule="evenodd" d="M12 1C18.0751 1 23 5.92487 23 12C23 18.0751 18.0751 23 12 23C5.92487 23 1 18.0751 1 12C1 5.92487 5.92487 1 12 1ZM17.1305 7.87822C16.6764 7.47461 15.9818 7.51547 15.5782 7.96953L10.5326 13.6436L8.42178 11.2695C8.01817 10.8155 7.32359 10.7746 6.86953 11.1782C6.41547 11.5818 6.37461 12.2764 6.77822 12.7305L9.71084 16.0305C9.91958 16.2653 10.2195 16.4 10.5337 16.4C10.8478 16.3999 11.1468 16.2652 11.3555 16.0305L17.2218 9.43047C17.6254 8.97641 17.5845 8.28183 17.1305 7.87822Z" clip-rule="evenodd"/>'
};
function n6(e, l) {
  const t = e.find((f) => f.id === l.from), i = e.find((f) => f.id === l.to);
  if (!t || !i) return null;
  const n = t.items.findIndex((f) => f.id === l.itemId);
  if (n < 0) return null;
  const o = e.map((f) => ({ ...f, items: [...f.items] })), r = o.find((f) => f.id === l.from), s = o.find((f) => f.id === l.to), [c] = r.items.splice(n, 1), u = Math.max(0, Math.min(l.index, s.items.length));
  return s.items.splice(u, 0, c), o;
}
function l6(e, l) {
  for (let t = 0; t < e.length; t += 1) {
    const i = e[t].items.findIndex((n) => n.id === l);
    if (i >= 0) return { columnIndex: t, index: i };
  }
  return null;
}
function i6(e, l, t) {
  const i = l6(e, l);
  if (!i) return null;
  const { columnIndex: n, index: o } = i, r = e[n];
  if (t === "ArrowLeft" || t === "ArrowRight") {
    const s = e[n + (t === "ArrowLeft" ? -1 : 1)];
    return s ? { itemId: l, from: r.id, to: s.id, index: Math.min(o, s.items.length) } : null;
  }
  if (t === "ArrowUp" || t === "ArrowDown") {
    const s = o + (t === "ArrowUp" ? -1 : 1);
    return s < 0 || s >= r.items.length ? null : { itemId: l, from: r.id, to: r.id, index: s };
  }
  return null;
}
const o6 = "[data-kanban-card]", Rl = "v-kanban-card-leave-active";
function s6(e, l) {
  const t = T(null), i = T(null), n = T(""), o = g(() => e.columns ?? []), r = g(() => ({
    class: ["v-kanban", `v-kanban--${e.size ?? "md"}`, { "v-kanban--dragging": t.value !== null }],
    "data-test-id": e.dataTestId ?? "v-kanban",
    style: e.columnWidth ? { "--v-kanban-column-width": e.columnWidth } : void 0
  }));
  function s(w) {
    const z = n6(o.value, w);
    if (!z) return !1;
    l("move", w), l("update:columns", z);
    const B = z.find((H) => H.id === w.to)?.items[w.index], V = z.find((H) => H.id === w.to);
    return n.value = `${B?.title ?? "Item"} moved to ${V?.title ?? w.to}, position ${w.index + 1}`, !0;
  }
  function c(w) {
    return o.value.find((z) => z.items.some((B) => B.id === w));
  }
  function u(w, z) {
    e.draggable && (t.value = z.id, w.dataTransfer?.setData("text/plain", String(z.id)), w.dataTransfer && (w.dataTransfer.effectAllowed = "move"));
  }
  function f(w, z) {
    const B = [...w.querySelectorAll(o6)].filter(
      (H) => H.dataset.kanbanCard !== String(t.value) && !H.classList.contains(Rl)
    ), V = B.findIndex((H) => {
      const I = H.getBoundingClientRect();
      return z < I.top + I.height / 2;
    });
    return V === -1 ? B.length : V;
  }
  function h(w, z) {
    if (!e.draggable || t.value === null) return;
    w.preventDefault(), w.dataTransfer && (w.dataTransfer.dropEffect = "move");
    const B = w.currentTarget;
    i.value = { columnId: z, index: f(B, w.clientY) };
  }
  function b(w, z) {
    if (!e.draggable || t.value === null) return;
    w.preventDefault();
    const B = c(t.value), V = i.value?.columnId === z ? i.value.index : 0;
    B && s({ itemId: t.value, from: B.id, to: z, index: V }), _();
  }
  function _() {
    t.value = null, i.value = null;
  }
  async function $(w, z, B) {
    if (w.key === "Enter") {
      l("item-click", z, B);
      return;
    }
    if (!e.draggable || !w.altKey) return;
    const V = i6(o.value, z.id, w.key);
    if (!V) return;
    w.preventDefault();
    const H = w.currentTarget.closest(".v-kanban");
    s(V) && (await Ce(), H?.querySelector(`[data-kanban-card="${String(z.id)}"]:not(.${Rl})`)?.focus());
  }
  function k(w, z) {
    if (i.value?.columnId !== w.id || z?.id === t.value) return !1;
    const B = w.items.findIndex((I) => I.id === t.value);
    if (B !== -1 && i.value.index === B) return !1;
    const V = w.items.filter((I) => I.id !== t.value), H = z ? V.findIndex((I) => I.id === z.id) : V.length;
    return i.value.index === H;
  }
  return {
    columns: o,
    rootAttrs: r,
    draggingId: t,
    dropTarget: i,
    announcement: n,
    onDragStart: u,
    onDragOver: h,
    onDrop: b,
    onDragEnd: _,
    onCardKeydown: $,
    dropLineBefore: k
  };
}
const r6 = ["aria-label"], d6 = ["aria-labelledby", "data-column"], u6 = { class: "v-kanban__column-header" }, c6 = ["id"], v6 = { class: "v-kanban__column-actions" }, f6 = {
  key: 0,
  class: "v-kanban__drop-line",
  "aria-hidden": "true"
}, g6 = ["draggable", "data-kanban-card", "aria-describedby", "onDragstart", "onClick", "onKeydown"], h6 = {
  key: 0,
  class: "v-kanban__tags"
}, m6 = { class: "v-kanban__card-title" }, b6 = {
  key: 1,
  class: "v-kanban__progress"
}, p6 = { class: "v-kanban__card-footer" }, y6 = {
  key: 0,
  class: "v-kanban__code"
}, _6 = ["data-level", "aria-label"], k6 = {
  key: "v-kanban-drop-end",
  class: "v-kanban__drop-line",
  "aria-hidden": "true"
}, w6 = {
  key: "v-kanban-add-row",
  class: "v-kanban__add-row"
}, $6 = ["id"], C6 = {
  class: "v-kanban__sr",
  "aria-live": "polite",
  "data-test-id": "v-kanban-live"
};
let Pl = 0;
const O7 = /* @__PURE__ */ de({
  __name: "VKanbanBoard",
  props: {
    columns: {},
    draggable: { type: Boolean, default: !0 },
    addable: { type: Boolean, default: !0 },
    addLabel: { default: "Add task" },
    size: { default: "md" },
    columnWidth: {},
    ariaLabel: {},
    dataTestId: {}
  },
  emits: ["update:columns", "move", "add", "item-click", "column-menu"],
  setup(e, { emit: l }) {
    const t = e, i = l, n = s6(t, i);
    Pl += 1;
    const o = `v-kanban-${Pl}`;
    return (r, s) => (d(), v("div", oe(a(n).rootAttrs.value, {
      role: "region",
      "aria-label": e.ariaLabel ?? "Board"
    }), [
      (d(!0), v(X, null, le(a(n).columns.value, (c) => (d(), v("section", {
        key: c.id,
        class: "v-kanban__column",
        "aria-labelledby": `${o}-col-${c.id}`,
        "data-test-id": "v-kanban-column",
        "data-column": c.id
      }, [
        y("header", u6, [
          c.icon ? (d(), v("span", {
            key: 0,
            class: "v-kanban__column-icon",
            style: be({ color: c.color }),
            "aria-hidden": "true"
          }, [
            L(a(K), {
              icon: c.icon,
              size: "sm"
            }, null, 8, ["icon"])
          ], 4)) : m("", !0),
          y("h3", {
            id: `${o}-col-${c.id}`,
            class: "v-kanban__column-title"
          }, A(c.title), 9, c6),
          L(a(Fe), {
            variant: "neutral",
            size: "sm",
            class: "v-kanban__column-count",
            count: c.items.length,
            "aria-label": `${c.items.length} items`
          }, null, 8, ["count", "aria-label"]),
          y("span", v6, [
            e.addable ? (d(), U(a(ae), {
              key: 0,
              variant: "icon",
              size: "sm",
              "aria-label": `${e.addLabel} to ${c.title}`,
              onClick: (u) => i("add", c.id)
            }, {
              icon: N(() => [
                L(a(K), {
                  icon: a(Oe),
                  size: "sm"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["aria-label", "onClick"])) : m("", !0),
            L(a(ae), {
              variant: "icon",
              size: "sm",
              "aria-label": `${c.title} options`,
              onClick: (u) => i("column-menu", c.id)
            }, {
              icon: N(() => [
                L(a(K), {
                  icon: a(qe),
                  size: "sm"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["aria-label", "onClick"])
          ])
        ]),
        L(Mt, {
          tag: "ul",
          name: "v-kanban-card",
          class: ve(["v-kanban__list", { "v-kanban__list--over": a(n).dropTarget.value?.columnId === c.id }]),
          onBeforeLeave: a(jn),
          onDragover: (u) => a(n).onDragOver(u, c.id),
          onDrop: (u) => a(n).onDrop(u, c.id)
        }, {
          default: N(() => [
            (d(!0), v(X, null, le(c.items, (u) => (d(), v(X, {
              key: u.id
            }, [
              a(n).dropLineBefore(c, u) ? (d(), v("li", f6)) : m("", !0),
              y("li", {
                class: ve(["v-kanban__card", { "v-kanban__card--dragging": a(n).draggingId.value === u.id, "v-kanban__card--done": u.done }]),
                draggable: e.draggable,
                tabindex: "0",
                "data-kanban-card": String(u.id),
                "aria-describedby": e.draggable ? `${o}-hint` : void 0,
                "data-test-id": "v-kanban-card",
                onDragstart: (f) => a(n).onDragStart(f, u),
                onDragend: s[0] || (s[0] = //@ts-ignore
                (...f) => a(n).onDragEnd && a(n).onDragEnd(...f)),
                onClick: (f) => i("item-click", u, c),
                onKeydown: (f) => a(n).onCardKeydown(f, u, c)
              }, [
                F(r.$slots, "card", {
                  item: u,
                  column: c
                }, () => [
                  u.tags?.length ? (d(), v("div", h6, [
                    (d(!0), v(X, null, le(u.tags, (f) => (d(), U(a(zt), {
                      key: f.label,
                      class: "v-kanban__tag",
                      size: "sm",
                      variant: "outline",
                      interactive: !1
                    }, {
                      icon: N(() => [
                        y("span", {
                          class: "v-kanban__tag-dot",
                          style: be({ background: f.color })
                        }, null, 4)
                      ]),
                      default: N(() => [
                        re(" " + A(f.label), 1)
                      ]),
                      _: 2
                    }, 1024))), 128))
                  ])) : m("", !0),
                  y("p", m6, [
                    u.done ? (d(), U(a(K), {
                      key: 0,
                      class: "v-kanban__done-mark",
                      icon: a(a6),
                      size: "sm",
                      "aria-label": "Done"
                    }, null, 8, ["icon"])) : m("", !0),
                    re(" " + A(u.title), 1)
                  ]),
                  u.progress ? (d(), v("div", b6, [
                    L(a(K), {
                      icon: a(Qa),
                      size: "sm",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    y("span", null, A(u.progress.done) + "/" + A(u.progress.total), 1),
                    L(a(an), {
                      class: "v-kanban__progress-bar",
                      size: "sm",
                      value: u.progress.total ? u.progress.done / u.progress.total * 100 : 0,
                      label: !1,
                      "aria-label": `${u.progress.done} of ${u.progress.total} done`
                    }, null, 8, ["value", "aria-label"])
                  ])) : m("", !0),
                  y("div", p6, [
                    u.code ? (d(), v("span", y6, A(u.code), 1)) : m("", !0),
                    u.priority !== void 0 ? (d(), v("span", {
                      key: 1,
                      class: "v-kanban__priority",
                      "data-level": u.priority,
                      role: "img",
                      "aria-label": `Priority ${u.priority} of 3`
                    }, [
                      (d(), v(X, null, le(3, (f) => y("span", {
                        key: f,
                        class: ve(["v-kanban__priority-bar", { "is-on": f <= u.priority }])
                      }, null, 2)), 64))
                    ], 8, _6)) : m("", !0),
                    u.due ? (d(), v("span", {
                      key: 2,
                      class: ve(["v-kanban__due", `v-kanban__due--${u.dueTone ?? "default"}`])
                    }, [
                      L(a(K), {
                        icon: a(vt),
                        size: "sm",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      re(" " + A(u.due), 1)
                    ], 2)) : m("", !0),
                    u.assignee ? (d(), U(a(Jt), {
                      key: 3,
                      class: "v-kanban__assignee",
                      size: "xs",
                      src: u.assignee.src,
                      initials: u.assignee.initials,
                      alt: u.assignee.name,
                      "aria-label": u.assignee.name
                    }, null, 8, ["src", "initials", "alt", "aria-label"])) : m("", !0)
                  ])
                ])
              ], 42, g6)
            ], 64))), 128)),
            a(n).dropLineBefore(c, null) ? (d(), v("li", k6)) : m("", !0),
            e.addable ? (d(), v("li", w6, [
              L(a(ae), {
                variant: "ghost",
                size: "sm",
                class: "v-kanban__add",
                onClick: (u) => i("add", c.id)
              }, {
                icon: N(() => [
                  L(a(K), {
                    icon: a(Oe),
                    size: "sm",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                default: N(() => [
                  re(" " + A(e.addLabel), 1)
                ]),
                _: 1
              }, 8, ["onClick"])
            ])) : m("", !0)
          ]),
          _: 2
        }, 1032, ["onBeforeLeave", "class", "onDragover", "onDrop"])
      ], 8, d6))), 128)),
      y("p", {
        id: `${o}-hint`,
        class: "v-kanban__sr"
      }, "Use Alt plus arrow keys to move a card between columns or reorder it.", 8, $6),
      y("p", C6, A(a(n).announcement.value), 1)
    ], 16, r6));
  }
}), la = {
  bell: _t,
  search: et,
  sun: ba,
  close: Te,
  dashboard: lt,
  folder: Pe,
  file: Ee,
  users: ct,
  chart: it,
  settings: We,
  plus: Oe,
  upload: oo,
  userPlus: On
}, Ol = {
  dashboard: lt,
  projects: Pe,
  documents: Ee,
  team: ct,
  analytics: it,
  settings: We
}, z6 = [
  { value: "dashboard", label: "Dashboard", icon: "dashboard" },
  { value: "projects", label: "Projects", icon: "projects" },
  { value: "documents", label: "Documents", icon: "documents" },
  { value: "team", label: "Team", icon: "team" },
  { value: "analytics", label: "Analytics", icon: "analytics" },
  { value: "settings", label: "Settings", icon: "settings" }
], I6 = [
  { name: "new-project", label: "New project", icon: "plus" },
  { name: "import-data", label: "Import data", icon: "upload" },
  { name: "invite-team", label: "Invite team", icon: "userPlus" },
  { name: "view-analytics", label: "View analytics", icon: "chart" }
], x6 = [
  { keys: "⌘K", label: "Search" },
  { keys: "⌘N", label: "New item" },
  { keys: "⌘/", label: "Command menu" },
  { keys: "⌘?", label: "Help" }
];
function L6(e) {
  return {
    variant: e.variant ?? "dashboard",
    layoutMode: e.layoutMode ?? "desktop",
    brandName: e.brandName ?? "VueUI Nova",
    searchPlaceholder: e.searchPlaceholder ?? "Search anything…",
    searchShortcut: e.searchShortcut ?? "⌘K",
    navItems: e.navItems ?? z6,
    quickActions: e.quickActions ?? I6,
    shortcuts: e.shortcuts ?? x6,
    userAvatar: e.userAvatar ?? "JD",
    showUtility: e.showUtility !== !1,
    showBuiltInTopBar: e.showBuiltInTopBar !== !1
  };
}
function S6(e) {
  if (e)
    return Ol[e.toLowerCase()] ?? Ol[e];
}
function A6(e) {
  return e ? la[e] ?? Oe : Oe;
}
function M6(e, l) {
  const t = g(() => L6(e)), i = T(!!e.sidebarCollapsed), n = T(!!e.utilityOpen), o = T(e.searchQuery ?? ""), r = T(!1), s = T(e.activeNavItem ?? "dashboard");
  ce(() => e.sidebarCollapsed, (z) => {
    z !== void 0 && (i.value = z);
  }), ce(() => e.utilityOpen, (z) => {
    z !== void 0 && (n.value = z);
  }), ce(() => e.searchQuery, (z) => {
    z !== void 0 && (o.value = z);
  }), ce(() => e.activeNavItem, (z) => {
    z !== void 0 && (s.value = z);
  });
  const c = g(
    () => t.value.navItems.map((z) => ({
      ...z,
      iconData: S6(z.icon ?? z.value)
    }))
  );
  function u() {
    i.value = !i.value, l("update:sidebarCollapsed", i.value);
  }
  function f() {
    n.value = !n.value, l("update:utilityOpen", n.value);
  }
  function h() {
    n.value = !1, l("update:utilityOpen", !1);
  }
  function b(z) {
    o.value = z, l("update:searchQuery", z), l("search", z);
  }
  function _(z) {
    s.value = z, l("update:activeNavItem", z), l("nav", z);
  }
  function $(z) {
    l("quick-action", z);
  }
  function k(z) {
    l("shortcut", z);
  }
  const w = g(() => ({
    class: [
      "v-appshell",
      `v-appshell--${t.value.variant}`,
      `v-appshell--${t.value.layoutMode}`,
      i.value ? "v-appshell--sidebar-collapsed" : null,
      n.value ? "v-appshell--utility-open" : null,
      r.value ? "v-appshell--search-focused" : null
    ],
    "data-test-id": "v-appshell",
    "data-variant": t.value.variant,
    "data-layout-mode": t.value.layoutMode
  }));
  return {
    config: t,
    collapsed: i,
    utilityOpen: n,
    searchQuery: o,
    searchFocused: r,
    activeItem: s,
    resolvedNavItems: c,
    toggleCollapsed: u,
    toggleUtility: f,
    closeUtility: h,
    setSearchQuery: b,
    selectNav: _,
    onQuickAction: $,
    onShortcut: k,
    rootAttrs: w
  };
}
const V6 = { class: "v-appshell__brand" }, T6 = {
  class: "v-appshell__search",
  "data-test-id": "v-appshell-search"
}, E6 = { class: "v-appshell__topbar-actions" }, B6 = { class: "v-appshell__body" }, D6 = {
  class: "v-appshell__sidebar",
  role: "navigation",
  "aria-label": "Primary navigation",
  "data-test-id": "v-appshell-sidebar"
}, R6 = { class: "v-appshell__sidebar-nav" }, P6 = {
  class: "v-appshell__main",
  role: "main",
  "data-test-id": "v-appshell-content"
}, O6 = {
  key: 0,
  class: "v-appshell__utility",
  "data-test-id": "v-appshell-utility",
  "aria-label": "Utility panel"
}, N6 = { class: "v-appshell__utility-header" }, H6 = { class: "v-appshell__quick-actions" }, K6 = { class: "v-appshell__shortcuts" }, N7 = /* @__PURE__ */ de({
  __name: "VAppShell",
  props: {
    variant: { default: "dashboard" },
    layoutMode: { default: "desktop" },
    sidebarCollapsed: { type: Boolean, default: !1 },
    utilityOpen: { type: Boolean, default: !0 },
    brandName: {},
    searchPlaceholder: {},
    searchShortcut: {},
    searchQuery: {},
    activeNavItem: {},
    navItems: {},
    quickActions: {},
    shortcuts: {},
    userAvatar: {},
    showUtility: { type: Boolean, default: !0 },
    showBuiltInTopBar: { type: Boolean, default: !0 }
  },
  emits: ["update:sidebarCollapsed", "update:utilityOpen", "update:searchQuery", "update:activeNavItem", "nav", "search", "quick-action", "shortcut"],
  setup(e, { emit: l }) {
    const t = e, i = l, n = M6(t, (o, ...r) => {
      i(o, ...r);
    });
    return (o, r) => (d(), v("div", pe(_e(a(n).rootAttrs.value)), [
      o.$slots.topbar ? F(o.$slots, "topbar", {}, void 0, void 0, 0) : e.showBuiltInTopBar ? (d(), U(a(yg), {
        key: 1,
        class: "v-appshell__topbar",
        variant: "app",
        sticky: "",
        role: "banner",
        "data-test-id": "v-appshell-topbar"
      }, {
        leading: N(() => [
          y("div", V6, [
            L(a(K), {
              icon: a(la).dashboard,
              size: "sm"
            }, null, 8, ["icon"]),
            y("span", null, A(a(n).config.value.brandName), 1)
          ])
        ]),
        actions: N(() => [
          y("div", E6, [
            L(a(ae), {
              variant: "icon",
              size: "sm",
              "aria-label": "Notifications"
            }, {
              default: N(() => [
                L(a(K), {
                  icon: a(la).bell,
                  size: "sm"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }),
            L(a(ae), {
              variant: "icon",
              size: "sm",
              "aria-label": "Toggle theme"
            }, {
              default: N(() => [
                L(a(K), {
                  icon: a(la).sun,
                  size: "sm"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }),
            L(a(Jt), {
              initials: a(n).config.value.userAvatar,
              size: "sm",
              "aria-hidden": "true"
            }, null, 8, ["initials"])
          ])
        ]),
        default: N(() => [
          y("div", T6, [
            L(a(Qt), {
              "model-value": a(n).searchQuery.value,
              placeholder: a(n).config.value.searchPlaceholder,
              variant: "shortcut",
              shortcut: "",
              "shortcut-keys": a(n).config.value.searchShortcut,
              "aria-label": "Search",
              "onUpdate:modelValue": r[0] || (r[0] = (s) => a(n).setSearchQuery(s)),
              onFocus: r[1] || (r[1] = (s) => a(n).searchFocused.value = !0),
              onBlur: r[2] || (r[2] = (s) => a(n).searchFocused.value = !1)
            }, null, 8, ["model-value", "placeholder", "shortcut-keys"])
          ])
        ]),
        _: 1
      })) : m("", !0),
      y("div", B6, [
        y("aside", D6, [
          F(o.$slots, "sidebar", {}, () => [
            y("nav", R6, [
              (d(!0), v(X, null, le(a(n).resolvedNavItems.value, (s) => (d(), U(a(Nn), {
                key: s.value,
                label: s.label,
                active: a(n).activeItem.value === s.value,
                collapsed: a(n).collapsed.value,
                disabled: s.disabled,
                "data-test-id": `v-appshell-nav-${s.value}`,
                onSelect: (c) => a(n).selectNav(s.value)
              }, {
                icon: N(() => [
                  s.iconData ? (d(), U(a(K), {
                    key: 0,
                    icon: s.iconData,
                    size: "sm"
                  }, null, 8, ["icon"])) : m("", !0)
                ]),
                _: 2
              }, 1032, ["label", "active", "collapsed", "disabled", "data-test-id", "onSelect"]))), 128))
            ])
          ])
        ]),
        y("main", P6, [
          F(o.$slots, "default")
        ]),
        L(Ie, { name: "v-appshell-utility" }, {
          default: N(() => [
            e.showUtility && (e.utilityOpen || o.$slots.utility) ? (d(), v("aside", O6, [
              F(o.$slots, "utility", {}, () => [
                y("div", N6, [
                  r[4] || (r[4] = y("h2", { class: "v-appshell__section-label v-appshell__utility-title" }, "Quick actions", -1)),
                  L(a(ae), {
                    variant: "icon",
                    size: "sm",
                    "aria-label": "Close utility panel",
                    onClick: r[3] || (r[3] = (s) => a(n).closeUtility())
                  }, {
                    default: N(() => [
                      L(a(K), {
                        icon: a(la).close,
                        size: "sm"
                      }, null, 8, ["icon"])
                    ]),
                    _: 1
                  })
                ]),
                y("div", H6, [
                  (d(!0), v(X, null, le(a(n).config.value.quickActions, (s) => (d(), U(a(ae), {
                    key: s.name,
                    variant: "ghost",
                    size: "sm",
                    class: "v-appshell__quick-action",
                    "data-test-id": `v-appshell-quickaction-${s.name}`,
                    onClick: (c) => a(n).onQuickAction(s.name)
                  }, {
                    default: N(() => [
                      L(a(K), {
                        icon: a(A6)(s.icon),
                        size: "sm"
                      }, null, 8, ["icon"]),
                      re(" " + A(s.label), 1)
                    ]),
                    _: 2
                  }, 1032, ["data-test-id", "onClick"]))), 128))
                ]),
                y("div", K6, [
                  r[5] || (r[5] = y("p", { class: "v-appshell__section-label" }, "Shortcuts", -1)),
                  (d(!0), v(X, null, le(a(n).config.value.shortcuts, (s) => (d(), U(a(ae), {
                    key: s.keys,
                    variant: "ghost",
                    size: "sm",
                    class: "v-appshell__shortcut",
                    onClick: (c) => a(n).onShortcut(s.keys)
                  }, {
                    default: N(() => [
                      re(A(s.label) + " ", 1),
                      L(a(At), {
                        keys: s.keys,
                        size: "sm",
                        class: "v-appshell__shortcut-keys"
                      }, null, 8, ["keys"])
                    ]),
                    _: 2
                  }, 1032, ["onClick"]))), 128))
                ])
              ])
            ])) : m("", !0)
          ]),
          _: 3
        })
      ])
    ], 16));
  }
}), F6 = {
  xs: 0,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280
}, U6 = ["xl", "lg", "md", "sm", "xs"];
function kt(e) {
  return [0, 1, 2, 3, 4, 6, 8, 12, 16, 24].includes(e) ? `var(--v-space-${e})` : `${e}px`;
}
function Gn(e, l) {
  if (typeof e == "number") return Math.max(1, e);
  for (const t of U6)
    if (l >= F6[t] && e[t] !== void 0)
      return Math.max(1, e[t]);
  return Math.max(1, e.default ?? 1);
}
function Z6(e) {
  const l = T(1024);
  return De(() => {
    l.value = window.innerWidth;
    const i = () => {
      l.value = window.innerWidth;
    };
    window.addEventListener("resize", i, { passive: !0 }), rt(() => window.removeEventListener("resize", i));
  }), { resolvedCols: g(() => Gn(a(e), l.value)), width: l };
}
const j6 = [
  ["xs", 0],
  ["sm", 640],
  ["md", 768],
  ["lg", 1024],
  ["xl", 1280]
];
function vo(e, l) {
  if (typeof e == "number") return Math.max(1, e);
  let t = e.default ?? 1;
  for (const [i, n] of j6)
    l >= n && e[i] !== void 0 && (t = e[i]);
  return Math.max(1, t);
}
function G6(e, l = 1024) {
  const t = e.cols ?? 3, i = e.gap ?? 6, n = vo(t, l);
  return {
    cols: t,
    gap: i,
    resolvedCols: n,
    gapCss: kt(i)
  };
}
function W6(e) {
  const l = T(typeof window > "u" ? 1024 : window.innerWidth);
  if (Yl()) {
    const s = () => {
      l.value = window.innerWidth;
    };
    De(() => {
      s(), window.addEventListener("resize", s, { passive: !0 });
    }), rt(() => window.removeEventListener("resize", s));
  }
  const t = g(() => vo(e.cols ?? 3, l.value)), i = g(() => G6(e, l.value)), n = g(() => !!e.minCardWidth && e.minCardWidth > 0), o = g(() => ({
    "--v-cardgrid-cols": String(t.value),
    "--v-cardgrid-gap": kt(e.gap ?? 6),
    gridTemplateColumns: n.value ? `repeat(auto-fill, minmax(min(100%, ${e.minCardWidth}px), 1fr))` : `repeat(${t.value}, minmax(0, 1fr))`,
    gap: kt(e.gap ?? 6)
  })), r = g(() => ({
    class: "v-cardgrid",
    role: "list",
    "aria-label": e.ariaLabel ?? "Card grid",
    "data-test-id": "v-cardgrid",
    "data-cols": n.value ? "auto" : String(t.value),
    "data-min-card-width": n.value ? String(e.minCardWidth) : void 0,
    style: o.value
  }));
  return { config: i, rootAttrs: r, resolvedCols: t };
}
const H7 = /* @__PURE__ */ de({
  __name: "VCardGrid",
  props: {
    cols: { default: 3 },
    minCardWidth: {},
    gap: { default: 6 },
    ariaLabel: {}
  },
  setup(e) {
    const t = W6(e), i = Ue();
    function n(r, s = []) {
      for (const c of r ?? [])
        c.type !== Xl && (c.type === Ql && !String(c.children ?? "").trim() || (c.type === X && Array.isArray(c.children) ? n(c.children, s) : s.push(c)));
      return s;
    }
    const o = () => n(i.default?.()).map((r, s) => So("div", { key: r.key ?? s, class: "v-cardgrid__item", role: "listitem" }, [r]));
    return (r, s) => (d(), v("div", pe(_e(a(t).rootAttrs.value)), [
      L(o)
    ], 16));
  }
}), Ln = {
  heart: Dn,
  check: Se,
  image: qt
};
function q6(e, l = 1024) {
  const t = e.cols ?? 3, i = e.gap ?? 6, n = Gn(t, l);
  return {
    cols: t,
    gap: i,
    resolvedCols: n,
    gapCss: kt(i),
    variant: e.variant ?? "default",
    loading: !!e.loading,
    empty: !!e.empty
  };
}
function Y6(e) {
  const l = g(() => e.cols ?? 3), { resolvedCols: t } = Z6(l), i = g(() => q6(e, t.value)), n = g(() => ({
    "--v-masonry-cols": String(t.value),
    "--v-masonry-gap": kt(e.gap ?? 6),
    columnCount: t.value,
    columnGap: kt(e.gap ?? 6)
  })), o = g(() => ({
    class: [
      "v-masonry-grid",
      `v-masonry-grid--${i.value.variant}`,
      i.value.loading ? "v-masonry-grid--loading" : null,
      i.value.empty ? "v-masonry-grid--empty" : null
    ],
    role: "list",
    "aria-label": e.ariaLabel ?? "Masonry grid",
    "aria-busy": i.value.loading || void 0,
    "data-test-id": "masonry-grid",
    "data-cols": String(t.value),
    "data-state": i.value.loading ? "loading" : i.value.empty ? "empty" : "default",
    style: n.value
  }));
  return { config: i, rootAttrs: o, resolvedCols: t };
}
const X6 = {
  class: "v-masonry-grid__loading",
  "data-test-id": "masonry-state-loading",
  "aria-live": "polite"
}, Q6 = {
  key: 1,
  class: "v-masonry-grid__empty",
  "data-test-id": "masonry-state-empty"
}, K7 = /* @__PURE__ */ de({
  __name: "VMasonryGrid",
  props: {
    cols: { default: 3 },
    gap: { default: 6 },
    variant: { default: "default" },
    loading: { type: Boolean, default: !1 },
    empty: { type: Boolean, default: !1 },
    ariaLabel: {}
  },
  setup(e) {
    const t = Y6(e);
    return (i, n) => (d(), v("div", pe(_e(a(t).rootAttrs.value)), [
      e.loading ? (d(), v(X, { key: 0 }, [
        (d(!0), v(X, null, le(a(t).resolvedCols.value * 2, (o) => (d(), v("div", {
          key: o,
          class: "v-masonry-grid__skeleton",
          "data-test-id": "masonry-skeleton"
        }))), 128)),
        y("div", X6, [
          L(a(Le), { size: "md" }),
          n[0] || (n[0] = y("span", null, "Loading items…", -1))
        ])
      ], 64)) : e.empty ? (d(), v("div", Q6, [
        L(a(K), {
          icon: a(Ln).image,
          size: "lg"
        }, null, 8, ["icon"]),
        n[1] || (n[1] = y("span", null, "No items yet", -1))
      ])) : F(i.$slots, "default", {}, void 0, void 0, 2)
    ], 16));
  }
});
function J6(e) {
  const l = g(() => e.id ? `masonry-tile-${e.id}` : "masonry-tile");
  return { rootAttrs: g(() => ({
    class: [
      "v-masonry-grid__tile",
      e.selected ? "v-masonry-grid__tile--selected" : null,
      e.interactive !== !1 ? "v-masonry-grid__tile--interactive" : null
    ],
    role: "listitem",
    tabindex: e.interactive !== !1 ? 0 : void 0,
    "data-test-id": l.value,
    "data-selected": e.selected ? "true" : void 0,
    "aria-label": e.title
  })), testId: l };
}
const e3 = {
  key: 1,
  class: "v-masonry-grid__media",
  "data-test-id": "masonry-tile-media"
}, t3 = { class: "v-masonry-grid__content" }, a3 = {
  key: 0,
  class: "v-masonry-grid__title",
  "data-test-id": "masonry-tile-title"
}, n3 = {
  key: 1,
  class: "v-masonry-grid__category",
  "data-test-id": "masonry-tile-meta"
}, l3 = {
  key: 2,
  class: "v-masonry-grid__meta"
}, i3 = {
  class: "v-masonry-grid__like",
  "data-test-id": "masonry-like"
}, o3 = { "data-test-id": "masonry-like-count" }, F7 = /* @__PURE__ */ de({
  __name: "VMasonryItem",
  props: {
    id: {},
    title: {},
    category: {},
    selected: { type: Boolean, default: !1 },
    interactive: { type: Boolean, default: !0 },
    likes: {}
  },
  emits: ["click", "select"],
  setup(e, { emit: l }) {
    const t = e, i = l, n = J6(t);
    function o(s) {
      t.interactive !== !1 && (i("click", s), i("select", !t.selected));
    }
    function r(s) {
      t.interactive !== !1 && (s.key === "Enter" || s.key === " ") && (s.preventDefault(), o(s));
    }
    return (s, c) => (d(), v("article", oe(a(n).rootAttrs.value, {
      class: { "masonry-tile-selected": e.selected },
      onClick: c[0] || (c[0] = (u) => o(u)),
      onKeydown: r
    }), [
      e.selected ? (d(), U(a(Fe), {
        key: 0,
        variant: "primary",
        size: "sm",
        class: "v-masonry-grid__selected-badge",
        "data-test-id": "masonry-tile-selected"
      }, {
        icon: N(() => [
          L(a(K), {
            icon: a(Ln).check,
            size: "sm"
          }, null, 8, ["icon"])
        ]),
        _: 1
      })) : m("", !0),
      s.$slots.media || s.$slots.default ? (d(), v("div", e3, [
        F(s.$slots, "media")
      ])) : m("", !0),
      y("div", t3, [
        e.title ? (d(), v("h3", a3, A(e.title), 1)) : m("", !0),
        e.category ? (d(), v("p", n3, A(e.category), 1)) : m("", !0),
        e.likes !== void 0 || s.$slots.meta ? (d(), v("div", l3, [
          F(s.$slots, "meta", {}, () => [
            y("span", i3, [
              L(a(K), {
                icon: a(Ln).heart,
                size: "sm"
              }, null, 8, ["icon"]),
              y("span", o3, A(e.likes), 1)
            ])
          ])
        ])) : m("", !0),
        F(s.$slots, "default")
      ])
    ], 16));
  }
}), s3 = {
  check: Se
}, Nl = {
  compact: "var(--v-space-2)",
  medium: "var(--v-space-4)",
  spacious: "var(--v-space-6)"
};
function r3(e) {
  const l = e.size ?? "medium", t = e.gap !== void 0 ? `${e.gap}px` : Nl[l] ?? Nl.medium, i = e.rowGap !== void 0 ? `${e.rowGap}px` : t, n = e.columnGap !== void 0 ? `${e.columnGap}px` : t;
  return {
    minItemWidth: e.minItemWidth ?? 280,
    gapCss: t,
    rowGapCss: i,
    columnGapCss: n,
    behavior: e.behavior ?? "auto-fit",
    size: l,
    selectable: !!e.selectable
  };
}
const fo = /* @__PURE__ */ Symbol("VAutoLayoutGridSelectable");
function d3(e) {
  const l = g(() => r3(e)), t = g(() => ({
    "--v-grid-min-item-width": `${l.value.minItemWidth}px`,
    "--v-auto-layout-gap": l.value.gapCss,
    "--v-auto-layout-row-gap": l.value.rowGapCss,
    "--v-auto-layout-column-gap": l.value.columnGapCss,
    gap: l.value.gapCss,
    rowGap: l.value.rowGapCss,
    columnGap: l.value.columnGapCss
  })), i = g(() => ({
    class: ["v-auto-layout-grid", `v-auto-layout-grid--${l.value.size}`],
    // selecionável = listbox de opções (aria-selected é válido em option); senão, lista simples
    role: l.value.selectable ? "listbox" : "list",
    "aria-multiselectable": l.value.selectable ? !0 : void 0,
    "aria-label": e.ariaLabel ?? "Auto layout grid",
    "data-test-id": "v-auto-layout-grid",
    "data-behavior": l.value.behavior,
    "data-size": l.value.size,
    "data-equal-height": l.value.behavior === "equal-height" ? "true" : void 0,
    style: t.value
  }));
  return jt(fo, g(() => !!l.value.selectable)), { config: l, rootAttrs: i };
}
const u3 = {
  key: 0,
  class: "v-auto-layout-grid__drop-preview",
  "data-test-id": "v-auto-layout-grid-drop-preview"
}, U7 = /* @__PURE__ */ de({
  __name: "VAutoLayoutGrid",
  props: {
    minItemWidth: { default: 280 },
    gap: {},
    rowGap: {},
    columnGap: {},
    behavior: { default: "auto-fit" },
    size: { default: "medium" },
    selectable: { type: Boolean, default: !1 },
    ariaLabel: {}
  },
  setup(e) {
    const t = d3(e);
    return (i, n) => (d(), v("div", pe(_e(a(t).rootAttrs.value)), [
      F(i.$slots, "default"),
      i.$slots["drop-preview"] ? (d(), v("div", u3, [
        F(i.$slots, "drop-preview")
      ])) : m("", !0)
    ], 16));
  }
});
function c3(e) {
  const l = Gt(fo, null), t = g(
    () => e.id ? `v-auto-layout-grid-item-${e.id}` : "v-auto-layout-grid-item"
  ), i = g(() => ({
    class: [
      "v-auto-layout-grid__item",
      e.selected ? "v-auto-layout-grid__item--selected" : null,
      e.disabled ? "v-auto-layout-grid__item--disabled" : null,
      e.dragging ? "v-auto-layout-grid__item--dragging" : null,
      e.interactive !== !1 ? "v-auto-layout-grid__item--interactive" : null
    ],
    role: l?.value ? "option" : "listitem",
    tabindex: e.disabled || e.interactive === !1 ? -1 : 0,
    "data-test-id": t.value,
    "data-selected": e.selected ? "true" : "false",
    "data-disabled": e.disabled ? "true" : void 0,
    "data-dragging": e.dragging ? "true" : void 0,
    "aria-selected": l?.value ? e.selected : void 0,
    "aria-disabled": e.disabled || void 0,
    style: n.value
  })), n = g(() => {
    const o = {};
    return e.colSpan && e.colSpan > 1 && (o.gridColumn = `span ${Math.floor(e.colSpan)}`), e.rowSpan && e.rowSpan > 1 && (o.gridRow = `span ${Math.floor(e.rowSpan)}`), o;
  });
  return { rootAttrs: i, rootStyle: n, testId: t };
}
const Z7 = /* @__PURE__ */ de({
  __name: "VAutoLayoutGridItem",
  props: {
    id: {},
    selected: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    dragging: { type: Boolean, default: !1 },
    interactive: { type: Boolean, default: !0 },
    colSpan: {},
    rowSpan: {}
  },
  emits: ["click", "select"],
  setup(e, { emit: l }) {
    const t = e, i = l, n = c3(t);
    function o(s) {
      t.disabled || t.interactive === !1 || (i("click", s), i("select", !t.selected));
    }
    function r(s) {
      t.disabled || t.interactive === !1 || (s.key === "Enter" || s.key === " ") && (s.preventDefault(), o(s));
    }
    return (s, c) => (d(), v("div", oe(a(n).rootAttrs.value, {
      onClick: c[0] || (c[0] = (u) => o(u)),
      onKeydown: r
    }), [
      e.selected ? (d(), U(a(Fe), {
        key: 0,
        variant: "primary",
        size: "sm",
        class: "v-auto-layout-grid__selection-badge",
        "data-test-id": "v-auto-layout-grid-selection-badge",
        "aria-hidden": "true"
      }, {
        icon: N(() => [
          L(a(K), {
            icon: a(s3).check,
            size: "sm"
          }, null, 8, ["icon"])
        ]),
        _: 1
      })) : m("", !0),
      F(s.$slots, "default")
    ], 16));
  }
}), go = /* @__PURE__ */ Symbol("VDashboardWidgetGrid"), Wn = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 5C10 5.5523 9.5523 6 9 6C8.4477 6 8 5.5523 8 5C8 4.4477 8.4477 4 9 4C9.5523 4 10 4.4477 10 5ZM10 12C10 12.5523 9.5523 13 9 13C8.4477 13 8 12.5523 8 12C8 11.4477 8.4477 11 9 11C9.5523 11 10 11.4477 10 12ZM10 19C10 19.5523 9.5523 20 9 20C8.4477 20 8 19.5523 8 19C8 18.4477 8.4477 18 9 18C9.5523 18 10 18.4477 10 19ZM16 5C16 5.5523 15.5523 6 15 6C14.4477 6 14 5.5523 14 5C14 4.4477 14.4477 4 15 4C15.5523 4 16 4.4477 16 5ZM16 12C16 12.5523 15.5523 13 15 13C14.4477 13 14 12.5523 14 12C14 11.4477 14.4477 11 15 11C15.5523 11 16 11.4477 16 12ZM16 19C16 19.5523 15.5523 20 15 20C14.4477 20 14 19.5523 14 19C14 18.4477 14.4477 18 15 18C15.5523 18 16 18.4477 16 19Z"/>'
}, gn = {
  grip: Wn,
  close: Te,
  lock: Rn
};
function v3(e) {
  return {
    cols: e.cols ?? 12,
    rowHeight: e.rowHeight ?? 128,
    gap: e.gap ?? 4,
    gapCss: kt(e.gap ?? 4),
    variant: e.variant ?? "freeform",
    editMode: !!e.editMode,
    layout: e.layout ?? []
  };
}
function Hl(e, l) {
  return e.x < l.x + l.w && e.x + e.w > l.x && e.y < l.y + l.h && e.y + e.h > l.y;
}
function f3(e, l) {
  const t = Math.min(Math.max(1, Math.round(e.w)), l), i = Math.max(1, Math.round(e.h)), n = Math.min(Math.max(0, Math.round(e.x)), l - t), o = Math.max(0, Math.round(e.y));
  return { ...e, x: n, y: o, w: t, h: i };
}
function Kl(e, l, t = {}) {
  const i = Math.max(1, l), n = e.map((u) => f3(u, i)), o = [], r = /* @__PURE__ */ new Map();
  for (const u of n.filter((f) => f.locked && f.id !== t.priorityId))
    o.push(u), r.set(u.id, u);
  const s = n.find((u) => u.id === t.priorityId);
  if (s) {
    if (o.some((u) => Hl(u, s))) return null;
    o.push(s), r.set(s.id, s);
  }
  const c = n.filter((u) => !r.has(u.id)).sort((u, f) => u.y - f.y || u.x - f.x);
  for (const u of c) {
    const f = { ...u, y: t.freeform ? u.y : 0 };
    for (; o.some((h) => Hl(h, f)); ) f.y += 1;
    o.push(f), r.set(f.id, f);
  }
  return e.map((u) => r.get(u.id));
}
function g3(e, l) {
  const t = g(() => v3(e)), i = T(!!e.editMode), n = T(null), o = T(null), r = T(typeof window < "u" ? window.innerWidth : 1024);
  ce(() => e.editMode, (M) => {
    M !== void 0 && (i.value = M);
  });
  function s() {
    i.value = !i.value, l("update:editMode", i.value);
  }
  const c = g(() => Gn(e.cols ?? 12, r.value)), u = g(() => !1), f = An([]), h = T(/* @__PURE__ */ new Set());
  function b(M) {
    const O = f.value.slice(), Y = O.findIndex((te) => te.id === M.id);
    Y >= 0 ? O[Y] = { ...O[Y], ...M } : O.push({ ...M }), f.value = O;
  }
  ce(
    () => e.layout,
    (M) => {
      if (M)
        for (const O of M) b(O);
    },
    { immediate: !0, deep: !0 }
  );
  const _ = g(() => f.value.filter((M) => h.value.has(M.id))), $ = g(() => {
    const M = Kl(_.value, c.value, { freeform: u.value }) ?? [];
    return new Map(M.map((O) => [O.id, O]));
  });
  function k() {
    return _.value.map((M) => {
      const O = $.value.get(M.id);
      return { ...M, x: O?.x ?? M.x, y: O?.y ?? M.y, w: O?.w ?? M.w, h: O?.h ?? M.h };
    });
  }
  function w(M) {
    const O = f.value.find((Y) => Y.id === M.id);
    return O && e.layout?.some((Y) => Y.id === M.id) ? b({ ...O, locked: M.locked || O.locked, disabled: M.disabled || O.disabled, title: M.title ?? O.title }) : b(M), h.value = new Set(h.value).add(M.id), () => {
      const Y = new Set(h.value);
      Y.delete(M.id), h.value = Y, f.value = f.value.filter((te) => te.id !== M.id);
    };
  }
  function z(M) {
    e.layout?.some((O) => O.id === M.id) || b(M);
  }
  function B(M, O) {
    const Y = k(), te = Y.find((se) => se.id === M);
    if (!te || te.locked || te.disabled) return !1;
    const Q = Y.map((se) => se.id === M ? { ...se, ...O } : se), ne = Kl(Q, c.value, { priorityId: M, freeform: u.value });
    if (!ne) return !1;
    const Z = new Map(ne.map((se) => [se.id, se]));
    return f.value = f.value.map((se) => {
      const me = Z.get(se.id);
      return me ? { ...se, x: me.x, y: me.y, w: me.w, h: me.h } : se;
    }), !0;
  }
  function V() {
    l("update:layout", k());
  }
  function H() {
    const M = o.value, O = t.value.rowHeight;
    if (!M) return { w: 80, h: O };
    const Y = getComputedStyle(M), te = parseFloat(Y.columnGap) || 0, Q = parseFloat(Y.rowGap) || 0;
    return { w: (M.clientWidth + te) / c.value, h: O + Q };
  }
  let I = null;
  De(() => {
    const M = o.value;
    M && (r.value = M.clientWidth || r.value, typeof ResizeObserver < "u" && (I = new ResizeObserver((O) => {
      const Y = O[0]?.contentRect.width;
      Y && (r.value = Y);
    }), I.observe(M)));
  }), xe(() => I?.disconnect());
  const E = Ao({
    cols: c,
    rowHeight: g(() => t.value.rowHeight),
    gap: g(() => t.value.gap),
    editMode: i,
    draggingId: n,
    setDraggingId(M) {
      n.value = M;
    },
    register: w,
    syncFromProps: z,
    getRect: (M) => $.value.get(M),
    update: B,
    commit: V,
    cellSize: H
  });
  jt(go, E);
  const W = g(() => ({
    "--v-grid-cols": String(c.value),
    "--v-grid-row-height": `${t.value.rowHeight}px`,
    "--v-dashboard-grid-gap": kt(t.value.gap)
  })), x = g(() => ({
    class: ["v-dashboard-widget-grid", `v-dashboard-widget-grid--${t.value.variant}`],
    role: "grid",
    "aria-label": e.ariaLabel ?? "Dashboard widget grid",
    "data-test-id": "v-dashboard-widget-grid",
    "data-cols": String(c.value),
    "data-row-height": String(t.value.rowHeight),
    "data-edit-mode": i.value ? "true" : "false",
    style: W.value
  }));
  function S() {
    l("add");
  }
  return { config: t, cols: c, editMode: i, draggingId: n, canvasEl: o, toggleEditMode: s, addWidget: S, rootAttrs: x };
}
const h3 = {
  key: 0,
  class: "v-dashboard-widget-grid__toolbar"
}, j7 = /* @__PURE__ */ de({
  __name: "VDashboardWidgetGrid",
  props: {
    cols: { default: 12 },
    rowHeight: { default: 128 },
    gap: { default: 4 },
    variant: { default: "freeform" },
    editMode: { type: Boolean, default: !1 },
    layout: {},
    addLabel: { default: "+ Add widget" },
    hideToolbar: { type: Boolean, default: !1 },
    ariaLabel: {}
  },
  emits: ["update:layout", "update:editMode", "add"],
  setup(e, { emit: l }) {
    const t = e, i = l, n = g3(t, (o, ...r) => {
      i(o, ...r);
    });
    return (o, r) => (d(), v("div", pe(_e(a(n).rootAttrs.value)), [
      !e.hideToolbar || o.$slots.toolbar ? (d(), v("div", h3, [
        F(o.$slots, "toolbar", {
          editMode: a(n).editMode.value,
          toggle: a(n).toggleEditMode,
          add: a(n).addWidget
        }, () => [
          L(a(ae), {
            variant: "ghost",
            size: "sm",
            class: "v-dashboard-widget-grid__edit-btn",
            "data-test-id": "v-dashboard-widget-grid-edit-layout",
            onClick: r[0] || (r[0] = (s) => a(n).toggleEditMode())
          }, {
            default: N(() => [
              re(A(a(n).editMode.value ? "Done editing" : "Edit layout"), 1)
            ]),
            _: 1
          }),
          L(a(ae), {
            variant: "ghost",
            size: "sm",
            class: "v-dashboard-widget-grid__add-btn",
            "data-test-id": "v-dashboard-widget-grid-add-widget",
            onClick: r[1] || (r[1] = (s) => a(n).addWidget())
          }, {
            default: N(() => [
              re(A(e.addLabel), 1)
            ]),
            _: 1
          })
        ])
      ])) : m("", !0),
      y("div", {
        ref: (s) => a(n).canvasEl.value = s,
        class: "v-dashboard-widget-grid__canvas",
        role: "presentation"
      }, [
        F(o.$slots, "default")
      ], 512)
    ], 16));
  }
});
function m3(e, l) {
  const t = Gt(go, null), i = T(!1), n = T(!1), o = T({ x: 0, y: 0 }), r = g(() => e.id ?? e.title?.toLowerCase().replace(/\s+/g, "-") ?? "widget"), s = () => ({
    id: r.value,
    x: e.x ?? 0,
    y: e.y ?? 0,
    w: e.w ?? 2,
    h: e.h ?? 2,
    title: e.title,
    locked: e.locked,
    disabled: e.disabled
  }), c = t?.register(s());
  ce(
    () => [e.x, e.y, e.w, e.h, e.locked, e.disabled, e.title],
    () => t?.syncFromProps(s())
  ), xe(() => {
    c?.(), t?.draggingId === r.value && t.setDraggingId(null);
  });
  const u = g(() => t?.getRect(r.value) ?? { x: e.x ?? 0, y: e.y ?? 0, w: e.w ?? 2, h: e.h ?? 2 }), f = g(() => !!(e.locked || u.value.locked)), h = g(() => ({
    gridColumn: `${u.value.x + 1} / span ${u.value.w}`,
    gridRow: `${u.value.y + 1} / span ${u.value.h}`,
    ...i.value ? { transform: `translate(${o.value.x}px, ${o.value.y}px)` } : null
  })), b = g(() => ({
    class: [
      "v-dashboard-widget",
      e.disabled ? "v-dashboard-widget--disabled" : null,
      f.value ? "v-dashboard-widget--locked" : null,
      e.focused ? "v-dashboard-widget--focused" : null,
      i.value ? "v-dashboard-widget--dragging" : null,
      n.value ? "v-dashboard-widget--resizing" : null,
      t?.editMode && !f.value ? "v-dashboard-widget--editable" : null
    ],
    role: "gridcell",
    tabindex: e.disabled ? -1 : 0,
    "data-test-id": `v-dashboard-widget-${r.value}`,
    "data-x": String(u.value.x),
    "data-y": String(u.value.y),
    "data-w": String(u.value.w),
    "data-h": String(u.value.h),
    "data-dragging": i.value ? "true" : void 0,
    "data-resizing": n.value ? "true" : void 0,
    "data-focused": e.focused ? "true" : void 0,
    "data-locked": f.value ? "true" : void 0,
    "aria-label": e.title ?? "Dashboard widget",
    "aria-disabled": e.disabled || void 0,
    style: h.value
  })), _ = () => !!t?.editMode && !e.disabled && !f.value;
  let $ = { x: 0, y: 0, w: 0, h: 0, px: 0, py: 0, cw: 80, ch: 128 };
  function k(x) {
    const S = t.cellSize();
    $ = { x: u.value.x, y: u.value.y, w: u.value.w, h: u.value.h, px: x.clientX, py: x.clientY, cw: S.w, ch: S.h }, x.currentTarget?.setPointerCapture?.(x.pointerId);
  }
  function w(x) {
    try {
      x.currentTarget?.releasePointerCapture?.(x.pointerId);
    } catch {
    }
  }
  function z(x) {
    !_() || !t || (x.preventDefault(), i.value = !0, o.value = { x: 0, y: 0 }, t.setDraggingId(r.value), k(x));
  }
  function B(x) {
    if (!i.value || !t) return;
    const S = x.clientX - $.px, M = x.clientY - $.py;
    t.update(r.value, {
      x: $.x + Math.round(S / $.cw),
      y: $.y + Math.round(M / $.ch)
    }), o.value = {
      x: S - (u.value.x - $.x) * $.cw,
      y: M - (u.value.y - $.y) * $.ch
    };
  }
  function V(x) {
    i.value && (i.value = !1, o.value = { x: 0, y: 0 }, t?.setDraggingId(null), t?.commit(), l("move", { x: u.value.x, y: u.value.y }), w(x));
  }
  function H(x) {
    !_() || !t || (x.preventDefault(), x.stopPropagation(), n.value = !0, k(x));
  }
  function I(x) {
    !n.value || !t || t.update(r.value, {
      w: $.w + Math.round((x.clientX - $.px) / $.cw),
      h: $.h + Math.round((x.clientY - $.py) / $.ch)
    });
  }
  function E(x) {
    n.value && (n.value = !1, t?.commit(), l("resize", { w: u.value.w, h: u.value.h }), w(x));
  }
  function W(x) {
    if (!t || x.target !== x.currentTarget || !_()) return;
    const M = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1]
    }[x.key];
    if (!M) return;
    x.preventDefault();
    const O = u.value;
    if (x.shiftKey) {
      if (!t.update(r.value, { w: O.w + M[0], h: O.h + M[1] })) return;
      t.commit(), l("resize", { w: u.value.w, h: u.value.h });
    } else {
      if (!t.update(r.value, { x: O.x + M[0], y: O.y + M[1] })) return;
      t.commit(), l("move", { x: u.value.x, y: u.value.y });
    }
  }
  return {
    grid: t,
    widgetId: r,
    rect: u,
    isLocked: f,
    dragging: i,
    resizing: n,
    rootAttrs: b,
    onDragStart: z,
    onDragMove: B,
    onDragEnd: V,
    onResizeStart: H,
    onResizeMove: I,
    onResizeEnd: E,
    onKeydown: W,
    onClose: () => l("close")
  };
}
const b3 = { class: "v-dashboard-widget__header" }, p3 = {
  key: 1,
  class: "v-dashboard-widget__title"
}, y3 = {
  key: 2,
  class: "v-dashboard-widget__lock",
  "data-test-id": "v-dashboard-widget-lock"
}, _3 = { class: "v-dashboard-widget__body" }, G7 = /* @__PURE__ */ de({
  __name: "VDashboardWidget",
  props: {
    id: {},
    title: {},
    x: { default: 0 },
    y: { default: 0 },
    w: { default: 2 },
    h: { default: 2 },
    locked: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    focused: { type: Boolean, default: !1 },
    closable: { type: Boolean, default: !0 }
  },
  emits: ["close", "move", "resize"],
  setup(e, { emit: l }) {
    const t = e, i = l, n = m3(t, (o, ...r) => {
      i(o, ...r);
    });
    return (o, r) => (d(), v("article", oe(a(n).rootAttrs.value, {
      onKeydown: r[9] || (r[9] = (s) => a(n).onKeydown(s))
    }), [
      y("header", b3, [
        a(n).grid?.editMode && !a(n).isLocked.value ? (d(), U(a(ae), {
          key: 0,
          variant: "icon",
          size: "sm",
          class: "v-dashboard-widget__drag-handle",
          "data-test-id": "v-dashboard-widget-drag-handle",
          "aria-label": "Move widget",
          onPointerdown: r[0] || (r[0] = (s) => a(n).onDragStart(s)),
          onPointermove: r[1] || (r[1] = (s) => a(n).onDragMove(s)),
          onPointerup: r[2] || (r[2] = (s) => a(n).onDragEnd(s)),
          onPointercancel: r[3] || (r[3] = (s) => a(n).onDragEnd(s))
        }, {
          icon: N(() => [
            L(a(K), {
              icon: a(gn).grip,
              size: "sm"
            }, null, 8, ["icon"])
          ]),
          _: 1
        })) : m("", !0),
        e.title ? (d(), v("h3", p3, A(e.title), 1)) : m("", !0),
        a(n).isLocked.value ? (d(), v("span", y3, [
          L(a(K), {
            icon: a(gn).lock,
            size: "sm"
          }, null, 8, ["icon"])
        ])) : m("", !0),
        F(o.$slots, "header-actions"),
        e.closable && !a(n).isLocked.value ? (d(), U(a(ae), {
          key: 3,
          variant: "icon",
          size: "sm",
          class: "v-dashboard-widget__close",
          "data-test-id": "v-dashboard-widget-close",
          "aria-label": "Remove widget",
          onClick: r[4] || (r[4] = (s) => a(n).onClose())
        }, {
          icon: N(() => [
            L(a(K), {
              icon: a(gn).close,
              size: "sm"
            }, null, 8, ["icon"])
          ]),
          _: 1
        })) : m("", !0)
      ]),
      y("div", _3, [
        F(o.$slots, "default")
      ]),
      a(n).grid?.editMode && !a(n).isLocked.value && !e.disabled ? (d(), v("span", {
        key: 0,
        class: "v-dashboard-widget__resize-handle",
        "data-test-id": "v-dashboard-widget-resize-handle",
        role: "separator",
        "aria-label": "Resize widget",
        onPointerdown: r[5] || (r[5] = (s) => a(n).onResizeStart(s)),
        onPointermove: r[6] || (r[6] = (s) => a(n).onResizeMove(s)),
        onPointerup: r[7] || (r[7] = (s) => a(n).onResizeEnd(s)),
        onPointercancel: r[8] || (r[8] = (s) => a(n).onResizeEnd(s))
      }, null, 32)) : m("", !0)
    ], 16));
  }
}), k3 = {
  compact: "var(--v-space-2)",
  medium: "var(--v-space-4)",
  spacious: "var(--v-space-6)"
}, w3 = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  between: "space-between",
  around: "space-around",
  evenly: "space-evenly"
};
function $3(e) {
  const l = e.variant ?? "standard", t = l === "dense" ? "compact" : e.gap ?? "medium", i = e.justify ?? (l === "split" ? "between" : "start"), n = !!e.wrap || l === "wrap", o = e.disabled ? "disabled" : e.dropTarget ? "drag-target" : e.selected ? "selected" : "default";
  return {
    variant: l,
    gap: t,
    gapCss: k3[t],
    align: e.align ?? "center",
    justify: i,
    justifyCss: w3[i],
    wrap: n,
    state: o
  };
}
function C3(e, l) {
  const t = g(() => $3(e)), i = `v-dashboard-row-title-${Me()}`, n = g(() => !!e.selectable && !e.disabled), o = g(() => {
    const u = t.value, f = e.as === "section";
    return {
      class: [
        "v-dashboard-row",
        `v-dashboard-row--${u.variant}`,
        {
          "v-dashboard-row--divider": e.divider,
          "v-dashboard-row--selectable": n.value,
          "v-dashboard-row--selected": e.selected,
          "v-dashboard-row--drop-target": e.dropTarget,
          "v-dashboard-row--disabled": e.disabled
        }
      ],
      "data-test-id": "v-dashboard-row",
      "data-variant": u.variant,
      "data-gap": u.gap,
      "data-wrap": String(u.wrap),
      "data-state": u.state,
      role: n.value ? "button" : f ? void 0 : e.ariaLabel ? "group" : void 0,
      tabindex: n.value ? 0 : void 0,
      "aria-pressed": n.value ? String(!!e.selected) : void 0,
      "aria-disabled": e.disabled ? !0 : void 0,
      "aria-label": e.ariaLabel,
      "aria-labelledby": !e.ariaLabel && e.title && (f || n.value) ? i : void 0,
      style: {
        "--v-dashboard-row-gap": u.gapCss,
        "--v-dashboard-row-align": u.align,
        "--v-dashboard-row-justify": u.justifyCss
      }
    };
  });
  function r() {
    n.value && l(!e.selected);
  }
  function s(u) {
    !n.value || u.target !== u.currentTarget || (u.key === "Enter" || u.key === " ") && (u.preventDefault(), r());
  }
  function c(u) {
    const h = u.target?.closest?.("button, a, input, select, textarea");
    h && h !== u.currentTarget || r();
  }
  return { config: t, rootAttrs: o, titleId: i, onKeydown: s, onClick: c };
}
const z3 = {
  key: 0,
  class: "v-dashboard-row__lead"
}, I3 = {
  key: 1,
  class: "v-dashboard-row__subtitle",
  "data-test-id": "v-dashboard-row-subtitle"
}, x3 = {
  key: 1,
  class: "v-dashboard-row__items"
}, L3 = {
  key: 2,
  class: "v-dashboard-row__actions",
  "data-test-id": "v-dashboard-row-actions"
}, S3 = {
  key: 3,
  class: "v-dashboard-row__drop-indicator",
  "data-test-id": "v-dashboard-row-drop-target",
  "aria-hidden": "true"
}, W7 = /* @__PURE__ */ de({
  __name: "VDashboardRow",
  props: {
    variant: { default: "standard" },
    gap: {},
    align: {},
    justify: {},
    wrap: { type: Boolean, default: !1 },
    divider: { type: Boolean, default: !1 },
    title: {},
    subtitle: {},
    as: { default: "div" },
    selectable: { type: Boolean, default: !1 },
    selected: { type: Boolean, default: !1 },
    dropTarget: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    ariaLabel: {}
  },
  emits: ["update:selected"],
  setup(e, { emit: l }) {
    const t = e, i = l, n = Ue(), o = C3(t, (c) => i("update:selected", c)), r = g(() => !!(t.title || t.subtitle || n.title)), s = g(() => t.as === "section" ? "h2" : "p");
    return (c, u) => (d(), U(Ye(e.as), oe(a(o).rootAttrs.value, {
      onClick: a(o).onClick,
      onKeydown: a(o).onKeydown
    }), {
      default: N(() => [
        r.value ? (d(), v("div", z3, [
          F(c.$slots, "title", {}, () => [
            e.title ? (d(), U(Ye(s.value), {
              key: 0,
              id: a(o).titleId,
              class: "v-dashboard-row__title",
              "data-test-id": "v-dashboard-row-title"
            }, {
              default: N(() => [
                re(A(e.title), 1)
              ]),
              _: 1
            }, 8, ["id"])) : m("", !0),
            e.subtitle ? (d(), v("p", I3, A(e.subtitle), 1)) : m("", !0)
          ])
        ])) : m("", !0),
        c.$slots.default ? (d(), v("div", x3, [
          F(c.$slots, "default")
        ])) : m("", !0),
        c.$slots.actions ? (d(), v("div", L3, [
          F(c.$slots, "actions")
        ])) : m("", !0),
        e.dropTarget ? (d(), v("span", S3)) : m("", !0)
      ]),
      _: 3
    }, 16, ["onClick", "onKeydown"]));
  }
}), na = {
  grip: Wn,
  more: qe,
  collapse: Xt,
  expand: ot,
  add: Oe
}, A3 = {
  narrow: 240,
  medium: 300,
  wide: 400
}, Fl = 16;
function ho(e, l = 200, t = 560) {
  return Math.round(Math.min(Math.max(e, l), t));
}
function M3(e) {
  const l = e.variant ?? "fixed", t = e.size ?? "medium", i = e.minWidth ?? 200, n = e.maxWidth ?? 560, o = ho(e.width ?? A3[t], i, n), r = l === "collapsible" && !!e.collapsed, s = e.disabled ? "disabled" : r ? "collapsed" : e.dropTarget ? "drop-target" : e.selected ? "selected" : "default";
  return { variant: l, size: t, width: o, minWidth: i, maxWidth: n, collapsed: r, state: s };
}
function V3(e, l) {
  const t = g(() => M3(e)), i = Me(), n = `v-dashboard-column-title-${i}`, o = `v-dashboard-column-body-${i}`, r = T(null), s = T(!1), c = T(!1), u = T(""), f = g(() => r.value ?? t.value.width), h = g(() => !t.value.collapsed && !e.disabled && (!!e.dropTarget || c.value)), b = g(() => {
    const M = t.value;
    return {
      class: [
        "v-dashboard-column",
        `v-dashboard-column--${M.variant}`,
        `v-dashboard-column--${M.size}`,
        {
          "v-dashboard-column--collapsed": M.collapsed,
          "v-dashboard-column--selected": e.selected,
          "v-dashboard-column--disabled": e.disabled,
          "v-dashboard-column--resizing": s.value,
          "v-dashboard-column--drop-active": h.value
        }
      ],
      role: "region",
      "aria-label": e.ariaLabel ?? (e.title ? void 0 : "Coluna do dashboard"),
      "aria-labelledby": !e.ariaLabel && e.title ? n : void 0,
      "aria-disabled": e.disabled ? !0 : void 0,
      "data-test-id": "v-dashboard-column",
      "data-variant": M.variant,
      "data-size": M.size,
      "data-state": s.value ? "resizing" : M.state,
      style: {
        "--v-dashboard-column-width": M.variant === "fluid" ? "auto" : `${f.value}px`,
        "--v-dashboard-column-sticky-top": `${e.stickyTop ?? 0}px`
      }
    };
  });
  function _(M, O = !1) {
    const Y = t.value, te = ho(M, Y.minWidth, Y.maxWidth);
    r.value = te, l("update:width", te), O && (u.value = `Largura da coluna: ${te} pixels`);
  }
  function $() {
    if (e.disabled) return;
    const M = !e.collapsed;
    l("update:collapsed", M), u.value = M ? "Coluna recolhida" : "Coluna expandida";
  }
  let k = 0, w = 0;
  function z(M) {
    e.disabled || (s.value = !0, k = M.clientX, w = f.value, M.currentTarget.setPointerCapture?.(M.pointerId), M.preventDefault());
  }
  function B(M) {
    s.value && _(w + (M.clientX - k));
  }
  function V(M) {
    s.value && (s.value = !1, M.currentTarget.releasePointerCapture?.(M.pointerId), u.value = `Largura da coluna: ${f.value} pixels`, r.value = null);
  }
  function H(M) {
    if (e.disabled) return;
    const O = M.shiftKey ? Fl * 3 : Fl, Y = t.value;
    let te = null;
    M.key === "ArrowRight" || M.key === "ArrowUp" ? te = f.value + O : M.key === "ArrowLeft" || M.key === "ArrowDown" ? te = f.value - O : M.key === "Home" ? te = Y.minWidth : M.key === "End" && (te = Y.maxWidth), te !== null && (M.preventDefault(), _(te, !0), r.value = null);
  }
  let I = 0;
  function E(M) {
    !e.droppable || e.disabled || t.value.collapsed || (M.preventDefault(), I++, c.value || (u.value = "Zona de largada ativa"), c.value = !0);
  }
  function W(M) {
    !e.droppable || e.disabled || t.value.collapsed || (M.preventDefault(), M.dataTransfer && (M.dataTransfer.dropEffect = "move"));
  }
  function x() {
    e.droppable && (I = Math.max(0, I - 1), I === 0 && (c.value = !1));
  }
  function S(M) {
    !e.droppable || e.disabled || t.value.collapsed || (M.preventDefault(), I = 0, c.value = !1, u.value = e.title ? `Widget solto em ${e.title}` : "Widget solto na coluna", l("drop", M));
  }
  return {
    config: t,
    rootAttrs: b,
    titleId: n,
    bodyId: o,
    width: f,
    resizing: s,
    showDropZone: h,
    announcement: u,
    toggleCollapsed: $,
    onResizeStart: z,
    onResizeMove: B,
    onResizeEnd: V,
    onResizeKeydown: H,
    onDragEnter: E,
    onDragOver: W,
    onDragLeave: x,
    onDrop: S
  };
}
const T3 = {
  key: 0,
  class: "v-dashboard-column__header",
  "data-test-id": "v-dashboard-column-header"
}, E3 = {
  key: 1,
  class: "v-dashboard-column__icon",
  "aria-hidden": "true"
}, B3 = ["id"], D3 = {
  key: 2,
  class: "v-dashboard-column__header-actions"
}, R3 = ["id"], P3 = {
  key: 0,
  class: "v-dashboard-column__drop-zone",
  "data-test-id": "v-dashboard-column-drop-zone"
}, O3 = { class: "v-dashboard-column__drop-label" }, N3 = ["aria-label", "aria-valuenow", "aria-valuemin", "aria-valuemax", "tabindex"], H3 = {
  class: "v-dashboard-column__live",
  "aria-live": "polite",
  "data-test-id": "v-dashboard-column-live"
}, q7 = /* @__PURE__ */ de({
  __name: "VDashboardColumn",
  props: {
    title: {},
    icon: {},
    variant: { default: "fixed" },
    size: { default: "medium" },
    width: {},
    minWidth: { default: 200 },
    maxWidth: { default: 560 },
    resizable: { type: Boolean, default: !1 },
    collapsed: { type: Boolean, default: !1 },
    stickyTop: { default: 0 },
    draggable: { type: Boolean, default: !1 },
    menu: { type: Boolean, default: !1 },
    droppable: { type: Boolean, default: !1 },
    dropTarget: { type: Boolean, default: !1 },
    dropLabel: { default: "Solte o widget aqui" },
    addLabel: { default: "Adicionar widget" },
    selected: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    ariaLabel: {}
  },
  emits: ["update:collapsed", "update:width", "drop", "add", "menu"],
  setup(e, { emit: l }) {
    const t = e, i = l, n = V3(t, i), o = g(() => t.variant === "collapsible"), r = g(() => n.config.value.collapsed);
    return (s, c) => (d(), v("section", oe(a(n).rootAttrs.value, {
      onDragenter: c[8] || (c[8] = //@ts-ignore
      (...u) => a(n).onDragEnter && a(n).onDragEnter(...u)),
      onDragover: c[9] || (c[9] = //@ts-ignore
      (...u) => a(n).onDragOver && a(n).onDragOver(...u)),
      onDragleave: c[10] || (c[10] = //@ts-ignore
      (...u) => a(n).onDragLeave && a(n).onDragLeave(...u)),
      onDrop: c[11] || (c[11] = //@ts-ignore
      (...u) => a(n).onDrop && a(n).onDrop(...u))
    }), [
      e.title || e.icon || s.$slots.header || o.value || e.menu || e.draggable ? (d(), v("header", T3, [
        e.draggable && !r.value ? (d(), U(a(ae), {
          key: 0,
          variant: "icon",
          size: "sm",
          class: "v-dashboard-column__drag-handle",
          "data-test-id": "v-dashboard-column-drag-handle",
          "aria-label": e.title ? `Mover coluna ${e.title}` : "Mover coluna",
          disabled: e.disabled
        }, {
          icon: N(() => [
            L(a(K), {
              icon: a(na).grip,
              size: "sm"
            }, null, 8, ["icon"])
          ]),
          _: 1
        }, 8, ["aria-label", "disabled"])) : m("", !0),
        e.icon ? (d(), v("span", E3, [
          L(a(K), {
            icon: e.icon,
            size: "sm"
          }, null, 8, ["icon"])
        ])) : m("", !0),
        F(s.$slots, "header", {}, () => [
          e.title ? (d(), v("h3", {
            key: 0,
            id: a(n).titleId,
            class: "v-dashboard-column__title",
            "data-test-id": "v-dashboard-column-title"
          }, A(e.title), 9, B3)) : m("", !0)
        ]),
        !r.value && (s.$slots["header-actions"] || e.menu) ? (d(), v("div", D3, [
          F(s.$slots, "header-actions"),
          e.menu ? (d(), U(a(ae), {
            key: 0,
            variant: "icon",
            size: "sm",
            "data-test-id": "v-dashboard-column-menu",
            "aria-label": e.title ? `Mais ações de ${e.title}` : "Mais ações",
            disabled: e.disabled,
            onClick: c[0] || (c[0] = (u) => i("menu", u))
          }, {
            icon: N(() => [
              L(a(K), {
                icon: a(na).more,
                size: "sm"
              }, null, 8, ["icon"])
            ]),
            _: 1
          }, 8, ["aria-label", "disabled"])) : m("", !0)
        ])) : m("", !0),
        o.value ? (d(), U(a(ae), {
          key: 3,
          variant: "icon",
          size: "sm",
          class: "v-dashboard-column__collapse",
          "data-test-id": "v-dashboard-column-collapse",
          "aria-label": r.value ? e.title ? `Expandir ${e.title}` : "Expandir coluna" : e.title ? `Recolher ${e.title}` : "Recolher coluna",
          "aria-expanded": String(!r.value),
          "aria-controls": a(n).bodyId,
          disabled: e.disabled,
          onClick: c[1] || (c[1] = (u) => a(n).toggleCollapsed())
        }, {
          icon: N(() => [
            L(a(K), {
              icon: r.value ? a(na).expand : a(na).collapse,
              size: "sm"
            }, null, 8, ["icon"])
          ]),
          _: 1
        }, 8, ["aria-label", "aria-expanded", "aria-controls", "disabled"])) : m("", !0)
      ])) : m("", !0),
      Jl(y("div", {
        id: a(n).bodyId,
        class: "v-dashboard-column__stack",
        "data-test-id": "v-dashboard-column-stack"
      }, [
        F(s.$slots, "default"),
        a(n).showDropZone.value ? (d(), v("div", P3, [
          e.addLabel ? (d(), U(a(ae), {
            key: 0,
            variant: "icon",
            size: "sm",
            class: "v-dashboard-column__drop-add",
            "data-test-id": "v-dashboard-column-add",
            "aria-label": e.addLabel,
            onClick: c[2] || (c[2] = (u) => i("add"))
          }, {
            icon: N(() => [
              L(a(K), {
                icon: a(na).add,
                size: "sm"
              }, null, 8, ["icon"])
            ]),
            _: 1
          }, 8, ["aria-label"])) : m("", !0),
          y("span", O3, A(e.dropLabel), 1)
        ])) : m("", !0),
        F(s.$slots, "footer")
      ], 8, R3), [
        [ei, !r.value]
      ]),
      e.resizable && !r.value && e.variant !== "fluid" ? (d(), v("span", {
        key: 1,
        class: "v-dashboard-column__resize-handle",
        "data-test-id": "v-dashboard-column-resize-handle",
        role: "separator",
        "aria-orientation": "vertical",
        "aria-label": e.title ? `Redimensionar ${e.title}` : "Redimensionar coluna",
        "aria-valuenow": a(n).width.value,
        "aria-valuemin": a(n).config.value.minWidth,
        "aria-valuemax": a(n).config.value.maxWidth,
        tabindex: e.disabled ? -1 : 0,
        onPointerdown: c[3] || (c[3] = //@ts-ignore
        (...u) => a(n).onResizeStart && a(n).onResizeStart(...u)),
        onPointermove: c[4] || (c[4] = //@ts-ignore
        (...u) => a(n).onResizeMove && a(n).onResizeMove(...u)),
        onPointerup: c[5] || (c[5] = //@ts-ignore
        (...u) => a(n).onResizeEnd && a(n).onResizeEnd(...u)),
        onPointercancel: c[6] || (c[6] = //@ts-ignore
        (...u) => a(n).onResizeEnd && a(n).onResizeEnd(...u)),
        onKeydown: c[7] || (c[7] = //@ts-ignore
        (...u) => a(n).onResizeKeydown && a(n).onResizeKeydown(...u))
      }, null, 40, N3)) : m("", !0),
      y("span", H3, A(a(n).announcement.value), 1)
    ], 16));
  }
}), K3 = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18H17.5C17.77614 18 18 17.77614 18 17.5V6M6 6L16.8 16.8"/>'
}, st = {
  grip: Wn,
  more: qe,
  close: Te,
  add: Oe,
  check: Se,
  arrow: Zn,
  up: Kn,
  down: K3
}, F3 = {
  small: { width: 280, height: 180 },
  medium: { width: 320, height: 220 },
  large: { width: 360, height: 280 },
  wide: { width: 560, height: 220 }
};
function U3(e, l) {
  if (l) return l;
  if (e === void 0 || e === "") return "neutral";
  const t = String(e).trim();
  return t.startsWith("-") || t.startsWith("−") ? "down" : t === "0" || t === "0%" ? "neutral" : "up";
}
function Z3(e) {
  const l = e.variant ?? "stat", t = e.size ?? "medium", i = F3[t], n = e.disabled ? "disabled" : e.loading ? "loading" : e.selected ? "selected" : "default";
  return {
    variant: l,
    size: t,
    dims: i,
    state: n,
    trend: U3(e.delta, e.trend)
  };
}
function j3(e, l) {
  const t = g(() => Z3(e)), i = `v-widget-cell-title-${Me()}`, n = g(() => !!e.selectable && !e.disabled && !e.loading), o = g(() => {
    const c = t.value;
    return {
      class: [
        "v-widget-cell",
        `v-widget-cell--${c.variant}`,
        `v-widget-cell--${c.size}`,
        {
          "v-widget-cell--stretch": e.stretch,
          "v-widget-cell--selectable": n.value,
          "v-widget-cell--selected": e.selected,
          "v-widget-cell--loading": e.loading,
          "v-widget-cell--disabled": e.disabled
        }
      ],
      "aria-labelledby": !e.ariaLabel && e.title ? i : void 0,
      "aria-label": e.ariaLabel ?? (e.title ? void 0 : "Widget"),
      "aria-busy": e.loading ? !0 : void 0,
      "aria-disabled": e.disabled ? !0 : void 0,
      "data-test-id": "v-widget-cell",
      "data-variant": c.variant,
      "data-size": c.size,
      "data-state": c.state,
      style: {
        "--v-widget-cell-width": `${c.dims.width}px`,
        "--v-widget-cell-height": `${c.dims.height}px`
      }
    };
  });
  function r() {
    n.value && l(!e.selected);
  }
  function s(c) {
    c.target?.closest?.("button, a, input, select, textarea, [tabindex]") || r();
  }
  return { config: t, rootAttrs: o, titleId: i, canSelect: n, toggle: r, onSurfaceClick: s };
}
const G3 = {
  key: 0,
  class: "v-widget-cell__header",
  "data-test-id": "v-widget-cell-header"
}, W3 = {
  key: 1,
  class: "v-widget-cell__icon",
  "data-test-id": "v-widget-cell-icon",
  "aria-hidden": "true"
}, q3 = { class: "v-widget-cell__heading" }, Y3 = ["id"], X3 = {
  key: 1,
  class: "v-widget-cell__subtitle",
  "data-test-id": "v-widget-cell-subtitle"
}, Q3 = { class: "v-widget-cell__actions" }, J3 = {
  class: "v-widget-cell__content",
  "data-test-id": "v-widget-cell-content"
}, e$ = {
  class: "v-widget-cell__add-icon",
  "aria-hidden": "true"
}, t$ = { class: "v-widget-cell__add-label" }, a$ = {
  key: 0,
  class: "v-widget-cell__add-description"
}, n$ = {
  key: 0,
  class: "v-widget-cell__stat"
}, l$ = {
  class: "v-widget-cell__value",
  "data-test-id": "v-widget-cell-value"
}, i$ = ["data-trend"], o$ = {
  key: 1,
  class: "v-widget-cell__delta-caption"
}, s$ = {
  key: 1,
  class: "v-widget-cell__list",
  "data-test-id": "v-widget-cell-list"
}, r$ = { class: "v-widget-cell__list-label" }, d$ = {
  key: 0,
  class: "v-widget-cell__list-value"
}, u$ = {
  key: 2,
  class: "v-widget-cell__description"
}, c$ = {
  key: 3,
  class: "v-widget-cell__cta"
}, v$ = {
  key: 2,
  class: "v-widget-cell__loading",
  "data-test-id": "v-widget-cell-loading"
}, f$ = {
  key: 1,
  class: "v-widget-cell__footer",
  "data-test-id": "v-widget-cell-footer"
}, g$ = ["href"], h$ = {
  key: 2,
  class: "v-widget-cell__updated",
  "data-test-id": "v-widget-cell-updated"
}, Y7 = /* @__PURE__ */ de({
  __name: "VWidgetCell",
  props: {
    title: {},
    subtitle: {},
    icon: {},
    variant: { default: "stat" },
    size: { default: "medium" },
    stretch: { type: Boolean, default: !1 },
    value: {},
    delta: {},
    trend: {},
    deltaCaption: {},
    items: {},
    description: {},
    actionLabel: {},
    footerLabel: {},
    footerHref: {},
    updatedLabel: {},
    draggable: { type: Boolean, default: !1 },
    menu: { type: Boolean, default: !1 },
    closable: { type: Boolean, default: !1 },
    selectable: { type: Boolean, default: !1 },
    selected: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    ariaLabel: {}
  },
  emits: ["update:selected", "menu", "close", "action", "add", "footer"],
  setup(e, { emit: l }) {
    const t = e, i = l, n = Ue(), o = j3(t, (f) => i("update:selected", f)), r = g(() => t.variant === "placeholder"), s = g(() => !r.value && !!(t.title || t.subtitle || t.icon || n.header || t.menu || t.closable || t.draggable || t.selectable)), c = g(() => !r.value && !!(t.footerLabel || t.updatedLabel || n.footer)), u = g(() => t.title || t.ariaLabel || "widget");
    return (f, h) => (d(), v("article", oe(a(o).rootAttrs.value, {
      onClick: h[6] || (h[6] = //@ts-ignore
      (...b) => a(o).onSurfaceClick && a(o).onSurfaceClick(...b))
    }), [
      s.value ? (d(), v("header", G3, [
        e.draggable ? (d(), U(a(ae), {
          key: 0,
          variant: "icon",
          size: "sm",
          class: "v-widget-cell__drag-handle",
          "data-test-id": "v-widget-cell-drag-handle",
          "aria-label": `Mover ${u.value}`,
          disabled: e.disabled
        }, {
          icon: N(() => [
            L(a(K), {
              icon: a(st).grip,
              size: "sm"
            }, null, 8, ["icon"])
          ]),
          _: 1
        }, 8, ["aria-label", "disabled"])) : m("", !0),
        e.icon ? (d(), v("span", W3, [
          L(a(K), {
            icon: e.icon,
            size: "sm"
          }, null, 8, ["icon"])
        ])) : m("", !0),
        y("div", q3, [
          F(f.$slots, "header", {}, () => [
            e.title ? (d(), v("h3", {
              key: 0,
              id: a(o).titleId,
              class: "v-widget-cell__title",
              "data-test-id": "v-widget-cell-title"
            }, A(e.title), 9, Y3)) : m("", !0),
            e.subtitle ? (d(), v("p", X3, A(e.subtitle), 1)) : m("", !0)
          ])
        ]),
        y("div", Q3, [
          F(f.$slots, "actions"),
          e.selectable ? (d(), U(a(ae), {
            key: 0,
            variant: "icon",
            size: "sm",
            class: "v-widget-cell__select",
            "data-test-id": "v-widget-cell-select",
            "aria-label": `Selecionar ${u.value}`,
            "aria-pressed": String(e.selected),
            disabled: e.disabled || e.loading,
            onClick: h[0] || (h[0] = (b) => a(o).toggle())
          }, {
            icon: N(() => [
              L(a(K), {
                icon: a(st).check,
                size: "sm"
              }, null, 8, ["icon"])
            ]),
            _: 1
          }, 8, ["aria-label", "aria-pressed", "disabled"])) : m("", !0),
          e.menu ? (d(), U(a(ae), {
            key: 1,
            variant: "icon",
            size: "sm",
            "data-test-id": "v-widget-cell-menu",
            "aria-label": `Mais ações de ${u.value}`,
            disabled: e.disabled,
            onClick: h[1] || (h[1] = (b) => i("menu", b))
          }, {
            icon: N(() => [
              L(a(K), {
                icon: a(st).more,
                size: "sm"
              }, null, 8, ["icon"])
            ]),
            _: 1
          }, 8, ["aria-label", "disabled"])) : m("", !0),
          e.closable ? (d(), U(a(ae), {
            key: 2,
            variant: "icon",
            size: "sm",
            "data-test-id": "v-widget-cell-close",
            "aria-label": `Fechar ${u.value}`,
            disabled: e.disabled,
            onClick: h[2] || (h[2] = (b) => i("close"))
          }, {
            icon: N(() => [
              L(a(K), {
                icon: a(st).close,
                size: "sm"
              }, null, 8, ["icon"])
            ]),
            _: 1
          }, 8, ["aria-label", "disabled"])) : m("", !0)
        ])
      ])) : m("", !0),
      y("div", J3, [
        r.value ? (d(), U(a(ae), {
          key: 0,
          variant: "ghost",
          class: "v-widget-cell__add",
          "data-test-id": "v-widget-cell-add",
          disabled: e.disabled,
          onClick: h[3] || (h[3] = (b) => i("add"))
        }, {
          default: N(() => [
            y("span", e$, [
              L(a(K), {
                icon: a(st).add,
                size: "md"
              }, null, 8, ["icon"])
            ]),
            y("span", t$, A(e.actionLabel || e.title || "Adicionar widget"), 1),
            e.description ? (d(), v("span", a$, A(e.description), 1)) : m("", !0)
          ]),
          _: 1
        }, 8, ["disabled"])) : (d(), v(X, { key: 1 }, [
          e.variant === "stat" && e.value !== void 0 ? (d(), v("div", n$, [
            y("span", l$, A(e.value), 1),
            e.delta !== void 0 ? (d(), v("span", {
              key: 0,
              class: "v-widget-cell__delta",
              "data-trend": a(o).config.value.trend,
              "data-test-id": "v-widget-cell-delta"
            }, [
              a(o).config.value.trend !== "neutral" ? (d(), U(a(K), {
                key: 0,
                icon: a(o).config.value.trend === "down" ? a(st).down : a(st).up,
                size: "sm"
              }, null, 8, ["icon"])) : m("", !0),
              re(" " + A(e.delta), 1)
            ], 8, i$)) : m("", !0),
            e.deltaCaption ? (d(), v("span", o$, A(e.deltaCaption), 1)) : m("", !0)
          ])) : m("", !0),
          e.variant === "list" && e.items?.length ? (d(), v("ol", s$, [
            (d(!0), v(X, null, le(e.items, (b, _) => (d(), v("li", {
              key: _,
              class: "v-widget-cell__list-item"
            }, [
              y("span", r$, A(b.label), 1),
              b.value !== void 0 ? (d(), v("span", d$, A(b.value), 1)) : m("", !0)
            ]))), 128))
          ])) : m("", !0),
          e.variant === "action" && e.description ? (d(), v("p", u$, A(e.description), 1)) : m("", !0),
          F(f.$slots, "default"),
          e.variant === "action" && e.actionLabel ? (d(), v("div", c$, [
            L(a(ae), {
              size: "sm",
              "data-test-id": "v-widget-cell-cta",
              disabled: e.disabled,
              onClick: h[4] || (h[4] = (b) => i("action"))
            }, {
              "icon-end": N(() => [
                L(a(K), {
                  icon: a(st).arrow,
                  size: "sm"
                }, null, 8, ["icon"])
              ]),
              default: N(() => [
                re(A(e.actionLabel) + " ", 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ])) : m("", !0)
        ], 64)),
        e.loading ? (d(), v("div", v$, [
          L(a(Le), {
            size: "md",
            label: "",
            "aria-label": `Carregando ${u.value}`
          }, null, 8, ["aria-label"])
        ])) : m("", !0)
      ]),
      c.value ? (d(), v("footer", f$, [
        F(f.$slots, "footer", {}, () => [
          e.footerLabel && e.footerHref ? (d(), v("a", {
            key: 0,
            href: e.footerHref,
            class: "v-widget-cell__footer-link",
            "data-test-id": "v-widget-cell-footer-link"
          }, [
            re(A(e.footerLabel) + " ", 1),
            L(a(K), {
              icon: a(st).arrow,
              size: "sm"
            }, null, 8, ["icon"])
          ], 8, g$)) : e.footerLabel ? (d(), U(a(ae), {
            key: 1,
            variant: "ghost",
            size: "sm",
            class: "v-widget-cell__footer-button",
            "data-test-id": "v-widget-cell-footer-link",
            disabled: e.disabled,
            onClick: h[5] || (h[5] = (b) => i("footer"))
          }, {
            "icon-end": N(() => [
              L(a(K), {
                icon: a(st).arrow,
                size: "sm"
              }, null, 8, ["icon"])
            ]),
            default: N(() => [
              re(A(e.footerLabel) + " ", 1)
            ]),
            _: 1
          }, 8, ["disabled"])) : m("", !0),
          e.updatedLabel ? (d(), v("span", h$, A(e.updatedLabel), 1)) : m("", !0)
        ])
      ])) : m("", !0)
    ], 16));
  }
}), hn = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 2H8C5.79086 2 4 3.79086 4 6V18C4 20.2091 5.79086 22 8 22H16C18.2091 22 20 20.2091 20 18V8L14 2ZM14 2V5C14 6.65685 15.3431 8 17 8H20M8 12H10M14 12H16M8 16H10M14 16H16"/>'
}, mn = {
  width: 24,
  height: 24,
  body: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M14 2H8C5.79086 2 4 3.79086 4 6V18C4 20.2091 5.79086 22 8 22H16C18.2091 22 20 20.2091 20 18V8L14 2ZM14 2V5C14 6.65685 15.3431 8 17 8H20M4 18L9.2355 12.7645C9.6921 12.3079 10.3895 12.1948 10.967 12.4835L20 17"/><path fill="currentColor" d="M10.5 7C10.5 7.8284271247 9.8284271247 8.5 9 8.5C8.1715728753 8.5 7.5 7.8284271247 7.5 7C7.5 6.1715728753 8.1715728753 5.5 9 5.5C9.8284271247 5.5 10.5 6.1715728753 10.5 7Z" stroke="none"/></g>'
}, m$ = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 2H8C5.79086 2 4 3.79086 4 6V18C4 20.2091 5.79086 22 8 22H16C18.2091 22 20 20.2091 20 18V8L14 2ZM14 2V5C14 6.65685 15.3431 8 17 8H20M10 2L10 6M10 10L10 14M12 16C12 17.1046 11.1046 18 10 18C8.8954 18 8 17.1046 8 16C8 14.8954 8.8954 14 10 14C11.1046 14 12 14.8954 12 16Z"/>'
}, Aa = {
  view: Ya,
  download: En,
  more: qe,
  check: Se,
  play: Pn,
  image: qt,
  file: en
}, b$ = { sm: 64, md: 96, lg: 128 }, p$ = {
  pdf: { icon: Ee, tone: "error" },
  doc: { icon: Ee, tone: "info" },
  docx: { icon: Ee, tone: "info" },
  txt: { icon: Ee, tone: "neutral" },
  md: { icon: Ee, tone: "neutral" },
  xls: { icon: hn, tone: "success" },
  xlsx: { icon: hn, tone: "success" },
  csv: { icon: hn, tone: "success" },
  ppt: { icon: Ee, tone: "warning" },
  pptx: { icon: Ee, tone: "warning" },
  png: { icon: mn, tone: "info" },
  jpg: { icon: mn, tone: "info" },
  svg: { icon: mn, tone: "info" },
  zip: { icon: m$, tone: "neutral" }
};
function y$(e) {
  return e.kind ?? (e.src ? "image" : "file");
}
function _$(e) {
  const l = (e.fileType ?? e.label.split(".").pop() ?? "").toLowerCase(), t = p$[l];
  return { ext: l && l !== e.label.toLowerCase() ? l.toUpperCase() : "", icon: t?.icon ?? en, tone: t?.tone ?? "neutral" };
}
function k$(e) {
  return e.selection ?? (e.variant === "selectable" ? "multiple" : "none");
}
function Ul(e, l, t, i, n = () => !1) {
  if (t === 0) return -1;
  const o = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: i, ArrowUp: -i };
  if (l === "Home" || l === "End")
    return (l === "Home" ? [...Array(t).keys()] : [...Array(t).keys()].reverse()).find((u) => !n(u)) ?? e;
  const r = o[l];
  if (!r) return e;
  let s = e + r;
  for (; s >= 0 && s < t; ) {
    if (!n(s)) return s;
    s += r > 0 ? 1 : -1;
  }
  return e;
}
function w$(e) {
  const l = e.size ?? "md", t = e.variant ?? "gallery";
  return {
    size: l,
    variant: t,
    px: b$[l],
    selection: k$(e),
    items: e.items ?? []
  };
}
function $$(e, l, t) {
  const i = g(() => w$(e)), n = g(() => new Set(e.modelValue ?? [])), o = T(0), r = T(""), s = T({}), c = (w) => {
    const z = i.value.items[w];
    return !z || !!(z.disabled || z.loading);
  };
  ce(
    () => i.value.items.map((w) => `${w.id}:${w.disabled ? 1 : 0}:${w.loading ? 1 : 0}`).join("|"),
    () => {
      const w = i.value.items.length;
      (o.value >= w || c(o.value)) && (o.value = Math.max(0, Ul(-1, "Home", w, 1, c)));
    },
    { immediate: !0 }
  );
  const u = g(() => {
    const w = i.value;
    return {
      class: ["v-thumbnail-grid", `v-thumbnail-grid--${w.variant}`, `v-thumbnail-grid--${w.size}`],
      "data-test-id": "v-thumbnail-grid",
      "data-size": w.size,
      "data-variant": w.variant,
      "data-selectable": String(w.selection !== "none"),
      style: { "--v-thumbnail-size": `${w.px}px` }
    };
  }), f = g(() => ({
    class: "v-thumbnail-grid__list",
    role: "list",
    "aria-label": e.ariaLabel ?? "Miniaturas"
  }));
  function h() {
    const w = t.value;
    if (!w) return 1;
    const z = Array.from(w.querySelectorAll(".v-thumbnail"));
    if (z.length < 2) return 1;
    const B = z[0].offsetTop, V = z.findIndex((H) => H.offsetTop !== B);
    return V === -1 ? z.length : Math.max(1, V);
  }
  function b(w) {
    o.value = w, t.value?.querySelectorAll(".v-thumbnail__main")[w]?.focus();
  }
  function _(w, z) {
    if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp", "Home", "End"].includes(w.key)) return;
    w.preventDefault();
    const B = Ul(z, w.key, i.value.items.length, h(), c);
    B >= 0 && b(B);
  }
  function $(w, z) {
    if (w.disabled || w.loading) return;
    o.value = z;
    const B = i.value.selection;
    if (B === "none") {
      l("open", w);
      return;
    }
    const V = e.modelValue ?? [], H = n.value.has(w.id), I = B === "single" ? H ? [] : [w.id] : H ? V.filter((E) => E !== w.id) : [...V, w.id];
    l("update:modelValue", I), r.value = `${w.label} ${H ? "desmarcado" : "selecionado"}. ${I.length} ${I.length === 1 ? "item selecionado" : "itens selecionados"}.`;
  }
  function k(w) {
    s.value = { ...s.value, [w]: !0 };
  }
  return { config: i, rootAttrs: u, listAttrs: f, selected: n, activeIndex: o, announcement: r, loaded: s, onKeydown: _, activate: $, onImageLoad: k };
}
const C$ = ["aria-busy", "data-test-id", "data-kind"], z$ = ["tabindex", "disabled", "aria-pressed", "onClick", "onKeydown", "onFocus"], I$ = ["data-tone"], x$ = {
  key: 0,
  class: "v-thumbnail__skeleton",
  "aria-hidden": "true"
}, L$ = ["src", "alt", "onLoad"], S$ = {
  key: 0,
  class: "v-thumbnail__play",
  "aria-hidden": "true"
}, A$ = {
  key: 2,
  class: "v-thumbnail__file",
  "aria-hidden": "true"
}, M$ = {
  key: 0,
  class: "v-thumbnail__ext"
}, V$ = {
  key: 0,
  class: "v-thumbnail__check",
  "data-test-id": "v-thumbnail-selection",
  "aria-hidden": "true"
}, T$ = { class: "v-thumbnail__caption" }, E$ = {
  class: "v-thumbnail__label",
  "data-test-id": "v-thumbnail-label"
}, B$ = {
  key: 0,
  class: "v-thumbnail__meta",
  "data-test-id": "v-thumbnail-meta"
}, D$ = {
  key: 0,
  class: "v-thumbnail__overlay",
  "data-test-id": "v-thumbnail-overlay"
}, R$ = {
  key: 1,
  class: "v-thumbnail-grid__empty",
  "data-test-id": "v-thumbnail-grid-empty"
}, P$ = {
  class: "v-thumbnail-grid__live",
  "aria-live": "polite",
  "data-test-id": "v-thumbnail-grid-live"
}, X7 = /* @__PURE__ */ de({
  __name: "VThumbnailGrid",
  props: {
    items: {},
    size: { default: "md" },
    variant: { default: "gallery" },
    selection: {},
    modelValue: {},
    actions: { type: Boolean, default: !1 },
    emptyLabel: { default: "Nenhum arquivo por aqui." },
    ariaLabel: {}
  },
  emits: ["update:modelValue", "open", "action"],
  setup(e, { emit: l }) {
    const t = e, i = l, n = T(null), o = $$(t, i, n), r = [
      { action: "view", label: "Visualizar" },
      { action: "download", label: "Baixar" },
      { action: "more", label: "Mais ações" }
    ], s = (u) => y$(u), c = (u) => _$(u);
    return (u, f) => (d(), v("div", oe({
      ref_key: "rootEl",
      ref: n
    }, a(o).rootAttrs.value), [
      a(o).config.value.items.length ? (d(), v("div", pe(oe({ key: 0 }, a(o).listAttrs.value)), [
        (d(!0), v(X, null, le(a(o).config.value.items, (h, b) => (d(), v("div", {
          key: h.id,
          class: ve(["v-thumbnail", {
            "v-thumbnail--selected": a(o).selected.value.has(h.id),
            "v-thumbnail--loading": h.loading,
            "v-thumbnail--disabled": h.disabled
          }]),
          role: "listitem",
          "aria-busy": h.loading ? !0 : void 0,
          "data-test-id": `v-thumbnail-${h.id}`,
          "data-kind": s(h)
        }, [
          y("button", {
            type: "button",
            class: "v-thumbnail__main",
            "data-test-id": "v-thumbnail",
            tabindex: b === a(o).activeIndex.value ? 0 : -1,
            disabled: h.disabled || h.loading,
            "aria-pressed": a(o).config.value.selection !== "none" ? a(o).selected.value.has(h.id) : void 0,
            onClick: (_) => a(o).activate(h, b),
            onKeydown: (_) => a(o).onKeydown(_, b),
            onFocus: (_) => a(o).activeIndex.value = b
          }, [
            y("span", {
              class: "v-thumbnail__preview",
              "data-test-id": "v-thumbnail-preview",
              "data-tone": s(h) === "file" ? c(h).tone : void 0
            }, [
              F(u.$slots, "preview", { item: h }, () => [
                h.loading ? (d(), v("span", x$, [
                  L(a(K), {
                    icon: a(Aa).image,
                    size: "md"
                  }, null, 8, ["icon"])
                ])) : s(h) !== "file" && h.src ? (d(), v(X, { key: 1 }, [
                  y("img", {
                    class: ve(["v-thumbnail__img", { "is-loaded": a(o).loaded.value[h.id] }]),
                    src: h.src,
                    alt: h.alt ?? "",
                    loading: "lazy",
                    decoding: "async",
                    onLoad: (_) => a(o).onImageLoad(h.id)
                  }, null, 42, L$),
                  s(h) === "video" ? (d(), v("span", S$, [
                    L(a(K), {
                      icon: a(Aa).play,
                      size: "sm"
                    }, null, 8, ["icon"])
                  ])) : m("", !0)
                ], 64)) : (d(), v("span", A$, [
                  L(a(K), {
                    icon: c(h).icon,
                    size: "lg"
                  }, null, 8, ["icon"]),
                  c(h).ext ? (d(), v("span", M$, A(c(h).ext), 1)) : m("", !0)
                ]))
              ]),
              a(o).selected.value.has(h.id) ? (d(), v("span", V$, [
                L(a(K), {
                  icon: a(Aa).check,
                  size: "sm"
                }, null, 8, ["icon"])
              ])) : m("", !0)
            ], 8, I$),
            y("span", T$, [
              y("span", E$, A(h.label), 1),
              h.meta ? (d(), v("span", B$, A(h.meta), 1)) : m("", !0)
            ])
          ], 40, z$),
          e.actions && !h.loading && !h.disabled ? (d(), v("div", D$, [
            (d(), v(X, null, le(r, (_) => L(a(ae), {
              key: _.action,
              variant: "icon",
              size: "sm",
              class: "v-thumbnail__action",
              "data-test-id": `v-thumbnail-action-${_.action}`,
              "aria-label": `${_.label} ${h.label}`,
              tabindex: b === a(o).activeIndex.value ? 0 : -1,
              onClick: ($) => i("action", { item: h, action: _.action })
            }, {
              icon: N(() => [
                L(a(K), {
                  icon: a(Aa)[_.action],
                  size: "sm"
                }, null, 8, ["icon"])
              ]),
              _: 2
            }, 1032, ["data-test-id", "aria-label", "tabindex", "onClick"])), 64))
          ])) : m("", !0)
        ], 10, C$))), 128))
      ], 16)) : (d(), v("p", R$, [
        F(u.$slots, "empty", {}, () => [
          re(A(e.emptyLabel), 1)
        ])
      ])),
      y("span", P$, A(a(o).announcement.value), 1)
    ], 16));
  }
});
function Sn(e, l) {
  return !l || l <= 0 ? Math.round(e) : Math.round(e / l) * l;
}
function Ma(e, l) {
  return [e, e + l / 2, e + l];
}
function Zl(e, l, t) {
  let i = null;
  for (const n of e)
    for (const o of l) {
      const r = o - n;
      Math.abs(r) <= t && (!i || Math.abs(r) < Math.abs(i.delta)) && (i = { delta: r, at: o });
    }
  return i;
}
function O$(e, l, t) {
  let i = e.x, n = e.y;
  const o = { v: [], h: [] };
  let r = !1, s = !1;
  if (t.snapToObjects && l.length) {
    const c = l.flatMap((b) => Ma(b.x, b.w)), u = l.flatMap((b) => Ma(b.y, b.h)), f = Zl(Ma(i, e.w), c, t.threshold), h = Zl(Ma(n, e.h), u, t.threshold);
    f && (i += f.delta, o.v.push(f.at), r = !0), h && (n += h.delta, o.h.push(h.at), s = !0);
  }
  return t.snapToGrid && (r || (i = Sn(i, t.gridSize)), s || (n = Sn(n, t.gridSize))), { x: Math.round(i), y: Math.round(n), guides: o, snapped: t.snapToGrid || r || s };
}
function N$(e, l, t, i, n = 8) {
  const [o, r] = l;
  let s = e.x, c = e.y, u = e.x + e.w, f = e.y + e.h;
  const h = (b) => i.snapToGrid ? Sn(b, i.gridSize) : Math.round(b);
  return o === -1 && (s = Math.min(h(e.x + t.x), u - n)), o === 1 && (u = Math.max(h(u + t.x), s + n)), r === -1 && (c = Math.min(h(e.y + t.y), f - n)), r === 1 && (f = Math.max(h(f + t.y), c + n)), { x: s, y: c, w: u - s, h: f - c };
}
const mo = [
  { id: "nw", dir: [-1, -1], label: "superior esquerda" },
  { id: "n", dir: [0, -1], label: "superior" },
  { id: "ne", dir: [1, -1], label: "superior direita" },
  { id: "e", dir: [1, 0], label: "direita" },
  { id: "se", dir: [1, 1], label: "inferior direita" },
  { id: "s", dir: [0, 1], label: "inferior" },
  { id: "sw", dir: [-1, 1], label: "inferior esquerda" },
  { id: "w", dir: [-1, 0], label: "esquerda" }
];
function bo(e) {
  if (!e.length) return { x: 0, y: 0, w: 0, h: 0 };
  const l = Math.min(...e.map((o) => o.x)), t = Math.min(...e.map((o) => o.y)), i = Math.max(...e.map((o) => o.x + o.w)), n = Math.max(...e.map((o) => o.y + o.h));
  return { x: l, y: t, w: i - l, h: n - t };
}
function po(e) {
  const l = T(null), t = T({ v: [], h: [] }), i = T(null);
  let n = null;
  const o = (_) => l.value && l.value.id === _.id ? l.value.rect : _, r = (_) => e.objects().filter(($) => $.id !== _);
  function s(_, $, k = null) {
    e.disabled?.() || $.disabled || _.button !== 0 || (_.stopPropagation(), _.preventDefault(), e.select($.id), n = { px: _.clientX, py: _.clientY, rect: { x: $.x, y: $.y, w: $.w, h: $.h }, id: $.id, handle: k }, i.value = k ? "resize" : "move", _.currentTarget.setPointerCapture?.(_.pointerId));
  }
  function c(_) {
    if (!n) return;
    const $ = e.scale?.() ?? 1, k = (_.clientX - n.px) / $, w = (_.clientY - n.py) / $, z = e.options();
    if (n.handle) {
      l.value = { id: n.id, rect: N$(n.rect, n.handle, { x: k, y: w }, z) }, t.value = { v: [], h: [] };
      return;
    }
    const B = O$({ ...n.rect, x: n.rect.x + k, y: n.rect.y + w }, r(n.id), z);
    l.value = { id: n.id, rect: { ...n.rect, x: B.x, y: B.y } }, t.value = B.guides;
  }
  function u(_, $, k) {
    const w = e.objects().map((B) => B.id === $ ? { ...B, ...k } : B), z = w.find((B) => B.id === $);
    e.commit(w, z, _);
  }
  function f(_) {
    if (!n) return;
    _.currentTarget.releasePointerCapture?.(_.pointerId);
    const $ = n;
    n = null;
    const k = $.handle ? "resize" : "move";
    i.value = null, t.value = { v: [], h: [] };
    const w = l.value?.rect;
    l.value = null, w && (w.x !== $.rect.x || w.y !== $.rect.y || w.w !== $.rect.w || w.h !== $.rect.h) && u(k, $.id, w);
  }
  function h(_, $) {
    if (e.disabled?.() || $.disabled) return !1;
    const w = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[_.key];
    if (!w) return !1;
    _.preventDefault(), _.stopPropagation();
    const z = _.shiftKey ? e.options().gridSize : 1;
    return u("nudge", $.id, { x: Math.round($.x + w[0] * z), y: Math.round($.y + w[1] * z), w: $.w, h: $.h }), !0;
  }
  const b = g(() => l.value?.id ?? null);
  return { live: l, liveId: b, guides: t, interaction: i, rectOf: o, onPointerDown: s, onPointerMove: c, onPointerUp: f, onObjectKeydown: h };
}
const H$ = { fine: 8, medium: 24, coarse: 48 }, jl = 20;
function K$(e) {
  const l = e.size ?? "medium", t = e.variant ?? "visible", i = Math.max(2, e.gridSize ?? H$[l]), n = t === "rulers" || !!e.showRulers;
  return {
    size: l,
    variant: t,
    gridSize: i,
    rulers: n,
    snap: e.snap !== !1,
    snapToObjects: e.snapToObjects !== !1,
    showGuides: e.showGuides !== !1,
    threshold: e.threshold ?? 6,
    height: e.height ?? 320
  };
}
function Gl(e, l) {
  const t = l * 4, i = t <= 50 ? 50 : t <= 100 ? 100 : 200, n = [];
  for (let o = 0; o <= e; o += i) n.push(o);
  return n;
}
function F$(e, l) {
  const t = g(() => K$(e)), i = g(() => e.objects ?? []), n = T(""), o = T({ x: 0, y: 0 });
  function r(z) {
    const B = z.currentTarget;
    o.value = { x: B.scrollLeft, y: B.scrollTop };
  }
  const s = (z) => {
    z !== (e.selected ?? null) && l("update:selected", z);
  }, c = po({
    objects: () => i.value,
    options: () => ({
      gridSize: t.value.gridSize,
      snapToGrid: t.value.snap,
      snapToObjects: t.value.snapToObjects,
      threshold: t.value.threshold
    }),
    disabled: () => !!e.disabled,
    select: s,
    commit: (z, B, V) => {
      l("update:objects", z), V === "resize" ? l("resize", { id: B.id, w: B.w, h: B.h }) : l("move", { id: B.id, x: B.x, y: B.y }), n.value = `${B.label ?? B.id}: x ${B.x}, y ${B.y}, ${B.w} por ${B.h}`;
    }
  }), u = g(() => {
    const z = bo(i.value.map((B) => c.rectOf(B)));
    return { w: Math.max(z.x + z.w + t.value.gridSize * 2, 0), h: Math.max(z.y + z.h + t.value.gridSize * 2, t.value.height - (t.value.rulers ? jl : 0)) };
  }), f = g(() => Gl(Math.max(u.value.w, 1200), t.value.gridSize)), h = g(() => Gl(u.value.h, t.value.gridSize)), b = g(() => {
    const z = c.liveId.value, B = z ? i.value.find((V) => V.id === z) : null;
    return B ? c.rectOf(B) : null;
  }), _ = g(() => {
    const z = t.value;
    return {
      class: [
        "v-snap-grid",
        `v-snap-grid--${z.variant}`,
        { "v-snap-grid--rulers": z.rulers, "v-snap-grid--disabled": e.disabled, "v-snap-grid--no-grid": e.hideGrid }
      ],
      "data-test-id": "v-snap-grid",
      "data-size": String(z.gridSize),
      "data-style": z.variant,
      "aria-disabled": e.disabled ? !0 : void 0,
      style: {
        "--v-snap-grid-size": `${z.gridSize}px`,
        "--v-snap-grid-height": `${z.height}px`,
        "--v-snap-grid-ruler": `${jl}px`
      }
    };
  });
  function $(z) {
    const B = c.rectOf(z), V = e.selected === z.id;
    return {
      class: [
        "v-snap-grid__object",
        { "is-selected": V, "is-disabled": z.disabled, "is-dragging": c.liveId.value === z.id }
      ],
      role: "button",
      tabindex: e.disabled || z.disabled ? -1 : 0,
      "aria-roledescription": "objeto arrastável",
      "aria-pressed": V,
      "aria-disabled": z.disabled || e.disabled ? !0 : void 0,
      "aria-label": `${z.label ?? z.id}, x ${B.x}, y ${B.y}`,
      "data-test-id": `v-snap-grid-object-${z.id}`,
      "data-snapping": c.liveId.value === z.id && c.interaction.value === "move" ? "true" : void 0,
      style: { transform: `translate(${B.x}px, ${B.y}px)`, width: `${B.w}px`, height: `${B.h}px` }
    };
  }
  function k(z, B) {
    c.onObjectKeydown(z, B) || (z.key === "Enter" || z.key === " " ? (z.preventDefault(), !B.disabled && !e.disabled && s(e.selected === B.id ? null : B.id)) : z.key === "Escape" && s(null));
  }
  function w(z) {
    (z.target === z.currentTarget || z.target.classList?.contains("v-snap-grid__world")) && s(null);
  }
  return { config: t, objects: i, scroll: o, onScroll: r, world: u, ticksX: f, ticksY: h, activeRect: b, announcement: n, rootAttrs: _, objectAttrs: $, onObjectKeydown: k, onCanvasPointerDown: w, snap: c, select: s };
}
const U$ = {
  key: 0,
  class: "v-snap-grid__corner",
  "aria-hidden": "true"
}, Z$ = {
  key: 1,
  class: "v-snap-grid__ruler v-snap-grid__ruler--h",
  "data-test-id": "v-snap-grid-ruler-h",
  "aria-hidden": "true"
}, j$ = {
  key: 2,
  class: "v-snap-grid__ruler v-snap-grid__ruler--v",
  "data-test-id": "v-snap-grid-ruler-v",
  "aria-hidden": "true"
}, G$ = ["aria-label"], W$ = ["onPointerdown", "onKeydown"], q$ = { class: "v-snap-grid__object-label" }, Y$ = ["data-test-id", "onPointerdown"], X$ = {
  class: "v-snap-grid__live",
  "aria-live": "polite",
  "data-test-id": "v-snap-grid-live"
}, Q7 = /* @__PURE__ */ de({
  __name: "VSnapGrid",
  props: {
    objects: {},
    variant: { default: "visible" },
    size: { default: "medium" },
    gridSize: {},
    snap: { type: Boolean, default: !0 },
    snapToObjects: { type: Boolean, default: !0 },
    showGuides: { type: Boolean, default: !0 },
    showRulers: { type: Boolean, default: !1 },
    hideGrid: { type: Boolean, default: !1 },
    threshold: { default: 6 },
    height: { default: 320 },
    selected: { default: null },
    disabled: { type: Boolean, default: !1 },
    ariaLabel: { default: "Canvas com grade de encaixe" }
  },
  emits: ["update:objects", "update:selected", "move", "resize"],
  setup(e, { emit: l }) {
    const n = F$(e, l);
    return (o, r) => (d(), v("div", pe(_e(a(n).rootAttrs.value)), [
      a(n).config.value.rulers ? (d(), v("div", U$)) : m("", !0),
      a(n).config.value.rulers ? (d(), v("div", Z$, [
        y("div", {
          class: "v-snap-grid__ruler-track",
          style: be({ width: `${a(n).ticksX.value[a(n).ticksX.value.length - 1]}px`, transform: `translateX(${-a(n).scroll.value.x}px)` })
        }, [
          (d(!0), v(X, null, le(a(n).ticksX.value, (s) => (d(), v("span", {
            key: s,
            class: "v-snap-grid__tick",
            style: be({ left: `${s}px` })
          }, A(s), 5))), 128))
        ], 4)
      ])) : m("", !0),
      a(n).config.value.rulers ? (d(), v("div", j$, [
        y("div", {
          class: "v-snap-grid__ruler-track",
          style: be({ transform: `translateY(${-a(n).scroll.value.y}px)` })
        }, [
          (d(!0), v(X, null, le(a(n).ticksY.value, (s) => (d(), v("span", {
            key: s,
            class: "v-snap-grid__tick",
            style: be({ top: `${s}px` })
          }, A(s), 5))), 128))
        ], 4)
      ])) : m("", !0),
      y("div", {
        class: "v-snap-grid__canvas",
        role: "region",
        "aria-label": e.ariaLabel,
        "data-test-id": "v-snap-grid-canvas",
        onPointerdown: r[3] || (r[3] = //@ts-ignore
        (...s) => a(n).onCanvasPointerDown && a(n).onCanvasPointerDown(...s)),
        onScrollPassive: r[4] || (r[4] = //@ts-ignore
        (...s) => a(n).onScroll && a(n).onScroll(...s))
      }, [
        y("div", {
          class: "v-snap-grid__world",
          style: be({ width: `${a(n).world.value.w}px`, height: `${a(n).world.value.h}px` })
        }, [
          (d(!0), v(X, null, le(a(n).objects.value, (s) => (d(), v("div", oe({
            key: s.id
          }, { ref_for: !0 }, a(n).objectAttrs(s), {
            onPointerdown: (c) => a(n).snap.onPointerDown(c, s),
            onPointermove: r[0] || (r[0] = //@ts-ignore
            (...c) => a(n).snap.onPointerMove && a(n).snap.onPointerMove(...c)),
            onPointerup: r[1] || (r[1] = //@ts-ignore
            (...c) => a(n).snap.onPointerUp && a(n).snap.onPointerUp(...c)),
            onPointercancel: r[2] || (r[2] = //@ts-ignore
            (...c) => a(n).snap.onPointerUp && a(n).snap.onPointerUp(...c)),
            onKeydown: (c) => a(n).onObjectKeydown(c, s)
          }), [
            F(o.$slots, "object", {
              object: s,
              selected: e.selected === s.id
            }, () => [
              y("span", q$, A(s.label ?? s.id), 1)
            ]),
            e.selected === s.id && !s.disabled && !e.disabled ? (d(!0), v(X, { key: 0 }, le(a(mo), (c) => (d(), v("span", {
              key: c.id,
              class: ve(["v-snap-grid__handle", `v-snap-grid__handle--${c.id}`]),
              "data-test-id": `v-snap-grid-handle-${c.id}`,
              "aria-hidden": "true",
              onPointerdown: (u) => a(n).snap.onPointerDown(u, s, c.dir)
            }, null, 42, Y$))), 128)) : m("", !0)
          ], 16, W$))), 128)),
          a(n).config.value.showGuides ? (d(), v(X, { key: 0 }, [
            (d(!0), v(X, null, le(a(n).snap.guides.value.v, (s, c) => (d(), v("span", {
              key: `v${c}`,
              class: "v-snap-grid__guide v-snap-grid__guide--v",
              "data-test-id": "v-snap-grid-guide",
              style: be({ transform: `translateX(${s}px)` })
            }, null, 4))), 128)),
            (d(!0), v(X, null, le(a(n).snap.guides.value.h, (s, c) => (d(), v("span", {
              key: `h${c}`,
              class: "v-snap-grid__guide v-snap-grid__guide--h",
              "data-test-id": "v-snap-grid-guide",
              style: be({ transform: `translateY(${s}px)` })
            }, null, 4))), 128))
          ], 64)) : m("", !0),
          a(n).activeRect.value && a(n).snap.interaction.value ? (d(), v("span", {
            key: 1,
            class: "v-snap-grid__tooltip",
            "data-test-id": "v-snap-grid-snap-tooltip",
            "aria-hidden": "true",
            style: be({ transform: `translate(${a(n).activeRect.value.x}px, ${a(n).activeRect.value.y - 30}px)` })
          }, A(a(n).snap.interaction.value === "resize" ? `${a(n).activeRect.value.w} × ${a(n).activeRect.value.h}` : `x: ${a(n).activeRect.value.x} y: ${a(n).activeRect.value.y}`), 5)) : m("", !0)
        ], 4)
      ], 40, G$),
      y("span", X$, A(a(n).announcement.value), 1)
    ], 16));
  }
}), Q$ = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.0991 8.384L10.6566 4.586C10.485 3.7192 9.6065 3.1464 8.6906 3.3042C7.771 3.4625 7.1611 4.2971 7.3283 5.1682L8.434 13.6532C8.469 13.9211 8.1257 14.0793 7.924 13.8883L5.4898 11.5822C4.9857 11.1046 4.1909 11.0423 3.6108 11.4349C2.987 11.8571 2.8147 12.6647 3.2165 13.2832L4.9181 15.9026C8.5408 22.1944 12.7674 22.1944 15.1826 21.9082C19.6629 21.1366 20.9836 16.7211 20.998 13.49C21.001 13.3014 21.0001 9.7027 20.9988 7.027C20.9984 6.2092 20.2972 5.5474 19.4323 5.5474C18.5672 5.5474 17.8658 6.2106 17.8658 7.0287L17.8658 7.7302M11.0991 8.384L11.2579 10.4687M11.0991 8.384L10.8717 3.6524C10.8311 2.8082 11.5 2.0831 12.3901 2.0066C13.3264 1.9261 14.1488 2.5916 14.2093 3.4789L14.3364 5.3415M17.9984 10.937L17.8658 7.7302L17.7633 5.1763C17.7274 4.2835 16.9351 3.5861 15.9908 3.6162C15.0234 3.6471 14.2746 4.4281 14.3364 5.3415M14.3364 5.3415L14.6988 10.6534"/>'
}, J$ = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 3H20.5C20.77614 3 21 3.22386 21 3.5V10M14 10L20.4 3.6M10 21H3.5C3.22386 21 3 20.77614 3 20.5V14M10 14L3.6 20.4"/>'
}, eC = {
  width: 24,
  height: 24,
  body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 10H14.5C14.22386 10 14 9.77614 14 9.5V3M14.6 9.4L21 3M3 14H9.5C9.77614 14 10 14.22386 10 14.5V21M9.4 14.6L3 21"/>'
}, ht = {
  zoomIn: Oe,
  zoomOut: Un,
  pan: Q$,
  fullscreen: J$,
  fullscreenExit: eC,
  comment: St,
  duplicate: Wa,
  delete: Fn
}, tC = { compact: 8, default: 16, wide: 32 }, aC = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 3, 4], Wl = 40;
function Ba(e, l = 0.25, t = 4) {
  return Math.round(Math.min(Math.max(e, l), t) * 100) / 100;
}
function ql(e, l, t = 0.25, i = 4) {
  const n = aC.filter((r) => r >= t && r <= i), o = l > 0 ? n.find((r) => r > e + 1e-3) : [...n].reverse().find((r) => r < e - 1e-3);
  return Ba(o ?? e, t, i);
}
function nC(e, l, t, i, n) {
  const o = (i - e.x) / l, r = (n - e.y) / l;
  return { x: Math.round(i - o * t), y: Math.round(n - r * t) };
}
function lC(e) {
  const l = e.size ?? "default", t = e.variant ?? "lines", i = Math.max(2, e.gridSize ?? tC[l]), n = e.minZoom ?? 0.25, o = e.maxZoom ?? 4;
  return {
    size: l,
    variant: t,
    gridSize: i,
    minZoom: n,
    maxZoom: o,
    /** Espaçamento visual da grade (a apresentação desenha 1 linha a cada 4 passos). */
    visualGrid: t === "presentation" ? i * 4 : i,
    snap: e.snap !== !1,
    height: e.height ?? 360
  };
}
const mt = { w: 160, h: 100 };
function iC(e, l, t, i) {
  const n = g(() => lC(e)), o = g(() => e.objects ?? []), r = T(Ba(e.zoom ?? 1, n.value.minZoom, n.value.maxZoom)), s = T({ ...e.pan ?? { x: 0, y: 0 } });
  ce(() => e.zoom, (D) => D !== void 0 && (r.value = Ba(D, n.value.minZoom, n.value.maxZoom))), ce(() => e.pan, (D) => D && (s.value = { ...D }), { deep: !0 });
  const c = T({ w: 800, h: n.value.height }), u = T(!1), f = T(!1), h = T(!1), b = T(!1), _ = T(!1), $ = T(""), k = (D) => {
    D !== (e.selected ?? null) && l("update:selected", D);
  }, w = po({
    objects: () => o.value,
    options: () => ({ gridSize: n.value.gridSize, snapToGrid: n.value.snap, snapToObjects: n.value.snap, threshold: 6 / r.value }),
    scale: () => r.value,
    disabled: () => !!e.disabled || u.value || f.value,
    select: k,
    commit: (D, G, fe) => {
      l("update:objects", D), l("change", { object: G, kind: fe }), $.value = `${G.label ?? G.id}: x ${G.x}, y ${G.y}, ${G.w} por ${G.h}`;
    }
  });
  function z(D, G = c.value.w / 2, fe = c.value.h / 2, he = !1) {
    const ze = Ba(D, n.value.minZoom, n.value.maxZoom);
    ze !== r.value && (s.value = nC(s.value, r.value, ze, G, fe), r.value = ze, b.value = he, l("update:zoom", ze), l("update:pan", { ...s.value }), $.value = `Zoom ${Math.round(ze * 100)}%`);
  }
  const B = () => z(ql(r.value, 1, n.value.minZoom, n.value.maxZoom), void 0, void 0, !0), V = () => z(ql(r.value, -1, n.value.minZoom, n.value.maxZoom), void 0, void 0, !0), H = () => z(1, void 0, void 0, !0);
  function I(D, G = !1) {
    s.value = { x: Math.round(D.x), y: Math.round(D.y) }, b.value = G, l("update:pan", { ...s.value });
  }
  let E = null;
  function W(D) {
    if (e.disabled) return;
    const G = D.target === D.currentTarget || D.target.classList?.contains("v-canvas-grid__world");
    if (u.value || f.value || D.button === 1) {
      D.preventDefault(), h.value = !0, E = { x: D.clientX, y: D.clientY, px: s.value.x, py: s.value.y }, D.currentTarget.setPointerCapture?.(D.pointerId);
      return;
    }
    G && k(null);
  }
  function x(D) {
    E && I({ x: E.px + D.clientX - E.x, y: E.py + D.clientY - E.y });
  }
  function S(D) {
    E && (E = null, h.value = !1, D.currentTarget.releasePointerCapture?.(D.pointerId));
  }
  function M(D) {
    if (e.disabled || !(D.ctrlKey || D.metaKey)) return;
    D.preventDefault();
    const G = i.value?.getBoundingClientRect(), fe = G ? D.clientX - G.left : c.value.w / 2, he = G ? D.clientY - G.top : c.value.h / 2;
    z(r.value * Math.exp(-D.deltaY * 0.01), fe, he);
  }
  function O(D) {
    if (e.disabled) return;
    const G = D.ctrlKey || D.metaKey;
    G && (D.key === "=" || D.key === "+") ? (D.preventDefault(), B()) : G && D.key === "-" ? (D.preventDefault(), V()) : G && D.key === "0" && (D.preventDefault(), H());
  }
  function Y(D) {
    if (e.disabled || D.target !== D.currentTarget) return;
    const G = D.shiftKey ? Wl * 4 : Wl, he = { ArrowLeft: [1, 0], ArrowRight: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[D.key];
    if (he) {
      D.preventDefault(), I({ x: s.value.x + he[0] * G, y: s.value.y + he[1] * G }, !0);
      return;
    }
    D.key === " " && !D.repeat ? (D.preventDefault(), f.value = !0) : D.key === "Escape" && k(null);
  }
  function te(D) {
    D.key === " " && (f.value = !1);
  }
  function Q(D, G) {
    w.onObjectKeydown(D, G) || (D.key === "Enter" || D.key === " " ? (D.preventDefault(), !G.disabled && !e.disabled && k(e.selected === G.id ? null : G.id)) : D.key === "Escape" ? (D.preventDefault(), k(null), i.value?.focus()) : (D.key === "Delete" || D.key === "Backspace") && e.selected === G.id && !G.disabled && (D.preventDefault(), se()));
  }
  const ne = g(() => o.value.find((D) => D.id === e.selected) ?? null);
  function Z() {
    const D = ne.value;
    if (!D || e.disabled) return;
    let G = 2;
    for (; o.value.some((he) => he.id === `${D.id}-${G}`); ) G++;
    const fe = { ...D, id: `${D.id}-${G}`, label: D.label ? `${D.label} (cópia)` : void 0, x: D.x + n.value.gridSize, y: D.y + n.value.gridSize };
    l("update:objects", [...o.value, fe]), l("change", { object: fe, kind: "duplicate" }), l("update:selected", fe.id), $.value = `${D.label ?? D.id} duplicado`;
  }
  function se() {
    const D = ne.value;
    !D || e.disabled || (l("update:objects", o.value.filter((G) => G.id !== D.id)), l("change", { object: D, kind: "delete" }), l("update:selected", null), $.value = `${D.label ?? D.id} excluído`, i.value?.focus());
  }
  function me() {
    const D = ne.value;
    D && l("comment", { id: D.id });
  }
  const ge = g(() => {
    const D = ne.value;
    if (!D) return null;
    const G = w.rectOf(D), fe = s.value.x + G.x * r.value, he = s.value.y + G.y * r.value - 44;
    return { left: Math.max(8, Math.min(fe, c.value.w - 140)), top: Math.max(8, he) };
  }), P = g(() => {
    const D = { x: -s.value.x / r.value, y: -s.value.y / r.value, w: c.value.w / r.value, h: c.value.h / r.value }, G = bo([...o.value.map((Ke) => w.rectOf(Ke)), D]), fe = 40, he = { x: G.x - fe, y: G.y - fe, w: G.w + fe * 2, h: G.h + fe * 2 }, ze = Math.min(mt.w / he.w, mt.h / he.h), Ae = (Ke) => ({ x: (Ke.x - he.x) * ze, y: (Ke.y - he.y) * ze, w: Math.max(2, Ke.w * ze), h: Math.max(2, Ke.h * ze) });
    return { box: he, k: ze, view: Ae(D), items: o.value.map((Ke) => ({ id: Ke.id, ...Ae(w.rectOf(Ke)) })) };
  });
  function p(D) {
    if (e.disabled) return;
    const fe = D.currentTarget.getBoundingClientRect(), he = P.value, ze = he.box.x + (D.clientX - fe.left) / he.k, Ae = he.box.y + (D.clientY - fe.top) / he.k;
    I({ x: c.value.w / 2 - ze * r.value, y: c.value.h / 2 - Ae * r.value }, !0);
  }
  function C() {
    typeof document > "u" || (document.fullscreenElement ? document.exitFullscreen?.() : t.value?.requestFullscreen?.());
  }
  const j = () => {
    _.value = typeof document < "u" && document.fullscreenElement === t.value;
  };
  let ie = null;
  De(() => {
    const D = i.value;
    D && (c.value = { w: D.clientWidth || c.value.w, h: D.clientHeight || c.value.h }, typeof ResizeObserver < "u" && (ie = new ResizeObserver(() => c.value = { w: D.clientWidth, h: D.clientHeight }), ie.observe(D))), document.addEventListener("fullscreenchange", j);
  }), xe(() => {
    ie?.disconnect(), typeof document < "u" && document.removeEventListener("fullscreenchange", j);
  });
  const ue = g(() => {
    const D = n.value;
    return {
      class: [
        "v-canvas-grid",
        `v-canvas-grid--${D.variant}`,
        {
          "v-canvas-grid--disabled": e.disabled,
          "v-canvas-grid--fullscreen": _.value
        }
      ],
      "data-test-id": "v-canvasgrid",
      "data-variant": D.variant,
      "data-size": String(D.gridSize),
      "aria-disabled": e.disabled ? !0 : void 0,
      style: { "--v-canvas-grid-height": `${D.height}px` }
    };
  }), J = g(() => {
    const D = n.value.visualGrid * r.value;
    return {
      class: [
        "v-canvas-grid__viewport",
        { "is-pan-mode": u.value || f.value, "is-panning": h.value }
      ],
      role: "application",
      "aria-roledescription": "canvas",
      "aria-label": e.ariaLabel ?? "Canvas",
      tabindex: e.disabled ? -1 : 0,
      style: {
        "--_g": `${D}px`,
        "--_g4": `${D * 4}px`,
        "--_px": `${s.value.x}px`,
        "--_py": `${s.value.y}px`
      }
    };
  }), R = g(() => ({ transform: `translate(${s.value.x}px, ${s.value.y}px) scale(${r.value})` }));
  function q(D) {
    const G = w.rectOf(D), fe = e.selected === D.id;
    return {
      class: ["v-canvas-grid__object", { "is-selected": fe, "is-disabled": D.disabled, "is-dragging": w.liveId.value === D.id }],
      role: "button",
      tabindex: e.disabled || D.disabled ? -1 : 0,
      "aria-roledescription": "objeto do canvas",
      "aria-pressed": fe,
      "aria-disabled": D.disabled || e.disabled ? !0 : void 0,
      "aria-label": `${D.label ?? D.id}, x ${G.x}, y ${G.y}`,
      "data-test-id": `v-canvasgrid-object-${D.id}`,
      "data-object-id": D.id,
      style: { transform: `translate(${G.x}px, ${G.y}px)`, width: `${G.w}px`, height: `${G.h}px` }
    };
  }
  return {
    config: n,
    objects: o,
    zoom: r,
    pan: s,
    panMode: u,
    spaceHeld: f,
    fullscreen: _,
    animating: b,
    announcement: $,
    snap: w,
    selectedObject: ne,
    toolbarPos: ge,
    minimap: P,
    rootAttrs: ue,
    viewportAttrs: J,
    worldStyle: R,
    objectAttrs: q,
    zoomIn: B,
    zoomOut: V,
    resetZoom: H,
    setZoom: z,
    setPan: I,
    toggleFullscreen: C,
    duplicateSelected: Z,
    removeSelected: se,
    commentSelected: me,
    onViewportPointerDown: W,
    onViewportPointerMove: x,
    onViewportPointerUp: S,
    onWheel: M,
    onRootKeydown: O,
    onViewportKeydown: Y,
    onViewportKeyup: te,
    onObjectKeydown: Q,
    onMinimapPointerDown: p
  };
}
const oC = ["onPointerdown", "onKeydown"], sC = { class: "v-canvas-grid__object-label" }, rC = {
  key: 0,
  class: "v-canvas-grid__selection",
  "data-test-id": "v-canvasgrid-selection",
  "aria-hidden": "true"
}, dC = ["onPointerdown"], uC = ["aria-label"], cC = {
  key: 1,
  class: "v-canvas-grid__controls",
  role: "group",
  "aria-label": "Controles do canvas"
}, vC = { class: "v-canvas-grid__zoom" }, fC = ["aria-label"], gC = ["width", "height", "viewBox"], hC = ["x", "y", "width", "height"], mC = ["x", "y", "width", "height"], bC = {
  class: "v-canvas-grid__live",
  "aria-live": "polite",
  "data-test-id": "v-canvasgrid-live"
}, J7 = /* @__PURE__ */ de({
  __name: "VCanvasGrid",
  props: {
    objects: {},
    variant: { default: "lines" },
    size: { default: "default" },
    gridSize: {},
    snap: { type: Boolean, default: !0 },
    showControls: { type: Boolean, default: !0 },
    showMinimap: { type: Boolean, default: !0 },
    showToolbar: { type: Boolean, default: !0 },
    zoom: {},
    minZoom: { default: 0.25 },
    maxZoom: { default: 4 },
    pan: {},
    selected: { default: null },
    height: { default: 360 },
    disabled: { type: Boolean, default: !1 },
    ariaLabel: {}
  },
  emits: ["update:objects", "update:selected", "update:zoom", "update:pan", "comment", "change"],
  setup(e, { emit: l }) {
    const t = e, i = l, n = T(null), o = T(null), r = iC(t, i, n, o), s = `v-canvas-grid-hint-${Me()}`;
    return (c, u) => (d(), v("div", oe({
      ref_key: "rootEl",
      ref: n
    }, a(r).rootAttrs.value, {
      onKeydown: u[19] || (u[19] = //@ts-ignore
      (...f) => a(r).onRootKeydown && a(r).onRootKeydown(...f))
    }), [
      y("div", oe({
        ref_key: "viewportEl",
        ref: o
      }, a(r).viewportAttrs.value, {
        "aria-describedby": s,
        onPointerdown: u[3] || (u[3] = //@ts-ignore
        (...f) => a(r).onViewportPointerDown && a(r).onViewportPointerDown(...f)),
        onPointermove: u[4] || (u[4] = //@ts-ignore
        (...f) => a(r).onViewportPointerMove && a(r).onViewportPointerMove(...f)),
        onPointerup: u[5] || (u[5] = //@ts-ignore
        (...f) => a(r).onViewportPointerUp && a(r).onViewportPointerUp(...f)),
        onPointercancel: u[6] || (u[6] = //@ts-ignore
        (...f) => a(r).onViewportPointerUp && a(r).onViewportPointerUp(...f)),
        onWheel: u[7] || (u[7] = //@ts-ignore
        (...f) => a(r).onWheel && a(r).onWheel(...f)),
        onKeydown: u[8] || (u[8] = //@ts-ignore
        (...f) => a(r).onViewportKeydown && a(r).onViewportKeydown(...f)),
        onKeyup: u[9] || (u[9] = //@ts-ignore
        (...f) => a(r).onViewportKeyup && a(r).onViewportKeyup(...f))
      }), [
        y("div", {
          class: ve(["v-canvas-grid__world", { "is-animating": a(r).animating.value }]),
          style: be(a(r).worldStyle.value)
        }, [
          (d(!0), v(X, null, le(a(r).objects.value, (f) => (d(), v("div", oe({
            key: f.id
          }, { ref_for: !0 }, a(r).objectAttrs(f), {
            onPointerdown: (h) => a(r).snap.onPointerDown(h, f),
            onPointermove: u[0] || (u[0] = //@ts-ignore
            (...h) => a(r).snap.onPointerMove && a(r).snap.onPointerMove(...h)),
            onPointerup: u[1] || (u[1] = //@ts-ignore
            (...h) => a(r).snap.onPointerUp && a(r).snap.onPointerUp(...h)),
            onPointercancel: u[2] || (u[2] = //@ts-ignore
            (...h) => a(r).snap.onPointerUp && a(r).snap.onPointerUp(...h)),
            onKeydown: (h) => a(r).onObjectKeydown(h, f)
          }), [
            F(c.$slots, "object", {
              object: f,
              selected: e.selected === f.id
            }, () => [
              y("span", sC, A(f.label ?? f.id), 1)
            ]),
            e.selected === f.id && !f.disabled && !e.disabled ? (d(), v("span", rC, [
              (d(!0), v(X, null, le(a(mo), (h) => (d(), v("span", {
                key: h.id,
                class: ve(["v-canvas-grid__handle", `v-canvas-grid__handle--${h.id}`]),
                onPointerdown: (b) => a(r).snap.onPointerDown(b, f, h.dir)
              }, null, 42, dC))), 128))
            ])) : m("", !0)
          ], 16, oC))), 128)),
          (d(!0), v(X, null, le(a(r).snap.guides.value.v, (f, h) => (d(), v("span", {
            key: `v${h}`,
            class: "v-canvas-grid__guide v-canvas-grid__guide--v",
            "data-test-id": "v-canvasgrid-guide",
            style: be({ transform: `translateX(${f}px)` })
          }, null, 4))), 128)),
          (d(!0), v(X, null, le(a(r).snap.guides.value.h, (f, h) => (d(), v("span", {
            key: `h${h}`,
            class: "v-canvas-grid__guide v-canvas-grid__guide--h",
            "data-test-id": "v-canvasgrid-guide",
            style: be({ transform: `translateY(${f}px)` })
          }, null, 4))), 128))
        ], 6)
      ], 16),
      e.showToolbar && a(r).selectedObject.value && a(r).toolbarPos.value && !e.disabled && !a(r).selectedObject.value.disabled ? (d(), v("div", {
        key: 0,
        class: "v-canvas-grid__toolbar",
        role: "toolbar",
        "aria-label": `Ações de ${a(r).selectedObject.value.label ?? a(r).selectedObject.value.id}`,
        "data-test-id": "v-canvasgrid-toolbar",
        style: be({ left: `${a(r).toolbarPos.value.left}px`, top: `${a(r).toolbarPos.value.top}px` })
      }, [
        L(a(ae), {
          variant: "icon",
          size: "sm",
          "aria-label": "Comentar",
          "data-test-id": "v-canvasgrid-toolbar-comment",
          onClick: u[10] || (u[10] = (f) => a(r).commentSelected())
        }, {
          icon: N(() => [
            L(a(K), {
              icon: a(ht).comment,
              size: "sm"
            }, null, 8, ["icon"])
          ]),
          _: 1
        }),
        L(a(ae), {
          variant: "icon",
          size: "sm",
          "aria-label": "Duplicar",
          "data-test-id": "v-canvasgrid-toolbar-duplicate",
          onClick: u[11] || (u[11] = (f) => a(r).duplicateSelected())
        }, {
          icon: N(() => [
            L(a(K), {
              icon: a(ht).duplicate,
              size: "sm"
            }, null, 8, ["icon"])
          ]),
          _: 1
        }),
        L(a(ae), {
          variant: "icon",
          size: "sm",
          "aria-label": "Excluir",
          "data-test-id": "v-canvasgrid-toolbar-delete",
          onClick: u[12] || (u[12] = (f) => a(r).removeSelected())
        }, {
          icon: N(() => [
            L(a(K), {
              icon: a(ht).delete,
              size: "sm"
            }, null, 8, ["icon"])
          ]),
          _: 1
        })
      ], 12, uC)) : m("", !0),
      e.showControls ? (d(), v("div", cC, [
        y("div", vC, [
          L(a(ae), {
            variant: "icon",
            size: "sm",
            "aria-label": "Diminuir zoom",
            "data-test-id": "v-canvasgrid-zoom-out",
            disabled: e.disabled || a(r).zoom.value <= a(r).config.value.minZoom,
            onClick: u[13] || (u[13] = (f) => a(r).zoomOut())
          }, {
            icon: N(() => [
              L(a(K), {
                icon: a(ht).zoomOut,
                size: "sm"
              }, null, 8, ["icon"])
            ]),
            _: 1
          }, 8, ["disabled"]),
          L(a(ae), {
            variant: "ghost",
            size: "sm",
            class: "v-canvas-grid__zoom-label",
            "aria-label": `Zoom ${Math.round(a(r).zoom.value * 100)}%. Redefinir para 100%`,
            "data-test-id": "v-canvasgrid-zoom-label",
            disabled: e.disabled,
            onClick: u[14] || (u[14] = (f) => a(r).resetZoom())
          }, {
            default: N(() => [
              re(A(Math.round(a(r).zoom.value * 100)) + "% ", 1)
            ]),
            _: 1
          }, 8, ["aria-label", "disabled"]),
          L(a(ae), {
            variant: "icon",
            size: "sm",
            "aria-label": "Aumentar zoom",
            "data-test-id": "v-canvasgrid-zoom-in",
            disabled: e.disabled || a(r).zoom.value >= a(r).config.value.maxZoom,
            onClick: u[15] || (u[15] = (f) => a(r).zoomIn())
          }, {
            icon: N(() => [
              L(a(K), {
                icon: a(ht).zoomIn,
                size: "sm"
              }, null, 8, ["icon"])
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        L(a(ae), {
          variant: "icon",
          size: "sm",
          class: ve(["v-canvas-grid__pan", { "is-active": a(r).panMode.value }]),
          "aria-label": "Mover a vista (mão)",
          "aria-pressed": String(a(r).panMode.value),
          "data-test-id": "v-canvasgrid-pan",
          disabled: e.disabled,
          onClick: u[16] || (u[16] = (f) => a(r).panMode.value = !a(r).panMode.value)
        }, {
          icon: N(() => [
            L(a(K), {
              icon: a(ht).pan,
              size: "sm"
            }, null, 8, ["icon"])
          ]),
          _: 1
        }, 8, ["class", "aria-pressed", "disabled"]),
        L(a(ae), {
          variant: "icon",
          size: "sm",
          "aria-label": a(r).fullscreen.value ? "Sair da tela cheia" : "Tela cheia",
          "data-test-id": "v-canvasgrid-fullscreen",
          onClick: u[17] || (u[17] = (f) => a(r).toggleFullscreen())
        }, {
          icon: N(() => [
            L(a(K), {
              icon: a(r).fullscreen.value ? a(ht).fullscreenExit : a(ht).fullscreen,
              size: "sm"
            }, null, 8, ["icon"])
          ]),
          _: 1
        }, 8, ["aria-label"])
      ])) : m("", !0),
      e.showMinimap ? (d(), v("div", {
        key: 2,
        class: "v-canvas-grid__minimap",
        role: "img",
        "aria-label": `Minimapa: ${a(r).objects.value.length} objetos. Clique para centralizar a vista.`,
        "data-test-id": "v-canvasgrid-minimap",
        style: be({ width: `${a(mt).w}px`, height: `${a(mt).h}px` }),
        onPointerdown: u[18] || (u[18] = //@ts-ignore
        (...f) => a(r).onMinimapPointerDown && a(r).onMinimapPointerDown(...f))
      }, [
        (d(), v("svg", {
          width: a(mt).w,
          height: a(mt).h,
          viewBox: `0 0 ${a(mt).w} ${a(mt).h}`,
          "aria-hidden": "true",
          focusable: "false"
        }, [
          (d(!0), v(X, null, le(a(r).minimap.value.items, (f) => (d(), v("rect", {
            key: f.id,
            class: ve(["v-canvas-grid__minimap-item", { "is-selected": f.id === e.selected }]),
            x: f.x,
            y: f.y,
            width: f.w,
            height: f.h,
            rx: "1.5"
          }, null, 10, hC))), 128)),
          y("rect", {
            class: "v-canvas-grid__minimap-view",
            x: a(r).minimap.value.view.x,
            y: a(r).minimap.value.view.y,
            width: a(r).minimap.value.view.w,
            height: a(r).minimap.value.view.h,
            rx: "2"
          }, null, 8, mC)
        ], 8, gC))
      ], 44, fC)) : m("", !0),
      y("span", {
        id: s,
        class: "v-canvas-grid__hint"
      }, "Setas movem a vista · Ctrl + roda ou Ctrl +/− para zoom · Espaço + arrastar para mover"),
      y("span", bC, A(a(r).announcement.value), 1)
    ], 16));
  }
});
export {
  la as APP_SHELL_UI_ICONS,
  s3 as AUTO_LAYOUT_GRID_UI_ICONS,
  tC as CANVAS_GRID_SIZES,
  ht as CANVAS_GRID_UI_ICONS,
  aC as CANVAS_ZOOM_STEPS,
  cn as CONTEXT_MENU_UI_ICONS,
  na as DASHBOARD_COLUMN_UI_ICONS,
  A3 as DASHBOARD_COLUMN_WIDTHS,
  k3 as DASHBOARD_ROW_GAP,
  go as DASHBOARD_WIDGET_GRID_KEY,
  gn as DASHBOARD_WIDGET_GRID_UI_ICONS,
  $c as DEFAULT_BREADCRUMB_ITEMS,
  Of as DEFAULT_COMMAND_GROUPS,
  Tg as DEFAULT_CONTEXT_MENU_ITEMS,
  wg as DEFAULT_MENU_BAR_ITEMS,
  Xc as DEFAULT_SIDEBAR_ITEMS,
  R1 as DEFAULT_VSELECT_OPTIONS,
  yn as GESTURE_DEFAULTS,
  PC as ICON_BREADCRUMB_ITEMS,
  yC as KNOWN_TOKENS,
  Ln as MASONRY_UI_ICONS,
  H$ as SNAP_GRID_SIZES,
  $C as SPRING_PRESETS,
  Aa as THUMBNAIL_GRID_UI_ICONS,
  b$ as THUMBNAIL_SIZES,
  i7 as VAccordion,
  o7 as VAccordionItem,
  e7 as VActionList,
  u7 as VAgentChip,
  n7 as VAlert,
  N7 as VAppShell,
  $7 as VAudioRecorder,
  U7 as VAutoLayoutGrid,
  Z7 as VAutoLayoutGridItem,
  Jt as VAvatar,
  Fe as VBadge,
  r7 as VBanner,
  M7 as VBarChart,
  A7 as VBarList,
  QC as VBottomUtilityBar,
  OC as VBreadcrumb,
  ae as VButton,
  J7 as VCanvasGrid,
  RC as VCard,
  H7 as VCardGrid,
  Al as VCheckbox,
  v7 as VColorPicker,
  Yf as VCommandItem,
  GC as VCommandPalette,
  YC as VContextMenu,
  q7 as VDashboardColumn,
  W7 as VDashboardRow,
  G7 as VDashboardWidget,
  j7 as VDashboardWidgetGrid,
  f7 as VDatePicker,
  p0 as VDateRangePicker,
  D7 as VDateTile,
  E7 as VDescriptionList,
  Jh as VDialog,
  B7 as VDiffStat,
  t7 as VDrawer,
  Ja as VDropdownMenu,
  Xi as VEmptyState,
  g7 as VFileUpload,
  L7 as VFilterBar,
  R7 as VFlowPath,
  V7 as VFunnelChart,
  z7 as VGroupAvatar,
  P7 as VGroupedTable,
  K as VIcon,
  I7 as VImageGallery,
  BC as VInspectorPanel,
  O7 as VKanbanBoard,
  At as VKbd,
  K7 as VMasonryGrid,
  F7 as VMasonryItem,
  qC as VMenuBar,
  Nn as VNavItem,
  s7 as VNotificationCenter,
  _l as VNotificationItem,
  p7 as VNumberInput,
  y7 as VOtpInput,
  rg as VPagination,
  VC as VPanel,
  b7 as VPasswordInput,
  NC as VPopover,
  an as VProgress,
  m7 as VPromptBar,
  w7 as VRadioGroup,
  DC as VResizablePanel,
  Qt as VSearchField,
  TC as VSection,
  h1 as VSegmentedControl,
  Hn as VSelect,
  Pr as VSheet,
  HC as VSidebar,
  Ua as VSkeleton,
  Cl as VSlider,
  Q7 as VSnapGrid,
  Le as VSpinner,
  EC as VSplitView,
  S7 as VStatCard,
  d7 as VStatusMark,
  XC as VStepper,
  JC as VSwipeRow,
  _7 as VSwitch,
  x7 as VTable,
  Yd as VTabs,
  zt as VTag,
  k7 as VTagInput,
  $l as VTextInput,
  h7 as VTextarea,
  c7 as VThoughtLine,
  X7 as VThumbnailGrid,
  C7 as VTimeRange,
  T7 as VTimeline,
  Nm as VToast,
  a7 as VToastStack,
  KC as VToolbar,
  FC as VToolbarButton,
  ZC as VToolbarDivider,
  UC as VToolbarGroup,
  jC as VToolbarSpacer,
  Ta as VTooltip,
  yg as VTopBar,
  WC as VTreeNavigation,
  Y7 as VWidgetCell,
  MC as VWindow,
  tb as V_ACCORDION_CHEVRON_DOWN,
  l7 as V_ACCORDION_CHEVRON_RIGHT,
  Gp as V_AGENT_CHIP_ERROR_ICON,
  Wp as V_AGENT_CHIP_RETRY_ICON,
  jp as V_AGENT_CHIP_SUCCESS_ICON,
  Fm as V_ALERT_CLOSE_ICON,
  Um as V_ALERT_VARIANT_ICONS,
  Ca as V_AVATAR_CHECK_ICON,
  yl as V_AVATAR_CROWN_ICON,
  pl as V_AVATAR_USER_ICON,
  Ip as V_BANNER_CLOSE_ICON,
  xp as V_BANNER_VARIANT_ICONS,
  Du as V_CARD_REFINE_FRAME_LABELS,
  il as V_CARD_SELECTED_ICON,
  ok as V_CHECKBOX_CHECK_ICON,
  rk as V_CHECKBOX_ERROR_ICON,
  dk as V_CHECKBOX_HELPER_ICON,
  sk as V_CHECKBOX_INDETERMINATE_ICON,
  ey as V_COLOR_PICKER_CHECK_ICON,
  ty as V_COLOR_PICKER_CHEVRON_DOWN_ICON,
  ay as V_COLOR_PICKER_CHEVRON_UP_ICON,
  ny as V_COLOR_PICKER_DEFAULT_PRESETS,
  Cy as V_DATE_PICKER_CALENDAR_ICON,
  Iy as V_DATE_PICKER_CHEVRON_DOWN_ICON,
  xy as V_DATE_PICKER_CHEVRON_UP_ICON,
  zy as V_DATE_PICKER_CLEAR_ICON,
  Ay as V_DATE_PICKER_DEFAULT_PRESETS,
  Sy as V_DATE_PICKER_NEXT_ICON,
  Ly as V_DATE_PICKER_PREV_ICON,
  Gy as V_DATE_RANGE_PICKER_CALENDAR_ICON,
  qy as V_DATE_RANGE_PICKER_CHEVRON_DOWN_ICON,
  Yy as V_DATE_RANGE_PICKER_CHEVRON_UP_ICON,
  Wy as V_DATE_RANGE_PICKER_CLEAR_ICON,
  Jy as V_DATE_RANGE_PICKER_DEFAULT_PRESETS,
  Qy as V_DATE_RANGE_PICKER_NEXT_ICON,
  Xy as V_DATE_RANGE_PICKER_PREV_ICON,
  ji as V_DIALOG_CLOSE_ICON,
  Dh as V_DIALOG_INTENT_ICONS,
  Bh as V_DIALOG_VARIANT_ICONS,
  mb as V_EMPTY_STATE_ACTION_ICONS,
  bb as V_EMPTY_STATE_VARIANT_ICONS,
  $0 as V_FILE_UPLOAD_ERROR_ICON,
  _0 as V_FILE_UPLOAD_ICON,
  k0 as V_FILE_UPLOAD_REMOVE_ICON,
  w0 as V_FILE_UPLOAD_SUCCESS_ICON,
  B4 as V_FILTER_BAR_ICONS,
  aa as V_IMAGE_GALLERY_ICONS,
  Re as V_MOTION_DEFAULT,
  zC as V_MOTION_DISTANCE,
  Eo as V_MOTION_DURATION,
  CC as V_MOTION_EASING,
  op as V_NOTIFICATION_CENTER_BELL_ICON,
  sp as V_NOTIFICATION_CENTER_CLOSE_ICON,
  rp as V_NOTIFICATION_CENTER_MENU_ICON,
  dp as V_NOTIFICATION_CENTER_TABS,
  Zb as V_NOTIFICATION_ITEM_CLOSE_ICON,
  jb as V_NOTIFICATION_ITEM_MENU_ICON,
  Gb as V_NOTIFICATION_ITEM_VARIANT_ICONS,
  Z_ as V_NUMBER_INPUT_DECREMENT_ICON,
  j_ as V_NUMBER_INPUT_ERROR_ICON,
  U_ as V_NUMBER_INPUT_INCREMENT_ICON,
  Ck as V_OTP_INPUT_ERROR_ICON,
  $k as V_OTP_INPUT_SUCCESS_ICON,
  I_ as V_PASSWORD_DEFAULT_REQUIREMENTS,
  C_ as V_PASSWORD_INPUT_CHECK_ICON,
  $_ as V_PASSWORD_INPUT_ERROR_ICON,
  w_ as V_PASSWORD_INPUT_HIDE_ICON,
  k_ as V_PASSWORD_INPUT_SHOW_ICON,
  im as V_PROGRESS_COMPLETE_ICON,
  om as V_PROGRESS_ERROR_ICON,
  s_ as V_PROMPT_BAR_ATTACH_ICON,
  i_ as V_PROMPT_BAR_SEND_ICON,
  o_ as V_PROMPT_BAR_STOP_ICON,
  nw as V_RADIO_GROUP_ERROR_ICON,
  $u as V_RESIZABLE_PANEL_COLLAPSED_SIZE,
  dn as V_RESIZABLE_PANEL_KEYBOARD_STEP,
  ll as V_RESIZABLE_PANEL_PRESETS,
  Tv as V_SEARCH_FIELD_CLEAR_ICON,
  Vv as V_SEARCH_FIELD_COMMAND_ICON,
  Mv as V_SEARCH_FIELD_SEARCH_ICON,
  D1 as V_SELECT_LEADING_ICONS,
  ia as V_SELECT_UI_ICONS,
  Pk as V_SWITCH_OFF_ICON,
  Rk as V_SWITCH_ON_ICON,
  Tl as V_TABLE_MARK_ICONS,
  co as V_TABLE_STATUS_LABELS,
  u4 as V_TABLE_STATUS_VARIANTS,
  Gk as V_TAG_INPUT_ADD_ICON,
  jk as V_TAG_INPUT_REMOVE_ICON,
  ys as V_TAG_PLUS_ICON,
  Vi as V_TAG_REMOVE_ICON,
  j0 as V_TEXTAREA_ERROR_ICON,
  f2 as V_TEXT_INPUT_CLEAR_ICON,
  g2 as V_TEXT_INPUT_ERROR_ICON,
  p2 as V_TEXT_INPUT_LEADING_ICONS,
  h2 as V_TEXT_INPUT_SUCCESS_ICON,
  n2 as V_THOUGHT_LINE_CHEVRON_ICON,
  a2 as V_THOUGHT_LINE_GLYPH_ICON,
  Am as V_TOAST_CLOSE_ICON,
  Mm as V_TOAST_PAUSE_ICON,
  Vm as V_TOAST_VARIANT_ICONS,
  gu as V_TOOLTIP_MAX_WIDTHS,
  nl as V_TOOLTIP_VARIANT_ICONS,
  F3 as WIDGET_CELL_SIZES,
  st as WIDGET_CELL_UI_ICONS,
  fn as clampNumber,
  xt as clampValue,
  x_ as evaluatePasswordStrength,
  Kf as filterCommandGroups,
  xk as formatCountdown,
  so as formatFileSize,
  H2 as formatSliderValue,
  SC as iconNames,
  Ro as iconRegistry,
  Do as isAudioRecordingSupported,
  ra as isClient,
  El as isKnownTableStatus,
  Ga as isMotionDisabled,
  v4 as isStatusColumn,
  wC as listTokens,
  lb as mountVAccordion,
  Zm as mountVAlert,
  Sb as mountVAvatar,
  Sp as mountVBanner,
  Uf as mountVCommandPalette,
  Ph as mountVDialog,
  yb as mountVEmptyState,
  D4 as mountVFilterBar,
  Nw as mountVImageGallery,
  tu as mountVInspectorPanel,
  up as mountVNotificationCenter,
  Wb as mountVNotificationItem,
  Ik as mountVOtpInput,
  mm as mountVProgress,
  $r as mountVSheet,
  Jc as mountVSidebar,
  D2 as mountVSlider,
  f4 as mountVTable,
  qk as mountVTagInput,
  ug as mountVTopBar,
  n6 as moveKanbanItem,
  R2 as normalizeMarks,
  Sl as parseNumberInput,
  za as percentForValue,
  La as readTableMark,
  kC as resetTokens,
  Fi as resolveCommandIcon,
  Eg as resolveContextMenuIcon,
  _b as resolveEmptyStateActionIcon,
  I0 as resolveFileTypeIcon,
  AC as resolveIconName,
  O1 as resolveVSelectLeadingIcon,
  y2 as resolveVTextInputLeadingIcon,
  ni as rubberBand,
  xa as sanitizeOtpValue,
  _C as setToken,
  Yk as slugifyTag,
  To as snapFromVelocity,
  O2 as snapToNearestMark,
  P2 as snapValue,
  Vo as springReadings,
  ai as springStep,
  L_ as strengthLabel,
  S_ as strengthSegments,
  LC as useAudioRecorder,
  li as usePointerDrag,
  Wt as useReducedMotion,
  Va as useSpringValue,
  xC as useTheme,
  au as useVInspectorPanel,
  Cr as useVSheet,
  Dm as useVToastQueue,
  Jn as useWarmTooltipGroup,
  IC as vMotionDuration,
  Vn as vPrefersReducedMotion,
  Mo as zetaFromBounce
};
