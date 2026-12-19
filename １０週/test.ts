{
    //課題１
    let foods: string[] = ["りんご", "バナナ", "もも"];
    let number: number[] = [10, 20, 30];
    let sum: number = 0;
    console.log("＝＝好きな食べ物＝＝");

    foods.forEach((foods: string) => {
        console.log(foods);
    });

    for (let i: number = 0; i < number.length; i++){
        sum += number[i];
    }
    const average: number = sum / number.length;
    console.log("合計：", sum);
    console.log("平均：", average);

    //課題２
    const user: {
        name: string;
        age: number;
    } = {
        name: "太郎",
        age: 20
    };

}