const express = require('express')
const app = express()
app.set('view engine', 'ejs')
app.use(express.urlencoded({extended:false}))
app.use(express.static('public'))


app.get('/', (req,res) => {
    res.render('homepage')
})

app.post('/homepage', (req,res) => {
    res.render('homepage')
    console.log(req.body)
})

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});