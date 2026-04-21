import React, { useEffect, useState } from "react";
/* ─────────────────────────────────────────
   INVENTORY PANEL
───────────────────────────────────────── */
// const INVENTORY_ITEMS = [
//   { name: "Oats",     qty: "500g",  status: "good",     expiry: "Jun 2025" },
//   { name: "Almonds",  qty: "200g",  status: "good",      expiry: "Dec 2025" },
//   { name: "Milk",     qty: "1L",    status: "low",       expiry: "Apr 18"   },
//   { name: "Spinach",  qty: "150g",  status: "expiring",  expiry: "Apr 14"   },
//   { name: "Eggs",     qty: "6 pcs", status: "good",      expiry: "Apr 20"   },
//   { name: "Bananas",  qty: "3 pcs", status: "low",       expiry: "Apr 15"   },
// ];

// const statusStyles = {
//   good:     { border: "border-l-green-500",  badge: "bg-green-100 text-green-800",  label: " Good"     },
//   low:      { border: "border-l-yellow-400", badge: "bg-yellow-100 text-yellow-800",label: " Low"      },
//   expiring: { border: "border-l-red-500",    badge: "bg-red-100 text-red-700",      label: " Expiring" },
// };

const InventoryPanel = ({ orders = [] }) => {

  const safeOrders = Array.isArray(orders) ? orders : [];

  const allProducts = safeOrders.flatMap(order =>
    Array.isArray(order.products) ? order.products : []
  );

  if (allProducts.length === 0) {
    return <div className="text-center text-gray-500">No products found</div>;
  }






  const totalAmount = allProducts.reduce((sum, item) => {
  return sum + (item.price * item.quantity);
}, 0);

  return (
<div >
  <div className="bg-gray-50 border-2 flex justify-center border-green-600 shadow-2xl  h-10 rounded-3xl  w-full mb-3"><h1 className="h-10  font-medium font-sans text-green-600 text-2xl ">Total Amount : ₹ {totalAmount} </h1></div>
  
    <div className="grid grid-cols-2 gap-4">
      {allProducts.map((item, i) => (
        <div key={i} className="bg-white p-4 rounded-xl shadow">
          
          <img
            src={item.image_url}
            alt={item.product_name}
            className="w-full h-32 object-contain"
          />

          <h3 className="font-bold text-gray-800">
            {item.product_name}
          </h3>

          <p className="text-sm text-gray-500">
            {item.product_brand}
          </p>

          <p className="text-sm mt-2">
            Qty: {item.quantity}
          </p>

          <p className="font-bold text-green-700">
            ₹{item.price}
          </p>

        </div>
      ))}
    </div>
    </div>
  );
};
/* ─────────────────────────────────────────
   HEALTH NEWS PANEL
───────────────────────────────────────── */
// const NEWS_ITEMS = [
//   {
//     tag: "Nutrition", color: "bg-green-600",
//     title: "New Study Links Mediterranean Diet to Improved Heart Health",
//     summary: "Researchers found that consistent adherence to a Mediterranean diet reduces cardiovascular risk by up to 30%.",
//     time: "2h ago",
//   },
//   {
//     tag: "Fitness", color: "bg-blue-600",
//     title: "Walking 8,000 Steps Daily Shown to Reduce Mortality Risk",
//     summary: "A large cohort study confirms that reaching 8,000 steps per day provides significant longevity benefits.",
//     time: "5h ago",
//   },
//   {
//     tag: "Research", color: "bg-orange-500",
//     title: "Gut Microbiome's Role in Mental Health Gains Attention",
//     summary: "Emerging evidence suggests gut bacteria diversity strongly correlates with anxiety and depression markers.",
//     time: "1d ago",
//   },
// ];


