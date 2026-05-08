import { InputTextCore } from "@shared/core/commons/input-text/InputTextCore";
import { TRules } from "@shared/core/types/common.core.interface";

export default function InputTextDefaultBase({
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
  rules?: TRules;
}) {
  return (
    <InputTextCore
      data-mark={dataMark}
      name={name}
      label={label}
      customLabel={null}
      placeholder={placeholder}
      customStateColor={null}
      customDimension={null}
      customLabelStyle={null}
      isDisabled={isDisabled}
      marginBottom={32}
      layout="vertical"
      rules={rules}
      disabled={() => false}
      transformName={[]}
      textAlign="left"
      fontWeight={400}
      maxLengthHardLimit={null}
      isAllowClear={true}
      isReadonly={false}
      hasRequiredIcon={true}
      separator={null}
      typeInput={null}
      fontSize="14px"
      prefixIcon={null}
    ></InputTextCore>
  );
}
