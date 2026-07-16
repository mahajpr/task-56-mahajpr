const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const cors = require("cors");

const User = require("./User");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());


mongoose
.connect("mongodb://127.0.0.1:27017/UserDB")
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});


app.post("/login", async (request, response) => {

    try {

        const { email, password } = request.body;

    
        if (!email || !password) {
            return response.status(400).json({
                message: "Email and Password are required"
            });
        }


        const user = await User.findOne({ email });

        if (!user) {
            return response.status(401).json({
                message: "Login Failed"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return response.status(401).json({
                message: "Login Failed"
            });
        }

        response.status(200).json({
            message: "Login Success"
        });

    } catch (err) {

        response.status(500).json({
            message: err.message
        });

    }

});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});