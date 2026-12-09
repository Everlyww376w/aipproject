
var mongoose = require("mongoose");

mongoose.connect("mongodb://localhost/puma");

var User = require("./models/user.js").User;

async function checkUser() {
    var first_user = new User({
        username: "Vasya",
        password: "qwerty"
    });

    await first_user.save();

    console.log("Пользователь создан!");
    await mongoose.disconnect();
}

checkUser().catch(console.error);
