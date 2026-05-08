/**
 * Transform Text Utility - ReactJS
 * Chuyển đổi từ Angular TransformInputDirectiveCore + TransformInputCoreDirective
 *
 * Angular Directive → React utility function
 * Sử dụng: transformText("hello world", [ETransformName.upperCase])
 */

import { ETransformName } from "../enum-constants/enum-constant.core.ts";

/**
 * Biến đổi text theo danh sách transform
 */
export function transformText(value: string, transforms: ETransformName[]): string {
    if (!value || !transforms || transforms.length === 0) return value;

    let result = value;

    for (const transform of transforms) {
        switch (transform) {
            case ETransformName.camelCase:
                result = toCamelCase(result);
                break;
            case ETransformName.kebabCase:
                result = toKebabCase(result);
                break;
            case ETransformName.snakeCase:
                result = toSnakeCase(result);
                break;
            case ETransformName.startCase:
                result = toStartCase(result);
                break;
            case ETransformName.upperCase:
            case ETransformName.toUpper:
                result = result.toUpperCase();
                break;
            case ETransformName.lowerCase:
            case ETransformName.toLower:
                result = result.toLowerCase();
                break;
            case ETransformName.upperFirst:
                result = result.charAt(0).toUpperCase() + result.slice(1);
                break;
            case ETransformName.lowerFirst:
                result = result.charAt(0).toLowerCase() + result.slice(1);
                break;
            case ETransformName.trim:
                result = result.trim();
                break;
            case ETransformName.trimStart:
                result = result.trimStart();
                break;
            case ETransformName.trimEnd:
                result = result.trimEnd();
                break;
        }
    }

    return result;
}

// =====================================================
// Helper functions (thay thế lodash)
// =====================================================

function toCamelCase(str: string): string {
    return str
        .replace(/[^a-zA-Z0-9]+(.)/g, (_, chr) => chr.toUpperCase())
        .replace(/^[A-Z]/, (chr) => chr.toLowerCase());
}

function toKebabCase(str: string): string {
    return str
        .replace(/([a-z])([A-Z])/g, "$1-$2")
        .replace(/[\s_]+/g, "-")
        .toLowerCase();
}

function toSnakeCase(str: string): string {
    return str
        .replace(/([a-z])([A-Z])/g, "$1_$2")
        .replace(/[\s-]+/g, "_")
        .toLowerCase();
}

function toStartCase(str: string): string {
    return str
        .replace(/([a-z])([A-Z])/g, "$1 $2")
        .replace(/[_-]+/g, " ")
        .replace(/\b\w/g, (chr) => chr.toUpperCase());
}
