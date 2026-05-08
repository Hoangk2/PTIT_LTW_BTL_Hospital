import { IToastContextCore } from "@shared/base/interfaces/interface.base.ts";
import { IErrorMessageHandler } from "@shared/core/types/common.core.interface";
import {
  IButtonDimension,
  IButtonStateColor,
  IFormAllStateColor,
} from "@shared/core/types/system-ui.core.interface";
import { createContext, use, useContext } from "react";

export interface IButtonColorContext {
  primary: IButtonAllStateColor;
  default: IButtonAllStateColor;
  outlined: IButtonAllStateColor;
  text: IButtonAllStateColor;
  link: IButtonAllStateColor;
}

export const ButtonColorContextCore = createContext<IButtonColorContext | null>(null);

export function useButtonColorContext() {
  const context = use(ButtonColorContextCore);
  if (!context) {
    throw new Error("ButtonColorContextCore phải dùng bên trong ButtonColorContextCore.Provider");
  }
  return context;
}

export interface IButtonDimensionContext {
  text: IButtonDimension;
  icon: IButtonDimension;
}

export const ButtonDimensionContextCore = createContext<IButtonDimensionContext | null>(null);

export function useButtonDimensionContext() {
  const context = use(ButtonDimensionContextCore);
  if (!context) {
    throw new Error(
      "ButtonDimensionContextCore phải dùng bên trong ButtonDimensionContextCore.Provider",
    );
  }
  return context;
}

export interface IButtonAllStateColor {
  default: IButtonStateColor;
  hover: IButtonStateColor;
  pressed: IButtonStateColor;
  disabled: IButtonStateColor;
}

export const FormColorContextCore = createContext<IFormAllStateColor | null>(null);

export function useFormColorContext() {
  const context = use(FormColorContextCore);
  if (!context) {
    throw new Error("FormColorContextCore phải dùng bên trong FormColorContextCore.Provider");
  }
  return context;
}

export interface IFormDimension {
  height: string;
  borderRadius: string;
  paddingLeft: string;
  paddingRight: string;
}
export const FormDimensionContextCore = createContext<IFormDimension | null>(null);

export function useFormDimensionContext() {
  const context = use(FormDimensionContextCore);
  if (!context) {
    throw new Error(
      "FormDimensionContextCore phải dùng bên trong FormDimensionContextCore.Provider",
    );
  }
  return context;
}

// =====================================================================

export const ErrorMessageHandlerContextCore = createContext<IErrorMessageHandler | null>(null);
export const ApiContextCore = createContext<any>(null);
export const EnvironmentContextCore = createContext<any>(null);
export const ToastContextCore = createContext<IToastContextCore | null>(null);

export function useToastContextCore() {
  const context = useContext(ToastContextCore);
  if (!context) {
    throw new Error("useToastContextCore must be used within ToastProvider");
  }
  return context;
}

export function useApiContextCore() {
  const context = useContext(ApiContextCore);
  if (!context) {
    throw new Error("useApiContextCore must be used within ApiServiceProvider");
  }
  return context;
}

export function useFormStyleContextCore() {
  const context = useContext(FormColorContextCore);
  if (!context) {
    throw new Error("useFormStyleContextCore must be used within FormStyleProvider");
  }
  return context;
}

export function useEnvironmentCore() {
  const context = useContext(EnvironmentContextCore);
  if (!context) {
    throw new Error("useEnvironmentCore must be used within EnvironmentProvider");
  }
  return context;
}
