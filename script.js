/* structured data set containing recipes, descriptive imagery, and corresponding pixel art assets */
const recipeData = {
    'garlic-bread': {
        title: "Simple Garlic Bread",
        mainImg: "https://i.pinimg.com/736x/f0/cd/29/f0cd29cdda574dbbcb5276324bd38083.jpg",
        pixelImg: "https://i.pinimg.com/736x/8d/21/de/8d21de678c0d242283cba7e342d18337.jpg",
        ingredients: ["1 loaf French bread", "1/2 cup softened butter", "4 cloves minced garlic", "1 tbsp chopped parsley", "Salt to taste"],
        steps: ["Preheat your oven to 400°F (200°C).", "In a small bowl, mix the softened butter, minced garlic, parsley, and salt together.", "Slice the loaf of bread in half lengthwise.", "Spread the garlic butter mixture evenly over both open halves.", "Place on a baking sheet and bake for 10-12 minutes until golden brown and toasted."]
    },
    'ice-cream': {
        title: "Simple Ice Cream",
        mainImg: "https://i.pinimg.com/736x/fd/06/12/fd0612b346d89103e0dd333086721500.jpg",
        pixelImg: "https://i.pinimg.com/1200x/83/76/3d/83763d2f795bb5d2e38ba87a800cbca3.jpg",
        ingredients: ["2 cups heavy whipping cream", "1 can (14 oz) sweetened condensed milk", "1 tsp vanilla extract"],
        steps: ["In a large bowl, whip the heavy cream until stiff peaks form.", "Gently fold in the sweetened condensed milk and vanilla extract until completely combined.", "Pour the mixture into a loaf pan or airtight container.", "Freeze for at least 6 hours, or overnight, before scooping and serving."]
    },
    'red-velvet': {
        title: "Red Velvet Cake",
        mainImg: "https://i.pinimg.com/736x/75/a1/ce/75a1cea70ee87d3e6551e4a2cddf38a8.jpg",
        pixelImg: "https://i.pinimg.com/736x/73/a2/da/73a2da5d2c98635d7719bf62b205ee71.jpg",
        ingredients: ["2 1/2 cups flour", "1 1/2 cups sugar", "1 tsp baking soda", "1 tsp cocoa powder", "1 cup buttermilk", "2 eggs", "1 1/2 cups vegetable oil", "1 tsp vinegar", "Red food coloring"],
        steps: ["Preheat oven to 350°F (175°C) and grease your cake pans.", "Whisk all dry ingredients together in a large bowl.", "Mix the wet ingredients (including red food coloring) together in another bowl.", "Combine wet and dry ingredients, stirring just until smooth.", "Pour into pans and bake for 25-30 minutes. Let cool and frost with cream cheese frosting!"]
    },
    'bbq-pizza': {
        title: "Simple BBQ Pizza",
        mainImg: "https://i.pinimg.com/1200x/c5/4a/5b/c54a5b46a550dd478bed628b4fb136e6.jpg",
        pixelImg: "https://i.pinimg.com/736x/46/9f/76/469f76eb738dd6c1991dd89b9489d897.jpg",
        ingredients: ["1 pre-made pizza crust", "1/2 cup BBQ sauce", "1 cup shredded mozzarella", "1/2 cup cooked shredded chicken", "1/4 cup sliced red onions"],
        steps: ["Preheat oven according to your pizza crust instructions (usually 425°F/220°C).", "Spread the BBQ sauce evenly over the top of the crust.", "Sprinkle half of the mozzarella cheese over the sauce.", "Add the shredded chicken and red onions evenly over the top, then cover with remaining cheese.", "Bake for 12-15 minutes until the cheese is melted and bubbling."]
    },
    'fried-chicken': {
        title: "Crispy Fried Chicken",
        mainImg: "https://i.pinimg.com/736x/ad/33/66/ad3366f30ededf92e11f36874abd4fc8.jpg",
        pixelImg: "https://i.pinimg.com/736x/db/77/58/db77588efec218fbfa994c3682ded901.jpg",
        ingredients: ["4 chicken pieces", "1 cup buttermilk", "1 1/2 cups all-purpose flour", "1 tsp garlic powder", "1 tsp paprika", "Salt & black pepper", "Oil for frying"],
        steps: ["Soak chicken pieces in buttermilk for at least 30 minutes in the fridge.", "In a large shallow bowl, mix together flour, garlic powder, paprika, salt, and pepper.", "Dredge each piece of chicken in the flour mix, coating it completely.", "Heat oil in a deep skillet to 350°F (175°C).", "Fry chicken pieces carefully for 12-15 minutes, turning occasionally until golden brown and cooked through."]
    }
};

/* target and reference core dashboard and recipe containers from html document using document.getelementbyid */
const dashboardPage = document.getElementById('dashboard-page');
const recipePage = document.getElementById('recipe-page');
const pageTitle = document.getElementById('page-title');

/* target dynamic elements inside the recipe page that require structural runtime updates */
const recipeMainImg = document.getElementById('recipe-main-img');
const recipePixelDecor = document.getElementById('recipe-pixel-decor');
const recipeIngredientsList = document.getElementById('recipe-ingredients-list');
const recipeStepsList = document.getElementById('recipe-steps-list');

/* function invoked when a user selects a menu item to extract and map data onto the interface */
function showRecipe(key) {
    /* look up selected item details inside dataset object */
    const recipe = recipeData[key];
    /* stop function execution early if matching record does not exist */
    if (!recipe) return;

    /* update interface titles and source pathing fields with matched parameters */
    pageTitle.textContent = recipe.title;
    recipeMainImg.src = recipe.mainImg;
    recipePixelDecor.src = recipe.pixelImg;

    /* wipe previously rendered list content blocks to prepare for new data insertion */
    recipeIngredientsList.innerHTML = "";
    recipeStepsList.innerHTML = "";

    /* iterate over components collection array, create a list element node, append text data, and load into target container */
    recipe.ingredients.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        recipeIngredientsList.appendChild(li);
    });

    /* iterate over instructional arrays, generate numeric list entities, parse step details, and nest inside structural layout */
    recipe.steps.forEach(step => {
        const li = document.createElement('li');
        li.textContent = step;
        recipeStepsList.appendChild(li);
    });

    /* switch display block assignments to make recipe template layout visible while completely hiding menu index view */
    dashboardPage.style.display = 'none';
    recipePage.style.display = 'block';
}

/* function execution routine used to revert structural views back to initial layout */
function showDashboard() {
    /* reset default platform header and hide individual cards view container */
    pageTitle.textContent = "My Tiny Kitchen";
    dashboardPage.style.display = 'flex';
    recipePage.style.display = 'none';
}