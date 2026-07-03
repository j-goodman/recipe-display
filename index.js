const path = require('path')
const ejs = require('ejs')
const express = require('express')

const templatePath = './views/recipes.ejs'
const app = express()

app.get('/', (request, response) => {
    response.sendFile(`${__dirname}/views/index.html`)
})

const recipes = [
    {
        name: "Egg and Toast",
        ingredients: ['bread', 'butter', 'egg', 'salt', 'pepper']
    },
    {
        name: "Pasta Primavera",
        ingredients: ['pasta', 'olive oil', 'garlic', 'zucchini', 'cherry tomatoes', 'parmesan']
    },
    {
        name: "Chicken Tacos",
        ingredients: ['tortillas', 'chicken', 'onion', 'cilantro', 'lime', 'salsa']
    },
    {
        name: "Berry Smoothie",
        ingredients: ['strawberries', 'blueberries', 'banana', 'yogurt', 'honey']
    },
]

app.get('/recipes', (request, response) => {
    ejs.renderFile(templatePath, { recipes: recipes }, (error, html) => {
        if (error) {
            response.status(500)
        } else {
            response.send(html)
        }
    })
})

app.listen(3000, () => {
    console.log("Listening on localhost:3000.")
})