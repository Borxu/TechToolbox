import { create } from 'storybook/theming/create';

/** Storybook's own interface, in the colours and typeface of TechToolbox. */
export const theme = create({
  base: 'light',
  brandTitle: 'TechToolbox',
  brandTarget: '_self',
  fontBase: "'Inter Variable', 'Inter', system-ui, sans-serif",

  colorPrimary: '#e31837',
  colorSecondary: '#e31837',

  appBg: '#f7f8f9',
  appContentBg: '#ffffff',
  appPreviewBg: '#ffffff',
  appBorderColor: '#e4e7eb',
  appBorderRadius: 12,

  textColor: '#252525',
  textMutedColor: '#545454',
  barTextColor: '#545454',
  barSelectedColor: '#e31837',
  barHoverColor: '#e31837',
  barBg: '#ffffff',

  inputBg: '#ffffff',
  inputBorder: '#c2c7ce',
  inputBorderRadius: 6,
});
