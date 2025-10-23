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

    /** todo: Напишите новый конcтруктор */
    constructor(errorCode : string) {
        super(errorCode);
    }
}

const rangeError = new CalculationError('INVALID_RANGE');

console.log(rangeError.message);