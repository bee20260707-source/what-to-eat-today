export type MealFilter = "any" | "delivery" | "cook";
export type CookingMethod = "蒸" | "煮" | "烤";
export type NutritionGoal = "daily" | "muscle" | "fat_loss";
export type MealTime = "breakfast" | "lunch" | "dinner";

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

export type NutritionMacros = {
  servingWeight: number;
  protein: number;
  carbs: number;
  fat: number;
};

export type NutritionEstimate = NutritionMacros & {
  rice?: NutritionMacros;
};

export const ORDER_NOTE = "少油少盐，酱汁分开，不要辣";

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
    reason: "清蒸肉饼软嫩，陈皮带来清香，搭配蔬菜很家常。",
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

const extraDeliveryMeals: Array<[string, string, string]> = [
  ["清蒸多宝鱼饭", "蒸鱼套餐", "豉油另装，配白灼青菜和白米饭。"],
  ["清蒸黄花鱼饭", "蒸鱼套餐", "少放豉油，不要辣椒和葱油。"],
  ["白灼鱿鱼时蔬饭", "轻食套餐", "蘸料另装，蔬菜不淋蚝油。"],
  ["白灼墨鱼仔饭", "轻食套餐", "只要姜丝，少盐，不加辣酱。"],
  ["清汤鱼片米线", "汤粉", "清汤少盐，不加酸菜、辣油和炸蒜。"],
  ["清汤鸡丝米线", "汤粉", "汤底少盐，鸡丝选去皮，配青菜。"],
  ["清汤瘦肉米粉", "汤粉", "不加辣椒油和腌菜，汤面分装。"],
  ["菌菇鸡汤面", "汤面", "原味汤底少盐，不加辣油和炸蒜。"],
  ["番薯叶瘦肉汤饭", "汤饭套餐", "汤少盐，瘦肉清煮，配白饭。"],
  ["生菜牛肉粥", "粥品", "少盐，不加油条、胡椒和辣椒。"],
  ["鱼片青菜粥", "粥品", "清淡煮制，姜丝少量，不加咸菜。"],
  ["鸡丝香菇粥", "粥品", "不要油条和辣椒，调味清淡。"],
  ["南瓜小米粥配鸡蛋", "粥品", "不要糖，鸡蛋选白煮或蒸蛋。"],
  ["蒸水蛋青菜饭", "家常套餐", "酱油少放，青菜白灼不勾芡。"],
  ["蒸肉饼菜心饭", "蒸菜套餐", "肉饼选瘦肉，不加咸鱼，豉油另装。"],
  ["蒸排骨芋头饭", "蒸菜套餐", "少量酱油，不要豆豉和辣椒。"],
  ["蒸南瓜鸡肉饭", "蒸菜套餐", "鸡肉去皮，酱汁少放，配原味时蔬。"],
  ["蒸豆腐肉末饭", "家常套餐", "肉末选瘦肉，酱油少放，不勾芡。"],
  ["蒸蛋肉饼饭", "家常套餐", "清蒸少油，配白灼生菜。"],
  ["清炖鸡汤饭", "汤饭套餐", "去皮鸡肉，汤底少盐，不放枸杞糖水。"],
  ["清炖牛腩萝卜饭", "汤饭套餐", "选瘦牛腩，汤少盐，不加辣椒酱。"],
  ["冬瓜薏米瘦肉汤饭", "汤饭套餐", "汤底清淡，瘦肉少油烹调。"],
  ["海带豆腐瘦肉汤饭", "汤饭套餐", "不要浓汤宝，少盐，配白饭。"],
  ["莲藕花生鸡汤饭", "汤饭套餐", "去皮鸡肉，少盐，不加糖。"],
  ["玉米胡萝卜鸡汤饭", "汤饭套餐", "原味清汤，少盐，配时蔬。"],
  ["白切鸡菜饭", "鸡饭套餐", "去皮去骨，姜葱油和酱油另装。"],
  ["盐焗鸡胸杂粮饭", "杂粮套餐", "不要鸡皮，调味轻，配原味蔬菜。"],
  ["手撕鸡藜麦饭", "轻食套餐", "不要辣油和花生酱，酱汁另装。"],
  ["鸡胸肉西兰花饭", "轻食套餐", "鸡胸清煮或蒸制，少盐少油。"],
  ["牛肉西兰花饭", "轻食套餐", "牛肉清炒少油，不加黑椒汁和辣椒。"],
  ["虾仁西兰花饭", "轻食套餐", "虾仁白灼或清炒少油，酱汁另装。"],
  ["三文鱼藜麦沙拉", "轻食套餐", "不加甜口沙拉酱，酱汁分开。"],
  ["鸡蛋豆腐时蔬饭", "家常套餐", "豆腐清蒸，时蔬白灼，少盐。"],
  ["菌菇豆腐杂粮饭", "杂粮套餐", "菌菇清炒少油，不加蚝油。"],
  ["清炒时蔬配蒸蛋饭", "家常套餐", "时蔬少油少盐，蒸蛋原味。"],
  ["白灼菜心牛肉饭", "轻食套餐", "牛肉汆熟，菜心不淋蚝油。"],
  ["白灼生菜鸡肉饭", "轻食套餐", "鸡肉去皮，蘸料另装。"],
  ["清蒸茄子肉末饭", "蒸菜套餐", "不加蒜蓉辣椒，肉末选瘦肉。"],
  ["清蒸娃娃菜鱼片饭", "蒸菜套餐", "少豉油，不加剁椒和蒜酥。"],
  ["清蒸带子豆腐饭", "蒸菜套餐", "豉油另装，配白灼青菜。"],
  ["原味鸡肉肠粉", "点心套餐", "不加甜酱和辣酱，酱油少放。"],
  ["鲜虾肠粉配青菜", "点心套餐", "酱油另装，不加甜酱和辣酱。"],
  ["瘦肉肠粉配蒸蛋", "点心套餐", "少酱油，不要甜酱和辣酱。"],
  ["菜心鱼丸汤粉", "汤粉", "选原味鱼丸，汤少盐，不加辣油。"],
  ["豆腐青菜汤面", "汤面", "清汤少盐，不加酸菜、辣椒和炸蒜。"],
  ["鸡蛋青菜汤面", "汤面", "清汤少盐，不加辣油和重口酱料。"],
  ["香菇青菜汤面", "汤面", "原味汤底，少盐，不加辣油。"],
  ["萝卜牛肉汤粉", "汤粉", "选瘦牛肉，汤底少盐，不加辣椒。"],
  ["海鲜豆腐汤饭", "汤饭套餐", "汤底清淡，少盐，不加胡椒和辣椒。"],
  ["丝瓜鸡蛋汤饭", "汤饭套餐", "少盐少油，配白饭即可。"],
];

