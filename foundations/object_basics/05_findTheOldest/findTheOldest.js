const findTheOldest = function(obj) 
{
	return obj.reduce((a,b)=>
	{
		const current=()=>{if(!a.yearOfDeath){return new Date().getFullYear()}else a.yearOfDeath-a.yearofBirth;};
		const next=()=>{if(!b.yearofDeath){return new Date().getFullYear()}else b.yearOfDeath-b.yearOfBirth;};
		console.log("frrrrrrrrrrrr");
		console.log(next());
		if(current-next<0)
		{
			return next;
		}
		else
		{
			return current;
		}
	});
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

//console.log(findTheOldest(people));
//yearOfBirth yearOfDeath

// Do not edit below this line
module.exports = findTheOldest;
