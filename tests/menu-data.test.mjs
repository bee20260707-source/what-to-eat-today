import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import ts from "typescript";

async function loadMenuModule() {
  const source = await readFile(
    new URL("../app/menu-data.ts", import.meta.url),
    "utf8",
  );
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ES2022,
      target: ts.ScriptTarget.ES2022,
    },
  });
  const encoded = Buffer.from(outputText).toString("base64");
  return import(`data:text/javascript;base64,${encoded}`);
}

async function loadDeliveryPlatformsModule() {
  const [menuSource, platformSource] = await Promise.all([
    readFile(new URL("../app/menu-data.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/delivery-platforms.ts", import.meta.url), "utf8"),
  ]);
  const compilerOptions = {
    module: ts.ModuleKind.ES2022,
    target: ts.ScriptTarget.ES2022,
  };
  const menuOutput = ts.transpileModule(menuSource, { compilerOptions }).outputText;
  const menuUrl = `data:text/javascript;base64,${Buffer.from(menuOutput).toString("base64")}`;
  const platformOutput = ts.transpileModule(platformSource, { compilerOptions }).outputText
    .replace('from "./menu-data";', `from "${menuUrl}";`);

  return import(`data:text/javascript;base64,${Buffer.from(platformOutput).toString("base64")}`);
}

test("prepares delivery copy and platform search links", async () => {
  const [{ deliveryMeals }, { DELIVERY_PLATFORMS, getDeliveryOrderText, getDeliverySearchUrl, isMobileUserAgent }] = await Promise.all([
    loadMenuModule(),
    loadDeliveryPlatformsModule(),
  ]);
  const orderText = getDeliveryOrderText(deliveryMeals[0]);

  assert.deepEqual(DELIVERY_PLATFORMS.map((platform) => platform.name), ["美团", "淘宝闪购（饿了么）"]);
  assert.match(orderText, new RegExp(deliveryMeals[0].name));
  assert.match(orderText, new RegExp(deliveryMeals[0].format));
  assert.match(orderText, /下单备注：少油少盐，酱汁分开，不要辣/);
  assert.equal(
    getDeliverySearchUrl(DELIVERY_PLATFORMS[0], "鱼香肉丝饭"),
    "https://waimai.meituan.com/?keyword=%E9%B1%BC%E9%A6%99%E8%82%89%E4%B8%9D%E9%A5%AD",
  );
  assert.equal(
    getDeliverySearchUrl(DELIVERY_PLATFORMS[1], "鱼香肉丝饭"),
    "https://www.ele.me/waimai/search?keyword=%E9%B1%BC%E9%A6%99%E8%82%89%E4%B8%9D%E9%A5%AD",
  );
  assert.equal(isMobileUserAgent("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)"), true);
  assert.equal(isMobileUserAgent("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)"), false);
});

test("contains a curated set of delivery and cooking choices", async () => {
  const { deliveryMeals, cookMeals } = await loadMenuModule();

  assert.ok(deliveryMeals.length >= 170);
  assert.ok(cookMeals.length >= 175);
  assert.equal([...deliveryMeals, ...cookMeals].length, 354);
  assert.equal(
    new Set([...deliveryMeals, ...cookMeals].map((meal) => meal.id)).size,
    deliveryMeals.length + cookMeals.length,
  );
});

test("includes common delivery options", async () => {
  const { deliveryMeals } = await loadMenuModule();
  const names = new Set(deliveryMeals.map((meal) => meal.name));

  assert.ok(names.has("螺蛳粉"));
  assert.ok(names.has("烧烤拼盘配饭"));
  assert.ok(names.has("干炒牛河"));
  assert.ok(names.has("潮汕牛肉丸汤粉"));
  assert.ok(names.has("椰子鸡单人套餐"));
});

test("generated names do not repeat cooking-method prefixes", async () => {
  const { deliveryMeals, cookMeals } = await loadMenuModule();
  const names = [...deliveryMeals, ...cookMeals].map((meal) => meal.name);

  for (const name of names) {
    assert.doesNotMatch(name, /清炒清炒/, name);
    assert.doesNotMatch(name, /^(蒸|煮|烤)(清蒸|白灼|清炖)/, name);
  }
});

test("cooking choices only use the allowed methods", async () => {
  const { cookMeals } = await loadMenuModule();
  const allowed = new Set(["蒸", "煮", "炒", "烤"]);

  for (const meal of cookMeals) {
    assert.ok(allowed.has(meal.method), `${meal.name} uses ${meal.method}`);
    assert.ok(meal.ingredients.length >= 4);
    assert.ok(meal.steps.length >= 3 && meal.steps.length <= 5);
  }
});

test("picking respects mode and avoids an immediate repeat", async () => {
  const { pickMeal, deliveryMeals, cookMeals } = await loadMenuModule();
  const firstDelivery = pickMeal("delivery", undefined, () => 0);
  const nextDelivery = pickMeal("delivery", firstDelivery.id, () => 0);
  const cooked = pickMeal("cook", undefined, () => 0);

  assert.equal(firstDelivery.mode, "delivery");
  assert.equal(nextDelivery.mode, "delivery");
  assert.notEqual(nextDelivery.id, firstDelivery.id);
  assert.equal(cooked.mode, "cook");

  let values = [0.2, 0];
  assert.equal(pickMeal("any", undefined, () => values.shift() ?? 0).mode, "delivery");
  values = [0.8, 0];
  assert.equal(pickMeal("any", undefined, () => values.shift() ?? 0).mode, "cook");
  assert.ok(deliveryMeals.length >= 170);
  assert.ok(cookMeals.length >= 175);
});