deliveryMeals.push(
  ...extraDeliveryMeals.map(([name, format, orderExtra], index) => ({
    id: `delivery-light-${index + 1}`,
    mode: "delivery" as const,
    name,
    subtitle: "清爽原味，吃完不负担",
    reason: "以蒸、煮、白灼或清汤为主，备注少油少盐、不辣后更贴合你的口味。",
    tags: ["少油", "少盐", "不辣"],
    time: "30 分钟",
    format,
    orderExtra,
  })),
);

const lightMains = [
  "姜葱鲈鱼", "番茄鳕鱼", "白灼虾仁", "香菇鸡胸", "迷迭香鸡腿", "黑椒牛肉",
  "芹菜瘦肉", "菜心鱼片", "玉米虾仁", "菌菇豆腐", "番茄鸡蛋", "肉末蒸蛋",
  "陈皮鸡肉", "山药肉饼", "清炖鸡肉", "萝卜牛肉", "海带豆腐", "玉米鸡肉",
  "芦笋豆腐", "清蒸带子", "白灼鱿鱼", "莲藕排骨", "番茄肉末", "香草三文鱼",
  "菠萝鸡肉",
] as const;

const lightSides = [
  "菜心", "西兰花", "生菜", "娃娃菜", "菠菜", "油麦菜", "西葫芦", "芦笋",
  "冬瓜", "丝瓜", "南瓜", "胡萝卜", "白萝卜", "山药", "玉米", "香菇",
  "白玉菇", "花椰菜", "番薯叶", "小白菜", "番茄", "彩椒",
] as const;

