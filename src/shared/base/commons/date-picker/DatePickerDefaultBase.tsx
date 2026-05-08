import DatePickerCore from "@shared/core/commons/date-picker/DatePickerCore";
import { EDateFormat } from "@shared/core/enum-constants/enum-constant.core.ts";
import { TRules } from "@shared/core/types/common.core.interface";

export default function DatePickerDefaultBase({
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
    <DatePickerCore
      data-mark={dataMark}
      name={name}
      label={label}
      placeholder={placeholder}
      marginBottom={32}
      layout="vertical"
      isDisabled={isDisabled}
      uiFormat={EDateFormat.DD_MM_YYYY}
      apiFormat={EDateFormat.YYYY_MM_DD_T_HH_MM_SS_UTC}
      disableDateMode="beforeToday"
      customLabel={null}
      customLabelStyle={null}
      isAllowClear={true}
      separator={null}
      hasRequiredIcon={true}
      fontWeight={400}
      fontSize="18px"
      customStateColor={null}
      customDimension={null}
      calendarMode="date"
      rules={rules}
    ></DatePickerCore>
  );
}
