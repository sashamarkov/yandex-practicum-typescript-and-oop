const userInput: any = "Num 42";

if (isNaN(Number(userInput))) {
    console.log("Некорректные данные");
} else {
    const userNumber: number = Number(userInput);
}

const userNumber: number = userInput as number;