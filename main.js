const systemSettings = {
  failProbability: 0.2,
  currentBalance: 0,
};

const menu = [
  {
    id: 1,
    name: "Classic Margherita",
    price: 55,
    inStock: true,
    prepTime: 4000,
    baseCalories: 800,
    cuisine: "Italian",
    potentialAdditions: ["cheese", "olives", "mushrooms"],
  },
  {
    id: 2,
    name: "Pepperoni Feast",
    price: 65,
    inStock: true,
    prepTime: 5000,
    baseCalories: 1100,
    cuisine: "Italian",
    potentialAdditions: ["cheese", "jalapenos", "bacon"],
  },
  {
    id: 3,
    name: "Pizza Bianca",
    price: 60,
    inStock: true,
    prepTime: 4500,
    baseCalories: 950,
    cuisine: "Italian",
    potentialAdditions: ["cheese", "garlic", "pesto"],
  },
  {
    id: 4,
    name: "Mushroom Magic Pizza",
    price: 62,
    inStock: true,
    prepTime: 4800,
    baseCalories: 900,
    cuisine: "Italian",
    potentialAdditions: ["mushrooms", "truffle", "parmesan"],
  },
  {
    id: 5,
    name: "Spicy Volcano Pizza",
    price: 68,
    inStock: true,
    prepTime: 5500,
    baseCalories: 1050,
    cuisine: "Italian",
    potentialAdditions: ["jalapenos", "bacon", "onions"],
  },
  {
    id: 6,
    name: "Greek Style Pizza",
    price: 64,
    inStock: true,
    prepTime: 5000,
    baseCalories: 850,
    cuisine: "Italian",
    potentialAdditions: ["olives", "cheese", "onions"],
  },
  {
    id: 7,
    name: "Pesto Chicken Pizza",
    price: 70,
    inStock: true,
    prepTime: 6000,
    baseCalories: 1150,
    cuisine: "Italian",
    potentialAdditions: ["pesto", "cheese", "garlic"],
  },
  {
    id: 8,
    name: "Truffle Devotion Pizza",
    price: 85,
    inStock: true,
    prepTime: 7000,
    baseCalories: 1200,
    cuisine: "Italian",
    potentialAdditions: ["truffle", "parmesan", "mushrooms"],
  },
  {
    id: 9,
    name: "Veggie Garden Pizza",
    price: 58,
    inStock: true,
    prepTime: 5000,
    baseCalories: 750,
    cuisine: "Italian",
    potentialAdditions: ["mushrooms", "olives", "onions", "pickles"],
  },
  {
    id: 10,
    name: "Four Cheese Pizza",
    price: 72,
    inStock: true,
    prepTime: 5200,
    baseCalories: 1300,
    cuisine: "Italian",
    potentialAdditions: ["cheese", "parmesan"],
  },

  {
    id: 11,
    name: "Classic Beef Burger",
    price: 45,
    inStock: true,
    prepTime: 6000,
    baseCalories: 850,
    cuisine: "American",
    potentialAdditions: ["cheese", "bacon", "pickles", "sauce"],
  },
  {
    id: 12,
    name: "Double Cheese Smash",
    price: 55,
    inStock: true,
    prepTime: 7000,
    baseCalories: 1200,
    cuisine: "American",
    potentialAdditions: ["cheese", "onions", "sauce"],
  },
  {
    id: 13,
    name: "Bacon BBQ Burger",
    price: 58,
    inStock: true,
    prepTime: 7500,
    baseCalories: 1350,
    cuisine: "American",
    potentialAdditions: ["bacon", "cheese", "onions"],
  },
  {
    id: 14,
    name: "Spicy Jalapeno Burger",
    price: 48,
    inStock: true,
    prepTime: 6500,
    baseCalories: 900,
    cuisine: "American",
    potentialAdditions: ["jalapenos", "cheese", "sauce"],
  },
  {
    id: 15,
    name: "Egg & Bacon Breakfast Burger",
    price: 52,
    inStock: true,
    prepTime: 8000,
    baseCalories: 1100,
    cuisine: "American",
    potentialAdditions: ["egg", "bacon", "cheese"],
  },
  {
    id: 16,
    name: "Avocado Chicken Burger",
    price: 50,
    inStock: true,
    prepTime: 7000,
    baseCalories: 800,
    cuisine: "American",
    potentialAdditions: ["avocado", "cheese", "sauce"],
  },
  {
    id: 17,
    name: "Mushroom Swiss Burger",
    price: 54,
    inStock: true,
    prepTime: 6800,
    baseCalories: 950,
    cuisine: "American",
    potentialAdditions: ["mushrooms", "cheese", "onions"],
  },
  {
    id: 18,
    name: "The BBQ Monster",
    price: 75,
    inStock: true,
    prepTime: 10000,
    baseCalories: 1800,
    cuisine: "American",
    potentialAdditions: ["bacon", "cheese", "egg", "sauce"],
  },
  {
    id: 19,
    name: "Crispy Chicken Sando",
    price: 42,
    inStock: true,
    prepTime: 6000,
    baseCalories: 850,
    cuisine: "American",
    potentialAdditions: ["pickles", "sauce", "cheese"],
  },
  {
    id: 20,
    name: "Vegan Beyond Burger",
    price: 56,
    inStock: true,
    prepTime: 7000,
    baseCalories: 700,
    cuisine: "American",
    potentialAdditions: ["avocado", "mushrooms", "pickles"],
  },

  {
    id: 21,
    name: "Beef Tacos (3 count)",
    price: 40,
    inStock: true,
    prepTime: 5000,
    baseCalories: 600,
    cuisine: "Mexican",
    potentialAdditions: ["cheese", "jalapenos", "avocado"],
  },
  {
    id: 22,
    name: "Chicken Burrito XL",
    price: 48,
    inStock: true,
    prepTime: 6500,
    baseCalories: 950,
    cuisine: "Mexican",
    potentialAdditions: ["cheese", "avocado", "sauce"],
  },
  {
    id: 23,
    name: "Cheesy Quesadilla",
    price: 35,
    inStock: true,
    prepTime: 4000,
    baseCalories: 800,
    cuisine: "Mexican",
    potentialAdditions: ["jalapenos", "bacon", "extra_cheese"],
  },
  {
    id: 24,
    name: "Super Nachos Plate",
    price: 50,
    inStock: true,
    prepTime: 5500,
    baseCalories: 1200,
    cuisine: "Mexican",
    potentialAdditions: ["cheese", "jalapenos", "bacon", "avocado"],
  },
  {
    id: 25,
    name: "Spicy Beef Enchiladas",
    price: 52,
    inStock: true,
    prepTime: 7000,
    baseCalories: 1000,
    cuisine: "Mexican",
    potentialAdditions: ["cheese", "sauce"],
  },
  {
    id: 26,
    name: "Fajita Platter Chicken",
    price: 65,
    inStock: true,
    prepTime: 9000,
    baseCalories: 1100,
    cuisine: "Mexican",
    potentialAdditions: ["cheese", "avocado"],
  },
  {
    id: 27,
    name: "Veggie Burrito Bowl",
    price: 44,
    inStock: true,
    prepTime: 5000,
    baseCalories: 650,
    cuisine: "Mexican",
    potentialAdditions: ["avocado", "jalapenos", "corn"],
  },
  {
    id: 28,
    name: "Shrimp Tacos (3 count)",
    price: 55,
    inStock: true,
    prepTime: 6000,
    baseCalories: 550,
    cuisine: "Mexican",
    potentialAdditions: ["avocado", "sauce"],
  },
  {
    id: 29,
    name: "Loaded Potato Wedges",
    price: 30,
    inStock: true,
    prepTime: 4500,
    baseCalories: 750,
    cuisine: "Mexican",
    potentialAdditions: ["cheese", "bacon", "jalapenos"],
  },
  {
    id: 30,
    name: "Mexican Street Corn",
    price: 25,
    inStock: true,
    prepTime: 3500,
    baseCalories: 400,
    cuisine: "Mexican",
    potentialAdditions: ["cheese", "sauce"],
  },

  {
    id: 31,
    name: "Salmon Sushi Set (12pc)",
    price: 90,
    inStock: true,
    prepTime: 12000,
    baseCalories: 650,
    cuisine: "Asian",
    potentialAdditions: ["avocado", "sauce"],
  },
  {
    id: 32,
    name: "Chicken Pad Thai",
    price: 55,
    inStock: true,
    prepTime: 8000,
    baseCalories: 850,
    cuisine: "Asian",
    potentialAdditions: ["egg", "jalapenos"],
  },
  {
    id: 33,
    name: "Beef Ramen Bowl",
    price: 60,
    inStock: true,
    prepTime: 9000,
    baseCalories: 900,
    cuisine: "Asian",
    potentialAdditions: ["egg", "mushrooms", "bacon"],
  },
  {
    id: 34,
    name: "Pork Gyoza (6pc)",
    price: 35,
    inStock: true,
    prepTime: 5000,
    baseCalories: 450,
    cuisine: "Asian",
    potentialAdditions: ["sauce"],
  },
  {
    id: 35,
    name: "Kung Pao Chicken",
    price: 58,
    inStock: true,
    prepTime: 7500,
    baseCalories: 950,
    cuisine: "Asian",
    potentialAdditions: ["peanuts", "sauce"],
  },
  {
    id: 36,
    name: "Sweet and Sour Tofu",
    price: 48,
    inStock: true,
    prepTime: 6500,
    baseCalories: 600,
    cuisine: "Asian",
    potentialAdditions: ["pineapple", "sauce"],
  },
  {
    id: 37,
    name: "Miso Soup Large",
    price: 20,
    inStock: true,
    prepTime: 3000,
    baseCalories: 150,
    cuisine: "Asian",
    potentialAdditions: ["mushrooms", "tofu"],
  },
  {
    id: 38,
    name: "Tempura Shrimp (5pc)",
    price: 65,
    inStock: true,
    prepTime: 7000,
    baseCalories: 550,
    cuisine: "Asian",
    potentialAdditions: ["sauce"],
  },
  {
    id: 39,
    name: "Dim Sum Basket (8pc)",
    price: 50,
    inStock: true,
    prepTime: 8500,
    baseCalories: 500,
    cuisine: "Asian",
    potentialAdditions: ["sauce"],
  },
  {
    id: 40,
    name: "Stir Fry Veggie Delight",
    price: 42,
    inStock: true,
    prepTime: 5500,
    baseCalories: 450,
    cuisine: "Asian",
    potentialAdditions: ["tofu", "sauce", "mushrooms"],
  },

  {
    id: 41,
    name: "Garden Salad",
    price: 32,
    inStock: true,
    prepTime: 3500,
    baseCalories: 250,
    cuisine: "Mediterranean",
    potentialAdditions: ["cheese", "avocado", "olives"],
  },
  {
    id: 42,
    name: "Caesar Salad with Chicken",
    price: 45,
    inStock: true,
    prepTime: 4500,
    baseCalories: 550,
    cuisine: "Mediterranean",
    potentialAdditions: ["parmesan", "egg", "bacon"],
  },
  {
    id: 43,
    name: "Greek Salad Large",
    price: 38,
    inStock: true,
    prepTime: 3000,
    baseCalories: 350,
    cuisine: "Mediterranean",
    potentialAdditions: ["cheese", "olives", "onions"],
  },
  {
    id: 44,
    name: "Caprese Salad",
    price: 42,
    inStock: true,
    prepTime: 3000,
    baseCalories: 400,
    cuisine: "Mediterranean",
    potentialAdditions: ["pesto", "parmesan"],
  },
  {
    id: 45,
    name: "Quinoa Health Bowl",
    price: 48,
    inStock: true,
    prepTime: 5000,
    baseCalories: 450,
    cuisine: "Mediterranean",
    potentialAdditions: ["avocado", "egg", "mushrooms"],
  },
  {
    id: 46,
    name: "Nicoise Salad Supreme",
    price: 55,
    inStock: true,
    prepTime: 6000,
    baseCalories: 600,
    cuisine: "Mediterranean",
    potentialAdditions: ["egg", "olives", "avocado"],
  },
  {
    id: 47,
    name: "Hummus Platter",
    price: 30,
    inStock: true,
    prepTime: 3000,
    baseCalories: 500,
    cuisine: "Mediterranean",
    potentialAdditions: ["olives", "garlic"],
  },
  {
    id: 48,
    name: "Roast Beef Salad",
    price: 52,
    inStock: true,
    prepTime: 5000,
    baseCalories: 550,
    cuisine: "Mediterranean",
    potentialAdditions: ["cheese", "onions"],
  },
  {
    id: 49,
    name: "Waldorf Salad",
    price: 40,
    inStock: true,
    prepTime: 4000,
    baseCalories: 450,
    cuisine: "Mediterranean",
    potentialAdditions: ["pineapple", "pickles"],
  },
  {
    id: 50,
    name: "Falafel Wrap XL",
    price: 35,
    inStock: true,
    prepTime: 5500,
    baseCalories: 650,
    cuisine: "Mediterranean",
    potentialAdditions: ["olives", "sauce"],
  },

  // items 51 to 100
  {
    id: 51,
    name: "Truffle Mushroom Pasta",
    price: 78,
    inStock: true,
    prepTime: 7000,
    baseCalories: 1100,
    cuisine: "Italian",
    potentialAdditions: ["cheese", "garlic", "parmesan"],
  },
  {
    id: 52,
    name: "Spaghetti Carbonara",
    price: 62,
    inStock: true,
    prepTime: 6500,
    baseCalories: 1200,
    cuisine: "Italian",
    potentialAdditions: ["cheese", "garlic", "parmesan"],
  },
  {
    id: 53,
    name: "Lasagna Classico",
    price: 70,
    inStock: true,
    prepTime: 9000,
    baseCalories: 1400,
    cuisine: "Italian",
    potentialAdditions: ["cheese", "garlic", "parmesan"],
  },
  {
    id: 54,
    name: "Seafood Risotto",
    price: 95,
    inStock: true,
    prepTime: 11000,
    baseCalories: 850,
    cuisine: "Italian",
    potentialAdditions: ["cheese", "garlic", "parmesan"],
  },
  {
    id: 55,
    name: "Gnocchi Pesto",
    price: 58,
    inStock: true,
    prepTime: 5500,
    baseCalories: 950,
    cuisine: "Italian",
    potentialAdditions: ["cheese", "garlic", "parmesan"],
  },
  {
    id: 56,
    name: "Fettuccine Alfredo",
    price: 65,
    inStock: true,
    prepTime: 6000,
    baseCalories: 1300,
    cuisine: "Italian",
    potentialAdditions: ["cheese", "garlic", "parmesan"],
  },
  {
    id: 57,
    name: "Penne Arabiata",
    price: 52,
    inStock: true,
    prepTime: 5000,
    baseCalories: 800,
    cuisine: "Italian",
    potentialAdditions: ["cheese", "garlic", "parmesan"],
  },
  {
    id: 58,
    name: "Minestrone Soup",
    price: 28,
    inStock: true,
    prepTime: 4000,
    baseCalories: 300,
    cuisine: "Italian",
    potentialAdditions: ["cheese", "garlic", "parmesan"],
  },
  {
    id: 59,
    name: "Bruschetta Set",
    price: 32,
    inStock: true,
    prepTime: 3000,
    baseCalories: 450,
    cuisine: "Italian",
    potentialAdditions: ["cheese", "garlic", "parmesan"],
  },
  {
    id: 60,
    name: "Chicken Marsala",
    price: 68,
    inStock: true,
    prepTime: 8000,
    baseCalories: 1150,
    cuisine: "Italian",
    potentialAdditions: ["cheese", "garlic", "parmesan"],
  },

  {
    id: 61,
    name: "BBQ Pulled Pork Sando",
    price: 48,
    inStock: true,
    prepTime: 7000,
    baseCalories: 950,
    cuisine: "American",
    potentialAdditions: ["bacon", "cheese", "sauce"],
  },
  {
    id: 62,
    name: "Philly Cheesesteak",
    price: 60,
    inStock: true,
    prepTime: 8000,
    baseCalories: 1250,
    cuisine: "American",
    potentialAdditions: ["bacon", "cheese", "sauce"],
  },
  {
    id: 63,
    name: "Mac and Cheese Large",
    price: 35,
    inStock: true,
    prepTime: 5000,
    baseCalories: 1100,
    cuisine: "American",
    potentialAdditions: ["bacon", "cheese", "sauce"],
  },
  {
    id: 64,
    name: "Buffalo Wings (10pc)",
    price: 50,
    inStock: true,
    prepTime: 7000,
    baseCalories: 1400,
    cuisine: "American",
    potentialAdditions: ["bacon", "cheese", "sauce"],
  },
  {
    id: 65,
    name: "Cobb Salad XXL",
    price: 55,
    inStock: true,
    prepTime: 6000,
    baseCalories: 850,
    cuisine: "American",
    potentialAdditions: ["bacon", "cheese", "sauce"],
  },
  {
    id: 66,
    name: "Loaded Hot Dog",
    price: 25,
    inStock: true,
    prepTime: 4000,
    baseCalories: 600,
    cuisine: "American",
    potentialAdditions: ["bacon", "cheese", "sauce"],
  },
  {
    id: 67,
    name: "Chili Cheese Fries",
    price: 38,
    inStock: true,
    prepTime: 5000,
    baseCalories: 950,
    cuisine: "American",
    potentialAdditions: ["bacon", "cheese", "sauce"],
  },
  {
    id: 68,
    name: "Steak and Eggs",
    price: 85,
    inStock: true,
    prepTime: 9500,
    baseCalories: 1550,
    cuisine: "American",
    potentialAdditions: ["bacon", "cheese", "sauce"],
  },
  {
    id: 69,
    name: "Clam Chowder Bowl",
    price: 32,
    inStock: true,
    prepTime: 4500,
    baseCalories: 500,
    cuisine: "American",
    potentialAdditions: ["bacon", "cheese", "sauce"],
  },
  {
    id: 70,
    name: "Fried Chicken Basket",
    price: 58,
    inStock: true,
    prepTime: 8500,
    baseCalories: 1300,
    cuisine: "American",
    potentialAdditions: ["bacon", "cheese", "sauce"],
  },

  {
    id: 71,
    name: "Fish Tacos (3pc)",
    price: 48,
    inStock: true,
    prepTime: 5500,
    baseCalories: 550,
    cuisine: "Mexican",
    potentialAdditions: ["jalapenos", "avocado", "cheese"],
  },
  {
    id: 72,
    name: "Al Pastor Burrito",
    price: 50,
    inStock: true,
    prepTime: 6500,
    baseCalories: 980,
    cuisine: "Mexican",
    potentialAdditions: ["jalapenos", "avocado", "cheese"],
  },
  {
    id: 73,
    name: "Chicken Enchiladas",
    price: 45,
    inStock: true,
    prepTime: 7000,
    baseCalories: 1050,
    cuisine: "Mexican",
    potentialAdditions: ["jalapenos", "avocado", "cheese"],
  },
  {
    id: 74,
    name: "Nacho Supreme XL",
    price: 55,
    inStock: true,
    prepTime: 6000,
    baseCalories: 1400,
    cuisine: "Mexican",
    potentialAdditions: ["jalapenos", "avocado", "cheese"],
  },
  {
    id: 75,
    name: "Tostada Plate",
    price: 38,
    inStock: true,
    prepTime: 5000,
    baseCalories: 650,
    cuisine: "Mexican",
    potentialAdditions: ["jalapenos", "avocado", "cheese"],
  },
  {
    id: 76,
    name: "Chile Relleno",
    price: 42,
    inStock: true,
    prepTime: 8000,
    baseCalories: 900,
    cuisine: "Mexican",
    potentialAdditions: ["jalapenos", "avocado", "cheese"],
  },
  {
    id: 77,
    name: "Beef Barbacoa Plate",
    price: 65,
    inStock: true,
    prepTime: 9000,
    baseCalories: 1200,
    cuisine: "Mexican",
    potentialAdditions: ["jalapenos", "avocado", "cheese"],
  },
  {
    id: 78,
    name: "Mexican Rice Bowl",
    price: 30,
    inStock: true,
    prepTime: 4500,
    baseCalories: 700,
    cuisine: "Mexican",
    potentialAdditions: ["jalapenos", "avocado", "cheese"],
  },
  {
    id: 79,
    name: "Churros with Chocolate",
    price: 22,
    inStock: true,
    prepTime: 4000,
    baseCalories: 600,
    cuisine: "Mexican",
    potentialAdditions: ["jalapenos", "avocado", "cheese"],
  },
  {
    id: 80,
    name: "Tequila Lime Shrimp",
    price: 72,
    inStock: true,
    prepTime: 7000,
    baseCalories: 450,
    cuisine: "Mexican",
    potentialAdditions: ["jalapenos", "avocado", "cheese"],
  },

  {
    id: 81,
    name: "Pad See Ew Beef",
    price: 58,
    inStock: true,
    prepTime: 8000,
    baseCalories: 1100,
    cuisine: "Asian",
    potentialAdditions: ["egg", "sauce", "mushrooms"],
  },
  {
    id: 82,
    name: "Spicy Tuna Roll Set",
    price: 75,
    inStock: true,
    prepTime: 10000,
    baseCalories: 550,
    cuisine: "Asian",
    potentialAdditions: ["egg", "sauce", "mushrooms"],
  },
  {
    id: 83,
    name: "Tonkotsu Ramen XL",
    price: 68,
    inStock: true,
    prepTime: 9500,
    baseCalories: 1300,
    cuisine: "Asian",
    potentialAdditions: ["egg", "sauce", "mushrooms"],
  },
  {
    id: 84,
    name: "Bibimbap Korean Bowl",
    price: 62,
    inStock: true,
    prepTime: 8500,
    baseCalories: 850,
    cuisine: "Asian",
    potentialAdditions: ["egg", "sauce", "mushrooms"],
  },
  {
    id: 85,
    name: "Green Curry Chicken",
    price: 55,
    inStock: true,
    prepTime: 7500,
    baseCalories: 950,
    cuisine: "Asian",
    potentialAdditions: ["egg", "sauce", "mushrooms"],
  },
  {
    id: 86,
    name: "Orange Chicken",
    price: 52,
    inStock: true,
    prepTime: 9000,
    baseCalories: 1200,
    cuisine: "Asian",
    potentialAdditions: ["egg", "sauce", "mushrooms"],
  },
  {
    id: 87,
    name: "Wonton Soup Bowl",
    price: 28,
    inStock: true,
    prepTime: 5000,
    baseCalories: 400,
    cuisine: "Asian",
    potentialAdditions: ["egg", "sauce", "mushrooms"],
  },
  {
    id: 88,
    name: "Korean Fried Wings",
    price: 50,
    inStock: true,
    prepTime: 8000,
    baseCalories: 1500,
    cuisine: "Asian",
    potentialAdditions: ["egg", "sauce", "mushrooms"],
  },
  {
    id: 89,
    name: "Peking Duck Half",
    price: 110,
    inStock: true,
    prepTime: 15000,
    baseCalories: 1800,
    cuisine: "Asian",
    potentialAdditions: ["egg", "sauce", "mushrooms"],
  },
  {
    id: 90,
    name: "Thai Beef Salad",
    price: 48,
    inStock: true,
    prepTime: 6000,
    baseCalories: 500,
    cuisine: "Asian",
    potentialAdditions: ["egg", "sauce", "mushrooms"],
  },

  {
    id: 91,
    name: "Baba Ganoush Platter",
    price: 32,
    inStock: true,
    prepTime: 3000,
    baseCalories: 450,
    cuisine: "Mediterranean",
    potentialAdditions: ["olives", "garlic", "avocado"],
  },
  {
    id: 92,
    name: "Lamb Kofta Skewers",
    price: 65,
    inStock: true,
    prepTime: 8000,
    baseCalories: 950,
    cuisine: "Mediterranean",
    potentialAdditions: ["olives", "garlic", "avocado"],
  },
  {
    id: 93,
    name: "Tabbouleh Salad",
    price: 28,
    inStock: true,
    prepTime: 3000,
    baseCalories: 300,
    cuisine: "Mediterranean",
    potentialAdditions: ["olives", "garlic", "avocado"],
  },
  {
    id: 94,
    name: "Mediterranean Bass",
    price: 98,
    inStock: true,
    prepTime: 12000,
    baseCalories: 700,
    cuisine: "Mediterranean",
    potentialAdditions: ["olives", "garlic", "avocado"],
  },
  {
    id: 95,
    name: "Stuffed Grape Leaves",
    price: 35,
    inStock: true,
    prepTime: 5000,
    baseCalories: 400,
    cuisine: "Mediterranean",
    potentialAdditions: ["olives", "garlic", "avocado"],
  },
  {
    id: 96,
    name: "Shawarma Plate Large",
    price: 58,
    inStock: true,
    prepTime: 7000,
    baseCalories: 1200,
    cuisine: "Mediterranean",
    potentialAdditions: ["olives", "garlic", "avocado"],
  },
  {
    id: 97,
    name: "Fattoush Salad",
    price: 30,
    inStock: true,
    prepTime: 3500,
    baseCalories: 350,
    cuisine: "Mediterranean",
    potentialAdditions: ["olives", "garlic", "avocado"],
  },
  {
    id: 98,
    name: "Lemon Herb Chicken",
    price: 55,
    inStock: true,
    prepTime: 8000,
    baseCalories: 850,
    cuisine: "Mediterranean",
    potentialAdditions: ["olives", "garlic", "avocado"],
  },
  {
    id: 99,
    name: "Halloumi Cheese Bowl",
    price: 42,
    inStock: true,
    prepTime: 4000,
    baseCalories: 750,
    cuisine: "Mediterranean",
    potentialAdditions: ["olives", "garlic", "avocado"],
  },
  {
    id: 100,
    name: "The Big Beast Burger",
    price: 110,
    inStock: true,
    prepTime: 12000,
    baseCalories: 2000,
    cuisine: "American",
    potentialAdditions: [
      "cheese",
      "bacon",
      "egg",
      "sauce",
      "jalapenos",
      "mushrooms",
    ],
  },
];

