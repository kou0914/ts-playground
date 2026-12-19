import { load, save } from "./localstrage.ts"

interface User {
    name: string
    age: number
}

save<User>("user", { name: "太郎", age: 20})

const user = load<User>("user")

if (user !== null) {
    console.log(user.name)
}
