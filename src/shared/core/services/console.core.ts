/**
 * Console Service - ReactJS
 * Chuyển đổi từ Angular consoleCore
 * Angular @Injectable → Plain class (singleton pattern)
 */

const baseStyle = `font-family: monospace;`;

const warnStyle = `
  color: #f59e0b;
  font-size: 14px;
  font-weight: 600;
`;

const errorStyle = `
  color: red;
  font-size: 14px;
  font-weight: 600;
`;

const infoStyle = `
  color: blue;
  font-size: 14px;
  font-weight: 600;
`;

export const consoleCore = {
  log(message: string, ...optionalParams: any[]): void {
    console.log(`%c${message}`, baseStyle, ...optionalParams);
  },

  warning(message: string, ...optionalParams: any[]): void {
    console.log(`%c⚠️ ${message}`, `${baseStyle} ${warnStyle}`, ...optionalParams);
  },

  error(message: string, ...optionalParams: any[]): void {
    console.log(`%c❌ ${message}`, `${baseStyle} ${errorStyle}`, ...optionalParams);
  },

  info(message: string, ...optionalParams: any[]): void {
    console.log(`%c${message}`, `${baseStyle} ${infoStyle}`, ...optionalParams);
  },
};
