class BaseError {
    code: string;

    constructor(code: string) {
        this.code = code;
    }

    get message() {
        return 'Неизвестная ошибка';
    }
}

class CalculationError extends BaseError {

    constructor(code: string) {
        super(code);

    }

    /** todo: Переопределите геттер message */
    get message() {
        if (this.code === "DIVISION_BY_ZERO") {
            return "Ошибка деления на ноль";
        }

        if(this.code === "INVALID_RANGE") {
            return "Число должно быть в пределах от 5 до 10";
        }
        return super.message;
    }
}

const rangeError = new CalculationError('INVALID_RANGE');

console.log(rangeError.message);

// Тут будет неизвестная ошибка
const zeroError = new CalculationError('NOT_A_NUMBER');

console.log(zeroError.message);