let balanceEl = null;

function getValidPrepTime(timeMill) {
  return Math.floor(timeMill / 1000) + 1;
}

function createOrderTemplate(menuItem) {
  const boxOrderEl = document.getElementById("box-order");
  const cookingServeDiv = document.createElement("div");
  cookingServeDiv.classList.add("cookingServe", "pending");
  cookingServeDiv.innerHTML = `
    <div class="cookingServeTitle">${menuItem.name}</div>
    <div class="cookingServeTimer">
      remaining: <span class="cookingServeTimerNumber" >${getValidPrepTime(menuItem.prepTime)}</span>s
    </div>
    <div class="cookingServeStatus">
      status: <span class = "statusText">in progress</span>
    </div>
    `;

  boxOrderEl.appendChild(cookingServeDiv);
  const cookingServeTimerEl =
    cookingServeDiv.querySelector(".cookingServeTimer");
  const statusTextEl = cookingServeDiv.querySelector(".statusText");
  const timeridEl = cookingServeDiv.querySelector(".cookingServeTimerNumber");
  return [cookingServeDiv, cookingServeTimerEl, statusTextEl, timeridEl];
}

function runCookingProcess(menuItem, timeridEl) {
  return new Promise((resolve, reject) => {
    let prepTime = getValidPrepTime(menuItem.prepTime);
    const intervalid = setInterval(() => {
      if (prepTime != 0) {
        prepTime = prepTime - 1;
        timeridEl.innerText = prepTime;
      } else {
        clearInterval(intervalid);
        if (systemSettings.failProbability < Math.random()) {
          resolve();
        } else {
          reject();
        }
      }
    }, 1000);
  });
}

