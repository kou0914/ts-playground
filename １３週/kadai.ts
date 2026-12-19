// first<T> , last<T> で配列の先頭・末尾要素を取得する
// isEmpty<T> で配列が空かどうかを判定する

function first<test>(arr: test[]): test | undefined {
    return arr[0];
}
first([6,7,6,9]);
first(["ni", "i", "ga"]);

function last<xxx>(arr: xxx[]): xxx | undefined {
    return arr[arr.length -1];
}
last([1,2,3,4,5]);
last(["u", "r", "gay"]);

function isEmpty<Test>(arr: Test[]): boolean {
    return arr.length === 0;
}
isEmpty([1,2,3,4,5]);
isEmpty(["wtup bro"]);

const numbers = [10, 20, 30];
const string = ["hello", "こんにちは"];
const firstNum = first(numbers);
const lastNum = last(numbers);
const firstStr = first(string);

console.log(firstStr);
console.log(firstNum);
console.log(lastNum);

//find<T>(arr, predicate) で条件に合う最初の要素を返す関数を実装する

function find<ts>(arr: ts[], predicate: (item: ts) => boolean): ts | undefined {
    for (const item of arr) {
        if (predicate(item)) {
            return item;
        }
    }
    return undefined;
}

console.log(find([1, 3, 6, 8], (n) => n >= 5));


// 型ガード使いながらas

function printId(id: string | numbrt) {
    if (typeof id == "string") {
        console.log(Id.toUpperCase());
    }
}

const value: unknown = "hello";
const text = value as string;