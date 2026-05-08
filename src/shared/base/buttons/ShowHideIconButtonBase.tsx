import ButtonCore from "@shared/core/buttons/ButtonCore";
import React from "react";

const ShowHideIconButtonBase = React.forwardRef<
  HTMLButtonElement,
  {
    "data-mark": string;
    onClick: () => void;
    tooltipText: string;
  }
>(({ "data-mark": dataMark, onClick, tooltipText }, ref) => {
  return (
    <ButtonCore
      ref={ref}
      data-mark={dataMark}
      type="icon"
      variant="text"
      tooltipText={tooltipText}
      isDisabled={false}
      customStateColor={null}
      customDimension={null}
      onClick={onClick}
    >
      <i className="icon icon-setting-col-width"></i>
    </ButtonCore>
  );
});

ShowHideIconButtonBase.displayName = "ShowHideIconButtonBase";
export default ShowHideIconButtonBase;
