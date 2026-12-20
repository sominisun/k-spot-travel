import { Converter } from "opencc-js/cn2t";

const convert = Converter({ from: "cn", to: "twp" });
const terms: [string, string][] = [
  ["出租車", "計程車"], ["公交車", "公車"], ["公交", "公車"],
  ["換乘", "轉乘"], ["二維碼", "QR Code"], ["軟件", "軟體"],
  ["信息", "資訊"], ["視頻", "影片"], ["默認", "預設"],
  ["點擊", "點選"], ["登錄", "登入"], ["鏈接", "連結"], ["社羣", "社群"], ["聯系", "聯絡"], ["運營", "營運"],
  ["歡迎來到三達裡", "歡迎回到三達里"], ["歡迎回到三達裡", "歡迎回到三達里"], ["街頭美食", "街頭絕味"],
  ["苦盡甘來遇見你", "苦盡柑來遇見你"], ["黑白廚師", "黑白大廚"],
];

export function traditionalText(text: string): string {
  if (/^(https?:|mailto:|tel:|\/)/.test(text)) return text;
  let value = convert(text);
  for (const [from, to] of terms) value = value.replaceAll(from, to);
  if (value === "王國") value = "屍戰朝鮮";
  return value.replaceAll("《王國》", "《屍戰朝鮮》").replace(/(?<!黑道律師)文森佐/g, "黑道律師文森佐");
}

/** Keep identifiers, coordinates, dates and links shared; localize display values. */
export function taiwanCopy<T>(value: T): T {
  if (typeof value === "string") return traditionalText(value) as T;
  if (Array.isArray(value)) return value.map(taiwanCopy) as T;
  if (value && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype) {
    return Object.fromEntries(Object.entries(value).map(([key, child]) => [key, taiwanCopy(child)])) as T;
  }
  return value;
}
