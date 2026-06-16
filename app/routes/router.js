var express = require("express");
const { ExpressValidator } = require("express-validator");
var router = express.Router();

router.get('/', matriculaHelper.formulario)

router.post(
    '/calcular'
    [
        body('nome')
            .isLength({min: 3 })
            .withmessage('Nome deve ter no minimo 3 caracteres'),

            body('cpf')
            .isLength({min:11, max:11}),

            body('valor')
            .isFloat({gt:0})
            .withmessage('Valor deve ser maior que zero')
    ],
    matriculaHelper.calcular
);

module.exports = router;