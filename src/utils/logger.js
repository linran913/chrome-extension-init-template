const BASE_COLOR_THEME = {
  bamboo: '\x1B[48;2;221;251;85;30m',
  red: '\x1B[48;2;237;78;76;97m',
  yellow: '\x1B[103;30m',
  white: '\x1B[107;38;2;70;70;70m',
  darkGray: '\x1B[48;2;137;137;137;97m',
  lightGray: '\x1B[48;2;207;208;208;30m',
  crimson: '\x1B[48;2;237;78;76;97m',
  neonGreen: '\x1B[48;2;1;200;0;97m',
  amber: '\x1B[48;2;210;192;87;97m',
  azure: '\x1B[48;2;39;116;240;97m',
  violet: '\x1B[48;2;161;66;244;97m',
  teal: '\x1B[48;2;18;181;203;97m',
  salmon: '\x1B[48;2;242;139;130;97m',
  sky: '\x1B[48;2;102;157;246;97m',
  magenta: '\x1B[48;2;214;112;214;97m',
  aqua: '\x1B[48;2;132;240;255;30m'
};

const DEFAULT_LOG_LABEL_MAP = {
  ERROR: BASE_COLOR_THEME.red,
  WARN: BASE_COLOR_THEME.yellow,
  INFO: BASE_COLOR_THEME.white,
  DEBUG: BASE_COLOR_THEME.aqua
};

const createStyledLabel = (labelName, colorTheme) => {
  return `${colorTheme} ${labelName} \x1B[0m`;
};

const CONTEXT_LABEL = createStyledLabel(
  'Ctx',
  `${BASE_COLOR_THEME.bamboo}\x1B[3m`
);

const createLogger =
  (labels) =>
  (...messages) => {
    console.log([CONTEXT_LABEL, ...labels].join(' '), ...messages);
  };

const defaultLoggers = {
  error: createLogger([
    createStyledLabel('ERROR', DEFAULT_LOG_LABEL_MAP.ERROR)
  ]),
  warn: createLogger([createStyledLabel('WARN', DEFAULT_LOG_LABEL_MAP.WARN)]),
  info: createLogger([createStyledLabel('INFO', DEFAULT_LOG_LABEL_MAP.INFO)]),
  debug: createLogger([createStyledLabel('DEBUG', DEFAULT_LOG_LABEL_MAP.DEBUG)])
};

const colorLoggers = Object.fromEntries(
  Object.entries(BASE_COLOR_THEME).map(([key, value]) => [
    key,
    createLogger([createStyledLabel(key, value)])
  ])
);

const debugLog = {
  ...defaultLoggers,
  ...colorLoggers
};

export default debugLog;