deliveryMeals.push(
  ...lightMains.flatMap((main, mainIndex) =>
    lightSides.map((side, sideIndex) => ({
      id: `delivery-catalog-${mainIndex + 1}-${sideIndex + 1}`,
      mode: "delivery" as const,
      name: `${main}配${side}饭`,
      subtitle: "固定清淡搭配，安心点单",
      reason: "主菜与时蔬均采用清蒸、白灼或清汤做法，口味轻而不单调。",
      tags: ["少油", "少盐", "不辣"],
      time: "30 分钟",
      format: "清淡套餐",
      orderExtra: "少油少盐，酱汁分开，不要辣椒，配白米饭。",
    })),
  ),
);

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
      "空气炸锅预热至 180℃，西兰花切小朵。",
      "三文鱼和蔬菜放入炸篮，撒少量盐和黑胡椒。",
      "空气炸约 10 至 12 分钟，至鱼肉熟透、蔬菜变软。",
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
      "空气炸锅预热至 180℃，鸡腿和南瓜切成相近大小。",
      "食材放入炸篮，撒少量盐、黑胡椒和迷迭香。",
      "空气炸约 15 至 18 分钟，确认鸡肉中心完全熟透。",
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
      "空气炸锅预热至 180℃，豆腐和彩椒、西葫芦切块。",
      "所有食材放入炸篮，刷极薄一层油并撒少量盐。",
      "空气炸约 12 至 15 分钟，中途翻面一次。",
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
      "空气炸锅预热至 180℃，芦笋去老根。",
      "鱼柳与芦笋放入炸篮，放姜片和香草，撒少量盐。",
      "空气炸约 10 至 12 分钟，确认鱼肉完全熟透。",
      "取出静置 2 分钟，配热米饭食用。",
    ],
  },
];

const extraCookMeals: Array<[string, CookingMethod, string[]]> = [
  ["清蒸鳕鱼", "蒸", ["鳕鱼", "姜", "葱", "菜心"]],
  ["清蒸鲳鱼", "蒸", ["鲳鱼", "姜", "葱", "生菜"]],
  ["清蒸鲈鱼柳", "蒸", ["鲈鱼柳", "姜", "葱", "西兰花"]],
  ["清蒸虾仁豆腐", "蒸", ["鲜虾仁", "嫩豆腐", "鸡蛋", "小葱"]],
  ["清蒸肉末豆腐", "蒸", ["瘦肉末", "嫩豆腐", "姜", "菜心"]],
  ["清蒸鸡胸肉", "蒸", ["鸡胸肉", "姜", "香菇", "西兰花"]],
  ["清蒸去皮鸡腿", "蒸", ["去皮鸡腿", "姜", "胡萝卜", "菜心"]],
  ["清蒸牛肉片", "蒸", ["瘦牛肉", "姜", "冬菇", "生菜"]],
  ["清蒸南瓜豆腐", "蒸", ["南瓜", "嫩豆腐", "鸡蛋", "小葱"]],
  ["清蒸丝瓜肉片", "蒸", ["丝瓜", "瘦肉片", "姜", "米饭"]],
  ["清蒸娃娃菜鸡肉", "蒸", ["娃娃菜", "鸡胸肉", "姜", "香菇"]],
  ["清蒸茄子鸡蛋", "蒸", ["茄子", "鸡蛋", "小葱", "米饭"]],
  ["清蒸西兰花虾仁", "蒸", ["西兰花", "鲜虾仁", "姜", "米饭"]],
  ["清蒸山药肉饼", "蒸", ["山药", "瘦肉末", "姜", "菜心"]],
  ["清蒸玉米鸡肉", "蒸", ["玉米", "去皮鸡腿", "姜", "生菜"]],
  ["番茄豆腐蛋花汤", "煮", ["番茄", "嫩豆腐", "鸡蛋", "小葱"]],
  ["青菜鸡丝汤面", "煮", ["挂面", "鸡胸肉", "青菜", "姜"]],
  ["菌菇豆腐汤", "煮", ["白玉菇", "嫩豆腐", "青菜", "姜"]],
  ["白菜鱼片汤", "煮", ["无刺鱼片", "大白菜", "姜", "米饭"]],
  ["萝卜牛肉汤", "煮", ["白萝卜", "瘦牛肉", "姜", "小葱"]],
  ["海带豆腐汤", "煮", ["海带", "嫩豆腐", "瘦肉片", "姜"]],
  ["玉米胡萝卜鸡汤", "煮", ["去皮鸡腿", "玉米", "胡萝卜", "姜"]],
  ["莲藕瘦肉汤", "煮", ["莲藕", "瘦肉", "姜", "小葱"]],
  ["菜心牛肉粥", "煮", ["米饭", "瘦牛肉", "菜心", "姜丝"]],
  ["虾仁青菜粥", "煮", ["米饭", "鲜虾仁", "青菜", "姜丝"]],
  ["鸡丝香菇粥", "煮", ["米饭", "鸡胸肉", "香菇", "小葱"]],
  ["南瓜小米粥", "煮", ["小米", "南瓜", "鸡蛋", "青菜"]],
  ["丝瓜鸡蛋汤", "煮", ["丝瓜", "鸡蛋", "姜", "小葱"]],
  ["冬瓜豆腐汤", "煮", ["冬瓜", "嫩豆腐", "虾皮", "小葱"]],
  ["菠菜猪肝汤", "煮", ["猪肝", "菠菜", "姜", "米饭"]],
  ["烤鳕鱼配西兰花", "烤", ["鳕鱼", "西兰花", "姜", "黑胡椒"]],
  ["烤鸡胸配南瓜", "烤", ["鸡胸肉", "南瓜", "迷迭香", "生菜"]],
  ["烤虾仁配芦笋", "烤", ["鲜虾仁", "芦笋", "姜", "黑胡椒"]],
  ["烤豆腐配花椰菜", "烤", ["老豆腐", "花椰菜", "胡萝卜", "芝麻"]],
  ["烤鸡腿配胡萝卜", "烤", ["去皮鸡腿", "胡萝卜", "迷迭香", "生菜"]],
  ["烤鲈鱼配西葫芦", "烤", ["鲈鱼柳", "西葫芦", "姜", "香草"]],
  ["烤南瓜鸡蛋盅", "烤", ["南瓜", "鸡蛋", "西兰花", "黑胡椒"]],
  ["烤口蘑鸡肉", "烤", ["鸡胸肉", "口蘑", "芦笋", "香草"]],
  ["烤茄子豆腐", "烤", ["茄子", "老豆腐", "彩椒", "芝麻"]],
  ["烤三文鱼配菜花", "烤", ["三文鱼", "菜花", "柠檬皮", "黑胡椒"]],
  ["烤牛肉配芦笋", "烤", ["瘦牛肉", "芦笋", "口蘑", "黑胡椒"]],
  ["烤鸡肉彩椒", "烤", ["鸡胸肉", "彩椒", "西葫芦", "香草"]],
  ["烤蘑菇豆腐", "烤", ["老豆腐", "口蘑", "西兰花", "芝麻"]],
  ["烤玉米鸡腿", "烤", ["去皮鸡腿", "玉米", "胡萝卜", "迷迭香"]],
  ["烤虾仁南瓜", "烤", ["鲜虾仁", "南瓜", "西兰花", "黑胡椒"]],
  ["烤鱼柳配娃娃菜", "烤", ["无刺鱼柳", "娃娃菜", "姜", "香草"]],
  ["烤山药鸡肉", "烤", ["山药", "鸡胸肉", "胡萝卜", "迷迭香"]],
  ["烤豆腐西葫芦", "烤", ["老豆腐", "西葫芦", "小番茄", "芝麻"]],
  ["烤花椰菜鸡蛋", "烤", ["花椰菜", "鸡蛋", "南瓜", "黑胡椒"]],
  ["烤鲳鱼配青菜", "烤", ["鲳鱼", "菜心", "姜", "香草"]],
];

