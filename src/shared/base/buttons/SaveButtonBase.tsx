import { SaveOutlined } from "@ant-design/icons";
import ButtonCore from "@shared/core/buttons/ButtonCore";

export default function SaveButtonBase(props: { "data-mark": string; onClick: () => void }) {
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
      <SaveOutlined />
      Lưu lại
    </ButtonCore>
  );
}
