const mongoose = require('mongoose');
const Chat = require("./models/chat.js");

main()
    .then(() => {
        console.log("connection successful");
    })
    .catch(err => console.log(err));


async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/fakewhatsapp');
}
let allChats = [
    {
        from: "piyush",
        to: "prangya",
        msg: "send me the exam sheets",
        created_at: new Date()
    },
    {
        from: "jyoti",
        to: "rana",
        msg: "send me your Nu#$",
        created_at: new Date()
    },
    {
        from: "sumit",
        to: "Adi",
        msg: "your a dumb Ass!",
        created_at: new Date()
    },
    {
        from: "suvend",
        to: "pratik",
        msg: "send me the exam sheets",
        created_at: new Date()
    },
];

Chat.insertMany(allChats);







