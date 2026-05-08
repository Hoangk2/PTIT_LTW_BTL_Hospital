import { RegisterOptions } from "react-hook-form";

export type AntdValidatorFn = (rule: any, value: any) => Promise<void>;

/**
 * Type cho react-hook-form validator
 * Return true nếu valid, return string (error message) nếu invalid
 */
export type FormConfigValidatorFn = (value: any, formValues?: any) => true | string;

export class FormValidatorCore {
  // 🔥 ADD THIS
  static buildRules = (
    validators: FormConfigValidatorFn[] = [],
    getValues?: any,
  ): RegisterOptions => {
    return {
      validate: Object.fromEntries(
        validators.map((fn, index) => [
          `rule_${index}`,
          (value: any) => {
            const formValues = getValues ? getValues() : {};
            return fn(value, formValues);
          },
        ]),
      ),
    };
  };

  static required = (message: string): FormConfigValidatorFn => {
    return (value: any, _formValues?: any) => {
      if (!value) return message;
      return true;
    };
  };

  /** Required cho string - check cả empty string và whitespace */
  static requiredString = (message: string): FormConfigValidatorFn => {
    return (value: any, _formValues?: any) => {
      if (!value || (typeof value === "string" && value.trim().length === 0)) {
        return message;
      }
      return true;
    };
  };

