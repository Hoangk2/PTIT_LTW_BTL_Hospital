import { InputNumberCore } from "@shared/core/commons/input-number/InputNumberCore";
import { TRules } from "@shared/core/types/common.core.interface";

export default function InputNumberDefaultBase({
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
    <InputNumberCore
      data-mark={dataMark}
      name={name}
      label={label}
      customLabel={null}
      placeholder={placeholder}
      marginBottom={32}
      layout="vertical"
      isDisabled={isDisabled}
      rules={rules}
      min={-Infinity}
      max={Infinity}
      step={1}
      formatter={(value: number | undefined) => `${value ?? ""}`}
      parser={(value: string | undefined) => Number(value) || 0}
      customStateColor={null}
      customDimension={null}
      hasRequiredIcon={false}
      customLabelStyle={null}
      fontWeight={400}
      textAlign="left"
      fontSize="16px"
    ></InputNumberCore>
  );
}
