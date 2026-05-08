import InputTextDefaultBase from "@shared/base/commons/input-text/InputTextDefaultBase";
import { useFieldArray, useFormContext } from "react-hook-form";

export default function FileUploadTable({ name, formConfig }: { name: string; formConfig: any }) {
  const {
    control,
    formState: {
      errors, // object chứa lỗi validation từng field
      isSubmitting, // true khi đang chạy onSubmit async
      isDirty, // true nếu user đã thay đổi bất kỳ field nào (thay isFieldsTouched)
      isLoading, // true khi defaultValues là async Promise
    },
  } = useFormContext();

  const { fields, append, remove } = useFieldArray({
    control,
    name: name,
  });

  return (
    <>
      {fields.map((item, index) => (
        <div
          key={item.id}
          style={{
            display: "Flex",
            alignItems: "center",
          }}
        >
          <InputTextDefaultBase
            data-mark="⛔ Họ và tên"
            name={`${name}.${index}.name`}
            label="Họ và tên"
            placeholder="Nhập họ và tên"
            isDisabled={false}
            rules={{
              required: "Vui lòng nhập họ và tên",
            }}
          />

          <InputTextDefaultBase
            data-mark="⛔ Số tuổi"
            name={`${name}.${index}.age`}
            label="Số tuổi"
            placeholder="Nhập số tuổi"
            isDisabled={false}
            rules={{
              required: "Vui lòng nhập số tuổi",
            }}
          />

          <button
            type="button"
            onClick={() => append({ name: "", age: "" })}
          >
            Thêm
          </button>
          <button
            type="button"
            onClick={() => remove(index)}
          >
            Xóa
          </button>
        </div>
      ))}
    </>
  );
}
