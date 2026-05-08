import { IOption } from "../types/common.core.interface";

/** Tạo object có key và value giống nhau từ enum */
export const generateSameKeyValueFromEnum = <T extends Record<string, string | number>>(
  source: T,
): { [K in keyof T]: K } => {
  return Object.keys(source).reduce((acc, key) => {
    acc[key as keyof T] = key as any;
    return acc;
  }, {} as any);
};

/** Tạo options từ enum */
export const generateOptionsFromEnum = <T extends Record<string, string>>(
  enumObj: T,
): IOption[] => {
  return Object.keys(enumObj).map((key) => ({
    value: key,
    label: enumObj[key as keyof T],
    disabled: false,
  }));
};
