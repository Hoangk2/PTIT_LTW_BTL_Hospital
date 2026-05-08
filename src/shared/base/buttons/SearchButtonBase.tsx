import { SearchOutlined } from "@ant-design/icons";
import ButtonCore from "@shared/core/buttons/ButtonCore";

export default function SearchButtonBase(props: {
  "data-mark": string;
  onClick: () => void;
  tooltipText: string;
  isDisabled: boolean;
}) {
  return (
    <ButtonCore
      data-mark={props["data-mark"]}
      type="text"
      variant="primary"
      tooltipText={props.tooltipText}
      isDisabled={props.isDisabled}
      customStateColor={null}
      customDimension={null}
      onClick={props.onClick}
    >
      <SearchOutlined />
      Tìm kiếm
    </ButtonCore>
  );
}
