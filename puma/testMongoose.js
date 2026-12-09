
const mongoose = require('mongoose');

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/puma');

    const Puma = mongoose.model('Puma', { name: String });

    const animal = new Puma({ name: 'Пума' });

    await animal.save();

    console.log('Пума сохранена');

    await mongoose.disconnect();
}

main().catch(console.error);
