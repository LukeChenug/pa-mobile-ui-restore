// Object.hasOwn polyfill for 鸿蒙系统兼容性
if (!Object.hasOwn) {
  Object.hasOwn = function (obj: any, prop: string | number | symbol): boolean {
    return Object.prototype.hasOwnProperty.call(obj, prop);
  };
}

// Array.prototype.at polyfill
if (!Array.prototype.at) {
  Array.prototype.at = function (index: number) {
    const len = this.length;
    const relativeIndex = index >= 0 ? index : len + index;
    return relativeIndex >= 0 && relativeIndex < len ? this[relativeIndex] : undefined;
  };
}

// String.prototype.replaceAll polyfill
if (!String.prototype.replaceAll) {
  String.prototype.replaceAll = function (
    searchValue: string | RegExp,
    replaceValue: string | ((substring: string, ...args: any[]) => string),
  ): string {
    if (searchValue instanceof RegExp) {
      if (!searchValue.global) {
        throw new TypeError('String.prototype.replaceAll called with a non-global RegExp argument');
      }
      return this.replace(searchValue, replaceValue as any);
    }
    return this.split(searchValue).join(replaceValue as string);
  };
}

export default {};
