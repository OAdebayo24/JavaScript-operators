const a = 12
const b = 10
console.log(a > b)
console.log(a < b)
console.log(a >= b)
console.log(a <= b)
console.log(a == b)
console.log(a === b)
console.log(a != b)


const age =Number(prompt("Enter your age"))
if(age > 18) {
  console.log("you can vote")
} else {
  console.log("you are too young to vote")
}

const score = 72 
if(score >= 70) {
  console.log("grade A")
} else if(score >= 60) {
  console.log("grade B")
} else if(score >=50) {
  console.log("grade C")
}else if (score >=40) {
  console.log("grade E")
}else {
  console.log("Keep Practising")
}

const username = true
const password = false
if (username === true && password === true) {
  console.log("successful login")
} else if (username === true && password === false) {
  console.log("Invalid credentials")
} else if (username === false || password === false){
  console.log("check your credentials")
}else {
  console.log("Unauthorized user")
}