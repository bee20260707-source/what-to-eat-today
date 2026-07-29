import { ORDER_NOTE, type DeliveryMeal } from "./menu-data";

export type DeliveryPlatform = {
  id: "meituan" | "taobao-flash";
  name: string;
  guide: string;
  officialLaunchUrl?: string;
  miniProgramId?: string;
};

// Add only platform-provided, verified launch targets here. Keeping these empty
// makes the fallback explicit instead of relying on undocumented URL schemes.
export const DELIVERY_PLATFORMS: DeliveryPlatform[] = [
  {
    id: "meituan",
    name: "美团",
    guide: "打开美团 App 或小程序，粘贴后搜索菜名。",
  },
  {
    id: "taobao-flash",
    name: "淘宝闪购（饿了么）",
    guide: "打开淘宝闪购（饿了么）App 或小程序，粘贴后搜索菜名。",
  },
];

export function getDeliveryOrderText(meal: DeliveryMeal) {
  return `${meal.name}\n推荐：${meal.format}\n下单备注：${ORDER_NOTE}`;
}
