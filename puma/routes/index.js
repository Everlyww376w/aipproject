var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Страница Пумы */
router.get('/puma', function(req, res, next) {
    res.send("<h1>Пума — удивительный хищник</h1>");
});

/* Страница Среда обитания */
router.get('/habitat', function(req, res, next) {
    res.send("<h1>Среда обитания пумы</h1>");
});

/* Страница Детёныши */
router.get('/cubs', function(req, res, next) {
    res.send("<h1>Детёныши пумы</h1>");
})

module.exports = router;
