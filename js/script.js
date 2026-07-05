const recipes = [
  {
    title: "Caprese Sandwich",
    description: "Fresh Italian sandwich with mozzarella, tomato, and basil",
    rating: "4.5",
    reviews: "(189 reviews)",
    difficulty: "Easy",
    cuisine: "Italian",
    prepTime: "10 min",
    cookTime: "5 min",
    servings: "2 people",
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&auto=format&fit=crop&q=80",
    ingredients: [
      "1 ciabatta bread",
      "200g fresh mozzarella, sliced",
      "2 large tomatoes, sliced",
      "Fresh basil leaves",
      "3 tablespoons pesto",
      "2 tablespoons balsamic glaze",
      "Olive oil",
      "Salt and pepper",
    ],
    instructions: [
      "Slice ciabatta bread in half horizontally.",
      "Toast bread lightly until just crispy.",
      "Spread pesto on both sides of bread.",
      "Layer mozzarella slices, tomato slices, and fresh basil leaves.",
      "Drizzle with olive oil and balsamic glaze. Season with salt and pepper.",
    ],
    nutrition: {
      calories: "480 kcal",
      protein: "22g",
      carbs: "48g",
      fat: "22g",
      fiber: "3g",
      sodium: "680mg",
    },
    tips: [
      "Use ripe, in-season tomatoes for best flavor.",
      "Buffalo mozzarella is traditional but harder to slice.",
      "Toast bread lightly - not too crispy.",
      "Add prosciutto or salami for a heartier sandwich.",
    ],
  },
  {
    title: "Chicken Alfredo Pasta",
    description:
      "Rich and creamy pasta tossed with tender grilled chicken breast",
    rating: "4.8",
    reviews: "(342 reviews)",
    difficulty: "Medium",
    cuisine: "Italian",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "4 people",
    image:
      "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=600&auto=format&fit=crop&q=80",
    ingredients: [
      "400g Fettuccine pasta",
      "2 grilled chicken breasts, sliced",
      "2 cups heavy cream",
      "1 cup grated Parmesan cheese",
      "4 tablespoons butter",
      "3 cloves garlic, minced",
      "Salt and black pepper to taste",
    ],
    instructions: [
      "Cook fettuccine in boiling salted water according to package directions.",
      "In a large pan, melt butter over medium heat and sauté minced garlic for 1 minute.",
      "Add heavy cream and bring to a simmer, let it cook for 5 minutes.",
      "Stir in Parmesan cheese until completely melted and smooth.",
      "Toss the drained pasta and sliced chicken into the sauce. Season with pepper.",
    ],
    nutrition: {
      calories: "720 kcal",
      protein: "38g",
      carbs: "62g",
      fat: "34g",
      fiber: "2g",
      sodium: "810mg",
    },
    tips: [
      "Save a cup of pasta water to thin out the sauce if it gets too thick.",
      "Freshly grated Parmesan melts much better than pre-packaged cheese.",
    ],
  },
  {
    title: "Beef Tacos",
    description:
      "Classic Mexican tacos with seasoned beef, fresh salsa, and cheese",
    rating: "4.7",
    reviews: "(256 reviews)",
    difficulty: "Easy",
    cuisine: "Mexican",
    prepTime: "10 min",
    cookTime: "15 min",
    servings: "3 people",
    image:
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&auto=format&fit=crop&q=80",
    ingredients: [
      "500g ground beef",
      "1 packet taco seasoning",
      "8 taco shells (hard or soft)",
      "1 cup shredded lettuce",
      "1 cup diced tomatoes",
      "1 cup shredded cheddar cheese",
      "Sour cream and guacamole for serving",
    ],
    instructions: [
      "Brown the ground beef in a skillet over medium-high heat; drain excess fat.",
      "Add taco seasoning and water according to packet instructions; simmer for 5 minutes.",
      "Warm taco shells in the oven at 180°C for 5 minutes.",
      "Assemble tacos by layering beef, lettuce, tomatoes, and cheese inside each shell.",
      "Top with a dollop of sour cream and guacamole as desired.",
    ],
    nutrition: {
      calories: "390 kcal",
      protein: "26g",
      carbs: "22g",
      fat: "18g",
      fiber: "4g",
      sodium: "640mg",
    },
    tips: [
      "Warm the taco shells to prevent them from breaking apart easily.",
      "Squeeze fresh lime juice over the beef right before serving for extra brightness.",
    ],
  },
  {
    title: "Vegetarian Sushi Roll",
    description:
      "Healthy and refreshing sushi rolls stuffed with avocado, cucumber, and carrot",
    rating: "4.4",
    reviews: "(98 reviews)",
    difficulty: "Hard",
    cuisine: "Japanese",
    prepTime: "30 min",
    cookTime: "15 min",
    servings: "2 people",
    image:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&auto=format&fit=crop&q=80",
    ingredients: [
      "2 cups sushi rice",
      "3 tablespoons rice vinegar",
      "Nori (seaweed) sheets",
      "1 avocado, sliced",
      "1 cucumber, cut into matchsticks",
      "1 carrot, cut into matchsticks",
      "Soy sauce and pickled ginger",
    ],
    instructions: [
      "Rinse and cook sushi rice, then season it with rice vinegar and let it cool.",
      "Place a nori sheet shiny side down on a bamboo sushi rolling mat.",
      "Spread a thin layer of rice over the nori, leaving 1 cm clear at the top edge.",
      "Arrange avocado, cucumber, and carrot lines across the center of the rice.",
      "Roll tightly using the mat, wet the top edge to seal, then slice into 8 pieces.",
    ],
    nutrition: {
      calories: "290 kcal",
      protein: "6g",
      carbs: "54g",
      fat: "5g",
      fiber: "6g",
      sodium: "420mg",
    },
    tips: [
      "Keep your hands wet with vinegared water to prevent rice from sticking to your fingers.",
      "Use a very sharp knife wiped with a damp cloth to get clean slices.",
    ],
  },
  {
    title: "Greek Salad",
    description:
      "Crisp and traditional Greek salad loaded with feta, olives, and red onion",
    rating: "4.6",
    reviews: "(150 reviews)",
    difficulty: "Easy",
    cuisine: "Greek",
    prepTime: "10 min",
    cookTime: "0 min",
    servings: "2 people",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&auto=format&fit=crop&q=80",
    ingredients: [
      "3 large tomatoes, chopped",
      "1 English cucumber, sliced",
      "1 small red onion, thinly sliced",
      "1/2 cup Kalamata olives",
      "200g Feta cheese block",
      "4 tablespoons extra virgin olive oil",
      "1 teaspoon dried oregano",
      "Salt to taste",
    ],
    instructions: [
      "Place the chopped tomatoes, cucumber, and red onion into a large salad bowl.",
      "Add the Kalamata olives to the vegetable mixture.",
      "Drizzle the entire salad generously with extra virgin olive oil.",
      "Place the block of feta cheese right on top (or crumble it if preferred).",
      "Sprinkle with dried oregano and a pinch of salt before tossing gently.",
    ],
    nutrition: {
      calories: "310 kcal",
      protein: "8g",
      carbs: "11g",
      fat: "26g",
      fiber: "3g",
      sodium: "720mg",
    },
    tips: [
      "Do not over-cook or modify; Greek salad relies completely on the freshness of ingredients.",
      "Use high-quality Greek extra virgin olive oil for the authentic taste.",
    ],
  },
  {
    title: "Chicken Tikka Masala",
    description:
      "Tender roasted chicken chunks in a spicy, luxurious creamy tomato sauce",
    rating: "4.9",
    reviews: "(512 reviews)",
    difficulty: "Medium",
    cuisine: "Indian",
    prepTime: "20 min",
    cookTime: "25 min",
    servings: "4 people",
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&auto=format&fit=crop&q=80",
    ingredients: [
      "800g boneless chicken thighs, cubed",
      "1 cup plain yogurt",
      "2 tablespoons garam masala",
      "1 large onion, finely chopped",
      "1 can (400g) tomato puree",
      "1 cup heavy cream",
      "4 cloves garlic & 1 inch ginger, pasted",
    ],
    instructions: [
      "Marinate chicken with yogurt, garlic-ginger paste, and spices for at least 1 hour.",
      "Sear the chicken cubes in a hot skillet until charred on all sides; set aside.",
      "In the same pan, cook chopped onions, then add tomato puree and remaining spices.",
      "Pour in heavy cream, bring to a low simmer, and return the chicken to the sauce.",
      "Simmer for another 10 minutes until chicken is cooked through. Serve with Naan.",
    ],
    nutrition: {
      calories: "580 kcal",
      protein: "42g",
      carbs: "16g",
      fat: "38g",
      fiber: "3g",
      sodium: "890mg",
    },
    tips: [
      "Marinating the chicken overnight makes it incredibly tender.",
      "Serve with basmati rice or fresh garlic naan bread.",
    ],
  },
  {
    title: "Margherita Pizza",
    description:
      "Simple classic pizza with rich tomato sauce, fresh mozzarella, and basil",
    rating: "4.7",
    reviews: "(420 reviews)",
    difficulty: "Medium",
    cuisine: "Italian",
    prepTime: "15 min",
    cookTime: "10 min",
    servings: "3 people",
    image:
      "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=600&auto=format&fit=crop&q=80",
    ingredients: [
      "1 pre-made pizza dough",
      "1/2 cup tomato sauce",
      "150g fresh mozzarella cheese",
      "Fresh basil leaves",
      "1 tablespoon olive oil",
      "Salt to taste",
    ],
    instructions: [
      "Preheat your oven to its maximum temperature (around 240°C-250°C).",
      "Roll out the pizza dough onto a floured surface or baking tray.",
      "Spread the tomato sauce evenly, leaving a small border for the crust.",
      "Tear the fresh mozzarella into pieces and scatter them over the sauce.",
      "Bake for 8-10 minutes until the crust is golden. Top with fresh basil and olive oil immediately.",
    ],
    nutrition: {
      calories: "610 kcal",
      protein: "24g",
      carbs: "78g",
      fat: "18g",
      fiber: "4g",
      sodium: "950mg",
    },
    tips: [
      "Bake the pizza on the lowest rack of the oven to ensure a crispy bottom crust.",
      "Add the fresh basil only after the pizza comes out of the oven so it doesn't burn.",
    ],
  },
  {
    title: "Pancake Stack",
    description:
      "Fluffy, golden American-style pancakes served with syrup and fresh berries",
    rating: "4.6",
    reviews: "(310 reviews)",
    difficulty: "Easy",
    cuisine: "American",
    prepTime: "10 min",
    cookTime: "15 min",
    servings: "3 people",
    image:
      "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&auto=format&fit=crop&q=80",
    ingredients: [
      "1.5 cups all-purpose flour",
      "3.5 teaspoons baking powder",
      "1 tablespoon white sugar",
      "1.25 cups milk",
      "1 egg",
      "3 tablespoons butter, melted",
      "Maple syrup and berries for topping",
    ],
    instructions: [
      "In a large bowl, sift together the flour, baking powder, sugar, and a pinch of salt.",
      "Make a well in the center and pour in the milk, egg, and melted butter; mix until smooth.",
      "Heat a lightly oiled griddle or frying pan over medium-high heat.",
      "Pour batter onto the griddle. Flip when bubbles pop on the surface and cook until golden brown.",
      "Serve hot stacked up high with maple syrup poured over the top.",
    ],
    nutrition: {
      calories: "350 kcal",
      protein: "9g",
      carbs: "52g",
      fat: "11g",
      fiber: "2g",
      sodium: "480mg",
    },
    tips: [
      "Do not over-mix the batter, a few lumps are perfectly fine and make it fluffier.",
      "Wait until you see small bubbles forming on the top before flipping the pancake.",
    ],
  },
  {
    title: "Shrimp Stir-Fry",
    description:
      "Quick and colorful stir-fry with plump shrimp and fresh vegetables",
    rating: "4.5",
    reviews: "(115 reviews)",
    difficulty: "Easy",
    cuisine: "Asian",
    prepTime: "15 min",
    cookTime: "10 min",
    servings: "2 people",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&auto=format&fit=crop&q=80",
    ingredients: [
      "400g large shrimp, peeled and deveined",
      "1 broccoli head, cut into florets",
      "1 bell pepper, sliced",
      "2 tablespoons soy sauce",
      "1 tablespoon sesame oil",
      "2 cloves garlic, minced",
      "1 teaspoon grated ginger",
    ],
    instructions: [
      "Heat sesame oil in a large wok or skillet over high heat.",
      "Add shrimp, minced garlic, and ginger; cook for 3 minutes until shrimp turn pink, then remove.",
      "Add broccoli and bell peppers to the same hot skillet; stir-fry for 4-5 minutes until crisp-tender.",
      "Return shrimp to the skillet and pour the soy sauce over everything.",
      "Toss well for another 1 minute to heat through, then serve immediately over rice.",
    ],
    nutrition: {
      calories: "280 kcal",
      protein: "28g",
      carbs: "14g",
      fat: "9g",
      fiber: "4g",
      sodium: "760mg",
    },
    tips: [
      "Have all your ingredients chopped and ready next to the stove before you start cooking.",
      "Cook over very high heat quickly so the vegetables stay bright and crunchy.",
    ],
  },
  {
    title: "Cheeseburger & Fries",
    description:
      "Juicy beef patty topped with melted cheddar cheese in a toasted brioche bun",
    rating: "4.8",
    reviews: "(490 reviews)",
    difficulty: "Medium",
    cuisine: "American",
    prepTime: "15 min",
    cookTime: "15 min",
    servings: "2 people",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80",
    ingredients: [
      "400g ground beef (80/20 blend)",
      "2 brioche burger buns",
      "2 slices Cheddar cheese",
      "Lettuce leaves and tomato slices",
      "Burger sauce (mayo, ketchup, relish mix)",
      "2 large potatoes, cut into fries",
    ],
    instructions: [
      "Toss the cut potatoes in oil and salt, then air-fry or bake at 200°C for 20 minutes.",
      "Divide beef into two patties, season both sides generously with salt and pepper.",
      "Cook patties in a hot cast-iron skillet for 3-4 minutes on each side.",
      "Place a slice of cheese on each patty during the last minute of cooking; cover to melt.",
      "Toast the buns, spread burger sauce, add lettuce, tomato, and the cheesy beef patty.",
    ],
    nutrition: {
      calories: "850 kcal",
      protein: "45g",
      carbs: "65g",
      fat: "42g",
      fiber: "5g",
      sodium: "1100mg",
    },
    tips: [
      "Don't press down on the burger patty with your spatula while cooking, or you'll lose the juices.",
      "Let the cooked burger patties rest for 2 minutes before assembling to lock in the flavor.",
    ],
  },
  {
    title: "Chocolate Lava Cake",
    description:
      "Decadent chocolate cake with a rich, warm molten chocolate center",
    rating: "4.9",
    reviews: "(280 reviews)",
    difficulty: "Hard",
    cuisine: "French",
    prepTime: "15 min",
    cookTime: "12 min",
    servings: "2 people",
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&auto=format&fit=crop&q=80",
    ingredients: [
      "100g high-quality dark chocolate",
      "90g butter",
      "2 whole eggs + 2 egg yolks",
      "1/4 cup sugar",
      "2 tablespoons all-purpose flour",
      "Powdered sugar for dusting",
    ],
    instructions: [
      "Preheat oven to 200°C. Butter two ramekins and dust them lightly with cocoa powder.",
      "Melt the dark chocolate and butter together in a heatproof bowl over simmering water.",
      "In a separate bowl, whisk whole eggs, yolks, and sugar together until pale and thick.",
      "Gently fold the melted chocolate mixture and flour into the whisked eggs until combined.",
      "Divide into ramekins and bake exactly 11-13 minutes. The edges should be firm but center soft.",
    ],
    nutrition: {
      calories: "430 kcal",
      protein: "7g",
      carbs: "38g",
      fat: "28g",
      fiber: "3g",
      sodium: "190mg",
    },
    tips: [
      "Baking time is critical; even 1 minute too long will turn the molten center into solid cake.",
      "Serve immediately with a scoop of cold vanilla ice cream for the perfect contrast.",
    ],
  },
];

