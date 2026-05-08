import { TextAreaCore } from "@shared/core/commons/text-area/TextAreaCore";
import { ETransformName } from "@shared/core/enum-constants/enum-constant.core";
import { TRules } from "@shared/core/types/common.core.interface";

export default function TextAreaDefaultBase({
  "data-mark": dataMark,
  name,
  label,
  placeholder,
  isDisabled,
  rules,
}: {
  "data-mark": string;
  name: string;
  label: string;
  placeholder: string;
  isDisabled: boolean;
  rules: TRules;
}) {
  return (
    <TextAreaCore
      data-mark={dataMark}
      name={name}
      label={label}
      placeholder={placeholder}
      marginBottom="32px"
      layout="vertical"
      transformName={[ETransformName.trimStart]}
      textAlign="left"
      fontSize="18px"
      fontWeight={400}
      maxLengthHardLimit={500}
      hasRequiredIcon={false}
      separator={null}
      customLabelStyle={null}
      customStateColor={null}
      customDimension={null}
      showCount={true}
      isDisabled={isDisabled}
      isReadonly={false}
      rules={rules}
      minRowNumber={4}
      maxRowNumber={null}
      customLabel={null}
    ></TextAreaCore>
  );
}
