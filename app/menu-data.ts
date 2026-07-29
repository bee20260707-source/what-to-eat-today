export type MealFilter = "any" | "delivery" | "cook";
export type CookingMethod = "蒸" | "煮" | "炒" | "烤";
export type NutritionGoal = "daily" | "muscle" | "fat_loss";
export type MealTime = "breakfast" | "lunch" | "dinner";
export type Flavor = "不限" | "清淡" | "家常" | "酸甜" | "香辣" | "麻辣";
export type ProvinceCuisine = "不限" | "广东" | "四川" | "湖南" | "浙江" | "江苏" | "山东" | "福建" | "安徽";
export type AvoidedIngredient =
  | "鸡肉"
  | "牛肉"
  | "猪肉"
  | "海鲜"
  | "虾"
  | "鱼类"
  | "贝类"
  | "鸡蛋"
  | "豆制品"
  | "花生"
  | "坚果"
  | "牛奶"
  | "麸质"
  | "芝麻"
  | "羊肉"
  | "鸭肉"
  | "内脏"
  | "香菜"
  | "葱"
  | "蒜"
  | "辣椒"
  | "菌菇"
  | "茄子";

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
      "空气炸约 15 至 18 分钟，切开最厚处确认没有粉红肉色或血水。",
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
    ingredients: ["老豆腐", "胡萝卜", "西葫芦", "芝麻"],
    steps: [
      "空气炸锅预热至 180℃，豆腐、胡萝卜和西葫芦切块。",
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
  ["烤茄子豆腐", "烤", ["茄子", "老豆腐", "胡萝卜", "芝麻"]],
  ["烤三文鱼配菜花", "烤", ["三文鱼", "菜花", "柠檬皮", "黑胡椒"]],
  ["烤牛肉配芦笋", "烤", ["瘦牛肉", "芦笋", "口蘑", "黑胡椒"]],
  ["烤鸡肉胡萝卜", "烤", ["鸡胸肉", "胡萝卜", "西葫芦", "香草"]],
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
    steps: getDetailedCookingSteps(ingredients[0], ingredients[1], method, ingredients[2]),
  })),
);

const everydayCookMeals: Array<[string, CookingMethod, string[]]> = [
  ["清蒸鲈鱼豆腐", "蒸", ["鲈鱼柳", "嫩豆腐", "姜", "菜心"]],
  ["香菇蒸鸡肉", "蒸", ["鸡胸肉", "香菇", "姜", "西兰花"]],
  ["冬瓜蒸肉饼", "蒸", ["瘦肉末", "冬瓜", "姜", "小葱"]],
  ["蒸茄子肉末", "蒸", ["茄子", "瘦肉末", "姜", "米饭"]],
  ["蒸豆腐牛肉片", "蒸", ["嫩豆腐", "瘦牛肉", "姜", "菜心"]],
  ["蒸南瓜鸡肉", "蒸", ["南瓜", "去皮鸡腿", "姜", "生菜"]],
  ["蒸丝瓜虾仁", "蒸", ["丝瓜", "鲜虾仁", "姜", "米饭"]],
  ["蒸娃娃菜鱼片", "蒸", ["娃娃菜", "无刺鱼片", "姜", "小葱"]],
  ["蒸玉米肉饼", "蒸", ["瘦肉末", "玉米", "姜", "菜心"]],
  ["蒸山药鸡肉", "蒸", ["山药", "鸡胸肉", "姜", "西兰花"]],
  ["番茄牛肉汤", "煮", ["番茄", "瘦牛肉", "姜", "米饭"]],
  ["冬瓜鸡肉汤", "煮", ["冬瓜", "去皮鸡腿", "姜", "小葱"]],
  ["丝瓜鱼片汤", "煮", ["丝瓜", "无刺鱼片", "姜", "米饭"]],
  ["白菜肉丸汤", "煮", ["大白菜", "鸡肉丸", "姜", "米饭"]],
  ["萝卜鸡肉汤", "煮", ["白萝卜", "鸡胸肉", "姜", "小葱"]],
  ["菌菇牛肉汤", "煮", ["白玉菇", "瘦牛肉", "姜", "米饭"]],
  ["青菜豆腐肉片汤", "煮", ["青菜", "瘦肉片", "嫩豆腐", "姜"]],
  ["玉米鱼片粥", "煮", ["米饭", "无刺鱼片", "玉米", "姜丝"]],
  ["小白菜虾仁面", "煮", ["挂面", "鲜虾仁", "小白菜", "姜"]],
  ["番茄鸡蛋面", "煮", ["挂面", "鸡蛋", "番茄", "小葱"]],
  ["烤鸡胸西兰花", "烤", ["鸡胸肉", "西兰花", "迷迭香", "小番茄"]],
  ["烤鳕鱼南瓜", "烤", ["鳕鱼", "南瓜", "姜", "黑胡椒"]],
  ["烤牛肉彩椒", "烤", ["瘦牛肉", "彩椒", "口蘑", "黑胡椒"]],
  ["烤虾仁西葫芦", "烤", ["鲜虾仁", "西葫芦", "姜", "黑胡椒"]],
  ["烤豆腐玉米", "烤", ["老豆腐", "玉米", "胡萝卜", "芝麻"]],
  ["烤鲈鱼番茄", "烤", ["鲈鱼柳", "小番茄", "姜", "香草"]],
  ["烤鸡腿花椰菜", "烤", ["去皮鸡腿", "花椰菜", "迷迭香", "胡萝卜"]],
  ["烤三文鱼芦笋", "烤", ["三文鱼", "芦笋", "柠檬皮", "黑胡椒"]],
  ["烤茄子鸡蛋", "烤", ["茄子", "鸡蛋", "小番茄", "黑胡椒"]],
  ["烤山药豆腐", "烤", ["老豆腐", "山药", "西兰花", "芝麻"]],
];

