const express = require('express');
const app = express();
const data = require('./data/data.json')  // for accessing data from data.json file
const port = 3000;

app.set('view engine', 'ejs')
app.listen(port, () => {
    console.log(`i am listening on port ${port}`);
});

app.get('/', (req, res) => {
    res.send('you are on home page');
});

app.get('/ig/:username', (req, res) => {
    let {username} = req.params;
    if(!data[username]) { //check for the user is available in data or not 
        res.send('no user found'); 
    }
    res.render('home.ejs', {user:data[username]}); // we are rendring file home.ejs but we are not specifying its path because by default ejs find view folder and search in it.
});