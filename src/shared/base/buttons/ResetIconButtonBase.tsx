import ButtonCore from "@shared/core/buttons/ButtonCore";
import {
  IButtonAllStateColor,
  IButtonColorContext,
  useButtonColorContext,
} from "@shared/core/contexts/global-context.core";

export default function ResetIconButtonBase(props: {
  "data-mark": string;
  onClick: () => void;
  tooltipText: string;
  isDisabled: boolean;
}) {
  /** Màu chữ ở các trạng thái: default, hover, pressed, disabled (inject từ DI) */
  const defaultStateColor: IButtonColorContext = useButtonColorContext();

  const customStateColor: IButtonAllStateColor = {
    ...defaultStateColor.text,
    default: {
      textColor: "#6F767E",
      borderColor: "transparent",
      backgroundColor: "#FFF",
      boxShadowColor: "transparent",
    },
  };

  return (
    <ButtonCore
      data-mark={props["data-mark"]}
      type="icon"
      variant="primary"
      tooltipText={props.tooltipText}
      isDisabled={props.isDisabled}
      customStateColor={customStateColor}
      customDimension={null}
      onClick={props.onClick}
    >
      <i className="icon icon-reload"></i>
    </ButtonCore>
  );
}