cookMeals.push(
  ...everydayCookMeals.map(([name, method, ingredients], index) => ({
    id: `cook-everyday-${index + 1}`,
    mode: "cook" as const,
    method,
    name,
    subtitle: "家常食材，今天就能做",
    reason: "食材和搭配固定清楚，按蒸、煮或空气炸锅做法完成一餐。",
    tags: [method, "家常", "不辣"],
    time: method === "煮" ? "30 分钟" : "25 分钟",
    ingredients,
    steps: getDetailedCookingSteps(ingredients[0], ingredients[1], method, ingredients[2]),
  })),
);

function getVisualDoneness(main: string, side: string): string {
  const ingredients = `${main} ${side}`;
  if (/鸡(?!蛋)/.test(ingredients)) return "鸡肉最厚处不见粉红肉色或血水，肉汁澄清";
  if (/肉末|肉饼|肉丸|猪肝/.test(ingredients)) return "切开后内部颜色均匀、没有生肉质感或粉红汁水";
  if (/鸡蛋/.test(ingredients)) return "蛋液完全凝固，没有流动的蛋液";
  if (/鱼|虾|带子|鱿鱼/.test(ingredients)) return "鱼肉不透明、能轻易拨散；虾肉卷曲且颜色均匀";
  if (/牛|瘦肉|排骨/.test(ingredients)) return "切开最厚处没有冰冷或生肉质感，肉汁清澈";
  return "切开较厚处，确认内部没有生硬或冰冷的部分";
}

function getDetailedCookingSteps(main: string, side: string, method: CookingMethod, seasoning = "姜"): string[] {
  const doneness = getVisualDoneness(main, side);
  const prep = `将${main}切成厚薄均匀的小块或薄片，${side}切成一口大小；生食材和即食食材分开用砧板、刀具处理。`;
  const finish = `关火后静置 1 分钟再装盘，先尝味；只补少量盐或酱油，搭配热米饭食用。`;

  if (method === "蒸") {
    return [
      prep,
      `蒸锅加足水，大火烧到持续冒汽后，将食材平铺在耐热盘中，放入${seasoning}并盖好锅盖。`,
      `保持中大火；薄片或小块先蒸 8 分钟，较厚的食材每增加 1 厘米厚度再加 3 至 5 分钟。`,
      `切开最厚处观察：${doneness}；未达到就每次续蒸 2 分钟后复查。`,
      finish,
    ];
  }

  if (method === "煮") {
    return [
      prep,
      `锅中加水没过食材，大火烧开后先下${side}等耐煮食材 2 至 3 分钟，再下${main}和${seasoning}。`,
      "水再次沸腾后转中小火，保持微沸即可；不要一直猛滚，以免食材变老或汤汁浑浊。",
      `从下主菜开始 6 分钟后切开较厚处观察：${doneness}；未达到则每次再煮 2 分钟。`,
      finish,
    ];
  }

  if (method === "炒") {
    return [
      prep,
      `锅烧热后放少量油，先下${main}快速翻炒至表面变色，再放${side}和${seasoning}。`,
      "保持大火快速翻炒 3 至 5 分钟；食材较厚时加少量热水，盖盖焖 2 分钟。",
      `切开最厚处观察：${doneness}；未达到就每次续炒 2 分钟后复查。`,
      finish,
    ];
  }

  return [
    prep,
    `空气炸锅 180℃预热 3 分钟；食材单层铺入炸篮，表面可刷或喷极少量油，并放入${seasoning}提香。`,
    "先空气炸 8 分钟，拉出炸篮翻面或翻拌；再炸 4 至 6 分钟。较厚食材不要叠放，必要时分批烹调。",
    `切开最厚处观察：${doneness}；未达到则每次续炸 2 至 3 分钟后复查。`,
    finish,
  ];
}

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
  ["红薯小米粥", "煮", ["小米", "红薯", "清水", "小葱"]],
  ["南瓜小米粥", "煮", ["小米", "南瓜", "清水", "小葱"]],
  ["山药燕麦粥", "煮", ["燕麦", "山药", "清水", "小葱"]],
  ["玉米无糖豆浆", "煮", ["玉米", "无糖豆浆", "全麦面包", "生菜"]],
  ["蒸红薯配豆浆", "蒸", ["红薯", "无糖豆浆", "小番茄", "生菜"]],
  ["蒸紫薯配豆浆", "蒸", ["紫薯", "无糖豆浆", "小番茄", "生菜"]],
  ["青菜豆腐汤面", "煮", ["挂面", "嫩豆腐", "青菜", "小葱"]],
  ["白粥配青菜", "煮", ["大米", "青菜", "香菇", "小葱"]],
  ["燕麦豆浆粥", "煮", ["燕麦", "无糖豆浆", "南瓜", "清水"]],
  ["玉米山药粥", "煮", ["玉米", "山药", "小米", "清水"]],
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

