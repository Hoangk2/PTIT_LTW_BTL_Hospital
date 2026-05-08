import { ControllerFieldState } from "react-hook-form";

const InlineErrorMessage = ({
  fieldState,
  isDisabled,
}: {
  fieldState: ControllerFieldState;
  isDisabled: boolean;
}) => {
  return (
    <>
      {" "}
      {fieldState.error && !isDisabled && (
        <span style={{ color: "red", fontSize: 14 }}>{fieldState.error.message}</span>
      )}
    </>
  );
};

export default InlineErrorMessage;
