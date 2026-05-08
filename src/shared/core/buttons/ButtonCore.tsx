import { Button, Tooltip } from "antd";
import React, { CSSProperties, useMemo } from "react";
import {
  IButtonAllStateColor,
  useButtonColorContext,
  useButtonDimensionContext,
} from "../contexts/global-context.core";
import { IButtonDimension } from "../types/system-ui.core.interface";
import styles from "./ButtonCore.module.scss";

const ButtonCore = React.forwardRef<
  HTMLButtonElement,
  {
    variant: "primary" | "default" | "outlined" | "text" | "link";
    type: "text" | "icon";
    tooltipText: string | null;
    customStateColor: IButtonAllStateColor | null;
    customDimension: IButtonDimension | null;
    isDisabled: boolean;
    onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
    "data-mark": string;
    children: React.ReactNode;
  }
>(
  (
    {
      type,
      variant,
      tooltipText,
      customStateColor,
      customDimension,
      isDisabled,
      onClick,
      children,
      "data-mark": dataMark,
    },
    ref,
  ) => {
    const buttonColor = useButtonColorContext();
    const buttonDimension = useButtonDimensionContext();

    /** Ưu tiên customStateColor → defaultStateColor */
    const stateColor = useMemo<IButtonAllStateColor>(
      () => customStateColor ?? (buttonColor?.[variant] as IButtonAllStateColor),
      [customStateColor, buttonColor, variant],
    );

    /** Ưu tiên customDimension → defaultDimension */
    const dimension = useMemo(
      () => (customDimension ?? buttonDimension?.[type]) as IButtonDimension,
      [customDimension, buttonDimension, type],
    );

    const textColor = useMemo(
      () => ({
        default: stateColor.default.textColor,
        hover: stateColor.hover.textColor,
        pressed: stateColor.pressed.textColor,
        disabled: stateColor.disabled.textColor,
      }),
      [stateColor],
    );

    const borderColor = useMemo(
      () => ({
        default: stateColor.default.borderColor,
        hover: stateColor.hover.borderColor,
        pressed: stateColor.pressed.borderColor,
        disabled: stateColor.disabled.borderColor,
      }),
      [stateColor],
    );

    const backgroundColor = useMemo(
      () => ({
        default: stateColor.default.backgroundColor,
        hover: stateColor.hover.backgroundColor,
        pressed: stateColor.pressed.backgroundColor,
        disabled: stateColor.disabled.backgroundColor,
      }),
      [stateColor],
    );

    const boxShadowColor = useMemo(
      () => ({
        default: stateColor.default.boxShadowColor,
        hover: stateColor.hover.boxShadowColor,
        pressed: stateColor.pressed.boxShadowColor,
        disabled: stateColor.disabled.boxShadowColor,
      }),
      [stateColor],
    );

    const height = dimension?.height ?? "40px";
    const borderRadius = dimension?.borderRadius ?? "8px";
    const paddingX = dimension?.paddingX ?? "16px";
    const fontWeight = dimension?.fontWeight ?? 500;

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      event.stopPropagation();
      onClick(event);
    };

    const button = (
      <Button
        ref={ref}
        data-mark={dataMark}
        disabled={isDisabled}
        onClick={handleClick}
        className={styles.button}
        style={
          {
            "--height": height,
            "--border-radius": borderRadius,
            "--font-weight": fontWeight,
            "--padding-left": paddingX,
            "--padding-right": paddingX,

            "--button-text-default": textColor.default,
            "--button-border-default": borderColor.default,
            "--button-bg-default": backgroundColor.default,
            "--box-shadow-default": boxShadowColor.default,

            "--button-text-hover": textColor.hover,
            "--button-border-hover": borderColor.hover,
            "--button-bg-hover": backgroundColor.hover,
            "--box-shadow-hover": boxShadowColor.hover,

            "--button-text-pressed": textColor.pressed,
            "--button-border-pressed": borderColor.pressed,
            "--button-bg-pressed": backgroundColor.pressed,
            "--box-shadow-pressed": boxShadowColor.pressed,

            "--button-text-disabled": textColor.disabled,
            "--button-border-disabled": borderColor.disabled,
            "--button-bg-disabled": backgroundColor.disabled,
            "--box-shadow-disabled": boxShadowColor.disabled,
          } as CSSProperties
        }
      >
        {children}
      </Button>
    );

    if (tooltipText) {
      return <Tooltip title={tooltipText}>{button}</Tooltip>;
    }

    return button;
  },
);

ButtonCore.displayName = "ButtonCore";
export default ButtonCore;