function updateBalance(price) {
  systemSettings.currentBalance += price;
  balanceEl.innerText = systemSettings.currentBalance;
}
function onCookingSuccess(
  menuItem,
  cookingServeDiv,
  statusTextEl,
  cookingServeTimerEl,
) {
  cookingServeDiv.classList.remove("pending");
  cookingServeDiv.classList.add("success");
  statusTextEl.innerText = `completed (+${menuItem.price} usd)`;
  cookingServeTimerEl.style.display = "none";

  updateBalance(menuItem.price);
}

function onCookingFail(cookingServeDiv, statusTextEl, cookingServeTimerEl) {
  cookingServeDiv.classList.remove("pending");
  cookingServeDiv.classList.add("failure");
  statusTextEl.innerText = ` faild    `;
  cookingServeTimerEl.style.display = "none";
}

function onOrderEnd(cookingServeDiv) {
  setTimeout(() => {
    cookingServeDiv.remove();
  }, 3000);
}
async function orderItem(menuItem) {
  const [cookingServeDiv, cookingServeTimerEl, statusTextEl, timeridEl] =
    createOrderTemplate(menuItem);
  try {
    await runCookingProcess(menuItem, timeridEl);
    onCookingSuccess(
      menuItem,
      cookingServeDiv,
      statusTextEl,
      cookingServeTimerEl,
    );
  } catch (e) {
    onCookingFail(cookingServeDiv, statusTextEl, cookingServeTimerEl);
  }
  onOrderEnd(cookingServeDiv);
}

function initBalanceElenentAndItsValue() {
  balanceEl = document.getElementById("revenueSum");
  balanceEl.innerText = systemSettings.currentBalance;
}

function createOrderBox(menuItem) {
  const boxdiv = document.createElement("div");
  boxdiv.classList.add("MyBox");
  const p = document.createElement("p");
  p.classList.add("BoxName");
  p.innerText = menuItem.name;
  const button = document.createElement("button");
  button.classList.add("BoxButton");
  button.innerText = "order (" + menuItem.price + " USD)";
  button.addEventListener("click", () => orderItem(menuItem));
  boxdiv.append(p, button);
  if (!menuItem.inStock) {
    boxdiv.classList.add("out-of-order");
    button.setAttribute("disabled", true);
  }
  return boxdiv;
}

function initMenuItems() {
  const container = document.getElementById("menuContainer");
  for (let i = 0; i < menu.length; i++) {
    const boxdiv = createOrderBox(menu[i]);
    container.appendChild(boxdiv);
  }
}

function main() {
  initMenuItems();
  initBalanceElenentAndItsValue();
}

main();
