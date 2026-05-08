import ButtonCore from "@shared/core/buttons/ButtonCore";

export default function DeleteIconButtonBase({
  "data-mark": dataMark,
  tooltipText,
  onClick,
}: {
  "data-mark": string;
  tooltipText: string;
  onClick: () => void;
}) {
  return (
    <ButtonCore
      data-mark={dataMark}
      type="icon"
      variant="text"
      tooltipText={tooltipText}
      isDisabled={false}
      customStateColor={null}
      customDimension={null}
      onClick={onClick}
    >
      <i className="icon icon-delete"></i>
    </ButtonCore>
  );
}