const commonDeliveryMeals: Array<[string, string, string, string]> = [
  ["螺蛳粉", "粉面", "经典街头味，偶尔换换口味", "不要辣油和酸笋，腐竹、花生另装，汤底少盐。"],
  ["烧烤拼盘配饭", "烧烤套餐", "肉菜都有，适合想吃点香口的日子", "选鸡肉、鱼豆腐和蔬菜，少刷油，不要辣椒和甜辣酱。"],
  ["干炒牛河", "炒粉", "镬气十足的经典广式选择", "少油少盐，不加辣椒，牛肉选瘦些，配一份青菜。"],
  ["鸡肉炒河粉", "炒粉", "河粉软滑，鸡肉和时蔬更耐饱", "少油少盐，不加辣椒，酱油少放。"],
  ["虾仁炒米粉", "炒粉", "鲜虾和米粉搭配，口感更轻", "少油少盐，不加辣椒，虾仁和蔬菜多一些。"],
  ["瘦肉炒米粉", "炒粉", "家常炒粉，配菜多一些更平衡", "少油少盐，不加辣椒，少放酱油。"],
  ["鸡丝炒面", "炒面", "面条有香气，也能搭配不少蔬菜", "少油少盐，不加辣椒，鸡丝和青菜加量。"],
  ["牛肉炒面", "炒面", "牛肉与面条组合，适合想吃得扎实", "少油少盐，不加辣椒，酱汁少放。"],
  ["时蔬炒饭", "炒饭", "简单熟悉，蔬菜让口感不单调", "少油少盐，不加辣椒，少放火腿和腊味。"],
  ["鸡肉蛋炒饭", "炒饭", "蛋香和鸡肉让炒饭更有满足感", "少油少盐，不加辣椒，鸡肉选去皮部位。"],
  ["虾仁蛋炒饭", "炒饭", "鲜虾蛋炒饭，偶尔吃也很合适", "少油少盐，不加辣椒，蔬菜加一份。"],
  ["烤鸡翅配时蔬", "烧烤套餐", "烤香明显，但可以少酱更清爽", "少刷油，不要辣椒和蜜汁，酱料另外装。"],
  ["烤鱼柳配蔬菜", "烧烤套餐", "鱼肉鲜嫩，配菜一起烤更轻盈", "不要辣椒和重口酱，少刷油，酱料分开。"],
  ["烤茄子豆腐拼盘", "烧烤套餐", "植物蛋白和蔬菜的烧烤组合", "不要蒜蓉辣椒，少刷油，酱料另装。"],
  ["韩式拌饭", "拌饭", "米饭、肉蛋和蔬菜一碗配齐", "不加辣酱，少放芝麻油，酱料分开。"],
  ["日式照烧鸡饭", "盖饭", "甜咸风味的常见盖饭选择", "照烧汁减半或另装，鸡肉去皮，配青菜。"],
];

deliveryMeals.push(
  ...commonDeliveryMeals.map(([name, format, subtitle, orderExtra], index) => ({
    id: `delivery-common-${index + 1}`,
    mode: "delivery" as const,
    name,
    subtitle,
    reason: "常见外卖也可以通过下单备注调整为更适合自己的口味。",
    tags: ["常见外卖", "可备注", "不辣"],
    time: "35 分钟",
    format,
    orderExtra,
  })),
);

const shenzhenDeliveryMeals: Array<[string, string, string, string]> = [
  ["深圳烧鸭饭", "烧腊饭", "深圳常见的广式工作餐", "烧鸭去皮或少皮，卤汁另装，配双份青菜。"],
  ["烧腊双拼饭", "烧腊饭", "烧味配饭，午餐选择很常见", "选瘦叉烧或白切鸡，少酱汁，不要辣椒，配青菜。"],
  ["潮汕牛肉丸汤粉", "潮汕汤粉", "牛肉丸弹牙，清汤更适合外卖", "清汤少盐，不加辣油和沙茶，牛肉丸原味。"],
  ["潮汕牛肉粿条汤", "潮汕汤粉", "深圳常见的潮汕口味热汤粉", "清汤少盐，不加辣油，沙茶酱另外装。"],
  ["潮汕卤鹅饭", "潮汕饭", "潮汕风味在深圳很常见", "卤鹅选瘦些的部位，卤汁少放，配白灼青菜。"],
  ["椰子鸡单人套餐", "汤锅套餐", "清润鸡汤是深圳常见选择", "原味汤底，鸡肉去皮，蘸料少量且不要辣椒。"],
  ["鲜虾砂锅粥", "砂锅粥", "热乎的潮汕砂锅粥适合晚餐", "少盐，不加胡椒和辣椒，虾皮或油条不要。"],
  ["鱼片砂锅粥", "砂锅粥", "鱼片与米粥搭配，口感温和", "少盐，不加胡椒和辣椒，姜丝少量即可。"],
  ["广式虾饺烧卖拼盘", "早茶点心", "早茶点心也是深圳外卖常见品类", "酱油和辣椒酱另装，蒸点趁热食用。"],
  ["广式蒸排骨饭", "粤式蒸饭", "广式蒸菜配饭，适合工作日", "少油少盐，不加豆豉辣椒，配原味青菜。"],
  ["清汤潮汕牛肉火锅单人餐", "火锅套餐", "清汤突出牛肉本味，适合一人份", "清汤底少盐，不要辣椒，沙茶酱另外装。"],
  ["姜葱炒花蟹配饭", "海鲜套餐", "姜葱海鲜是深圳常见本地风味", "少油少盐，不加辣椒，姜葱酱汁少放。"],
];