cookMeals.push(
  ...extraCookMeals.map(([name, method, ingredients], index) => ({
    id: `cook-light-${index + 1}`,
    mode: "cook" as const,
    method,
    name,
    subtitle: "原味轻调味，简单也好吃",
    reason: "用蒸、煮或烤减少用油，以食材本味和姜葱、香草提香，符合少油少盐、不辣的口味。",
    tags: [method, "少油", "不辣"],
    time: method === "煮" ? "30 分钟" : "25 分钟",
    ingredients,
    steps: [
      `将${ingredients.slice(0, 3).join("、")}处理成适合烹调的大小。`,
      method === "蒸"
        ? "蒸锅水烧开后入锅蒸至食材完全熟透。"
        : method === "煮"
          ? "清水煮开后依次放入食材，煮至完全熟透。"
          : "空气炸锅预热至 180℃，食材放入炸篮。",
      method === "烤" ? "空气炸约 12 至 15 分钟，至食材完全熟透。" : "出锅前只加少量盐，避免重口调味。",
      "搭配米饭或原味青菜食用。",
    ],
  })),
);

cookMeals.push(
  ...lightMains.flatMap((main, mainIndex) =>
    lightSides.map((side, sideIndex) => {
      const method: CookingMethod = ["蒸", "煮", "烤"][(mainIndex + sideIndex) % 3] as CookingMethod;
      const ingredients = [main, side, "姜", "米饭"];

      return {
        id: `cook-catalog-${mainIndex + 1}-${sideIndex + 1}`,
        mode: "cook" as const,
        method,
        name: `${method}${main}配${side}`,
        subtitle: "固定清淡搭配，简单开饭",
        reason: "用蒸、煮或烤控制用油，以食材本味、姜片和香草提香，不做辣口。",
        tags: [method, "少油", "不辣"],
        time: method === "煮" ? "30 分钟" : "25 分钟",
        ingredients,
        steps: [
          `将${main}和${side}洗净处理好，姜切片。`,
          method === "蒸"
            ? "蒸锅水烧开后入锅，蒸至食材完全熟透。"
            : method === "煮"
              ? "清水煮开后先放耐煮食材，再放主菜煮熟。"
              : "空气炸锅预热至 180℃，食材放入炸篮。",
          method === "烤" ? "空气炸约 12 至 15 分钟，至食材完全熟透。" : "出锅前只加少量盐调味。",
          "配热米饭食用。",
        ],
      };
    }),
  ),
);

