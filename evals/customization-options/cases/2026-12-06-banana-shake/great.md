```json
{
  "juice_name": "Banana Milk Shake",
  "sizes": [
    { "name": "Regular", "serving_ml": 300, "price_pkr": 350, "scale": 1, "is_default": true },
    { "name": "Large", "serving_ml": 450, "price_pkr": 480, "scale": 1.5 }
  ],
  "groups": [
    {
      "name": "Bananas", "type": "quantity", "min": 1, "max": 3,
      "options": [
        {
          "name": "Banana", "price_delta_pkr": 60, "default_qty": 1, "min_qty": 1, "max_qty": 3, "included_qty": 1,
          "scales_with_size": false,
          "nutrition_delta": { "calories_kcal": 105, "sugar_g": 14.4, "added_sugar_g": 0, "carbs_g": 27, "protein_g": 1.3, "fat_g": 0.4, "fiber_g": 3.1 },
          "allergens": [], "source": "USDA FoodData Central, banana raw, 1 medium (about 118 g), approximate. Checked 2026-12-06."
        }
      ]
    },
    {
      "name": "Milk", "type": "single", "min": 1, "max": 1,
      "options": [
        {
          "name": "Full cream milk", "price_delta_pkr": 0, "is_default": true, "scales_with_size": true,
          "nutrition_delta": { "calories_kcal": 150, "sugar_g": 12, "added_sugar_g": 0, "carbs_g": 12, "protein_g": 8, "fat_g": 8, "fiber_g": 0 },
          "allergens": ["milk"], "not_vegan": true, "source": "USDA FoodData Central, whole milk, 250 ml, approximate. Checked 2026-12-06."
        },
        {
          "name": "Low-fat milk", "price_delta_pkr": 0, "scales_with_size": true,
          "nutrition_delta": { "calories_kcal": 122, "sugar_g": 12, "added_sugar_g": 0, "carbs_g": 12, "protein_g": 8, "fat_g": 5, "fiber_g": 0 },
          "allergens": ["milk"], "not_vegan": true, "source": "USDA FoodData Central, 2% milk, 250 ml, approximate. Checked 2026-12-06."
        }
      ]
    },
    {
      "name": "Sweetness (added sugar)", "type": "single", "min": 1, "max": 1,
      "options": [
        { "name": "No sugar (0 g)", "price_delta_pkr": 0, "scales_with_size": true, "nutrition_delta": { "calories_kcal": 0, "sugar_g": 0, "added_sugar_g": 0, "carbs_g": 0, "protein_g": 0, "fat_g": 0, "fiber_g": 0 }, "allergens": [], "source": "Zero added sugar" },
        { "name": "Less sweet (1 tsp, about 4 g)", "price_delta_pkr": 0, "scales_with_size": true, "nutrition_delta": { "calories_kcal": 16, "sugar_g": 4, "added_sugar_g": 4, "carbs_g": 4, "protein_g": 0, "fat_g": 0, "fiber_g": 0 }, "allergens": [], "source": "White sugar about 4 g and 16 kcal per tsp, approximate" },
        { "name": "Regular (2 tsp, about 8 g)", "price_delta_pkr": 0, "is_default": true, "scales_with_size": true, "nutrition_delta": { "calories_kcal": 32, "sugar_g": 8, "added_sugar_g": 8, "carbs_g": 8, "protein_g": 0, "fat_g": 0, "fiber_g": 0 }, "allergens": [], "source": "White sugar about 4 g and 16 kcal per tsp, approximate" },
        { "name": "Extra sweet (3 tsp, about 12 g)", "price_delta_pkr": 0, "scales_with_size": true, "nutrition_delta": { "calories_kcal": 48, "sugar_g": 12, "added_sugar_g": 12, "carbs_g": 12, "protein_g": 0, "fat_g": 0, "fiber_g": 0 }, "allergens": [], "source": "White sugar about 4 g and 16 kcal per tsp, approximate" }
      ]
    },
    {
      "name": "Ice", "type": "single", "min": 1, "max": 1,
      "options": [
        { "name": "No ice", "price_delta_pkr": 0, "scales_with_size": false, "nutrition_delta": { "calories_kcal": 0, "sugar_g": 0, "added_sugar_g": 0, "carbs_g": 0, "protein_g": 0, "fat_g": 0, "fiber_g": 0 }, "allergens": [], "source": "Water, no nutrition" },
        { "name": "Less ice", "price_delta_pkr": 0, "scales_with_size": false, "nutrition_delta": { "calories_kcal": 0, "sugar_g": 0, "added_sugar_g": 0, "carbs_g": 0, "protein_g": 0, "fat_g": 0, "fiber_g": 0 }, "allergens": [], "source": "Water, no nutrition" },
        { "name": "Regular ice", "price_delta_pkr": 0, "is_default": true, "scales_with_size": false, "nutrition_delta": { "calories_kcal": 0, "sugar_g": 0, "added_sugar_g": 0, "carbs_g": 0, "protein_g": 0, "fat_g": 0, "fiber_g": 0 }, "allergens": [], "source": "Water, no nutrition" }
      ]
    }
  ],
  "presets": [
    { "name": "Low sugar", "selections": [
      { "group": "Bananas", "option": "Banana", "qty": 1 },
      { "group": "Milk", "option": "Low-fat milk", "qty": 1 },
      { "group": "Sweetness (added sugar)", "option": "No sugar (0 g)", "qty": 1 },
      { "group": "Ice", "option": "Regular ice", "qty": 1 }
    ] },
    { "name": "Extra banana", "selections": [
      { "group": "Bananas", "option": "Banana", "qty": 2 },
      { "group": "Milk", "option": "Full cream milk", "qty": 1 },
      { "group": "Sweetness (added sugar)", "option": "Less sweet (1 tsp, about 4 g)", "qty": 1 },
      { "group": "Ice", "option": "Less ice", "qty": 1 }
    ] }
  ],
  "ticket_line_example": "Banana Milk Shake, Large: 2 bananas, less sweet (1 tsp), low-fat milk, no ice"
}
```