deliveryMeals.push(
  ...shenzhenDeliveryMeals.map(([name, format, subtitle, orderExtra], index) => ({
    id: `delivery-shenzhen-${index + 1}`,
    mode: "delivery" as const,
    name,
    subtitle,
    reason: "参考深圳公开外卖榜单与本地常见餐饮品类补充，具体门店热度会随位置和时间变化。",
    tags: ["深圳外卖", "本地常见", "可备注"],
    time: "35 分钟",
    format,
    orderExtra,
  })),
);

const flavoredDeliveryMeals: Array<[string, Flavor, string, string]> = [
  ["白切鸡菜饭", "清淡", "鸡饭套餐", "去皮去骨，姜葱油和酱油另装，配青菜。"],
  ["清汤鱼片米线", "清淡", "汤粉", "清汤少盐，不加辣油和炸蒜。"],
  ["冬菇滑鸡饭", "家常", "盖饭", "酱汁适量，配一份青菜。"],
  ["番茄牛肉饭", "家常", "盖饭", "少油，番茄汁不要额外加糖。"],
  ["菠萝咕咾肉饭", "酸甜", "盖饭", "酱汁另装，少糖少油，配青菜。"],
  ["番茄鱼片饭", "酸甜", "盖饭", "番茄汤汁适量，不加辣椒。"],
  ["酸汤肥牛饭", "酸甜", "盖饭", "少油，辣椒减半，汤汁少放。"],
  ["糖醋里脊饭", "酸甜", "盖饭", "糖醋汁另装，少糖，配双份青菜。"],
  ["香辣鸡丁饭", "香辣", "盖饭", "微辣，少油，辣椒和花椒减半。"],
  ["剁椒鱼头饭", "香辣", "蒸菜套餐", "微辣，剁椒减半，配白灼青菜。"],
  ["香辣烤鸡翅饭", "香辣", "烧烤套餐", "少刷油，微辣，酱料另外装。"],
  ["干锅花菜牛肉饭", "香辣", "干锅套餐", "微辣少油，不加额外辣椒。"],
  ["麻辣牛肉冒菜", "麻辣", "冒菜", "微麻微辣，少油，多选蔬菜和豆腐。"],
  ["麻辣烤鱼饭", "麻辣", "烤鱼套餐", "微麻微辣，少油，配青菜。"],
  ["麻婆豆腐饭", "麻辣", "盖饭", "微麻微辣，少油，花椒减半。"],
  ["重庆小面", "麻辣", "汤面", "微麻微辣，少油，不加花生碎。"],
];

deliveryMeals.push(
  ...flavoredDeliveryMeals.map(([name, flavor, format, orderExtra], index) => ({
    id: `delivery-flavor-${index + 1}`,
    mode: "delivery" as const,
    name,
    subtitle: `${flavor}口味，换个胃口吃饭`,
    reason: "按选择的口味推荐常见菜品；可按下单备注调整辣度、油量和酱汁。",
    tags: [flavor, "常见外卖", "可备注"],
    time: "35 分钟",
    format,
    orderExtra,
  })),
);

const flavoredCookMeals: Array<[string, Flavor, CookingMethod, string[]]> = [
  ["清蒸鳕鱼配菜心", "清淡", "蒸", ["鳕鱼", "菜心", "姜", "葱"]],
  ["冬瓜虾仁汤", "清淡", "煮", ["冬瓜", "鲜虾仁", "姜", "小葱"]],
  ["香菇鸡肉焖饭", "家常", "煮", ["鸡胸肉", "香菇", "米饭", "姜"]],
  ["番茄牛肉汤", "家常", "煮", ["番茄", "瘦牛肉", "姜", "米饭"]],
  ["菠萝烤鸡肉", "酸甜", "烤", ["鸡胸肉", "菠萝", "彩椒", "黑胡椒"]],
  ["番茄鱼片汤", "酸甜", "煮", ["番茄", "无刺鱼片", "姜", "小葱"]],
  ["香辣烤鸡翅", "香辣", "烤", ["鸡翅", "西兰花", "辣椒粉", "孜然"]],
  ["剁椒蒸鱼片", "香辣", "蒸", ["无刺鱼片", "娃娃菜", "剁椒", "姜"]],
  ["麻辣水煮牛肉", "麻辣", "煮", ["瘦牛肉", "大白菜", "花椒", "辣椒"]],
  ["麻辣烤豆腐", "麻辣", "烤", ["老豆腐", "花椰菜", "花椒粉", "辣椒粉"]],
];