  /** Email validation */
  static emailValidator = (message: string = "Email không hợp lệ"): FormConfigValidatorFn => {
    return (value: any, _formValues?: any) => {
      if (!value) return true; // Allow empty (use with required nếu cần)
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) return message;
      return true;
    };
  };

  /** Min length validation */
  static minLength = (min: number, message?: string): FormConfigValidatorFn => {
    return (value: any, _formValues?: any) => {
      if (!value) return true; // Allow empty
      if (value.length < min) {
        return message ?? `Tối thiểu ${min} ký tự`;
      }
      return true;
    };
  };

  /** Max length validation */
  static maxLength = (max: number, message?: string): FormConfigValidatorFn => {
    return (value: any, _formValues?: any) => {
      if (!value) return true; // Allow empty
      if (value.length > max) {
        return message ?? `Tối đa ${max} ký tự`;
      }
      return true;
    };
  };

  /** Pattern validation */
  static pattern = (pattern: RegExp, message: string): FormConfigValidatorFn => {
    return (value: any, _formValues?: any) => {
      if (!value) return true; // Allow empty
      if (!pattern.test(value)) return message;
      return true;
    };
  };

  /** Min number validation */
  static minNumber = (min: number, message?: string): FormConfigValidatorFn => {
    return (value: any, _formValues?: any) => {
      if (value == null) return true; // Allow empty
      const num = Number(value);
      if (isNaN(num) || num < min) {
        return message ?? `Giá trị tối thiểu là ${min}`;
      }
      return true;
    };
  };

  /** Max number validation */
  static maxNumber = (max: number, message?: string): FormConfigValidatorFn => {
    return (value: any, _formValues?: any) => {
      if (value == null) return true; // Allow empty
      const num = Number(value);
      if (isNaN(num) || num > max) {
        return message ?? `Giá trị tối đa là ${max}`;
      }
      return true;
    };
  };

  /** Không cho khoảng trắng đầu/cuối */
  static noWhitespaceValidator = (
    message: string = "Không được có khoảng trắng đầu/cuối",
  ): FormConfigValidatorFn => {
    return (value: any, _formValues?: any) => {
      if (!value) return true;
      const trimmed = (value + "").trim();
      if (trimmed !== value) return message;
      return true;
    };
  };

  /** Chặn nhập khoảng trắng ở bất kỳ vị trí nào */
  static noAnyWhitespaceValidator = (
    message: string = "Không được chứa khoảng trắng",
  ): FormConfigValidatorFn => {
    return (value: any, _formValues?: any) => {
      if (!value) return true;
      if (/\s/.test(value)) return message;
      return true;
    };
  };

  /** Không cho nhập ký tự đặc biệt */
  static noSpecialCharsValidator = (
    message: string = "Không được nhập ký tự đặc biệt",
  ): FormConfigValidatorFn => {
    return (value: any, _formValues?: any) => {
      if (!value) return true;
      if (/[^a-zA-Z0-9\s\-_]/.test(value)) return message;
      return true;
    };
  };

  /** Phone number validation */
  static phoneNumber = (message: string = "Số điện thoại không hợp lệ"): FormConfigValidatorFn => {
    return (value: any, _formValues?: any) => {
      if (!value) return true;
      // Vietnamese phone number: 10-11 digits, starts with 0
      const phoneRegex = /^0\d{9,10}$/;
      if (!phoneRegex.test(value)) return message;
      return true;
    };
  };

  // =============================
  // ANT DESIGN FORMAT RULES (giữ nguyên cho tương thích)
  // =============================

  /** Email rule */
  static email = { type: "email" as const, message: "Email không hợp lệ" };

  /** Min value rule (Ant Design) */
  static min(min: number) {
    return { type: "number" as const, min, message: `Giá trị tối thiểu là ${min}` };
  }

  /** Max value rule (Ant Design) */
  static max(max: number) {
    return { type: "number" as const, max, message: `Giá trị tối đa là ${max}` };
  }

  // =============================
  // CUSTOM VALIDATORS (trả về Promise - Ant Design format)
  // =============================

  /** Không cho khoảng trắng đầu/cuối */
  static noWhitespace: AntdValidatorFn = (_rule, value) => {
    if (value == null || value === "") return Promise.resolve();
    const trimmed = (value + "").trim();
    if (trimmed !== value) return Promise.reject("Không được có khoảng trắng đầu/cuối");
    return Promise.resolve();
  };

  /** Chặn nhập khoảng trắng ở bất kỳ vị trí nào */
  static noAnyWhitespace: AntdValidatorFn = (_rule, value) => {
    if (value == null || value === "") return Promise.resolve();
    if (/\s/.test(value)) return Promise.reject("Không được chứa khoảng trắng");
    return Promise.resolve();
  };

  /** Kiểm tra ngày phải nhỏ hơn hoặc bằng ngày hiện tại */
  static maxToday: AntdValidatorFn = (_rule, value) => {
    if (!value) return Promise.resolve();
    const inputDate = new Date(value);
    const today = new Date();
    inputDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    if (inputDate > today) return Promise.reject("Ngày không được lớn hơn hôm nay");
    return Promise.resolve();
  };

  /** Không cho nhập ký tự đặc biệt */
  static noSpecialChars: AntdValidatorFn = (_rule, value) => {
    if (!value) return Promise.resolve();
    if (/[^a-zA-Z0-9\s\-_]/.test(value)) return Promise.reject("Không được nhập ký tự đặc biệt");
    return Promise.resolve();
  };

  // =============================
  // ARRAY/LIST VALIDATORS
  // =============================

  /** Kiểm tra trùng giá trị theo field trong mảng */
  static uniqueByField(field: string, items: any[]): string | null {
    const values = items.map((item) => item[field]).filter((v) => v != null);
    return new Set(values).size !== values.length ? `Giá trị ${field} bị trùng` : null;
  }

  /** Kiểm tra trùng nhiều field kết hợp trong mảng */
  static uniqueFieldsInArray(fields: string[], items: any[]): string | null {
    const values = items.map((item) => fields.map((f) => item[f]).join("__"));
    return new Set(values).size !== values.length ? "Giá trị bị trùng" : null;
  }

  /** Kiểm tra số lượng tối thiểu của mảng */
  static minArrayLength(min: number, items: any[]): string | null {
    return items.length < min ? `Cần ít nhất ${min} mục` : null;
  }

  /** Kiểm tra số lượng tối đa của mảng */
  static maxArrayLength(max: number, items: any[]): string | null {
    return items.length > max ? `Tối đa ${max} mục` : null;
  }

  /** Kiểm tra chỉ 1 leader duy nhất */
  static onlyOneLeaderInArray(field: string, leaderValue: any, items: any[]): string | null {
    const leaders = items.filter((item) => item[field] === leaderValue);
    return leaders.length > 1 ? "Chỉ được phép có 1 trưởng đoàn" : null;
  }

  /** 2 trường phải khớp nhau */
  static fieldsMatch(field1: string, field2: string, values: Record<string, any>): string | null {
    const v1 = values[field1];
    const v2 = values[field2];
    return v1 === v2 ? null : `${field1} và ${field2} không khớp`;
  }

  /** Ngày bắt đầu phải nhỏ hơn ngày kết thúc */
  static startDateLessThanEndDate(
    startDateKey: string,
    endDateKey: string,
    values: Record<string, any>,
  ): string | null {
    const startValue = values[startDateKey];
    const endValue = values[endDateKey];
    if (!startValue || !endValue) return null;

    const startDate = new Date(startValue);
    const endDate = new Date(endValue);
    startDate.setHours(0, 0, 0, 0);
    endDate.setHours(0, 0, 0, 0);

    return startDate > endDate ? "Ngày bắt đầu phải nhỏ hơn ngày kết thúc" : null;
  }

  /** Tạo Ant Design rule từ custom validator function */
  static createRule(validatorFn: AntdValidatorFn, message?: string) {
    return {
      validator: validatorFn,
      message,
    };
  }

  /**
   * Kiểm tra trùng lặp giữa 2 mảng
   */
  static duplicateBetweenTwoArrays(
    arrayA: any[],
    arrayB: any[],
    fields: string[],
  ): { hasDuplicate: boolean; duplicateIndexesA: number[]; duplicateIndexesB: number[] } {
    const duplicateIndexesA: number[] = [];
    const duplicateIndexesB: number[] = [];

    const serialize = (item: any) => fields.map((f) => item[f] ?? "").join("__");
    const isAllEmpty = (item: any) =>
      fields.every((f) => {
        const v = item[f];
        return v === null || v === undefined || v === "";
      });

    const valuesA = arrayA.map((g) => serialize(g));
    const valuesB = arrayB.map((g) => serialize(g));

    valuesA.forEach((valA, idxA) => {
      valuesB.forEach((valB, idxB) => {
        if (isAllEmpty(arrayA[idxA]) || isAllEmpty(arrayB[idxB])) return;
        if (valA === valB) {
          duplicateIndexesA.push(idxA);
          duplicateIndexesB.push(idxB);
        }
      });
    });

    return {
      hasDuplicate: duplicateIndexesA.length > 0,
      duplicateIndexesA,
      duplicateIndexesB,
    };
  }
}
