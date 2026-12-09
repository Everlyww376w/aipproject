const mongoose = require('mongoose');

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/puma');

    var schema = mongoose.Schema({
        name: String
    });

    schema.methods.meow = function() {
        console.log(this.name + " — удивительный хищник");
    };

    const Puma = mongoose.model('Puma', schema);

    const animal = new Puma({ name: 'Пума' });

    await animal.save();
    animal.meow();

    await mongoose.disconnect();
}

main().catch(console.error);
