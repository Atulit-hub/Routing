const express = require('express');
const {router:SignRouter} = require('./sign.js')
const cors = require("cors")
const app = express();
app.use(cors())
app.use(express.json())
app.use('/',SignRouter)


app.listen(3000);