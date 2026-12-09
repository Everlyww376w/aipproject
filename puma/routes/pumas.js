
var express = require('express');
var router = express.Router();
var Puma = require('../models/puma').Puma;
var checkAuth = require('../middlewares/checkAuth.js');

/* Главная страница маршрутизатора */
router.get('/', function(req, res, next) {
    res.send('Маршрутизатор страниц о пуме');
});

/* Страница пумы */
router.get('/:nick', checkAuth, async function(req, res, next) {
    try {
        var pumas = await Puma.find({ nick: req.params.nick });
        console.log(pumas);

        if (!pumas.length) {
            return next(new Error("Такой страницы о пуме нет"));
        }

        var puma = pumas[0];

        res.render('puma', {
            title: puma.title,
            picture: puma.avatar,
            desc: puma.desc
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;