const expandedFlavoredDeliveryMeals: Array<[string, Flavor, string, string]> = [
  ["茄汁鸡排饭", "酸甜", "盖饭", "番茄汁适量，少糖少油，配青菜。"],
  ["糖醋鱼片饭", "酸甜", "盖饭", "糖醋汁另装，少糖，配双份蔬菜。"],
  ["柠檬鸡腿饭", "酸甜", "盖饭", "柠檬汁另装，少糖少油，不加辣椒。"],
  ["泰式酸甜虾仁饭", "酸甜", "盖饭", "微辣或不辣，酱汁另装，少糖。"],
  ["酸汤鱼片米线", "酸甜", "汤粉", "酸汤清淡些，辣椒减半，不加炸蒜。"],
  ["番茄鸡蛋盖饭", "酸甜", "盖饭", "少油，番茄汁不要额外加糖。"],
  ["黑椒菠萝牛肉饭", "酸甜", "盖饭", "少油，黑椒和酱汁适量。"],
  ["酸甜豆腐时蔬饭", "酸甜", "盖饭", "酱汁另装，少糖，配米饭。"],
  ["香辣牛肉面", "香辣", "汤面", "微辣，少油，不加额外辣椒油。"],
  ["香辣虾仁炒饭", "香辣", "炒饭", "微辣少油，蔬菜多一些。"],
  ["辣子鸡丁饭", "香辣", "盖饭", "微辣，少油，辣椒减半。"],
  ["香辣烤鱼饭", "香辣", "烤鱼套餐", "微辣，酱料另装，配青菜。"],
  ["湘味小炒肉饭", "香辣", "小炒套餐", "微辣少油，辣椒减半，配青菜。"],
  ["剁椒鸡肉饭", "香辣", "蒸菜套餐", "微辣，剁椒减半，酱汁少放。"],
  ["香辣豆腐煲饭", "香辣", "煲仔套餐", "微辣，少油，不加花生碎。"],
  ["香辣烤茄子饭", "香辣", "烧烤套餐", "微辣，少刷油，蒜蓉另装。"],
  ["麻辣香锅", "麻辣", "香锅", "微麻微辣，少油，多选蔬菜。"],
  ["麻辣鸡丝凉面", "麻辣", "凉面", "微麻微辣，酱汁减半，不加花生碎。"],
  ["麻辣牛肉面", "麻辣", "汤面", "微麻微辣，少油，花椒减半。"],
  ["麻辣烤鸡翅饭", "麻辣", "烧烤套餐", "微麻微辣，少刷油，酱料另装。"],
  ["水煮鱼配饭", "麻辣", "水煮套餐", "微麻微辣，少油，多配蔬菜。"],
  ["毛血旺配饭", "麻辣", "川味套餐", "微麻微辣，少油，内脏可替换为豆腐和蔬菜。"],
  ["麻辣豆腐煲饭", "麻辣", "煲仔套餐", "微麻微辣，少油，花椒减半。"],
  ["麻辣鸭血粉丝汤", "麻辣", "汤粉", "微麻微辣，少油，多加青菜。"],
];

deliveryMeals.push(
  ...expandedFlavoredDeliveryMeals.map(([name, flavor, format, orderExtra], index) => ({
    id: `delivery-flavor-expanded-${index + 1}`,
    mode: "delivery" as const,
    name,
    subtitle: `${flavor}口味，换个胃口吃饭`,
    reason: "按选择的口味推荐常见菜品；可按下单备注调整辣度、油量和酱汁。",
    tags: [flavor, "常见外卖", "可备注"],
    time: "35 分钟",
    format,
    orderExtra,
  })),
);

const expandedFlavoredCookMeals: Array<[string, Flavor, CookingMethod, string[]]> = [
  ["茄汁烤鸡肉", "酸甜", "烤", ["鸡胸肉", "番茄", "洋葱", "黑胡椒"]],
  ["糖醋鱼片", "酸甜", "煮", ["无刺鱼片", "番茄", "菠萝", "姜"]],
  ["柠檬烤鸡腿", "酸甜", "烤", ["去皮鸡腿", "柠檬", "彩椒", "香草"]],
  ["菠萝虾仁", "酸甜", "煮", ["鲜虾仁", "菠萝", "彩椒", "姜"]],
  ["酸汤牛肉", "酸甜", "煮", ["瘦牛肉", "番茄", "金针菇", "姜"]],
  ["番茄豆腐煲", "酸甜", "煮", ["嫩豆腐", "番茄", "小白菜", "小葱"]],
  ["酸甜烤鲈鱼", "酸甜", "烤", ["鲈鱼柳", "番茄", "洋葱", "黑胡椒"]],
  ["苹果烤鸡肉", "酸甜", "烤", ["鸡胸肉", "苹果", "西兰花", "香草"]],
  ["香辣烤牛肉", "香辣", "烤", ["瘦牛肉", "彩椒", "辣椒粉", "孜然"]],
  ["香辣虾仁汤面", "香辣", "煮", ["鲜虾仁", "挂面", "青菜", "辣椒"]],
  ["香辣蒸鸡肉", "香辣", "蒸", ["鸡胸肉", "娃娃菜", "剁椒", "姜"]],
  ["香辣烤豆腐", "香辣", "烤", ["老豆腐", "茄子", "辣椒粉", "孜然"]],
  ["香辣鱼片汤", "香辣", "煮", ["无刺鱼片", "大白菜", "辣椒", "姜"]],
  ["香辣烤羊肉", "香辣", "烤", ["羊肉", "洋葱", "辣椒粉", "孜然"]],
  ["香辣牛肉粉", "香辣", "煮", ["瘦牛肉", "米粉", "青菜", "辣椒"]],
  ["香辣蒸茄子肉末", "香辣", "蒸", ["茄子", "瘦肉末", "剁椒", "蒜"]],
  ["麻辣牛肉汤", "麻辣", "煮", ["瘦牛肉", "大白菜", "花椒", "辣椒"]],
  ["麻辣烤鸡腿", "麻辣", "烤", ["去皮鸡腿", "花椰菜", "花椒粉", "辣椒粉"]],
  ["麻辣鱼片汤", "麻辣", "煮", ["无刺鱼片", "豆芽", "花椒", "辣椒"]],
  ["麻辣烤虾仁", "麻辣", "烤", ["鲜虾仁", "西兰花", "花椒粉", "辣椒粉"]],
  ["麻辣豆腐煲", "麻辣", "煮", ["嫩豆腐", "茄子", "花椒", "辣椒"]],
  ["麻辣烤羊肉串", "麻辣", "烤", ["羊肉", "洋葱", "花椒粉", "辣椒粉"]],
  ["麻辣鸭血汤", "麻辣", "煮", ["鸭血", "小白菜", "花椒", "辣椒"]],
  ["麻辣蒸鸡翅", "麻辣", "蒸", ["鸡翅", "南瓜", "剁椒", "花椒"]],
];

