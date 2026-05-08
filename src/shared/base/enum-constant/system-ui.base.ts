import { IButtonAllStateColor } from "@shared/core/contexts/global-context.core.tsx";
import {
  IButtonDimension,
  ICheckboxDimension,
  IFormAllStateColor,
  IFormDimension,
} from "@shared/core/types/system-ui.core.interface";

export const PRIMARY_BUTTON_STATE_COLOR: IButtonAllStateColor = {
  default: {
    textColor: "var(--btn-primary-default-text)",
    borderColor: "var(--btn-primary-default-border)",
    backgroundColor: "var(--btn-primary-default-bg)",
    boxShadowColor: "var(--btn-primary-default-shadow)",
  },
  hover: {
    textColor: "var(--btn-primary-hover-text)",
    borderColor: "var(--btn-primary-hover-border)",
    backgroundColor: "var(--btn-primary-hover-bg)",
    boxShadowColor: "var(--btn-primary-hover-shadow)",
  },
  pressed: {
    textColor: "var(--btn-primary-pressed-text)",
    borderColor: "var(--btn-primary-pressed-border)",
    backgroundColor: "var(--btn-primary-pressed-bg)",
    boxShadowColor: "var(--btn-primary-pressed-shadow)",
  },
  disabled: {
    textColor: "var(--btn-primary-disabled-text)",
    borderColor: "var(--btn-primary-disabled-border)",
    backgroundColor: "var(--btn-primary-disabled-bg)",
    boxShadowColor: "var(--btn-primary-disabled-shadow)",
  },
};

export const DEFAULT_BUTTON_STATE_COLOR: IButtonAllStateColor = {
  default: {
    textColor: "var(--btn-default-default-text)",
    borderColor: "var(--btn-default-default-border)",
    backgroundColor: "var(--btn-default-default-bg)",
    boxShadowColor: "var(--btn-default-default-shadow)",
  },
  hover: {
    textColor: "var(--btn-default-hover-text)",
    borderColor: "var(--btn-default-hover-border)",
    backgroundColor: "var(--btn-default-hover-bg)",
    boxShadowColor: "var(--btn-default-hover-shadow)",
  },
  pressed: {
    textColor: "var(--btn-default-pressed-text)",
    borderColor: "var(--btn-default-pressed-border)",
    backgroundColor: "var(--btn-default-pressed-bg)",
    boxShadowColor: "var(--btn-default-pressed-shadow)",
  },
  disabled: {
    textColor: "var(--btn-default-disabled-text)",
    borderColor: "var(--btn-default-disabled-border)",
    backgroundColor: "var(--btn-default-disabled-bg)",
    boxShadowColor: "var(--btn-default-disabled-shadow)",
  },
};

export const OUTLINED_BUTTON_STATE_COLOR: IButtonAllStateColor = {
  default: {
    textColor: "var(--btn-outlined-default-text)",
    borderColor: "var(--btn-outlined-default-border)",
    backgroundColor: "var(--btn-outlined-default-bg)",
    boxShadowColor: "var(--btn-outlined-default-shadow)",
  },
  hover: {
    textColor: "var(--btn-outlined-hover-text)",
    borderColor: "var(--btn-outlined-hover-border)",
    backgroundColor: "var(--btn-outlined-hover-bg)",
    boxShadowColor: "var(--btn-outlined-hover-shadow)",
  },
  pressed: {
    textColor: "var(--btn-outlined-pressed-text)",
    borderColor: "var(--btn-outlined-pressed-border)",
    backgroundColor: "var(--btn-outlined-pressed-bg)",
    boxShadowColor: "var(--btn-outlined-pressed-shadow)",
  },
  disabled: {
    textColor: "var(--btn-outlined-disabled-text)",
    borderColor: "var(--btn-outlined-disabled-border)",
    backgroundColor: "var(--btn-outlined-disabled-bg)",
    boxShadowColor: "var(--btn-outlined-disabled-shadow)",
  },
};

