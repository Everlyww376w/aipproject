var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});
/*пума */
router.get('/puma', function(req, res, next) {
    res.render('puma', {
        title: 'Пума — удивительный хищник',
        picture: '/images/puma-main.jpg',
        desc: 'Пума — крупный хищник семейства кошачьих, обитающий в Северной и Южной Америке.'
    });
});

/* Страница Среда обитания */
router.get('/habitat', function(req, res, next) {
    res.render('puma', {
        title: 'Среда обитания пумы',
        picture: '/images/puma-habitat.jpg',
        desc: 'Пумы обитают в лесах, горах, пустынях и других природных зонах Северной и Южной Америки.'
    });
});

/* Страница Детёныши */
router.get('/cubs', function(req, res, next) {
    res.render('puma', {
        title: 'Детёныши пумы',
        picture: '/images/puma-cub.jpg',
        desc: 'Детёныши пумы рождаются с пятнистой шерстью. По мере взросления пятна постепенно исчезают.'
    });
});

module.exports = router;
