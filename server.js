const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());


mongoose.connect('mongodb://127.0.0.1:27017/loginDB')
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));


const userSchema = new mongoose.Schema({
    email: String,
    password: String
});

const User = mongoose.model("User", userSchema);


app.post('/login', async (req, res) => {
    const { email, password } = req.body;


    const user = await User.findOne({ email });

   
    if (!user) {
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            email,
            password: hashedPassword
        });

        await newUser.save();
        return res.send("New user created and saved in MongoDB");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return res.send("Wrong password");
    }

    res.send("Login successful");
});


app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
