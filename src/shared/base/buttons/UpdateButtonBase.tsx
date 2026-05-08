import ButtonCore from "@shared/core/buttons/ButtonCore";

export default function UpdateButtonBase(props: { "data-mark": string; onClick: () => void }) {
  return (
    <ButtonCore
      data-mark={props["data-mark"]}
      type="text"
      variant="primary"
      tooltipText={null}
      isDisabled={false}
      customStateColor={null}
      customDimension={null}
      onClick={props.onClick}
    >
      <i className="icon icon-edit-2"></i>
      Chỉnh sửa
    </ButtonCore>
  );
}
