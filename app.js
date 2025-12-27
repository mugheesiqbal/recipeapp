// let recipes = JSON.parse(localStorage.getItem("recipes")) || [
//   {
//     title: "Spaghetti Bolognese",
//     ingredients: ["Spaghetti", "Minced Beef", "Tomato Sauce", "Onion", "Garlic"],
//     steps: ["Cook pasta", "Fry beef", "Add sauce", "Mix together", "Serve hot"]
//   },
//   {
//     title: "Pancakes",
//     ingredients: ["Flour", "Eggs", "Milk", "Sugar", "Butter"],
//     steps: ["Mix ingredients", "Heat pan", "Pour batter", "Flip pancake", "Serve with syrup"]
//   }
// ];

// const recipeList=document.querySelector("#recipe-list");
// const recipeDetail=document.querySelector("#recipe-detail");
// const recipeTittle=document.querySelector("#recipe-tittle");
// const recipeIngredients=document.querySelector("#recipe-ingredients");
// const recipesteps=document.querySelector("#recipe-steps");
// const backBtn=document.querySelector("#back-btn");
// const recipeForm=document.querySelector("#recipe-form");
// const searchInput=document.querySelector("#search-input");

// let renderRecipe=(filter="")=>{
// recipeList.innerHTML="";
// recipes.filter(r=>r.title.toLowerCase().includes(filter.toLowerCase()))
// .foreach((recipe,index)=>{
//     const card=document.createElement("div");
//     card.className="recipe-card";
//     card.textContent=recipe.title;
//     card.addEventListener("click",()=>  showRecipe(index));
//         recipeList.appendChild(card)
    
// })
// recipesteps.style.display="none";
// recipeDetail.classList.remove("hidden");
// }
// backBtn.addEventListener("click",()=>{
//     recipeList.style.display="grid";
//     recipeDetail.classList.add("hidden")
// })

// searchInput.addEventListener("submit",(e)=>{
//     renderRecipe(e.target.value)
// })

// recipeForm.addEventListener("submit",(e)=>{
//     e.preventDefault();
//     const newTitle=document.querySelector("#new-title").value;
//     const newIngredients=document.querySelector("#new-ingredients".value)
//     const newSteps=document.querySelector("#new-steps").value.split(".");
//     const newRecipe={
//         title:newTitle,
//         ingredients:newIngredients.map(i=>i.trim()).filter(i=>i),
//         steps:newSteps.map(s=>s.trim()).filter(s=>s)
//     }
// recipes.push(newRecipe);
// localStorage.setItem("recipes",JSON.stringify(recipes));
// renderRecipe();
// recipeForm.reset();
// })
// renderRecipe();

// Default recipes
let recipes = JSON.parse(localStorage.getItem("recipes")) || [
  {
    title: "Spaghetti Bolognese",
    ingredients: ["Spaghetti", "Minced Beef", "Tomato Sauce", "Onion", "Garlic"],
    steps: ["Cook pasta", "Fry beef", "Add sauce", "Mix together", "Serve hot"]
  },
  {
    title: "Pancakes",
    ingredients: ["Flour", "Eggs", "Milk", "Sugar", "Butter"],
    steps: ["Mix ingredients", "Heat pan", "Pour batter", "Flip pancake", "Serve with syrup"]
  }
];

const recipeList = document.getElementById("recipe-list");
const recipeDetail = document.getElementById("recipe-detail");
const recipeTitle = document.getElementById("recipe-title");
const recipeIngredients = document.getElementById("recipe-ingredients");
const recipeSteps = document.getElementById("recipe-steps");
const backBtn = document.getElementById("back-btn");
const searchInput = document.getElementById("search");
const recipeForm = document.getElementById("recipe-form");

// Render all recipes
function renderRecipes(filter = "") {
  recipeList.innerHTML = "";
  recipes
    .filter(r => r.title.toLowerCase().includes(filter.toLowerCase()))
    .forEach((recipe, index) => {
      const card = document.createElement("div");
      card.className = "recipe-card";
      card.textContent = recipe.title;
      card.addEventListener("click", () => showRecipe(index));
      recipeList.appendChild(card);
    });
}

// Show recipe detail
function showRecipe(index) {
  const recipe = recipes[index];
  recipeTitle.textContent = recipe.title;

  recipeIngredients.innerHTML = "";
  recipe.ingredients.forEach(ing => {
    const li = document.createElement("li");
    li.textContent = ing;
    recipeIngredients.appendChild(li);
  });

  recipeSteps.innerHTML = "";
  recipe.steps.forEach(step => {
    const li = document.createElement("li");
    li.textContent = step;
    recipeSteps.appendChild(li);
  });

  recipeList.style.display = "none";
  recipeDetail.classList.remove("hidden");
}

// Back button
backBtn.addEventListener("click", () => {
  recipeList.style.display = "grid";
  recipeDetail.classList.add("hidden");
});

// Search
searchInput.addEventListener("input", (e) => {
  renderRecipes(e.target.value);
});

// Add new recipe
recipeForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const newTitle = document.getElementById("new-title").value;
  const newIngredients = document.getElementById("new-ingredients").value.split(",");
  const newSteps = document.getElementById("new-steps").value.split(".");

  const newRecipe = {
    title: newTitle,
    ingredients: newIngredients.map(i => i.trim()).filter(i => i),
    steps: newSteps.map(s => s.trim()).filter(s => s)
  };

  recipes.push(newRecipe);
  localStorage.setItem("recipes", JSON.stringify(recipes));
  renderRecipes();

  recipeForm.reset();
});

// Initial render
renderRecipes();