const breakfastDeliveryMeals: Array<[string, string, string]> = [
  ["白粥配水煮蛋", "粥品", "白粥少盐，水煮蛋一个，不要油条。"],
  ["小米南瓜粥", "粥品", "不加糖，搭配一个白煮蛋。"],
  ["皮蛋瘦肉粥", "粥品", "少盐少油，不加油条和胡椒。"],
  ["鲜肉小馄饨", "汤点", "清汤少盐，不加辣油和紫菜。"],
  ["鸡蛋青菜汤面", "汤面", "清汤少盐，不加辣油和炸蒜。"],
  ["原味豆浆配鸡蛋", "早餐套餐", "豆浆无糖，鸡蛋白煮。"],
  ["菜肉小包配豆浆", "早餐套餐", "包子少酱，豆浆无糖。"],
  ["鲜虾肠粉", "点心", "酱油另装，不要甜酱和辣酱。"],
  ["瘦肉肠粉", "点心", "少酱油，不加甜酱和辣酱。"],
  ["玉米配无糖豆浆", "早餐套餐", "玉米原味，豆浆无糖。"],
  ["山药小米粥", "粥品", "不加糖，口味清淡。"],
  ["鸡丝生菜粥", "粥品", "少盐，不加油条和胡椒。"],
];

deliveryMeals.push(
  ...breakfastDeliveryMeals.map(([name, format, orderExtra], index) => ({
    id: `breakfast-delivery-${index + 1}`,
    mode: "delivery" as const,
    name,
    subtitle: "中国式快捷早餐，清淡好入口",
    reason: "以粥、汤面、点心和无糖豆浆为主，适合早晨快速吃上一口热乎的。",
    tags: ["早餐", "快捷", "不辣"],
    time: "10 分钟",
    format,
    orderExtra,
  })),
);

const breakfastCookMeals: Array<[string, CookingMethod, string[]]> = [
  ["鸡蛋小米粥", "煮", ["小米", "鸡蛋", "清水", "小葱"]],
  ["南瓜燕麦粥", "煮", ["燕麦", "南瓜", "牛奶", "清水"]],
  ["玉米鸡蛋", "煮", ["玉米", "鸡蛋", "清水", "小番茄"]],
  ["水煮蛋配无糖豆浆", "煮", ["鸡蛋", "无糖豆浆", "全麦面包", "生菜"]],
  ["青菜鸡蛋面", "煮", ["挂面", "鸡蛋", "青菜", "小葱"]],
  ["番茄鸡蛋面", "煮", ["挂面", "鸡蛋", "番茄", "小葱"]],
  ["山药小米粥", "煮", ["小米", "山药", "鸡蛋", "清水"]],
  ["蒸水蛋配玉米", "蒸", ["鸡蛋", "玉米", "温水", "小葱"]],
  ["蒸红薯配鸡蛋", "蒸", ["红薯", "鸡蛋", "无糖豆浆", "生菜"]],
  ["蒸南瓜配鸡蛋", "蒸", ["南瓜", "鸡蛋", "牛奶", "小番茄"]],
  ["豆腐青菜汤", "煮", ["嫩豆腐", "青菜", "鸡蛋", "小葱"]],
  ["燕麦鸡蛋羹", "蒸", ["燕麦", "鸡蛋", "牛奶", "小葱"]],
];

