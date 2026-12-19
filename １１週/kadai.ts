// 1
function add(a: number, b: number): number {
    return a + b;
}

// 2
function subtract(a: number, b: number): number {
    return a - b;
}

// 3
function multiply(a: number, b: number): number {
    return a * b;
}
console.log("=== 計算関数 ===");
console.log("10 + 10 =", add(10, 10));
console.log("10 - 20 =", subtract(10, 20));
console.log("20 * 5 =", multiply(20, 5));


// 課題２

// 1
function getsum(numbers: number[]): number {
    let sum: number = 0;
    for (let i = 0; i < numbers.length; i++) {
        sum += numbers[i];
    }
    return sum;
}

// 2
function getAverage(numbers: number[]): number {
    const average: number = getsum(numbers) / numbers.length;
    return average;
}
const scores: number[] = [80, 75, 90, 85, 70];
console.log("合計", getsum(scores));
console.log("平均", getAverage(scores));

// 課題３

// 1
function greet(name: string): void{
    console.log("こんにちは, " + name + "さん");
}
greet("太郎");

// 2
function greet2(name: string, title?: string): void{
    if(title) {
        console.log(title + " " + name + "さん");
    } else {
        console.log(name + "さん");
    }
}
greet2("太郎", "生徒");

// 3
function greet3(name: string, greeting: string = "こんにちは"): void{
    console.log(greeting + ", " + name + "さん");
}
greet3("太郎");