cookMeals.push(
  ...expandedFlavoredCookMeals.map(([name, flavor, method, ingredients], index) => ({
    id: `cook-flavor-expanded-${index + 1}`,
    mode: "cook" as const,
    method,
    name,
    subtitle: `${flavor}口味，在家也能做`,
    reason: "使用常见食材和固定做法，调味可按自己的耐受程度增减。",
    tags: [flavor, method, "家常"],
    time: method === "煮" ? "30 分钟" : "25 分钟",
    ingredients,
    steps: getDetailedCookingSteps(ingredients[0], ingredients[1], method, ingredients[2]),
  })),
);

const provincialDeliveryMeals: Array<[string, ProvinceCuisine, string, string]> = [
  ["广式烧腊饭", "广东", "烧腊饭", "选白切鸡或瘦叉烧，酱汁另装，配双份青菜。"],
  ["艇仔粥", "广东", "粥品", "少盐，不加油条和胡椒，配蒸点。"],
  ["豉汁蒸排骨饭", "广东", "蒸菜套餐", "少油少盐，豉汁减半，配原味青菜。"],
  ["顺德鱼生粥", "广东", "粥品", "选择熟制鱼片，少盐，不加辣椒。"],
  ["川味回锅肉饭", "四川", "盖饭", "微辣少油，辣椒和花椒减半，配青菜。"],
  ["宫保鸡丁饭", "四川", "盖饭", "微辣，花生另装，少油少糖。"],
  ["四川担担面", "四川", "汤面", "微麻微辣，少油，花椒减半。"],
  ["川味酸菜鱼饭", "四川", "水煮套餐", "微辣少油，多配蔬菜。"],
  ["湖南小炒黄牛肉饭", "湖南", "小炒套餐", "微辣少油，辣椒减半，配青菜。"],
  ["剁椒蒸鱼饭", "湖南", "蒸菜套餐", "微辣，剁椒减半，酱汁少放。"],
  ["农家一碗香饭", "湖南", "盖饭", "微辣少油，辣椒减半。"],
  ["湘味辣椒炒肉饭", "湖南", "小炒套餐", "微辣少油，配双份蔬菜。"],
  ["杭州酱鸭饭", "浙江", "盖饭", "酱汁减半，少糖，配青菜。"],
  ["西湖牛肉羹配饭", "浙江", "汤饭套餐", "少盐少油，不加胡椒。"],
  ["龙井虾仁饭", "浙江", "盖饭", "少油少盐，茶香清淡，配青菜。"],
  ["雪菜黄鱼面", "浙江", "汤面", "少盐，雪菜减量，不加辣油。"],
];

deliveryMeals.push(
  ...provincialDeliveryMeals.map(([name, cuisine, format, orderExtra], index) => ({
    id: `delivery-province-${index + 1}`,
    mode: "delivery" as const,
    name,
    subtitle: `${cuisine}风味，常见地方菜`,
    reason: "按选择的省份菜系推荐常见菜品，可通过备注调整辣度和油盐。",
    tags: [cuisine, "地方菜", "可备注"],
    time: "35 分钟",
    format,
    orderExtra,
  })),
);

const provincialCookMeals: Array<[string, ProvinceCuisine, CookingMethod, string[]]> = [
  ["广式清蒸鱼", "广东", "蒸", ["鲈鱼", "菜心", "姜", "葱"]],
  ["冬瓜瑶柱汤", "广东", "煮", ["冬瓜", "瑶柱", "姜", "小葱"]],
  ["豉汁蒸排骨", "广东", "蒸", ["瘦排骨", "南瓜", "豆豉", "姜"]],
  ["广东老火鸡汤", "广东", "煮", ["去皮鸡腿", "玉米", "胡萝卜", "姜"]],
  ["川味水煮鱼", "四川", "煮", ["无刺鱼片", "大白菜", "花椒", "辣椒"]],
  ["宫保烤鸡肉", "四川", "烤", ["鸡胸肉", "彩椒", "花椒", "花生"]],
  ["四川麻婆豆腐", "四川", "煮", ["嫩豆腐", "瘦肉末", "花椒", "辣椒"]],
  ["川味蒸茄子", "四川", "蒸", ["茄子", "瘦肉末", "豆瓣酱", "蒜"]],
  ["剁椒蒸鱼", "湖南", "蒸", ["无刺鱼片", "娃娃菜", "剁椒", "姜"]],
  ["湖南辣椒炒肉", "湖南", "煮", ["瘦肉片", "彩椒", "辣椒", "蒜"]],
  ["湘味烤鸡翅", "湖南", "烤", ["鸡翅", "西兰花", "辣椒粉", "孜然"]],
  ["湖南蒸腊味南瓜", "湖南", "蒸", ["腊肠", "南瓜", "豆豉", "葱"]],
  ["龙井虾仁", "浙江", "煮", ["鲜虾仁", "龙井茶", "西兰花", "姜"]],
  ["西湖牛肉羹", "浙江", "煮", ["瘦牛肉", "豆腐", "鸡蛋", "香菜"]],
  ["杭帮烤鸡腿", "浙江", "烤", ["去皮鸡腿", "笋", "香菇", "酱油"]],
  ["雪菜蒸黄鱼", "浙江", "蒸", ["黄鱼", "雪菜", "姜", "葱"]],
];

