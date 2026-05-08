import ButtonCore from "@shared/core/buttons/ButtonCore";
import {
  IButtonColorContext,
  useButtonColorContext,
} from "@shared/core/contexts/global-context.core";

export default function BackIconButtonBase(props: {
  "data-mark": string;
  onClick: () => void;
  tooltipText: string;
}) {
  const defaultStateColor: IButtonColorContext = useButtonColorContext();

  const customStateColor = {
    ...defaultStateColor.text,
    default: {
      textColor: "var(--primary-color)",
      borderColor: "transparent",
      backgroundColor: "var(--color-white)",
      boxShadowColor: "transparent",
    },
    hover: {
      textColor: "var(--primary-color)",
      borderColor: "var(--primary-color)",
      backgroundColor: "var(--color-white)    ",
      boxShadowColor: "transparent",
    },
    pressed: {
      textColor: "var(--primary-color)",
      borderColor: "var(--primary-color)",
      backgroundColor: "var(--color-white)",
      boxShadowColor: "transparent",
    },
  };

  const customDimension = {
    height: "44px",
    borderRadius: "8px",
    paddingX: "4px",
    fontWeight: 400,
  };

  return (
    <ButtonCore
      data-mark={props["data-mark"]}
      type="icon"
      variant="text"
      tooltipText={props.tooltipText}
      isDisabled={false}
      customStateColor={customStateColor}
      customDimension={customDimension}
      onClick={props.onClick}
    >
      <i
        className="icon icon-arrow-left"
        style={{ width: 32, height: 32 }}
      ></i>
    </ButtonCore>
  );
}
