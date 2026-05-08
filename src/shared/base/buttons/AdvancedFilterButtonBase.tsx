import ButtonCore from "@shared/core/buttons/ButtonCore";
import {
  ButtonColorContextCore,
  IButtonAllStateColor,
  IButtonColorContext,
  useButtonColorContext,
} from "@shared/core/contexts/global-context.core";
import { useContext } from "react";

export default function AdvancedFilterButtonBase(props: {
  /** Trạng thái của bộ lọc nâng cao: true = đang hiển thị, false = đang ẩn */
  isAdvancedSearch: boolean;
  /** Event khi click button */
  onClick: () => void;
  "data-mark": string;
}) {
  /** Màu chữ ở các trạng thái: default, hover, pressed, disabled (inject từ DI) */
  const defaultStateColor: IButtonColorContext = useButtonColorContext();

  const allButtonsColor = useContext(ButtonColorContextCore);
  const hideAdvancedSearchStateColor = allButtonsColor?.outlined || null;

  const showAdvancedSearchStateColor: IButtonAllStateColor = {
    default: {
      textColor: "#2C2F32",
      borderColor: "#E8E9EA",
      backgroundColor: "#E8E9EA",
      boxShadowColor: "transparent",
    },
    hover: {
      textColor: "#2C2F32",
      borderColor: "#d7d7d7",
      backgroundColor: "#d7d7d7",
      boxShadowColor: "transparent",
    },
    pressed: {
      textColor: "#2C2F32",
      borderColor: "#c1c1c1",
      backgroundColor: "#c1c1c1",
      boxShadowColor: "transparent",
    },
    disabled: {
      textColor: "#2C2F32",
      borderColor: "#E8E9EA",
      backgroundColor: "#E8E9EA",
      boxShadowColor: "transparent",
    },
  };

  const stateColor = props.isAdvancedSearch
    ? showAdvancedSearchStateColor
    : hideAdvancedSearchStateColor;

  return (
    <ButtonCore
      data-mark={props["data-mark"]}
      type="text"
      variant="outlined"
      tooltipText={null}
      isDisabled={false}
      customStateColor={stateColor}
      customDimension={null}
      onClick={props.onClick}
    >
      <i className="icon icon-advanced-filter"></i>
      {props.isAdvancedSearch ? "Ẩn lọc nâng cao" : "Lọc nâng cao"}
    </ButtonCore>
  );
}
