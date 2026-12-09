
const { MongoClient } = require('mongodb');

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

const dbName = 'puma';

async function main() {
    await client.connect();
    console.log('Connected successfully to server');

    const db = client.db(dbName);
    const collection = db.collection('pumas');

    const insertResult = await collection.insertMany([
        {
            name: 'Пума',
            scientificName: 'Puma concolor',
            habitat: 'Леса, горы и равнины Америки',
            food: 'Олени, зайцы и другие животные',
            lifespan: 12,
            description: 'Крупный хищник семейства кошачьих.'
        },
        {
            name: 'Среда обитания',
            scientificName: 'Puma concolor',
            habitat: 'Северная и Южная Америка',
            food: 'Разнообразная животная пища',
            lifespan: 12,
            description: 'Пумы приспосабливаются к разным природным условиям.'
        },
        {
            name: 'Образ жизни',
            scientificName: 'Puma concolor',
            habitat: 'Леса, горы и пустыни',
            food: 'Олени, грызуны и другие животные',
            lifespan: 12,
            description: 'Пумы обычно ведут одиночный образ жизни.'
        }
    ]);

    console.log('Inserted documents =>', insertResult);

    return 'done.';
}

main()
    .then(console.log)
    .catch(console.error)
    .finally(() => client.close());
