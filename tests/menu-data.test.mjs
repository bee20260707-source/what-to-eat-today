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

test("contains 12 delivery and 12 cooking choices", async () => {
  const { deliveryMeals, cookMeals } = await loadMenuModule();

  assert.equal(deliveryMeals.length, 12);
  assert.equal(cookMeals.length, 12);
  assert.equal(new Set([...deliveryMeals, ...cookMeals].map((meal) => meal.id)).size, 24);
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
