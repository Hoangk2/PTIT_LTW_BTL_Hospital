import ButtonCore from "@shared/core/buttons/ButtonCore";

export default function CancelButtonBase(props: { onClick: () => void; "data-mark": string }) {
  return (
    <ButtonCore
      data-mark={props["data-mark"]}
      type="text"
      variant="default"
      tooltipText={null}
      isDisabled={false}
      customStateColor={null}
      customDimension={null}
      onClick={props.onClick}
    >
      Hủy bỏ
    </ButtonCore>
  );
}
