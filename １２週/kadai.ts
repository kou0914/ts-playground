// string | number のユニオン型で ID を定義する
// 型ガードで⽂字列/数値それぞれの表⽰形式に分岐する

function printId(id: string | number): void {
    
    if (typeof id == "string") {
        console.log(id.toUpperCase());
    } else {
        console.log(id.toFixed().padStart(5,"0"));
    }
}



printId("nigger");
printId(67);

// UserStatus リテラル型を定義
// User interface にステータスを追加
// ステータスに応じたメッセージ⽣成・更新関数を実装する

type UserStatus = "active" | "inactive" | "pending";

interface User  {
    name: string;
    age: number;
    status: UserStatus;
}

const user: User = {
    name: "太郎",
    age: 23,
    status: "active"
};

if (user.status == "active") {
    console.log(user.name + "はオンラインです");
}else if  (user.status == "inactive") {
    console.log(user.name + "は離席中です");
}else{
    console.log(user.name + "オフラインです");
}

console.log(user);

type Scores = "verygood" | "good" | "bad";

interface Checkscore {
    name: string;
    scores: number;
}

const checkscore: Checkscore = {
    name: "田中",
    scores: 6
};

console.log(checkscore);

if (checkscore.scores >= 80) {
    console.log(checkscore.name + "は" + "verygood");
}else if  (checkscore.scores >= 60) {
    console.log(checkscore.name + "は" + "good");
}else{
    console.log(checkscore.name + "は" + "bad");
}


// 戻り値を AgeCategory リテラル型に
// nullを許容する引数で判定する

