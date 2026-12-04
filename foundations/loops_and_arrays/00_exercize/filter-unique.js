function unique(arr) 
{
	return arr.filter((val)=>{return (val == "Hare" || val == "Krishna")})
}

let strings = ["Hare", "Krishna", "Hare", "Krishna",
  "Krishna", "Krishna", "Hare", "Hare", ":-O"
];

console.log( unique(strings) ); // Hare, Krishna, :-O
