// Lucas silva cavali dos anjos 14 Nicolas Dominik Lopes Martins 29
const express = require("express");
const app = express();
const porta = 3000;

const matriculaRoutes = require('./routes/matriculaRoutes')

app.set('view engine', 'ejs')
app.use(exoress.urlencoded({extended: true}))

app.use('/', matriculaRoutes)

app.listen(porta, ()=>{
    console.log(`Servidor on-line \nhttp://localhost:${porta}`)
})

