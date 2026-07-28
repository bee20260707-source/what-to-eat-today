export type MealFilter = "any" | "delivery" | "cook";
export type CookingMethod = "蒸" | "煮" | "烤";

type BaseMeal = {
  id: string;
  name: string;
  subtitle: string;
  reason: string;
  tags: string[];
  time: string;
};

export type DeliveryMeal = BaseMeal & {
  mode: "delivery";
  format: string;
  orderExtra: string;
};

export type CookMeal = BaseMeal & {
  mode: "cook";
  method: CookingMethod;
  ingredients: string[];
  steps: string[];
};

export type Meal = DeliveryMeal | CookMeal;

export const ORDER_NOTE = "少油少盐，酱汁分开，不要酸甜口";

export const deliveryMeals: DeliveryMeal[] = [
  {
    id: "delivery-steamed-fish",
    mode: "delivery",
    name: "清蒸鲈鱼饭",
    subtitle: "一口鲜鱼，一口热饭",
    reason: "清蒸保留鱼肉鲜味，搭配米饭和青菜，清爽但很有满足感。",
    tags: ["清淡", "高蛋白", "鲜味"],
    time: "35 分钟",
    format: "蒸鱼套餐",
    orderExtra: "优先选现蒸鱼，配白灼或清蒸青菜，豉油另外装。",
  },
  {
    id: "delivery-white-cut-chicken",
    mode: "delivery",
    name: "白切鸡双拼饭",
    subtitle: "皮爽肉嫩，广式安心牌",
    reason: "原味鸡肉温和不腻，配一份时蔬，就是熟悉又稳妥的广东味。",
    tags: ["原味", "肉嫩", "广东味"],
    time: "30 分钟",
    format: "鸡饭套餐",
    orderExtra: "选去骨鸡肉更方便，姜葱油和酱油都请另外装。",
  },
  {
    id: "delivery-wonton-noodles",
    mode: "delivery",
    name: "鲜虾云吞面",
    subtitle: "竹升面爽，云吞鲜甜",
    reason: "分量轻巧、汤面舒服，鲜虾本味足，不需要浓重调味也好吃。",
    tags: ["鲜虾", "清汤", "轻盈"],
    time: "25 分钟",
    format: "汤面",
    orderExtra: "选择清汤少盐，汤和面分装，青菜加一份。",
  },
  {
    id: "delivery-beef-kway-teow",
    mode: "delivery",
    name: "潮汕牛肉粿条汤",
    subtitle: "清汤热乎，牛肉刚刚熟",
    reason: "粿条柔滑，牛肉和清汤提供扎实鲜味，午后不会有厚重负担。",
    tags: ["潮汕味", "清汤", "暖胃"],
    time: "30 分钟",
    format: "汤粉",
    orderExtra: "备注清汤少盐、不加蒜酥，沙茶酱另外装或不要。",
  },
  {
    id: "delivery-mushroom-chicken",
    mode: "delivery",
    name: "冬菇滑鸡蒸饭",
    subtitle: "冬菇醇香，鸡肉滑嫩",
    reason: "蒸制少油，冬菇自带香气，用很少调味也能把米饭吃得满足。",
    tags: ["蒸制", "菌香", "少油"],
    time: "35 分钟",
    format: "蒸饭",
    orderExtra: "酱汁少放并另外装，搭配一份不淋蚝油的时蔬。",
  },
  {
    id: "delivery-egg-custard",
    mode: "delivery",
    name: "肉末蒸水蛋饭",
    subtitle: "滑嫩温柔，胃口也放松",
    reason: "水蛋口感细滑，少量瘦肉补足蛋白质，是很温和的一顿午餐。",
    tags: ["滑嫩", "温和", "少负担"],
    time: "25 分钟",
    format: "家常套餐",
    orderExtra: "请用瘦肉末，酱油少放，青菜不勾芡。",
  },
  {
    id: "delivery-winter-melon-soup",
    mode: "delivery",
    name: "冬瓜瘦肉汤饭",
    subtitle: "清润汤水，简单顺口",
    reason: "冬瓜清爽、瘦肉不腻，配一碗白饭，特别适合想吃得舒服的中午。",
    tags: ["清润", "家常", "汤饭"],
    time: "30 分钟",
    format: "汤饭套餐",
    orderExtra: "汤底少盐，不加味精或浓汤宝，瘦肉选择纯瘦部位。",
  },
  {
    id: "delivery-coconut-chicken",
    mode: "delivery",
    name: "原盅椰子鸡配饭",
    subtitle: "鸡汤清甜，不走糖醋路线",
    reason: "椰香来自食材本身，鸡肉鲜嫩，整体清润又有广东汤水的舒服感。",
    tags: ["清润", "鸡汤", "原味"],
    time: "40 分钟",
    format: "汤锅套餐",
    orderExtra: "选择原味汤底，不加甜味饮料，蘸料只留少量酱油。",
  },
  {
    id: "delivery-clear-beef-rice-noodle",
    mode: "delivery",
    name: "清汤牛肉河粉",
    subtitle: "河粉柔滑，汤清肉香",
    reason: "清汤版本比炒粉轻盈，牛肉和青菜让一碗粉也有完整的一餐。",
    tags: ["清汤", "不油腻", "牛肉"],
    time: "25 分钟",
    format: "汤粉",
    orderExtra: "不要牛腩肥油，汤底少盐，不加辣油和炸蒜。",
  },
  {
    id: "delivery-chenpi-pork",
    mode: "delivery",
    name: "陈皮蒸肉饼套餐",
    subtitle: "一丝陈皮香，配饭正好",
    reason: "清蒸肉饼软嫩，陈皮带来香气而不是酸甜，搭配蔬菜很家常。",
    tags: ["蒸制", "家常", "陈皮香"],
    time: "35 分钟",
    format: "蒸菜套餐",
    orderExtra: "选择瘦肉比例高的肉饼，不加咸鱼，豉油少放。",
  },
  {
    id: "delivery-poached-shrimp",
    mode: "delivery",
    name: "白灼虾时蔬饭",
    subtitle: "虾肉弹嫩，蔬菜爽口",
    reason: "白灼突出海鲜本味，少油也不寡淡，颜色和口感都很清爽。",
    tags: ["海鲜", "白灼", "鲜甜"],
    time: "30 分钟",
    format: "轻食套餐",
    orderExtra: "蘸料另外装，时蔬不淋蚝油，米饭正常份即可。",
  },
  {
    id: "delivery-steamed-chicken-grain",
    mode: "delivery",
    name: "清蒸鸡杂粮饭",
    subtitle: "谷物香，鸡肉嫩",
    reason: "清蒸鸡提供蛋白质，杂粮饭更有咀嚼感，是一顿安稳耐饱的午饭。",
    tags: ["清蒸", "杂粮", "耐饱"],
    time: "35 分钟",
    format: "杂粮套餐",
    orderExtra: "选择鸡胸或去皮鸡腿，酱汁另外装，配原味蔬菜。",
  },
];

