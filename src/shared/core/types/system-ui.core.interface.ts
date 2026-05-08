import { TFontWeight } from "./common.core.interface";

export interface IButtonStateColor {
  textColor: string;
  backgroundColor: string;
  borderColor: string;
  boxShadowColor: string;
}

export interface IButtonDimension {
  height: string;
  borderRadius: string;
  fontWeight: number;
  paddingX: string;
}

export interface IFormStateColor {
  textColor: string;
  placeholder: string;
  backgroundColor: string;
  borderColor: string;
}

export interface IFormAllStateColor {
  default: IFormStateColor;
  hover: IFormStateColor;
  focus: IFormStateColor;
  error: IFormStateColor;
  readonly: IFormStateColor;
  disabled: IFormStateColor;
}

export interface IFormDimension {
  height: string;
  borderRadius: string;
  paddingLeft: string;
  paddingRight: string;
}

export interface ICheckboxDimension {
  lineHeight: string;
  width: string;
  height: string;
  borderRadius: string;
  tickWidth: string;
  tickHeight: string;
  indeterminateWidth: string;
  indeterminateHeight: string;
}

export interface IFormLabelStyle {
  color: string;
  fontWeight: TFontWeight;
  fontSize: string;
  lineHeight: number;
}

export type CSSVariables = React.CSSProperties & {
  [key: `--${string}`]: string | number;
};
