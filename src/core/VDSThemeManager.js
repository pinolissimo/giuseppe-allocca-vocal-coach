// Pattern VDS: theme manager leggero, nessuna dipendenza.
export const VDSThemeManager={init(){document.documentElement.dataset.theme=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}};
