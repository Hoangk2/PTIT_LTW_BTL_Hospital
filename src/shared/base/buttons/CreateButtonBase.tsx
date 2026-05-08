import { PlusOutlined } from "@ant-design/icons";
import ButtonCore from "@shared/core/buttons/ButtonCore";

export default function CreateButtonBase(props: { "data-mark": string; onClick: () => void }) {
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
      <PlusOutlined />
      Thêm mới
    </ButtonCore>
  );
}
