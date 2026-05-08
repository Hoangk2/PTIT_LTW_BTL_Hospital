import { DateRangePickerCore } from "@shared/core/commons/date-range-picker/DateRangePickerCore";
import { EDateFormat } from "@shared/core/enum-constants/enum-constant.core.ts";
import { TRules } from "@shared/core/types/common.core.interface";

export default function DateRangePickerDefaultBase({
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
  placeholder: [string, string];
  isDisabled: boolean;
  rules: TRules;
}) {
  return (
    <DateRangePickerCore
      data-mark={dataMark}
      name={name}
      label={label}
      placeholder={placeholder}
      marginBottom="32px"
      layout="vertical"
      hasRequiredIcon={false}
      uiFormat={EDateFormat.DD_MM_YYYY}
      apiFormat={EDateFormat.YYYY_MM_DD}
      calendarMode="date"
      showCalendarIcon={true}
      disableDate="false"
      customLabelStyle={null}
      isAllowClear={true}
      isReadonly={false}
      separator={null}
      fontSize="18px"
      fontWeight={400}
      customStateColor={null}
      customDimension={null}
      isDisabled={isDisabled}
      rules={rules}
      customLabel={null}
    ></DateRangePickerCore>
  );
}
