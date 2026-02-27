let user = {
  name: "Sagor",
  age: 22,
  city: "Dhaka"
}

Object.seal(user);

user["name"] ="rioyn";
user["type"] ="student"

delete(user.city)
console.log(user)
