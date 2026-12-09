
var express = require('express');
var router = express.Router();

/* Главная страница маршрутизатора */
router.get('/', function(req, res, next) {
    res.send('Маршрутизатор страниц о пуме');
});
/* Страница пумы */
router.get('/:nick', function(req, res, next) {
    res.send(req.params.nick);
});
module.exports = router;
