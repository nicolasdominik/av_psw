const {validationResult} = require('express-validator')

exports.formulario = (req, res) => {
    res.render('index', {errors: []})
}

exports.calcular = (req, res) => {
    const errors = validationResult(req);

    if(!errors.isEmpty()){
        return res.render('index', {
            erros: erros.array()
        })
    }
}

const nome =req.body.nome
const cpf = req.body.cpf
const valor = parseFloat(req.body.valor)

let percentual = 0

if(valor <= 100){
    percentual = 2
} else if (valor <= 500){
    percentual = 7
} else if (valor <= 1500){
    percentual = 12
}else {
    percentual = 18
}

const desconto = valor * (percentual/100)
const valorFinal = valor - desconto

res.render('resultado', {
    nome,
    cpf,
    valor,
    percentual,
    desconto,
    valorFinal
})