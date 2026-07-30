"use client";

import { useEffect, useState } from "react";
import {
  ORDER_NOTE,
  getIngredientPortions,
  getNutritionEstimate,
  pickMeal,
  type CookMeal,
  type AvoidedIngredient,
  type Flavor,
  type Meal,
  type MealFilter,
  type MealTime,
  type NutritionGoal,
  type ProvinceCuisine,
} from "./menu-data";
import {
  DELIVERY_PLATFORMS,
  getDeliveryOrderText,
  getDeliverySearchUrl,
  isMobileUserAgent,
  type DeliveryPlatform,
} from "./delivery-platforms";

const FILTERS: Array<{ value: MealFilter; label: string; hint: string }> = [
  { value: "any", label: "都可以", hint: "交给运气" },
  { value: "delivery", label: "点外卖", hint: "轻松一点" },
  { value: "cook", label: "自己做", hint: "蒸 · 煮 · 炒 · 烤" },
];

const GOALS: Array<{ value: NutritionGoal; label: string; hint: string }> = [
  { value: "daily", label: "日常吃", hint: "均衡舒服" },
  { value: "muscle", label: "增肌", hint: "优先高蛋白" },
  { value: "fat_loss", label: "减脂", hint: "优先瘦蛋白" },
];

const FLAVORS: Array<{ value: Flavor; label: string; hint: string }> = [
  { value: "不限", label: "不限", hint: "所有口味" },
  { value: "清淡", label: "清淡", hint: "少油少盐" },
  { value: "家常", label: "家常", hint: "咸鲜下饭" },
  { value: "酸甜", label: "酸甜", hint: "番茄果香" },
  { value: "香辣", label: "香辣", hint: "微辣开胃" },
  { value: "麻辣", label: "麻辣", hint: "花椒辣香" },
];

const CUISINES: Array<{ value: ProvinceCuisine; label: string; hint: string }> = [
  { value: "不限", label: "不限", hint: "全国口味" },
  { value: "广东", label: "广东", hint: "粤菜清鲜" },
  { value: "四川", label: "四川", hint: "麻辣鲜香" },
  { value: "湖南", label: "湖南", hint: "香辣下饭" },
  { value: "浙江", label: "浙江", hint: "江南清鲜" },
  { value: "江苏", label: "江苏", hint: "淮扬清鲜" },
  { value: "山东", label: "山东", hint: "鲁菜醇厚" },
  { value: "福建", label: "福建", hint: "闽菜鲜甜" },
  { value: "安徽", label: "安徽", hint: "徽菜浓香" },
];

const MEAL_TIMES: Array<{ value: MealTime; label: string; hint: string }> = [
  { value: "breakfast", label: "早餐", hint: "轻松开始" },
  { value: "lunch", label: "午餐", hint: "吃得满足" },
  { value: "dinner", label: "晚餐", hint: "舒服收尾" },
];

const MEAL_TIME_COPY: Record<MealTime, { title: string; eyebrow: string }> = {
  breakfast: { title: "今天早上，", eyebrow: "今日早餐决策器" },
  lunch: { title: "今天中午，", eyebrow: "今日午餐决策器" },
  dinner: { title: "今天晚上，", eyebrow: "今日晚餐决策器" },
};

const AVOIDED_INGREDIENTS: AvoidedIngredient[] = [
  "鸡肉", "牛肉", "猪肉", "海鲜", "虾", "鱼类", "贝类", "鸡蛋", "豆制品",
  "花生", "坚果", "牛奶", "麸质", "芝麻", "羊肉", "鸭肉", "内脏", "香菜",
  "葱", "蒜", "辣椒", "菌菇", "茄子",
];

const dateFormatter = new Intl.DateTimeFormat("zh-CN", {
  month: "long",
  day: "numeric",
  weekday: "long",
  timeZone: "Asia/Shanghai",
});

