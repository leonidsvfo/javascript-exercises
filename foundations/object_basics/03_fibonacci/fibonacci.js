const fibonacci = function(num) {
    let attuale = 1;
    let precedente = 1;
    let result = 0;
    if (num < 1 || Number.isNaN(num)) {
        return 'OOPS'
    } else if (num === 1 || num === 2) {
        return 1
    } else if (num > 2) {
        for(let position = 3; position <= num; position++) {
            result = attuale + precedente;
            precedente = attuale;
            attuale = result;
            console.log(position, precedente, attuale);
        }
        return result
    }
};

// Do not edit below this line
module.exports = fibonacci;