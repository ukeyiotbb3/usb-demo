import type { DictKeys, OptionItem } from "./type";

type DictKeyType = {
  [key in DictKeys]: OptionItem[];
};

const modules: Record<string, { [key: string]: any }> = import.meta.glob(
  "./**/*.ts",
  { eager: true }
);

function extractFileName(path: string): string {
  // const fileNameWithExtension = path.split("/").pop()!;
  // const fileName = fileNameWithExtension.split(".")[0];
  const fileName = path.match(/([^/]+)\.ts$/)?.[1] || "";
  return fileName;
}

const allExports: Record<string, any> = {};

for (const path in modules) {
  if (path !== "./type.ts") {
    try {
      const moduleExports = modules[path].default || modules[path];
      const key = extractFileName(path);
      // 字典重复提示
      if (Object.prototype.hasOwnProperty.call(allExports, key)) {
        throw new Error(`检测到重复的字典名称：, ${path}`);
      }
      Object.assign(allExports, { [key]: moduleExports });
    } catch (error) {
      console.error(error);
    }
  }
}

const localDict: DictKeyType = { ...allExports } as DictKeyType;

export default localDict;

type Key = keyof DictKeyType;

/**
 * 根据 value 返回 label
 * @param key
 * @param value
 * @returns
 */
export function getLabelByValue(key: Key, value: any) {
  const options = allExports[key];
  if (options) {
    const item = options.find((item: OptionItem) => item.value === value);
    return item ? item.label : value;
  }
  return value;
}