cookMeals.push(
  ...breakfastCookMeals.map(([name, method, ingredients], index) => ({
    id: `breakfast-cook-${index + 1}`,
    mode: "cook" as const,
    method,
    name,
    subtitle: "十分钟左右，早上不手忙脚乱",
    reason: "食材常见、步骤少，适合中国式家庭早餐的节奏。",
    tags: ["早餐", "快捷", "不辣"],
    time: "10 分钟",
    ingredients,
    steps: [
      `将${ingredients.slice(0, 2).join("和")}准备好。`,
      method === "蒸" ? "蒸锅水烧开后入锅蒸熟。" : "锅中加水煮开后放入食材。",
      "少量盐调味或直接原味食用。",
    ],
  })),
);

export function pickMeal(
  filter: MealFilter,
  previousId?: string,
  random: () => number = Math.random,
  goal: NutritionGoal = "daily",
  mealTime: MealTime = "lunch",
): Meal {
  const mode =
    filter === "any" ? (random() < 0.5 ? "delivery" : "cook") : filter;
  const source = mode === "delivery" ? deliveryMeals : cookMeals;
  const mealTimePool = source.filter((meal) => matchesMealTime(meal, mealTime));
  const timeCandidates = mealTimePool.length ? mealTimePool : source;
  const goalPool = timeCandidates.filter((meal) => matchesGoal(meal, goal));
  const candidates = goalPool.length ? goalPool : timeCandidates;
  const available = candidates.filter((meal) => meal.id !== previousId);
  const pool = available.length ? available : candidates;
  const index = Math.min(Math.floor(random() * pool.length), pool.length - 1);

  return pool[index];
}

function matchesMealTime(meal: Meal, mealTime: MealTime): boolean {
  if (mealTime !== "breakfast") return true;

  return meal.id.startsWith("breakfast-");
}

function matchesGoal(meal: Meal, goal: NutritionGoal): boolean {
  if (goal === "daily") return true;

  const text = `${meal.name} ${meal.tags.join(" ")}`;
  const highProtein = /鱼|鸡|牛|虾|瘦肉|豆腐|鸡蛋|肉末|带子|鱿鱼/.test(text);

  if (goal === "muscle") return highProtein;

  return highProtein && !/排骨|牛腩|三文鱼|鸡腿|椰子|花生/.test(text);
}

export function getNutritionEstimate(meal: Meal): NutritionEstimate {
  const text = `${meal.name} ${meal.mode === "cook" ? meal.ingredients.join(" ") : meal.format}`;
  const protein = /鱼|鸡|牛|虾|瘦肉|豆腐|鸡蛋|肉末|带子|鱿鱼/.test(text) ? 35 : 25;
  let estimate: NutritionMacros;

  if (/粥/.test(text)) estimate = { servingWeight: 500, protein: protein - 5, carbs: 62, fat: 8 };
  else if (/粉|面|肠粉/.test(text)) estimate = { servingWeight: 480, protein, carbs: 68, fat: 10 };
  else if (/三文鱼|排骨|鸡腿/.test(text)) estimate = { servingWeight: 450, protein, carbs: 55, fat: 18 };
  else if (/汤/.test(text)) estimate = { servingWeight: 520, protein, carbs: 52, fat: 9 };
  else estimate = { servingWeight: 450, protein, carbs: 58, fat: 11 };

  const includesWhiteRice = meal.mode === "cook"
    ? meal.ingredients.includes("米饭")
    : /饭/.test(meal.name) && !/杂粮|藜麦/.test(meal.name);

  if (!includesWhiteRice) return estimate;

  const rice = { servingWeight: 150, protein: 4, carbs: 39, fat: 0.5 };
  return {
    servingWeight: estimate.servingWeight - rice.servingWeight,
    protein: estimate.protein - rice.protein,
    carbs: estimate.carbs - rice.carbs,
    fat: estimate.fat - rice.fat,
    rice,
  };
}

const ingredientWeights: Array<[RegExp, number]> = [
  [/米饭|藜麦|挂面|小米/, 150],
  [/鱼|鸡|牛|虾|瘦肉|猪肝|排骨|带子|鱿鱼/, 150],
  [/豆腐/, 180],
  [/鸡蛋/, 100],
  [/南瓜|山药|玉米/, 120],
  [/姜|葱|香草|黑胡椒|芝麻/, 10],
];

export function getIngredientPortions(meal: CookMeal): string[] {
  return meal.ingredients.map((ingredient) => {
    const weight = ingredientWeights.find(([pattern]) => pattern.test(ingredient))?.[1] ?? 200;
    return `${ingredient} ${weight}g`;
  });
}
