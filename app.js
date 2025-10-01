//1. make a request that loads in the recipes from our own backend
//2. Capture the response value 
//3. Turn it into JavaScript
//4. Loop through each recipeContainer
//5. Create the html compoents for these recipeList
//6. Populate the text part using innerText


document.addEventListener('DOMContentLoaded', async () => {
    const response = await fetch('http://localhost:3000/recipes');
    const recipes = await response.json();
    for (recipe of recipes) {

        // 3 steps 
        // 1. Create the element
        // 2. Give the element content
        // 3. Append the element to the parent element

        //Create the container that will hold the recipe
        const recipeContainer = document.createElement('div');

        //Create the name tage (h3), add text to it , glue it onto the container
        const nameTag = document.createElement('h3');
        nameTag.textContent = recipe.name;
        recipeContainer.appendChild(nameTag);

        //Create the cuisine tag (p), add text to it , glue it onto the container
        const cuisineTag = document.createElement('p');
        cuisineTag.textContent = recipe.cuisine;
        recipeContainer.appendChild(cuisineTag);

        //Create the time tag (p), add text to it , glue it onto the container
        const timeTag = document.createElement('p');
        timeTag.textContent = recipe.time;
        recipeContainer.appendChild(timeTag);

        //Create the unordered list element for the ingredients
        const ingredientsListTag = document.createElement('ul');

        //Create the list item element for each ingredient, add text to it, glue it onto the unordered list
        for (ingredient of recipe.ingredients) {
            const ingredientsListItemTag = document.createElement('li');
            ingredientsListItemTag.textContent = ingredient;
            ingredientsListTag.appendChild(ingredientsListItemTag);
        }

        recipeContainer.appendChild(ingredientsListTag);

        recipeContainer.appendChild(document.createElement('br'));

        //Create the ordered list element for the steps of the recipe
        const stepsListTag = document.createElement('ol');

        //Create the list item element for each step, add text to it, glue it onto the ordered list
        for (step of recipe.steps) {
            const stepsListItemTag = document.createElement('li');
            stepsListItemTag.textContent = step;
            stepsListTag.appendChild(stepsListItemTag);
        }

        recipeContainer.appendChild(stepsListTag);

        const recipeList = document.querySelector('#recipe-list');
        recipeList.appendChild(recipeContainer);


    }

    const recipeForm = document.querySelector('form');
    recipeForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const newRecipe = {};
        newRecipe.name = event.target.name.value;
        newRecipe.cuisine = event.target.cuisine.value;
        newRecipe.time = event.target.time.value;

        const ingredientsText = event.target.ingredients.value;
        newRecipe.ingredients = ingredientsText.split(/r?\n/);

        const stepsText = event.target.steps.value;
        newRecipe.steps = stepsText.split(/r?\n/);

        fetch('http://localhost:3000/recipes', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newRecipe)
        });
    })

    try {
        const cuisineResponse = await fetch('http://localhost:3000/cuisine-data');
        const cuisineData = await cuisineResponse.json();

        console.log('Cuisine Data:', cuisineData); // Debug log

        const xValues = Object.keys(cuisineData);
        const yValues = Object.values(cuisineData);

        console.log('X Values:', xValues); // Debug log
        console.log('Y Values:', yValues); // Debug log

        new Chart("myChart", {
            type: "bar",
            data: {
                labels: xValues,
                datasets: [{
                    label: 'Number of Recipes', // Add missing label
                    data: yValues,
                    backgroundColor: [
                        'rgb(255, 99, 132)',
                        'rgb(54, 162, 235)',
                        'rgb(255, 205, 86)',
                        'rgb(75, 192, 192)',
                        'rgb(153, 102, 255)',
                        'rgb(255, 159, 64)'
                    ]
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: "Cuisine Types Distribution",
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        title: {
                            display: true,
                            text: 'Cuisine Types',
                            font: {
                                size: 14,
                                weight: 'bold'
                            }
                        }
                    },
                    y: {
                        title: {
                            display: true,
                            text: 'Number of Cuisines',
                            font: {
                                size: 14,
                                weight: 'bold'
                            }
                        },
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1,
                            callback: function(value) {
                                if (Number.isInteger(value)) {
                                    return value;
                                }
                            }
                        }
                    }
                }
            }
    });
    } catch (error) {
    console.error('Error loading chart data:', error);
    // Show a fallback message or chart
    document.getElementById('myChart').innerHTML = '<p style="text-align: center; color: red;">Error loading chart data. Please check if the server is running.</p>';
}

    // Create the cooking time distribution chart
    try {
        const timeResponse = await fetch('http://localhost:3000/time-data');
        const timeData = await timeResponse.json();

        console.log('Time Data:', timeData); // Debug log

        const timeLabels = Object.keys(timeData);
        const timeValues = Object.values(timeData);

        console.log('Time Labels:', timeLabels); // Debug log
        console.log('Time Values:', timeValues); // Debug log

        new Chart("timeChart", {
            type: "pie",
            data: {
                labels: timeLabels,
                datasets: [{
                    label: 'Number of Recipes',
                    data: timeValues,
                    backgroundColor: [
                        'rgb(255, 99, 132)',  // Quick - Pink/Red
                        'rgb(54, 162, 235)',   // Medium - Blue
                        'rgb(255, 205, 86)'    // Long - Yellow
                    ],
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                backgroundColor: 'white',
                plugins: {
                    title: {
                        display: true,
                        text: "Cooking Time Distribution",
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    legend: {
                        display: true,
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            font: {
                                size: 12
                            }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((context.parsed * 100) / total).toFixed(1);
                                return `${context.label}: ${context.parsed} recipes (${percentage}%)`;
                            }
                        }
                    }
                }
            }
        });
    } catch (error) {
        console.error('Error loading time chart data:', error);
        document.getElementById('timeChart').innerHTML = '<p style="text-align: center; color: red;">Error loading time chart data. Please check if the server is running.</p>';
    }
});