const additionalProvincialDeliveryMeals: Array<[string, ProvinceCuisine, string, string]> = [
  ["扬州炒饭", "江苏", "炒饭", "少油少盐，虾仁和蔬菜多一些。"],
  ["苏式红烧肉饭", "江苏", "盖饭", "选瘦一些的肉，酱汁减半，配青菜。"],
  ["盐水鸭饭", "江苏", "卤味套餐", "去皮，少卤汁，配双份青菜。"],
  ["蟹粉豆腐饭", "江苏", "盖饭", "少油少盐，酱汁适量。"],
  ["鲁式葱烧海参饭", "山东", "盖饭", "少油少盐，葱段适量，配青菜。"],
  ["山东把子肉饭", "山东", "盖饭", "选瘦肉，卤汁减半，配青菜。"],
  ["德州扒鸡饭", "山东", "卤味套餐", "去皮，少卤汁，配青菜。"],
  ["鲅鱼水饺", "山东", "面点", "少蘸料，不加辣椒油，配清汤。"],
  ["佛跳墙套餐", "福建", "汤品套餐", "汤底少盐，配白米饭和青菜。"],
  ["闽南姜母鸭饭", "福建", "盖饭", "鸭肉去皮，姜汤适量，少油。"],
  ["福州鱼丸汤粉", "福建", "汤粉", "清汤少盐，不加辣油。"],
  ["荔枝肉饭", "福建", "盖饭", "酱汁另装，少糖少油，配青菜。"],
  ["徽州臭鳜鱼饭", "安徽", "盖饭", "少油少盐，配青菜。"],
  ["黄山炖鸡饭", "安徽", "汤饭套餐", "去皮鸡肉，汤底少盐。"],
  ["毛豆腐时蔬饭", "安徽", "盖饭", "少油，酱汁适量，配青菜。"],
  ["徽州刀板香饭", "安徽", "盖饭", "少量腌肉，配双份青菜，少油少盐。"],
];

deliveryMeals.push(
  ...additionalProvincialDeliveryMeals.map(([name, cuisine, format, orderExtra], index) => ({
    id: `delivery-province-expanded-${index + 1}`,
    mode: "delivery" as const,
    name,
    subtitle: `${cuisine}风味，常见地方菜`,
    reason: "按选择的省份菜系推荐常见菜品，可通过备注调整辣度和油盐。",
    tags: [cuisine, "地方菜", "可备注"],
    time: "35 分钟",
    format,
    orderExtra,
  })),
);

const additionalProvincialCookMeals: Array<[string, ProvinceCuisine, CookingMethod, string[]]> = [
  ["扬州炒饭", "江苏", "炒", ["米饭", "鲜虾仁", "鸡蛋", "胡萝卜"]],
  ["苏式红烧鸡腿", "江苏", "煮", ["去皮鸡腿", "香菇", "酱油", "姜"]],
  ["盐水鸭", "江苏", "煮", ["鸭腿", "姜", "葱", "小白菜"]],
  ["蟹粉蒸豆腐", "江苏", "蒸", ["嫩豆腐", "蟹肉", "姜", "小葱"]],
  ["鲁式葱烧海参", "山东", "煮", ["海参", "葱", "小白菜", "姜"]],
  ["山东烤鸡腿", "山东", "烤", ["去皮鸡腿", "土豆", "洋葱", "黑胡椒"]],
  ["鲅鱼水饺", "山东", "煮", ["鲅鱼馅", "饺子皮", "姜", "小葱"]],
  ["葱烧豆腐", "山东", "煮", ["老豆腐", "葱", "香菇", "酱油"]],
  ["闽南姜母鸭", "福建", "煮", ["鸭腿", "老姜", "香菇", "小白菜"]],
  ["福建蒸鱼丸", "福建", "蒸", ["鱼丸", "嫩豆腐", "姜", "葱"]],
  ["闽式烤鱿鱼", "福建", "烤", ["鱿鱼", "彩椒", "姜", "孜然"]],
  ["荔枝肉", "福建", "炒", ["瘦肉片", "菠萝", "彩椒", "姜"]],
  ["徽州炖鸡", "安徽", "煮", ["去皮鸡腿", "香菇", "笋", "姜"]],
  ["徽州蒸臭鳜鱼", "安徽", "蒸", ["鳜鱼", "雪菜", "姜", "葱"]],
  ["毛豆腐烤时蔬", "安徽", "烤", ["毛豆腐", "西兰花", "胡萝卜", "黑胡椒"]],
  ["徽式腌肉蒸南瓜", "安徽", "蒸", ["腌肉", "南瓜", "姜", "葱"]],
];

cookMeals.push(
  ...additionalProvincialCookMeals.map(([name, cuisine, method, ingredients], index) => ({
    id: `cook-province-expanded-${index + 1}`,
    mode: "cook" as const,
    method,
    name,
    subtitle: `${cuisine}风味，在家完成`,
    reason: "使用常见食材和固定做法，可按自己的口味调整调料用量。",
    tags: [cuisine, "地方菜", method],
    time: method === "煮" ? "30 分钟" : "25 分钟",
    ingredients,
    steps: getDetailedCookingSteps(ingredients[0], ingredients[1], method, ingredients[2]),
  })),
);

