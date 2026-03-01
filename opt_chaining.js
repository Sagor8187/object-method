let job = {
  title: "Frontend Developer",
  company: {
    name: "Tech Corp",
    location: "Dhaka"
  }
}
console.log(job.company.location)
// output-> Dhaka
console.log(job.company.location?.home)
 //output-> undefined not an error because of optional chaining operator (?.)