test("picking supports muscle gain and fat loss goals", async () => {
  const { pickMeal } = await loadMenuModule();

  const muscleMeal = pickMeal("delivery", undefined, () => 0, "muscle");
  const fatLossMeal = pickMeal("cook", undefined, () => 0, "fat_loss");

  assert.match(muscleMeal.name, /鱼|鸡|牛|虾|瘦肉|豆腐|鸡蛋|肉末|带子|鱿鱼/);
  assert.match(fatLossMeal.name, /鱼|鸡|牛|虾|瘦肉|豆腐|鸡蛋|肉末|带子|鱿鱼/);
  assert.doesNotMatch(fatLossMeal.name, /排骨|牛腩|三文鱼|鸡腿|椰子|花生/);
});

test("picking filters lunch choices by flavor", async () => {
  const { pickMeal } = await loadMenuModule();

  for (const flavor of ["不限", "清淡", "家常", "酸甜", "香辣", "麻辣"]) {
    for (const mode of ["delivery", "cook"]) {
      const meal = pickMeal(mode, undefined, () => 0, "daily", "lunch", undefined, flavor);
      if (flavor === "不限") assert.ok(meal);
      else if (flavor === "清淡") assert.ok(!meal.tags.some((tag) => ["家常", "酸甜", "香辣", "麻辣"].includes(tag)));
      else assert.ok(meal.tags.includes(flavor), `${mode} ${flavor}`);
    }
  }
});

test("has a useful range of recipes for every non-default flavor", async () => {
  const { deliveryMeals, cookMeals } = await loadMenuModule();

  for (const flavor of ["酸甜", "香辣", "麻辣"]) {
    assert.ok(deliveryMeals.filter((meal) => meal.tags.includes(flavor)).length >= 12, flavor);
    assert.ok(cookMeals.filter((meal) => meal.tags.includes(flavor)).length >= 10, flavor);
  }
});

test("picking filters lunch choices by province cuisine", async () => {
  const { pickMeal } = await loadMenuModule();

  for (const cuisine of ["广东", "四川", "湖南", "浙江", "江苏", "山东", "福建", "安徽"]) {
    for (const mode of ["delivery", "cook"]) {
      const meal = pickMeal(mode, undefined, () => 0, "daily", "lunch", undefined, "不限", cuisine);
      assert.ok(meal.tags.includes(cuisine), `${mode} ${cuisine}`);
    }
  }
});

test("breakfast picks from breakfast-friendly choices", async () => {
  const { pickMeal } = await loadMenuModule();
  const breakfast = pickMeal("any", undefined, () => 0, "daily", "breakfast");

  assert.match(breakfast.id, /^breakfast-/);
  assert.ok(Number.parseInt(breakfast.time, 10) <= 15);
});

test("lunch and dinner exclude breakfast-only choices", async () => {
  const { pickMeal } = await loadMenuModule();

  for (const mealTime of ["lunch", "dinner"]) {
    for (const mode of ["delivery", "cook"]) {
      const meal = pickMeal(mode, undefined, () => 0, "daily", mealTime);
      assert.ok(!meal.id.startsWith("breakfast-"), `${mealTime} ${mode}`);
    }
  }
});

test("egg-free breakfast cooking has multiple choices", async () => {
  const { pickMeal } = await loadMenuModule();
  const names = new Set(
    Array.from({ length: 10 }, (_, index) =>
      pickMeal("cook", undefined, () => index / 10, "daily", "breakfast", "鸡蛋").name,
    ),
  );

  assert.ok(names.size > 1);
  for (const name of names) assert.doesNotMatch(name, /鸡蛋|水蛋|蒸蛋|蛋花|蛋羹/);
});

test("picking excludes an avoided ingredient only when one is supplied", async () => {
  const { pickMeal } = await loadMenuModule();
  const withoutChicken = pickMeal("delivery", undefined, () => 0, "daily", "lunch", "鸡肉");

  assert.doesNotMatch(withoutChicken.name, /鸡(?!蛋)/);

  const withoutSeafood = pickMeal("cook", undefined, () => 0, "daily", "lunch", "海鲜");
  assert.doesNotMatch(withoutSeafood.name, /鱼|虾|带子|鱿鱼|海鲜/);
});

test("every meal has a usable macro estimate", async () => {
  const { deliveryMeals, cookMeals, getNutritionEstimate, getIngredientPortions } = await loadMenuModule();

  for (const meal of [...deliveryMeals, ...cookMeals]) {
    const nutrition = getNutritionEstimate(meal);
    assert.ok(nutrition.servingWeight > 0);
    assert.ok(nutrition.protein > 0 && nutrition.carbs > 0 && nutrition.fat > 0);
  }

  assert.match(getIngredientPortions(cookMeals[0])[0], /\d+g$/);
});

test("separates default white rice from the main dish estimate", async () => {
  const { deliveryMeals, getNutritionEstimate } = await loadMenuModule();
  const riceMeal = deliveryMeals.find((meal) => meal.name.includes("饭"));

  assert.ok(riceMeal);
  assert.deepEqual(getNutritionEstimate(riceMeal).rice, {
    servingWeight: 150,
    protein: 4,
    carbs: 39,
    fat: 0.5,
  });
});
