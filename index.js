const express = require("express");
const app = express();
const port = 3000;
const fs = require("fs");
const path= require("path");
const cors = require("cors");


app.use(cors());
app.use(express.json());

const recipesFilePath= path.join(__dirname, "recipes.json")


app.get("/", (req, res) => {
  res.send("Hello World!")
});

app.get("/cuisine-data", (req, res) => {
  fs.readFile(recipesFilePath, "utf-8", (err, data) => {
    const recipes = JSON.parse(data);
    const occurrences = recipes.reduce((accumulator, recipe) => {
      const currentCuisine = recipe.cuisine;
      if (accumulator[currentCuisine]) {
        accumulator[currentCuisine] = accumulator[currentCuisine] + 1;
      } else {
        accumulator[currentCuisine] = 1;
      }
      return accumulator;
    }, {});
    console.log(occurrences);
    res.json(occurrences);
  });
});

app.get("/time-data", (req, res) => {
  fs.readFile(recipesFilePath, "utf-8", (err, data) => {
    if (err) {
      res.status(500).json({ error: "Error reading recipes file" });
      return;
    }
    
    const recipes = JSON.parse(data);
    const timeCategories = recipes.reduce((accumulator, recipe) => {
      // Extract numeric value from time string (e.g., "50 minutes" -> 50)
      const timeMatch = recipe.time.match(/(\d+)/);
      if (timeMatch) {
        const minutes = parseInt(timeMatch[1]);
        
        let category;
        if (minutes < 30) {
          category = "Quick (< 30 min)";
        } else if (minutes <= 60) {
          category = "Medium (30-60 min)";
        } else {
          category = "Long (> 60 min)";
        }
        
        if (accumulator[category]) {
          accumulator[category] = accumulator[category] + 1;
        } else {
          accumulator[category] = 1;
        }
      }
      return accumulator;
    }, {});
    
    console.log("Time categories:", timeCategories);
    res.json(timeCategories);
  });
});

app.get("/recipes", (req, res) => {
  // read in the json file to get the recipes
  fs.readFile(recipesFilePath, "utf-8", (err, data) => {
  // we read in the file through the filepath, encoding is added as a security measure
  // the err variable holds errors if there are any
  // the data variable holds the data read in from the file
  //we need to parse the json data to be turned into a javascript object
  const recipes = JSON.parse(data);
  //we send the recipes like before
  res.json(recipes);
  })
});

app.post("/recipes", (req, res) => {
  
const newRecipe=req.body;

fs.readFile(recipesFilePath, "utf-8", (err, data) => {
  const recipes = JSON.parse(data);
  recipes.push(newRecipe);

  fs.writeFile(recipesFilePath, JSON.stringify(recipes), () => {});
  });
  res.send("Recipe added, storing your favourite dishes")
});


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`)
});
