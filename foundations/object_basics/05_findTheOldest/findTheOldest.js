const findTheOldest = function(obj) 
{
	return 	obj.reduce((a.yearOfBirth,b.yearOfBirth)=>a.yearOfBirth+b.yearOfBirth);
}

let people=
[
	{
		name:"Joshua",
		yearOfBirth:1995,
		yearOfDeath:2050
	},
	{
		name:"Poes",
		yearOfBirth:1980,
		yearOfDeath:2043
	},
	{
		name:"Poes se wife",
		yearOfBirth:1975,
		yearOfDeath:2049
	}
]

console.log(findTheOldest(people));
//yearOfBirth yearOfDeath

// Do not edit below this line
module.exports = findTheOldest;