cookMeals.push(
  ...provincialCookMeals.map(([name, cuisine, method, ingredients], index) => ({
    id: `cook-province-${index + 1}`,
    mode: "cook" as const,
    method,
    name,
    subtitle: `${cuisine}风味，在家完成`,
    reason: "使用常见食材和固定做法，可按自己的口味调整调料用量。",
    tags: [cuisine, "地方菜", method],
    time: method === "煮" ? "30 分钟" : "25 分钟",
    ingredients,
    steps: getDetailedCookingSteps(ingredients[0], ingredients[1], method, ingredients[2]),
  })),
);

cookMeals.push(
  ...flavoredCookMeals.map(([name, flavor, method, ingredients], index) => ({
    id: `cook-flavor-${index + 1}`,
    mode: "cook" as const,
    method,
    name,
    subtitle: `${flavor}口味，在家也能做`,
    reason: "使用常见食材和固定做法，调味可按自己的耐受程度增减。",
    tags: [flavor, method, "家常"],
    time: method === "煮" ? "30 分钟" : "25 分钟",
    ingredients,
    steps: getDetailedCookingSteps(ingredients[0], ingredients[1], method, ingredients[2]),
  })),
);

export function pickMeal(
  filter: MealFilter,
  previousId?: string,
  random: () => number = Math.random,
  goal: NutritionGoal = "daily",
  mealTime: MealTime = "lunch",
  avoidedIngredient?: AvoidedIngredient,
  flavor: Flavor = "不限",
  cuisine: ProvinceCuisine = "不限",
): Meal {
  const mode =
    filter === "any" ? (random() < 0.5 ? "delivery" : "cook") : filter;
  const source = mode === "delivery" ? deliveryMeals : cookMeals;
  const mealTimePool = source.filter((meal) => matchesMealTime(meal, mealTime));
  const timeCandidates = mealTimePool.length ? mealTimePool : source;
  const cuisinePool = timeCandidates.filter((meal) => matchesCuisine(meal, cuisine));
  const cuisineCandidates = cuisinePool.length ? cuisinePool : timeCandidates;
  const goalPool = cuisineCandidates.filter((meal) => matchesGoal(meal, goal));
  const goalCandidates = goalPool.length ? goalPool : cuisineCandidates;
  const flavorPool = goalCandidates.filter((meal) => matchesFlavor(meal, flavor));
  const flavorCandidates = flavorPool.length ? flavorPool : goalCandidates;
  const candidates = avoidedIngredient
    ? flavorCandidates.filter((meal) => !containsIngredient(meal, avoidedIngredient))
    : flavorCandidates;
  const available = candidates.filter((meal) => meal.id !== previousId);
  const pool = available.length ? available : candidates;
  const index = Math.min(Math.floor(random() * pool.length), pool.length - 1);

  return pool[index];
}

function matchesFlavor(meal: Meal, flavor: Flavor): boolean {
  if (flavor === "不限") return true;
  if (flavor === "清淡") return !["家常", "酸甜", "香辣", "麻辣"].some((tag) => meal.tags.includes(tag));

  return meal.tags.includes(flavor);
}

function matchesCuisine(meal: Meal, cuisine: ProvinceCuisine): boolean {
  return cuisine === "不限" || meal.tags.includes(cuisine);
}

function containsIngredient(meal: Meal, ingredient: AvoidedIngredient): boolean {
  const text = `${meal.name} ${meal.tags.join(" ")} ${meal.reason} ${meal.mode === "cook" ? meal.ingredients.join(" ") : meal.orderExtra}`;
  const patterns: Record<AvoidedIngredient, RegExp> = {
    鸡肉: /鸡(?!蛋)/,
    牛肉: /牛/,
    猪肉: /瘦肉|肉末|肉饼|排骨|猪肝/,
    海鲜: /鱼|虾|带子|鱿鱼|海鲜/,
    虾: /虾/,
    鱼类: /鱼/,
    贝类: /带子|贝|蚝/,
    鸡蛋: /鸡蛋|水蛋|蒸蛋|蛋花|蛋羹/,
    豆制品: /豆腐|豆浆|大豆|酱油/,
    花生: /花生/,
    坚果: /坚果|核桃|杏仁|腰果/,
    牛奶: /牛奶|奶酪|酸奶/,
    麸质: /面|粉|肠粉|燕麦/,
    芝麻: /芝麻/,
    羊肉: /羊/,
    鸭肉: /鸭/,
    内脏: /猪肝|鸭血|血旺|肚|肠|内脏/,
    香菜: /香菜/,
    葱: /葱/,
    蒜: /蒜/,
    辣椒: /辣椒|剁椒|辣子|辣油/,
    菌菇: /香菇|口蘑|白玉菇|金针菇|菌菇/,
    茄子: /茄子/,
  };

  return patterns[ingredient].test(text);
}

function matchesMealTime(meal: Meal, mealTime: MealTime): boolean {
  return mealTime === "breakfast"
    ? meal.id.startsWith("breakfast-")
    : !meal.id.startsWith("breakfast-");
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
  [/姜|葱|蒜|香草|黑胡椒|花椒|辣椒|辣椒粉|花椒粉|孜然|剁椒|芝麻/, 10],
];

export function getIngredientPortions(meal: CookMeal): string[] {
  return meal.ingredients.map((ingredient) => {
    const weight = ingredientWeights.find(([pattern]) => pattern.test(ingredient))?.[1] ?? 200;
    return `${ingredient} ${weight}g`;
  });
}
