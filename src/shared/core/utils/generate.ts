import { IOption } from "../types/common.core.interface.ts";

/** Tạo object có key và value giống nhau từ enum */
export function CORE_UTIL_generateTheSameKeyValueConstFromEnum<
  T extends Record<string, string | number>,
>(source: T): { [K in keyof T]: K } {
  return Object.keys(source).reduce((acc, key) => {
    acc[key as keyof T] = key as any;
    return acc;
  }, {} as any);
}

/** Tạo object có key và value giống nhau từ object */
export function CORE_UTIL_generateTheSameKeyValueConstFromObject<T extends Record<string, any>>(
  obj: T,
) {
  return Object.keys(obj).reduce(
    (acc, key) => {
      acc[key as keyof T] = key;
      return acc;
    },
    {} as { [K in keyof T]: K },
  );
}

export function CORE_UTIL_generateOptionsFromEnum<T extends Record<string, string>>(
  enumObj: T,
): IOption[] {
  return Object.keys(enumObj).map((key) => ({
    value: key,
    label: enumObj[key as keyof T],
    disabled: false,
  }));
}

export const CORE_$$any = (value: any): any => {
  return value as any;
};