const NewsPanel = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  //GNEWS API
  // const API_KEY = "b06ecc77eede41082021125e1fcb8bbb";

  //News API
  const API_KEY = "d297aa2c2c6b419ca0c58f7d30a481e3";
  const NEWS_IMAGES = [
  "https://ik.imagekit.io/exsg6lvmx/68117000180-001.png",
  "https://ik.imagekit.io/exsg6lvmx/depositphotos_61877421-stock-photo-fresh-fruit-juice-healthy-drinks.png",
  "https://ik.imagekit.io/exsg6lvmx/ee4a546dadcff11638910db302f59411.png",
  "https://ik.imagekit.io/exsg6lvmx/healthy-roasted-nuts-seeds-granola-handmade-ceramic-bowl-natural-light-192371801.png",
  "https://ik.imagekit.io/exsg6lvmx/WhatsApp%20Image%202026-04-21%20at%2015.28.09%20(6).jpeg",
  "https://ik.imagekit.io/exsg6lvmx/WhatsApp%20Image%202026-04-21%20at%2015.28.09%20(2).jpeg",
  "https://ik.imagekit.io/exsg6lvmx/WhatsApp%20Image%202026-04-21%20at%2015.28.09%20(5).jpeg",
  "https://ik.imagekit.io/exsg6lvmx/WhatsApp%20Image%202026-04-21%20at%2015.28.08%20(3).jpeg",
  "https://ik.imagekit.io/exsg6lvmx/WhatsApp%20Image%202026-04-21%20at%2015.28.09%20(12).jpeg",
  "https://ik.imagekit.io/exsg6lvmx/WhatsApp%20Image%202026-04-21%20at%2015.28.09%20(1).jpeg",
  "https://ik.imagekit.io/exsg6lvmx/WhatsApp%20Image%202026-04-21%20at%2015.28.09%20(4).jpeg",
  "https://ik.imagekit.io/exsg6lvmx/WhatsApp%20Image%202026-04-21%20at%2015.28.08%20(2).jpeg",
  "https://ik.imagekit.io/exsg6lvmx/WhatsApp%20Image%202026-04-21%20at%2015.28.08%20(5).jpeg",
  "https://ik.imagekit.io/exsg6lvmx/WhatsApp%20Image%202026-04-21%20at%2015.28.08%20(4).jpeg",
  "https://ik.imagekit.io/exsg6lvmx/WhatsApp%20Image%202026-04-21%20at%2015.28.08%20(7).jpeg",
  "https://ik.imagekit.io/exsg6lvmx/WhatsApp%20Image%202026-04-21%20at%2015.28.09%20(8).jpeg",
  "https://ik.imagekit.io/exsg6lvmx/WhatsApp%20Image%202026-04-21%20at%2015.28.08%20(1).jpeg",
  "https://ik.imagekit.io/exsg6lvmx/WhatsApp%20Image%202026-04-21%20at%2015.28.09%20(7).jpeg",
  "https://ik.imagekit.io/exsg6lvmx/WhatsApp%20Image%202026-04-21%20at%2015.28.09%20(13).jpeg",
  "https://ik.imagekit.io/exsg6lvmx/WhatsApp%20Image%202026-04-21%20at%2015.28.08.jpeg",
  "https://ik.imagekit.io/exsg6lvmx/WhatsApp%20Image%202026-04-21%20at%2015.28.09%20(11).jpeg"
];

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch(
          `https://newsapi.org/v2/top-headlines?category=health&apiKey=d297aa2c2c6b419ca0c58f7d30a481e3`
        );
        const data = await res.json();

    const formatted = (data.articles || []).map((item, index) => ({
  title: item.title,
  summary: item.description,
  time: new Date(item.publishedAt).toLocaleDateString(),
  url: item.url,
  source: item.source.name,

  // 🔥 add random image
  image: NEWS_IMAGES[Math.floor(Math.random() * NEWS_IMAGES.length)]
}));

        setNews(formatted);
      } catch (err) {
        console.error("Error fetching news:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-extrabold text-green-900 mb-5">
        Health News
      </h2>

      {loading ? (
        <p className="text-gray-500">Loading latest health news...</p>
      ) : news.length === 0 ? (
        <p className="text-gray-500">No news available</p>
      ) : (
        <div className="flex flex-col gap-4">
          {news.map((n, i) => (
            <a
              key={i}
              href={n.url}
              target="_blank"
              rel="noreferrer"
              className="bg-white rounded-2xl p-5 flex items-start gap-4 shadow-sm hover:translate-x-1 transition-transform"
            >
                <img
    src={n.image}
    alt="news"
    className="w-20 h-20 object-cover rounded-lg block"
  />
              <span className="bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-md whitespace-nowrap mt-0.5 shrink-0">
                {n.source}
              </span>

              <div className="flex-1">
                <h3 className="font-bold text-gray-800 mb-1">
                  {n.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {n.summary}
                </p>
              </div>

              <span className="text-xs text-gray-400 whitespace-nowrap">
                {n.time}
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

/* ─────────────────────────────────────────
   RECIPE PANEL
───────────────────────────────────────── */
// const RECIPES = [
//   { name: "Banana Oat Smoothie",   time: "5 min",  cal: "280 kcal", tags: ["Breakfast", "Quick"]   },
//   { name: "Spinach Egg Scramble",  time: "10 min", cal: "320 kcal", tags: ["Protein", "Healthy"]   },
//   { name: "Almond Milk Porridge",  time: "8 min",  cal: "350 kcal",  tags: ["Fibre", "Filling"]     },
//   { name: "Green Smoothie Bowl",   time: "7 min",  cal: "210 kcal",  tags: ["Vegan", "Light"]       },
// ];

// const RecipePanel = () => (
//   <div>
//     <div className="flex items-center justify-between mb-5 flex-wrap gap-2">
//       <h2 className="text-2xl font-extrabold text-green-900">Recipe Recommendations</h2>
//       <span className="text-sm text-gray-400">Based on your inventory</span>
//     </div>

//     <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
//       {RECIPES.map((r, i) => (
//         <div
//           key={i}
//           className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all flex flex-col gap-3"
//         >
//           <span className="text-4xl">{r.icon}</span>
//           <div>
//             <h4 className="font-bold text-gray-800 text-sm mb-1">{r.name}</h4>
//             <div className="flex gap-3 text-xs text-gray-500">
//               <span> {r.time}</span>
//               <span> {r.cal}</span>
//             </div>
//           </div>
//           <div className="flex flex-wrap gap-1">
//             {r.tags.map((t) => (
//               <span key={t} className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">
//                 {t}
//               </span>
//             ))}
//           </div>
//           <button className="mt-auto bg-linear-to-r from-green-500 to-green-700 text-white text-sm font-bold py-2 rounded-lg hover:opacity-90 transition-opacity w-full">
//             View Recipe
//           </button>
//         </div>
//       ))}
//     </div>
//   </div>
// );

const VEG_FALLBACKS = [
  "lentils", "potato", "rice", "tomato", "onion",
  "spinach", "chickpeas", "paneer", "garlic", "ginger"
];

const NON_VEG_FALLBACKS = [
  "chicken", "egg", "lamb", "beef", "salmon"
];

const ALL_FALLBACKS = [...VEG_FALLBACKS, ...NON_VEG_FALLBACKS];

const extractIngredient = (name = "") => {
  const n = name.toLowerCase();
  if (n.includes("milk"))    return "milk";
  if (n.includes("egg"))     return "egg";
  if (n.includes("rice"))    return "rice";
  if (n.includes("wheat"))   return "wheat";
  if (n.includes("dal"))     return "lentils";
  if (n.includes("chicken")) return "chicken";
  if (n.includes("bread"))   return "bread";
  if (n.includes("butter"))  return "butter";
  if (n.includes("potato"))  return "potato";
  if (n.includes("tomato"))  return "tomato";
  if (n.includes("onion"))   return "onion";
  return null;
};


const RecipePanel = ({ orders = [] }) => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [usedIngredient, setUsedIngredient] = useState(null); // ✦ track what was used
  const [isFallback, setIsFallback] = useState(false);  // ✦ was fallback used?

  useEffect(() => {
  const fetchRecipes = async () => {
  try {
    // Step 1 — flatten all products from all orders
    const allProducts = orders.flatMap(order =>
      Array.isArray(order.products) ? order.products : []
    );

    // Step 2 — extract ingredients from ALL products
    const ingredients = allProducts
      .map(item => extractIngredient(item.product_name))
      .filter(Boolean);

    // Step 3 — pick ingredient or fall back to random from pool
    let ingredient;
    let fallback = false;

    if (ingredients.length > 0) {
      ingredient = ingredients[Math.floor(Math.random() * ingredients.length)];
    } else {
      ingredient = ALL_FALLBACKS[Math.floor(Math.random() * ALL_FALLBACKS.length)];
      fallback = true;
    }

    setUsedIngredient(ingredient);
    setIsFallback(fallback);

    // Step 4 — fetch by ingredient
    const ingredientRes = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
    );
    const ingredientData = await ingredientRes.json();
    const ingredientMeals = ingredientData.meals ?? [];

    // Step 5 — fetch full details for each meal (max 10, runs in parallel)
    const detailPromises = ingredientMeals.slice(0, 10).map(meal =>
      fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal.idMeal}`)
        .then(r => r.json())
        .then(d => d.meals?.[0])
    );

    const detailedMeals = await Promise.all(detailPromises);

    // Step 6 — keep only Indian meals
    const indianMeals = detailedMeals.filter(m => m?.strArea === "Indian");

    // Step 7 — if no Indian + ingredient overlap, fall back to all Indian meals
    if (indianMeals.length === 0) {
      const fallbackRes = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?a=Indian`
      );
      const fallbackData = await fallbackRes.json();
      setRecipes(fallbackData.meals ?? []);
    } else {
      setRecipes(indianMeals);
    }

  } catch (err) {
    console.error("Recipe API Error:", err);
  } finally {
    setLoading(false);
  }
};

fetchRecipes();
}, [orders]);
  return (
    <div>
      <h2 className="text-2xl font-extrabold text-green-900 mb-1">
        Smart Recipes
      </h2>

      {/* ✦ subtitle changes based on whether fallback was used */}
      {!loading && (
        <p className="text-sm text-gray-500 mb-5">
          {isFallback
            ? "Based on your inventory, here are some popular recipes"
            : `Recipes using ${usedIngredient} from your cart`}
        </p>
      )}

      {loading ? (
        <p>Loading recipes...</p>
      ) : recipes.length === 0 ? (
        <p>No recipes found — try adding more grocery items</p>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {recipes.map((r) => (
            <div key={r.idMeal} className="bg-white p-4 rounded-xl shadow">
              <img
                src={r.strMealThumb}
                alt={r.strMeal}
                className="w-full h-32 object-cover rounded"
              />
              <h3 className="font-bold mt-2">{r.strMeal}</h3>
              <a
                href={`https://www.youtube.com/results?search_query=${r.strMeal}`}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-blue-600 mt-2 inline-block"
              >
                Watch Recipe
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};


/* ─────────────────────────────────────────
   PRODUCT COMPARISON PANEL
───────────────────────────────────────── */
const COMPARISON_ROWS = [
  ["Calories", "149 kcal", "120 kcal", "39 kcal"],
  ["Protein",  "8g",       "3g",       "1g"     ],
  ["Fat",      "8g",       "5g",       "2.5g"   ],
  ["Carbs",    "12g",      "16g",      "3.5g"   ],
  ["Calcium",  "276mg",    "350mg",    "482mg"  ],
  ["Sugar",    "12g",      "7g",       "1g"     ],
];

const ComparisonPanel = () => (
  <div>
    <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
      <h2 className="text-2xl font-extrabold text-green-900">Product Comparison</h2>
      <button className="bg-linear-to-r from-green-600 to-green-800 text-white text-sm font-bold px-5 py-2 rounded-lg hover:opacity-90 transition-opacity">
        + Compare Products
      </button>
    </div>

    <div className="bg-white rounded-2xl shadow-sm overflow-auto">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-green-50">
            <th className="text-left px-6 py-4 text-green-800 font-extrabold">Nutrient</th>
            <th className="text-left px-6 py-4 text-green-800 font-extrabold">🥛 Whole Milk</th>
            <th className="text-left px-6 py-4 text-green-800 font-extrabold">🌾 Oat Milk</th>
            <th className="text-left px-6 py-4 text-green-800 font-extrabold">🥜 Almond Milk</th>
          </tr>
        </thead>
        <tbody>
          {COMPARISON_ROWS.map(([nutrient, ...vals], i) => (
            <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-green-50/40"}>
              <td className="px-6 py-3 font-bold text-green-900 border-b border-gray-100">{nutrient}</td>
              {vals.map((v, j) => (
                <td key={j} className="px-6 py-3 text-gray-600 border-b border-gray-100">{v}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

/* ─────────────────────────────────────────
   MAIN CONTENT (router)
───────────────────────────────────────── */
const PANELS = {
  inventory:  <InventoryPanel />,
  news:       <NewsPanel />,
  recipe:     <RecipePanel />,
  comparison: <ComparisonPanel />,
};

const MainContent = ({ activeTab = "inventory", orders = [], productsMap = {} }) => {

  const renderPanel = () => {
    switch (activeTab) {
      case "inventory":
        return <InventoryPanel orders={orders} productsMap={productsMap} />;
      case "news":
        return <NewsPanel />;
      case "recipe":
        return <RecipePanel />;
      case "comparison":
        return <ComparisonPanel />;
      default:
        return <InventoryPanel orders={orders} productsMap={productsMap} />;
    }
  };

  return (
    <main className="flex-1 bg-green-50 min-h-[calc(100vh-108px)] p-7">
      <div className="max-w-5xl mx-auto animate-[fadeIn_0.3s_ease]">
        {renderPanel()}
      </div>
    </main>
  );
};

export default MainContent;