import { ORDER_NOTE, type DeliveryMeal } from "./menu-data";

export type DeliveryPlatform = {
  id: "meituan" | "eleme";
  name: string;
  guide: string;
};

export const DELIVERY_PLATFORMS: DeliveryPlatform[] = [
  {
    id: "meituan",
    name: "美团",
    guide: "打开美团，搜索推荐菜名。",
  },
  {
    id: "eleme",
    name: "淘宝闪购（饿了么）",
    guide: "打开淘宝闪购（饿了么），搜索推荐菜名。",
  },
];

export function getDeliverySearchUrl(platform: DeliveryPlatform, dishName: string) {
  const keyword = encodeURIComponent(dishName);
  return platform.id === "meituan"
    ? `https://waimai.meituan.com/?keyword=${keyword}`
    : `https://www.ele.me/waimai/search?keyword=${keyword}`;
}

export function isMobileUserAgent(userAgent: string) {
  return /Android|iPhone|iPad|iPod/i.test(userAgent);
}

export function getDeliveryOrderText(meal: DeliveryMeal) {
  return `${meal.name}\n推荐：${meal.format}\n下单备注：${ORDER_NOTE}`;
}