export const cookMeals: CookMeal[] = [
  {
    id: "cook-steamed-sea-bass",
    mode: "cook",
    method: "蒸",
    name: "清蒸鲈鱼",
    subtitle: "十几分钟，鲜味自然到位",
    reason: "鱼肉细嫩、用油极少，姜葱去腥后只需一点薄盐就很好吃。",
    tags: ["清蒸", "高蛋白", "鲜味"],
    time: "25 分钟",
    ingredients: ["鲈鱼", "姜", "葱", "菜心"],
    steps: [
      "鲈鱼处理干净，两面放姜片，蒸锅水先煮开。",
      "鱼放入蒸锅，大火蒸约 9 分钟。",
      "菜心另用沸水煮熟，与蒸鱼一起装盘。",
      "撒葱丝，只淋少量低盐酱油即可。",
    ],
  },
  {
    id: "cook-shrimp-egg",
    mode: "cook",
    method: "蒸",
    name: "虾仁蒸水蛋",
    subtitle: "像云一样嫩，鲜而不腻",
    reason: "鸡蛋和虾仁都温和易入口，配米饭与青菜就是完整的一餐。",
    tags: ["滑嫩", "鲜虾", "温和"],
    time: "20 分钟",
    ingredients: ["鸡蛋", "鲜虾仁", "温水", "小葱"],
    steps: [
      "鸡蛋加约 1.5 倍温水和一小撮盐，轻轻打匀。",
      "蛋液过筛入碗，盖上耐热盘，蒸约 8 分钟。",
      "放入虾仁，再蒸 4 分钟至刚熟。",
      "撒小葱，按口味点几滴低盐酱油。",
    ],
  },
  {
    id: "cook-mushroom-chicken",
    mode: "cook",
    method: "蒸",
    name: "冬菇蒸鸡",
    subtitle: "冬菇提香，不靠重调味",
    reason: "冬菇吸收鸡汁后香气很足，蒸制让鸡肉嫩滑又省油。",
    tags: ["菌香", "蒸制", "下饭"],
    time: "35 分钟",
    ingredients: ["去皮鸡腿", "冬菇", "姜", "小白菜"],
    steps: [
      "冬菇泡软切片，鸡腿切块后加姜和少量酱油拌匀。",
      "冬菇与鸡肉铺入浅盘，蒸锅水先煮开。",
      "大火蒸约 18 分钟，确认鸡肉完全熟透。",
      "小白菜用沸水煮熟，一起装盘。",
    ],
  },
  {
    id: "cook-pumpkin-ribs",
    mode: "cook",
    method: "蒸",
    name: "南瓜蒸排骨",
    subtitle: "南瓜粉糯，排骨软嫩",
    reason: "南瓜自然甘香，能减少酱汁用量，配上一份青菜很有家常感。",
    tags: ["家常", "南瓜", "蒸制"],
    time: "40 分钟",
    ingredients: ["瘦排骨", "南瓜", "姜", "生菜"],
    steps: [
      "排骨加姜片和少量低盐酱油静置 10 分钟。",
      "南瓜切块铺底，排骨平铺在上面。",
      "水开后蒸约 25 分钟，确认排骨熟透。",
      "生菜用沸水煮熟，配南瓜排骨一起吃。",
    ],
  },
  {
    id: "cook-loofah-pork-soup",
    mode: "cook",
    method: "煮",
    name: "丝瓜瘦肉汤",
    subtitle: "清润一碗，广东胃很熟悉",
    reason: "丝瓜清甜、瘦肉鲜嫩，汤水轻盈，天气热也容易入口。",
    tags: ["清润", "汤水", "家常"],
    time: "25 分钟",
    ingredients: ["丝瓜", "瘦肉片", "姜", "米饭"],
    steps: [
      "丝瓜去皮切块，瘦肉切薄片，姜切丝。",
      "清水加姜煮开，先放丝瓜煮约 4 分钟。",
      "放入瘦肉片，继续煮至完全变色熟透。",
      "只加少量盐，配热米饭食用。",
    ],
  },
  {
    id: "cook-winter-melon-shrimp-soup",
    mode: "cook",
    method: "煮",
    name: "冬瓜鲜虾汤",
    subtitle: "清清爽爽，也有海鲜鲜味",
    reason: "冬瓜和鲜虾搭配自然鲜甜，不需要浓汤底就很顺口。",
    tags: ["鲜虾", "清汤", "少油"],
    time: "25 分钟",
    ingredients: ["冬瓜", "鲜虾", "姜", "小葱"],
    steps: [
      "冬瓜去皮切薄片，鲜虾去虾线，姜切片。",
      "清水加姜煮开，放冬瓜煮至半透明。",
      "加入鲜虾再煮约 3 分钟，至虾身完全变红。",
      "加一小撮盐，撒上小葱即可。",
    ],
  },
  {
    id: "cook-fish-congee",
    mode: "cook",
    method: "煮",
    name: "菜心鱼片粥",
    subtitle: "粥绵鱼嫩，慢慢吃也舒服",
    reason: "软糯米粥搭配鱼片和菜心，清淡但营养不单调。",
    tags: ["软糯", "鱼片", "暖胃"],
    time: "35 分钟",
    ingredients: ["米饭", "无刺鱼片", "菜心", "姜丝"],
    steps: [
      "米饭加足量清水煮开，转小火煮至米粒软散。",
      "加入姜丝和菜心梗，再煮 3 分钟。",
      "放入鱼片和菜心叶，煮至鱼片完全熟透。",
      "加少量盐调味，静置 2 分钟再吃。",
    ],
  },
  {
    id: "cook-corn-yam-chicken-soup",
    mode: "cook",
    method: "煮",
    name: "玉米山药鸡汤",
    subtitle: "食材有甜味，调味可以更轻",
    reason: "玉米和山药让汤自然甘香，去皮鸡肉清爽耐饱。",
    tags: ["清汤", "耐饱", "自然甘香"],
    time: "45 分钟",
    ingredients: ["去皮鸡腿", "玉米", "山药", "姜"],
    steps: [
      "鸡腿切块，用沸水煮 2 分钟后捞出。",
      "锅中换清水，放鸡肉、玉米、山药和姜片。",
      "煮开后转小火，继续煮约 30 分钟。",
      "关火前加少量盐，撇去表面浮油。",
    ],
  },
  {
    id: "cook-baked-salmon",
    mode: "cook",
    method: "烤",
    name: "烤三文鱼配时蔬",
    subtitle: "外香里嫩，一盘完成",
    reason: "三文鱼本身有油脂，不需额外多放油，搭配蔬菜清爽又饱足。",
    tags: ["高蛋白", "一盘烤", "时蔬"],
    time: "25 分钟",
    ingredients: ["三文鱼", "西兰花", "小番茄", "黑胡椒"],
    steps: [
      "烤箱预热至 200℃，西兰花切小朵。",
      "三文鱼和蔬菜铺在烤盘，撒少量盐和黑胡椒。",
      "烤约 15 分钟，至鱼肉熟透、蔬菜变软。",
      "出炉后静置 2 分钟，直接装盘。",
    ],
  },
  {
    id: "cook-baked-chicken-pumpkin",
    mode: "cook",
    method: "烤",
    name: "烤鸡腿南瓜",
    subtitle: "暖香满足，不需要浓酱",
    reason: "去皮鸡腿肉嫩，南瓜提供自然甘香，用香草就能减少盐的存在感。",
    tags: ["一盘烤", "南瓜", "少盐"],
    time: "35 分钟",
    ingredients: ["去皮鸡腿", "南瓜", "迷迭香", "生菜"],
    steps: [
      "烤箱预热至 200℃，鸡腿和南瓜切成相近大小。",
      "食材铺入烤盘，撒少量盐、黑胡椒和迷迭香。",
      "烤约 25 分钟，确认鸡肉中心完全熟透。",
      "搭配洗净的生菜一起装盘。",
    ],
  },
  {
    id: "cook-baked-tofu",
    mode: "cook",
    method: "烤",
    name: "烤豆腐杂蔬",
    subtitle: "边角微香，里面仍然软嫩",
    reason: "豆腐和多种蔬菜组成轻盈的一盘，调味简单也有丰富口感。",
    tags: ["植物蛋白", "多蔬菜", "轻盈"],
    time: "30 分钟",
    ingredients: ["老豆腐", "彩椒", "西葫芦", "芝麻"],
    steps: [
      "烤箱预热至 200℃，豆腐和彩椒、西葫芦切块。",
      "所有食材铺在烤盘，刷极薄一层油并撒少量盐。",
      "烤约 20 分钟，中途翻面一次。",
      "出炉后撒少量芝麻，配米饭食用。",
    ],
  },
  {
    id: "cook-baked-sea-bass",
    mode: "cook",
    method: "烤",
    name: "香草烤鲈鱼配芦笋",
    subtitle: "香草提味，鱼肉依旧清鲜",
    reason: "用香草和姜片替代厚重酱料，烤出的鱼肉鲜嫩，芦笋也爽口。",
    tags: ["鲜味", "香草", "少调味"],
    time: "30 分钟",
    ingredients: ["鲈鱼柳", "芦笋", "姜", "香草"],
    steps: [
      "烤箱预热至 195℃，芦笋去老根。",
      "鱼柳与芦笋铺在烤盘，放姜片和香草，撒少量盐。",
      "烤约 18 分钟，确认鱼肉完全熟透。",
      "取出静置 2 分钟，配热米饭食用。",
    ],
  },
];

export function pickMeal(
  filter: MealFilter,
  previousId?: string,
  random: () => number = Math.random,
): Meal {
  const mode =
    filter === "any" ? (random() < 0.5 ? "delivery" : "cook") : filter;
  const source = mode === "delivery" ? deliveryMeals : cookMeals;
  const available = source.filter((meal) => meal.id !== previousId);
  const pool = available.length ? available : source;
  const index = Math.min(Math.floor(random() * pool.length), pool.length - 1);

  return pool[index];
}
