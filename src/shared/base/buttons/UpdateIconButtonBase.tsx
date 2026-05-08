import ButtonCore from "@shared/core/buttons/ButtonCore";

export default function UpdateIconButtonBase(props: {
  "data-mark": string;
  onClick: () => void;
  tooltipText: string;
}) {
  return (
    <ButtonCore
      data-mark={props["data-mark"]}
      type="icon"
      variant="text"
      tooltipText={props.tooltipText}
      isDisabled={false}
      customStateColor={null}
      customDimension={null}
      onClick={props.onClick}
    >
      <i className="icon icon-edit-2"></i>
    </ButtonCore>
  );
}
