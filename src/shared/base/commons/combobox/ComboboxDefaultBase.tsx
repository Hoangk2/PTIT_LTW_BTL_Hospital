import { ComboboxCore } from "@shared/core/commons/combobox/ComboboxCore";
import { IOption, TRules } from "@shared/core/types/common.core.interface";

export default function ComboboxDefaultBase({
  "data-mark": dataMark,
  name,
  label,
  placeholder,
  isDisabled,
  rules,
  options,
}: {
  "data-mark": string;
  name: string;
  label: string;
  placeholder: string;
  isDisabled: boolean;
  options: IOption[];
  rules?: TRules;
}) {
  return (
    <ComboboxCore
      data-mark={dataMark}
      name={name}
      label={label}
      customLabel={null}
      placeholder={placeholder}
      marginBottom="32px"
      layout="vertical"
      isDisabled={isDisabled}
      rules={rules}
      options={options}
      isAllowClear={true}
      fontSize="16px"
      customStateColor={null}
      customDimension={null}
      hasRequiredIcon={false}
      customLabelStyle={null}
      labelKey="label"
      valueKey="value"
      showSearch={true}
      mode={undefined}
      separator={null}
      apiFunctionName={null}
      onSelectOption={() => {}}
    />
  );
}