let currentRecipeIndex = 0;

const recipeImage = document.getElementById("recipe-image");
const recipeRating = document.getElementById("recipe-rating");
const recipeReviews = document.getElementById("recipe-reviews");
const prepTime = document.getElementById("prep-time");
const cookTime = document.getElementById("cook-time");
const servings = document.getElementById("servings");
const tagDifficulty = document.getElementById("tag-difficulty");
const tagCuisine = document.getElementById("tag-cuisine");
const recipeTitle = document.getElementById("recipe-title");
const recipeDescription = document.getElementById("recipe-description");

const ingredientsList = document.getElementById("ingredients-list");
const instructionsList = document.getElementById("instructions-list");
const nutritionList = document.getElementById("nutrition-list");
const tipsList = document.getElementById("tips-list");
const btnNext = document.getElementById("btn-next");

function displayRecipe(index) {
  const recipe = recipes[index];

  recipeImage.src = recipe.image;
  recipeImage.alt = recipe.title;
  recipeRating.textContent = recipe.rating;
  recipeReviews.textContent = recipe.reviews;
  prepTime.textContent = recipe.prepTime;
  cookTime.textContent = recipe.cookTime;
  servings.textContent = recipe.servings;
  tagDifficulty.textContent = recipe.difficulty;
  tagCuisine.textContent = recipe.cuisine;
  recipeTitle.textContent = recipe.title;
  recipeDescription.textContent = recipe.description;

  ingredientsList.innerHTML = "";
  recipe.ingredients.forEach((ing, i) => {
    ingredientsList.innerHTML += `
            <li class="d-flex align-items-center">
                <span class="number-circle">${i + 1}</span>
                <span class="text-dark fw-medium">${ing}</span>
            </li>
        `;
  });

  instructionsList.innerHTML = "";
  recipe.instructions.forEach((step, i) => {
    instructionsList.innerHTML += `
            <div class="d-flex align-items-start mb-2">
                <span class="number-circle mt-1">${i + 1}</span>
                <p class="mb-0 text-secondary fs-6 pt-1">${step}</p>
            </div>
        `;
  });

  nutritionList.innerHTML = "";
  const nutriKeys = Object.keys(recipe.nutrition);
  const icons = {
    calories: "fa-fire",
    protein: "fa-dumbbell",
    carbs: "fa-wheat-awn",
    fat: "fa-droplet",
    fiber: "fa-seedling",
    sodium: "fa-cube",
  };

  nutriKeys.forEach((key) => {
    nutritionList.innerHTML += `
            <div class="col-6 col-md-4">
                <div class="nutri-card d-flex align-items-center gap-2">
                    <i class="fa-solid ${icons[key] || "fa-chart-simple"} text-secondary"></i>
                    <div>
                        <small class="text-capitalize text-muted d-block" style="font-size:0.75rem;">${key}</small>
                        <strong class="text-dark">${recipe.nutrition[key]}</strong>
                    </div>
                </div>
            </div>
        `;
  });

  tipsList.innerHTML = "";
  recipe.tips.forEach((tip) => {
    tipsList.innerHTML += `
            <div class="tip-item d-flex align-items-center gap-2 mb-2">
                <i class="fa-solid fa-circle-check text-warning"></i>
                <span class="text-dark small fw-medium">${tip}</span>
            </div>
        `;
  });

  const firstTab = document.querySelector(
    '#recipeTabs button[data-bs-target="#ingredients-content"]',
  );
  bootstrap.Tab.getInstance(firstTab)?.show() ||
    new bootstrap.Tab(firstTab).show();
}

function getNextRandomRecipe() {
  let randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * recipes.length);
  } while (randomIndex === currentRecipeIndex);

  currentRecipeIndex = randomIndex;
  displayRecipe(currentRecipeIndex);
}

document.addEventListener("DOMContentLoaded", () => {
  currentRecipeIndex = Math.floor(Math.random() * recipes.length);
  displayRecipe(currentRecipeIndex);

  btnNext.addEventListener("click", getNextRandomRecipe);
});
