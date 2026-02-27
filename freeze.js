
let user = {
  name: "Sagor",
  age: 22,
  city: "Dhaka"
}

Object.freeze(user)
user['name'] = "aditto"
delete(user.age)
user["type"] ="student"
console.log(user)