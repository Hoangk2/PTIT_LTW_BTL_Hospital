import { InputTextCore } from "@shared/core/commons/input-text/InputTextCore";

export default function InputSearchBase({
  "data-mark": dataMark,
  name,
  placeholder,
  isDisabled,
}: {
  "data-mark": string;
  name: string;
  placeholder: string;
  isDisabled: boolean;
}) {
  return (
    <InputTextCore
      data-mark={dataMark}
      name={name}
      label={null}
      customLabel={null}
      placeholder={placeholder}
      customStateColor={null}
      customDimension={null}
      customLabelStyle={null}
      layout="vertical"
      marginBottom={0}
      isDisabled={isDisabled}
      disabled={() => false}
      rules={{}}
      transformName={[]}
      textAlign="left"
      fontWeight={400}
      maxLengthHardLimit={null}
      isAllowClear={true}
      isReadonly={false}
      hasRequiredIcon={false}
      separator={null}
      typeInput="text"
      fontSize="18px"
      prefixIcon={
        <i
          className="icon icon-search"
          style={{ color: "var(--icon-color)" }}
        />
      }
    />
  );
}
