import { browser } from '$app/environment';

export interface ChartjsLineDataset {
  label: string;
  data: number[];
  borderColor: string;
  backgroundColor: string;
  pointRadius: number;
  fill: boolean;
}

export interface ChartjsBarDataset {
  label: string;
  data: number[];
  backgroundColor: string;
  borderColor: string;
  borderWidth: number;
}

export interface ChartTheme {
  textColor: string;
  gridColor: string;
  axisColor: string;
  tooltipBg: string;
  tooltipBorder: string;
  tooltipText: string;
  zoomBorder: string;
  zoomBg: string;
}

export function getCssVar(name: string, fallback: string): string {
  if (!browser) return fallback;
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

// Every theme defines the full --chart-* set for both modes, so these read the
// same way regardless of brand or light/dark. The literals are only reached
// during SSR and in jsdom, where getComputedStyle returns nothing.
export function getChartTheme(): ChartTheme {
  return {
    textColor: getCssVar('--chart-text-color', 'rgb(0, 0, 0)'),
    gridColor: getCssVar('--chart-grid-color', 'rgba(0, 0, 0, 0.1)'),
    axisColor: getCssVar('--chart-axis-color', 'rgb(0, 0, 0)'),
    tooltipBg: getCssVar('--chart-tooltip-bg', 'rgba(255, 255, 255, 1)'),
    tooltipBorder: getCssVar('--chart-tooltip-border', 'rgb(0, 0, 0)'),
    tooltipText: getCssVar('--chart-tooltip-text', 'rgb(0, 0, 0)'),
    zoomBorder: getCssVar('--chart-zoom-border', 'rgb(163, 135, 239)'),
    zoomBg: getCssVar('--chart-zoom-bg', 'rgba(163, 135, 239, 0.3)'),
  };
}

// Series tokens are authored as `rgba(r, g, b, 1)`, so applying an alpha is a
// channel swap rather than a colour-space conversion.
function withAlpha(css: string, alpha: number): string {
  if (alpha === 1) return css;
  const m = css.match(/rgba?\(([^)]+)\)/);
  if (!m) return css;
  const [r, g, b] = m[1].split(',').map((p) => p.trim());
  if (r === undefined || g === undefined || b === undefined) return css;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

const FALLBACK_SERIES = [
  'rgba(163, 135, 239, 1)', // primary-500
  'rgba(95, 214, 141, 1)',  // secondary-500
  'rgba(135, 170, 240, 1)', // tertiary-500
  'rgba(253, 220, 90, 1)',  // success-500
  'rgba(249, 178, 94, 1)',  // warning-500
  'rgba(254, 108, 107, 1)', // error-500
];

/** The six themed series colours, in order, with `alpha` applied. */
export function getSeriesColors(alpha: number = 1): string[] {
  return FALLBACK_SERIES.map((fallback, i) =>
    withAlpha(getCssVar(`--chart-series-${i + 1}`, fallback), alpha),
  );
}

// Generate an array of colors with optional alpha
export function generateColors(count: number, alpha: number = 1): string[] {
  const colors = getSeriesColors(alpha);
  return Array(count)
    .fill(null)
    .map((_, i) => colors[i % colors.length]);
}

export function handleResize(chart: any) {
  if (chart.canvas) {
    chart.resize();
  }
}

export function getTooltip() {
  const theme = getChartTheme();
  return {
    cornerRadius: 1,
    backgroundColor: theme.tooltipBg,
    borderColor: theme.tooltipBorder,
    borderWidth: 1,
    enabled: true,
    titleColor: theme.tooltipText,
    titleFont: {
      size: 14,
    },
    bodyColor: theme.tooltipText,
    bodyFont: {
      size: 12,
    },
  };
}

export function getZoom() {
  const theme = getChartTheme();
  return {
    pan: {
      enabled: true,
      mode: "xy",
      modifierKey: "ctrl",
    },
    zoom: {
      mode: "xy",
      drag: {
        enabled: true,
        borderColor: theme.zoomBorder,
        borderWidth: 1,
        backgroundColor: theme.zoomBg,
      },
    },
  };
}

export function getLegend(
  showLegend: boolean = true,
  position: "top" | "bottom" | "left" | "right" = "bottom"
) {
  const theme = getChartTheme();
  return {
    display: showLegend,
    position: position,
    labels: {
      font: {
        size: 14,
      },
      color: theme.textColor,
    },
  };
}

export function getPlugins(
  showLegend: boolean = true,
  position: "top" | "bottom" | "left" | "right" = "bottom"
) {
  return {
    tooltip: getTooltip(),
    zoom: getZoom(),
    legend: getLegend(showLegend, position),
  };
}
