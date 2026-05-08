import ButtonCore from "@shared/core/buttons/ButtonCore";

export default function ExportListButtonBase(props: { onClick: () => void; "data-mark": string }) {
  return (
    <ButtonCore
      data-mark={props["data-mark"]}
      type="text"
      variant="outlined"
      tooltipText={null}
      isDisabled={false}
      customStateColor={null}
      customDimension={null}
      onClick={props.onClick}
    >
      <i className="icon icon-document-download"></i>
      Xuất danh sách
    </ButtonCore>
  );
}
