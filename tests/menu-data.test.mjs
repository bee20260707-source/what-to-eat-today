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

test("contains more than 1,000 built-in choices", async () => {
  const { deliveryMeals, cookMeals } = await loadMenuModule();

  assert.ok(deliveryMeals.length >= 500);
  assert.ok(cookMeals.length >= 500);
  assert.ok([...deliveryMeals, ...cookMeals].length >= 1_000);
  assert.equal(
    new Set([...deliveryMeals, ...cookMeals].map((meal) => meal.id)).size,
    deliveryMeals.length + cookMeals.length,
  );
});

test("cooking choices only use the allowed methods", async () => {
  const { cookMeals } = await loadMenuModule();
  const allowed = new Set(["蒸", "煮", "烤"]);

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
  assert.equal(deliveryMeals.length, cookMeals.length);
});

test("picking supports muscle gain and fat loss goals", async () => {
  const { pickMeal } = await loadMenuModule();

  const muscleMeal = pickMeal("delivery", undefined, () => 0, "muscle");
  const fatLossMeal = pickMeal("cook", undefined, () => 0, "fat_loss");

  assert.match(muscleMeal.name, /鱼|鸡|牛|虾|瘦肉|豆腐|鸡蛋|肉末|带子|鱿鱼/);
  assert.match(fatLossMeal.name, /鱼|鸡|牛|虾|瘦肉|豆腐|鸡蛋|肉末|带子|鱿鱼/);
  assert.doesNotMatch(fatLossMeal.name, /排骨|牛腩|三文鱼|鸡腿|椰子|花生/);
});

test("breakfast picks from breakfast-friendly choices", async () => {
  const { pickMeal } = await loadMenuModule();
  const breakfast = pickMeal("any", undefined, () => 0, "daily", "breakfast");

  assert.match(breakfast.id, /^breakfast-/);
  assert.ok(Number.parseInt(breakfast.time, 10) <= 15);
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
