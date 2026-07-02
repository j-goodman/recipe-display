const path = require('path')
const ejs = require('ejs')
const express = require('express')

const templatePath = './views/hello.ejs'
const app = express()

app.get('/', (request, response) => {
    ejs.renderFile(templatePath, { name: 'World' }, (error, html) => {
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