function CookingDetails({
  meal,
  open,
  onToggle,
}: {
  meal: CookMeal;
  open: boolean;
  onToggle: (open: boolean) => void;
}) {
  return (
    <details
      className="detail-panel cooking-panel collapsible-panel"
      open={open}
      onToggle={(event) => onToggle(event.currentTarget.open)}
    >
      <summary className="detail-heading">
        <span>在家开饭</span>
        <div className="cooking-summary-meta">
          <strong>{meal.method}</strong>
          <span className="collapsible-toggle" aria-hidden="true" />
        </div>
      </summary>

      <div className="cooking-content">
        <div className="ingredients">
          <p className="detail-label">准备这些</p>
          <div className="ingredient-list">
            {getIngredientPortions(meal).map((ingredient) => (
              <span key={ingredient}>{ingredient}</span>
            ))}
          </div>
        </div>

        <div>
          <p className="detail-label">简单做法</p>
          <ol className="steps">
            {meal.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>

        <p className="seasoning-tip">
          <span aria-hidden="true">◌</span>
          盐和酱油都先少放，出锅后尝味再补。
        </p>
      </div>
    </details>
  );
}

export default function Home() {
  const [filter, setFilter] = useState<MealFilter>("any");
  const [mealTime, setMealTime] = useState<MealTime>("lunch");
  const [goal, setGoal] = useState<NutritionGoal>("daily");
  const [flavor, setFlavor] = useState<Flavor>("不限");
  const [cuisine, setCuisine] = useState<ProvinceCuisine>("不限");
  const [meal, setMeal] = useState<Meal | null>(null);
  const [copied, setCopied] = useState(false);
  const [today, setToday] = useState("今天");
  const [nutritionOpen, setNutritionOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [avoidanceEnabled, setAvoidanceEnabled] = useState(false);
  const [avoidedIngredient, setAvoidedIngredient] = useState<AvoidedIngredient>("海鲜");
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const [platformPickerOpen, setPlatformPickerOpen] = useState(false);
  const [deliveryStatus, setDeliveryStatus] = useState<string | null>(null);
  const [deliveryText, setDeliveryText] = useState("");
  const nutrition = meal ? getNutritionEstimate(meal) : null;

  useEffect(() => {
    setToday(dateFormatter.format(new Date()));
  }, []);

  function makeDecision() {
    setMeal((previous) =>
      pickMeal(
        filter,
        previous?.id,
        Math.random,
        goal,
        mealTime,
        avoidanceEnabled ? avoidedIngredient : undefined,
        flavor,
        cuisine,
      ),
    );
    setCopied(false);
    setDeliveryStatus(null);
    setDeliveryText("");
    setPlatformPickerOpen(false);
  }

  async function copyOrderNote() {
    try {
      await navigator.clipboard.writeText(ORDER_NOTE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  async function chooseDeliveryPlatform(platform: DeliveryPlatform) {
    if (!meal || meal.mode !== "delivery") return;

    const orderText = getDeliveryOrderText(meal);
    setPlatformPickerOpen(false);
    setDeliveryText(orderText);

    try {
      await navigator.clipboard.writeText(orderText);
    } catch {
      setDeliveryStatus(`无法自动复制。${platform.guide}`);
      return;
    }

    const searchUrl = getDeliverySearchUrl(platform, meal.name);
    if (isMobileUserAgent(navigator.userAgent)) {
      window.location.assign(searchUrl);
      return;
    }

    window.open(searchUrl, "_blank", "noopener,noreferrer");
    setDeliveryStatus(`已复制菜名和备注，已打开${platform.name}搜索。`);
  }

  return (
    <main className="page-shell">
      <div className="sun-glow" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <header className="site-header">
        <a className="brand" href="#top" aria-label="今日食乜首页">
          <span className="brand-mark" aria-hidden="true">
            <i />
          </span>
          <span>今日食乜</span>
        </a>
        <p className="date-pill">
          <span aria-hidden="true">●</span>
          {today}
        </p>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">{MEAL_TIME_COPY[mealTime].eyebrow}</p>
          <h1>
            {MEAL_TIME_COPY[mealTime].title}
            <br />
            吃点<span>舒服的。</span>
          </h1>
          <p className="intro">
            按今天的口味，给你一个答案，
            <br className="desktop-break" />
            帮你把午饭这件小事轻轻定下来。
          </p>

          <div className="taste-card" aria-label="当前口味偏好">
            <span className="taste-icon" aria-hidden="true">
              ◒
            </span>
            <div>
              <strong>你的口味</strong>
              <p>{FLAVORS.find((item) => item.value === flavor)?.hint}</p>
            </div>
            <span className="cantonese-tag">{flavor}</span>
          </div>
        </div>

        <div className="decision-card">
          <div className="hero-dish">
            <img
              src="/images/tomato-beef-rice-hero.png"
              alt="热气腾腾的番茄牛肉煎蛋饭"
            />
            <span>今日热荐 · 趁热吃</span>
          </div>
          <div className="card-topline">
            <span>01</span>
            <i />
            <p>先选一种方式</p>
          </div>

          <fieldset>
            <legend>今天想怎么吃？</legend>
            <div className="mode-switcher">
              {FILTERS.map((item) => (
                <button
                  className={filter === item.value ? "active" : ""}
                  key={item.value}
                  type="button"
                  aria-pressed={filter === item.value}
                  onClick={() => setFilter(item.value)}
                >
                  <strong>{item.label}</strong>
                  <span>{item.hint}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <details
            className="preferences-panel"
            open={preferencesOpen}
            onToggle={(event) => setPreferencesOpen(event.currentTarget.open)}
          >
            <summary>
              <strong>更多个性化设置</strong>
              <span aria-hidden="true" />
            </summary>
            <div className="preferences-content">
              <fieldset className="meal-filter-fieldset">
                <legend>想吃哪一餐？</legend>
                <div className="mode-switcher">
                  {MEAL_TIMES.map((item) => (
                    <button
                      className={mealTime === item.value ? "active" : ""}
                      key={item.value}
                      type="button"
                      aria-pressed={mealTime === item.value}
                      onClick={() => setMealTime(item.value)}
                    >
                      <strong>{item.label}</strong>
                      <span>{item.hint}</span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="goal-fieldset">
                <legend>这餐的目标？</legend>
                <div className="mode-switcher">
                  {GOALS.map((item) => (
                    <button
                      className={goal === item.value ? "active" : ""}
                      key={item.value}
                      type="button"
                      aria-pressed={goal === item.value}
                      onClick={() => setGoal(item.value)}
                    >
                      <strong>{item.label}</strong>
                      <span>{item.hint}</span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="goal-fieldset">
                <legend>今天想吃什么口味？</legend>
                <div className="mode-switcher">
                  {FLAVORS.map((item) => (
                    <button
                      className={flavor === item.value ? "active" : ""}
                      key={item.value}
                      type="button"
                      aria-pressed={flavor === item.value}
                      onClick={() => {
                        setFlavor(item.value);
                        setMeal(null);
                      }}
                    >
                      <strong>{item.label}</strong>
                      <span>{item.hint}</span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="goal-fieldset">
                <legend>想吃哪个省份的菜？</legend>
                <div className="mode-switcher">
                  {CUISINES.map((item) => (
                    <button
                      className={cuisine === item.value ? "active" : ""}
                      key={item.value}
                      type="button"
                      aria-pressed={cuisine === item.value}
                      onClick={() => {
                        setCuisine(item.value);
                        setMeal(null);
                      }}
                    >
                      <strong>{item.label}</strong>
                      <span>{item.hint}</span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className={avoidanceEnabled ? "avoidance-control active" : "avoidance-control"}>
                <div className="avoidance-heading">
                  <strong>忌口食物</strong>
                  <button
                    className={avoidanceEnabled ? "avoidance-switch active" : "avoidance-switch"}
                    type="button"
                    role="switch"
                    aria-checked={avoidanceEnabled}
                    aria-label="忌口食物"
                    onClick={() => {
                      setAvoidanceEnabled((enabled) => !enabled);
                      setMeal(null);
                    }}
                  >
                    <i aria-hidden="true" />
                  </button>
                </div>
                {avoidanceEnabled && (
                  <>
                    <label className="avoidance-select">
                      <span>不想吃</span>
                      <select
                        value={avoidedIngredient}
                        onChange={(event) => {
                          setAvoidedIngredient(event.target.value as AvoidedIngredient);
                          setMeal(null);
                        }}
                      >
                        {AVOIDED_INGREDIENTS.map((ingredient) => (
                          <option key={ingredient} value={ingredient}>{ingredient}</option>
                        ))}
                      </select>
                    </label>
                    <p className="avoidance-note">仅按菜谱已知食材筛选；严重过敏请向商家确认交叉接触风险，口味型忌口也建议在备注中说明。</p>
                  </>
                )}
              </div>
            </div>
          </details>

          <button className="decision-button" type="button" onClick={makeDecision}>
            <span>{meal ? "换一个答案" : "替我拍板"}</span>
            <i aria-hidden="true">→</i>
          </button>
          <p className="microcopy">
            <span aria-hidden="true">✦</span>
            不列清单，只给今天的一个答案
          </p>
        </div>
      </section>

      <section className={`result-section ${meal ? "has-result" : ""}`} aria-live="polite">
        {meal ? (
          <article className="result-card" key={meal.id}>
            <div className="result-aside" aria-hidden="true">
              <span>今日签</span>
              <strong>{meal.mode === "delivery" ? "外" : meal.method}</strong>
              <i />
              <small>刚刚好</small>
            </div>

            <div className="result-main">
              <div className="result-kicker">
                <span>{meal.mode === "delivery" ? "点外卖" : "自己做"}</span>
                <p>
                  <span className="meal-time-icon" aria-hidden="true" />
                  约 {meal.time}
                </p>
              </div>

              <h2>{meal.name}</h2>
              <p className="meal-subtitle">{meal.subtitle}</p>
              <p className="meal-reason">{meal.reason}</p>

              <div className="tag-row">
                {meal.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              {nutrition && (
                <details
                  className="nutrition-card"
                  open={nutritionOpen}
                  onToggle={(event) => setNutritionOpen(event.currentTarget.open)}
                >
                  <summary>
                    <strong>单份营养估算</strong>
                    <span className="details-action">展开</span>
                  </summary>
                  <div className="nutrition-content">
                    <div className="nutrition-row">
                      <div>
                        <strong>主菜配菜：约 {nutrition.servingWeight}g</strong>
                        <span>按默认食材用量估算</span>
                      </div>
                      <dl>
                        <div><dt>蛋白质</dt><dd>{nutrition.protein}g</dd></div>
                        <div><dt>碳水</dt><dd>{nutrition.carbs}g</dd></div>
                        <div><dt>脂肪</dt><dd>{nutrition.fat}g</dd></div>
                      </dl>
                    </div>
                    {nutrition.rice && (
                      <div className="nutrition-row nutrition-rice">
                        <div>
                          <strong>白米饭：熟重约 {nutrition.rice.servingWeight}g</strong>
                          <span>已从主菜配菜中单独拆分</span>
                        </div>
                        <dl>
                          <div><dt>蛋白质</dt><dd>{nutrition.rice.protein}g</dd></div>
                          <div><dt>碳水</dt><dd>{nutrition.rice.carbs}g</dd></div>
                          <div><dt>脂肪</dt><dd>{nutrition.rice.fat}g</dd></div>
                        </dl>
                      </div>
                    )}
                  </div>
                </details>
              )}

              {meal.mode === "delivery" ? (
                <details
                  className="detail-panel delivery-panel collapsible-panel"
                  open={detailsOpen}
                  onToggle={(event) => setDetailsOpen(event.currentTarget.open)}
                >
                  <summary className="detail-heading">
                    <span>下单这样选</span>
                    <div className="cooking-summary-meta">
                      <strong>{meal.format}</strong>
                      <span className="collapsible-toggle" aria-hidden="true" />
                    </div>
                  </summary>
                  <div className="collapsible-content">
                    <p className="order-extra">{meal.orderExtra}</p>
                    <div className="order-note">
                      <div>
                        <p className="detail-label">下单备注</p>
                        <strong>“{ORDER_NOTE}”</strong>
                      </div>
                      <button type="button" onClick={copyOrderNote}>
                        {copied ? "已复制 ✓" : "复制备注"}
                      </button>
                    </div>
                    <button
                      className="delivery-action"
                      type="button"
                      onClick={() => {
                        setDeliveryStatus(null);
                        setPlatformPickerOpen(true);
                      }}
                    >
                      去下单
                    </button>
                    {deliveryStatus && (
                      <p className="delivery-status" role="status">{deliveryStatus}</p>
                    )}
                    {deliveryText && (
                      <label className="delivery-copy-text">
                        <span>已准备的下单内容</span>
                        <textarea readOnly value={deliveryText} />
                      </label>
                    )}
                  </div>
                </details>
              ) : (
                <CookingDetails
                  meal={meal}
                  open={detailsOpen}
                  onToggle={setDetailsOpen}
                />
              )}

              <button className="reroll-button" type="button" onClick={makeDecision}>
                <span aria-hidden="true">↻</span>
                这个不对胃口，再来一个
              </button>
            </div>
          </article>
        ) : (
          <div className="empty-result" aria-hidden="true">
            <div className="empty-result-content">
              <div className="bowl">
                <i className="steam steam-one" />
                <i className="steam steam-two" />
                <i className="steam steam-three" />
                <div className="bowl-rim" />
                <div className="bowl-body" />
              </div>
              <div className="empty-result-copy">
                <span>等你拍板</span>
                <p>选好方式，今天的午餐答案就会出现在这里。</p>
              </div>
            </div>
          </div>
        )}
      </section>

      {platformPickerOpen && meal?.mode === "delivery" && (
        <div className="platform-picker-backdrop" role="presentation">
          <section
            className="platform-picker"
            role="dialog"
            aria-modal="true"
            aria-labelledby="platform-picker-title"
          >
            <div>
              <p className="detail-label">复制并继续</p>
              <h2 id="platform-picker-title">去哪个平台下单？</h2>
              <p>将复制“{meal.name}”和下单备注，再按平台提示继续。</p>
            </div>
            <div className="platform-options">
              {DELIVERY_PLATFORMS.map((platform) => (
                <button key={platform.id} type="button" onClick={() => chooseDeliveryPlatform(platform)}>
                  <strong>{platform.name}</strong>
                  <span>{platform.guide}</span>
                </button>
              ))}
            </div>
            <button className="platform-cancel" type="button" onClick={() => setPlatformPickerOpen(false)}>
              先不下单
            </button>
          </section>
        </div>
      )}

      <footer>
        <p>好好吃饭，是今天最小也最确定的事。</p>
        <a
          className="feedback-link"
          href="https://docs.qq.com/form/page/DTEJjS0NRQWp6ZnZV"
          target="_blank"
          rel="noreferrer"
        >
          意见反馈
        </a>
      </footer>
    </main>
  );
}
