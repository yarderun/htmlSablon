const express = require("express")
const path = require("path")
require("dotenv").config()
const app = express()

const serverport = process.env.PORT
app.use(express.static(path.join(__dirname, "public")))
app.use(express.json())

app.get("/", (req, res) =>{
    res.sendFile(path.join(__dirname, "public", "html", "menu.html"))
})

app.listen(serverport, () =>{
    console.log(`Sunucu https://localhost:${serverport} serverında çalışıyor..`)
})