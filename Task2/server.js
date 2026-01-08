const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

// Home page
app.get('/', (req, res) => {
    res.render('index');
});

// Server-side validation
app.post('/submit', (req, res) => {

    const { username, email, password, gender, phone, course } = req.body;

    if (!username || !email || !password || !gender || !phone || !course) {
        return res.send("<h3>All fields are required. <a href='/'>Go Back</a></h3>");
    }

    if (password.length < 6) {
        return res.send("<h3>Password must be at least 6 characters. <a href='/'>Go Back</a></h3>");
    }

    res.render('result', req.body);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
