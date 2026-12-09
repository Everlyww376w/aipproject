
const mongoose = require('mongoose');

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/puma');

    var Puma = require('./models/puma.js').Puma;

    var puma = new Puma({
        title: 'Образ жизни пумы',
        nick: 'lifestyle',
        avatar: '/images/puma-main.jpg',
        desc: 'Пумы обычно ведут одиночный образ жизни.'
    });

    await puma.save();

    console.log('Данные пумы сохранены');

    await mongoose.disconnect();
}

main().catch(console.error);