export const TEXT_BUTTON_STATE_COLOR: IButtonAllStateColor = {
  default: {
    textColor: "var(--btn-text-default-text)",
    borderColor: "var(--btn-text-default-border)",
    backgroundColor: "var(--btn-text-default-bg)",
    boxShadowColor: "var(--btn-text-default-shadow)",
  },
  hover: {
    textColor: "var(--btn-text-hover-text)",
    borderColor: "var(--btn-text-hover-border)",
    backgroundColor: "var(--btn-text-hover-bg)",
    boxShadowColor: "var(--btn-text-hover-shadow)",
  },
  pressed: {
    textColor: "var(--btn-text-pressed-text)",
    borderColor: "var(--btn-text-pressed-border)",
    backgroundColor: "var(--btn-text-pressed-bg)",
    boxShadowColor: "var(--btn-text-pressed-shadow)",
  },
  disabled: {
    textColor: "var(--btn-text-disabled-text)",
    borderColor: "var(--btn-text-disabled-border)",
    backgroundColor: "var(--btn-text-disabled-bg)",
    boxShadowColor: "var(--btn-text-disabled-shadow)",
  },
};

export const LINK_BUTTON_STATE_COLOR: IButtonAllStateColor = {
  default: {
    textColor: "var(--btn-link-default-text)",
    borderColor: "var(--btn-link-default-border)",
    backgroundColor: "var(--btn-link-default-bg)",
    boxShadowColor: "var(--btn-link-default-shadow)",
  },
  hover: {
    textColor: "var(--btn-link-hover-text)",
    borderColor: "var(--btn-link-hover-border)",
    backgroundColor: "var(--btn-link-hover-bg)",
    boxShadowColor: "var(--btn-link-hover-shadow)",
  },
  pressed: {
    textColor: "var(--btn-link-pressed-text)",
    borderColor: "var(--btn-link-pressed-border)",
    backgroundColor: "var(--btn-link-pressed-bg)",
    boxShadowColor: "var(--btn-link-pressed-shadow)",
  },
  disabled: {
    textColor: "var(--btn-link-disabled-text)",
    borderColor: "var(--btn-link-disabled-border)",
    backgroundColor: "var(--btn-link-disabled-bg)",
    boxShadowColor: "var(--btn-link-disabled-shadow)",
  },
};

export const TEXT_BUTTON_DIMENSION: IButtonDimension = {
  height: "40px",
  borderRadius: "8px",
  paddingX: "16px",
  fontWeight: 500,
};

export const ICON_BUTTON_DIMENSION: IButtonDimension = {
  height: "40px",
  borderRadius: "8px",
  paddingX: "0",
  fontWeight: 500,
};

/** Tổng hợp màu sắc cho tất cả các trạng thái */
export const FORM_COLOR: IFormAllStateColor = {
  default: {
    borderColor: "var(--form-default-border)",
    textColor: "var(--form-default-text)",
    placeholder: "var(--form-default-placeholder)",
    backgroundColor: "var(--form-default-bg)",
  },
  hover: {
    borderColor: "var(--form-hover-border)",
    textColor: "var(--form-hover-text)",
    placeholder: "var(--form-hover-placeholder)",
    backgroundColor: "var(--form-hover-bg)",
  },
  focus: {
    borderColor: "var(--form-focus-border)",
    textColor: "var(--form-focus-text)",
    placeholder: "var(--form-focus-placeholder)",
    backgroundColor: "var(--form-focus-bg)",
  },
  error: {
    borderColor: "var(--form-error-border)",
    textColor: "var(--form-error-text)",
    placeholder: "var(--form-error-placeholder)",
    backgroundColor: "var(--form-error-bg)",
  },
  readonly: {
    borderColor: "var(--form-readonly-border)",
    textColor: "var(--form-readonly-text)",
    placeholder: "var(--form-readonly-placeholder)",
    backgroundColor: "var(--form-readonly-bg)",
  },
  disabled: {
    borderColor: "var(--form-disabled-border)",
    textColor: "var(--form-disabled-text)",
    placeholder: "var(--form-disabled-placeholder)",
    backgroundColor: "var(--form-disabled-bg)",
  },
};

export const FORM_DIMENSION: IFormDimension = {
  height: "40px",
  borderRadius: "8px",
  paddingLeft: "10px",
  paddingRight: "10px",
};

export const CHECKBOX_DIMENSION: ICheckboxDimension = {
  width: "20px",
  height: "20px",
  lineHeight: "40px",
  borderRadius: "4px",
  tickWidth: "6px",
  tickHeight: "12px",
  indeterminateHeight: "4px",
  indeterminateWidth: "12px",
};
