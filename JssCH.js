// destructuring challenge


let chosen = 1;

let myFriends = [ 

    {title: "hosary", age: 21, available: true, skills: ["html", "css"]},
    {title: "omar", age: 24, available: false, skills: ["python", "django"]},
    {title: "osos", age: 22, available: true, skills: ["PHP", "laravel"]},


]
let solutions = ([
  {title: T1, age: G1, available: v1, skills: [, K1],},
  {title: T2, age: G2, available: v2, skills: [, K2],},
  {title: T3, age: G3, available: v3, skills: [, K3],},
] = myFriends);

if (chosen === 1) {
  console.log(T1)
  console.log(G1)
  v1 === true ? console.log("Available") : console.log("Not Available")
  console.log(K1)
}
if (chosen === 2) {
  console.log(T2)
  console.log(G2)
  v2 === true ? console.log("Available") : console.log("Not Available")
  console.log(K2)
}
if (chosen === 3) {
  console.log(T3)
  console.log(G3)
  v3 === true ? console.log("Available") : console.log("Not Available")
  console.log(K3)
}
console.log(solutions);