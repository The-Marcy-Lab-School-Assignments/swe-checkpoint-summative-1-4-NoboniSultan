// DOM Helpers
//
// Functions for reading from and writing to the DOM.
// These functions should NOT make any fetch() calls.

// renderRecipes(recipes) — clears the recipe list and renders a card for
// each recipe showing its image, name, cuisine + difficulty, and rating.
// Also updates the recipe count display.
//
// After this function runs, #recipes-list should contain one <li> per recipe:
//
//   <ul id="recipes-list">
//     <li>
//       <img src="https://..." alt="Margherita Pizza">
//       <h3>Margherita Pizza</h3>
//       <p>Italian · Easy</p>
//       <p>★ 4.6</p>
//     </li>
//     <!-- one <li> per recipe -->
//   </ul>
//
// What you'll need: document.querySelector, element.innerHTML, element.textContent,
// document.createElement, element.setAttribute, element.append, array iteration.
export const renderRecipes = (recipes) => {
  // TODO 1
  const recipesList = document.querySelector('#recipes-list');
  const recipeCount = document.querySelector('#recipe-count');
  // Clear the existing content
  recipesList.innerHTML = '';
  // Update count display
  recipeCount.textContent = recipes.length;
  // Build and append a card for each recipe
  recipes.forEach((recipe) => {
    const li = document.createElement('li');

    const img = document.createElement('img');
    img.setAttribute('src', recipe.image);
    img.setAttribute('alt', recipe.name);

    const name = document.createElement('h3');
    name.textContent = recipe.name;

    const details = document.createElement('p');
    details.textContent = `${recipe.cuisine} · ${recipe.difficulty}`;

    const rating = document.createElement('p');
    rating.textContent = `★ ${recipe.rating}`;

    li.append(img, name, details, rating);
    recipesList.append(li);
  });
};

// renderError(message) — shows an error message on the page when something
// goes wrong, or hides it when the message is cleared.
//
// The #error-message element starts with the .hidden class in index.html.
// A truthy message should make it visible; a falsy message should hide it again.
//
// What you'll need: document.querySelector, element.textContent,
// element.classList.add, element.classList.remove.
export const renderError = (message) => {
  // TODO 2
  const errorElement = document.querySelector('#error-message');

  errorElement.textContent = message;

  if (message) {
    errorElement.classList.remove('hidden');
  } else {
    errorElement.classList.add('hidden');
  }
};
