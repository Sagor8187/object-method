let user = {
  name: "Sagor",
  age: 22,
  city: "Dhaka"
}

Object.entries(user).forEach(([key,value]) => {
    console.log(key,value)
})