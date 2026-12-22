//COMPLETED

const findTheOldest = function(obj) 
{
	return obj.reduce((a,b)=>
	{
		const current=()=>
		{
			if(a.yearOfDeath==undefined)	
			{
				let death=new Date().getFullYear();
				let age=death-a.yearOfBirth;
				return age;
			}
			else return (a.yearOfDeath-a.yearOfBirth);
		};
		const next=()=>
		{
			if(b.yearOfDeath==undefined)
			{
				let death=new Date().getFullYear();
				let age=death-b.yearOfBirth;
				return age;
			}
			else return (b.yearOfDeath-b.yearOfBirth);
		};
		if(current()<next())
		{
			return b;
		}
		else
		{
			return a;
		}
	});
}

let people=
[
	{
		name:"Joshua",
		yearOfBirth:1900,
		
	},
	{
		name:"Daniel",
		yearOfBirth:2015,
		yearOfDeath:2020
	},
	{
		name:"Danie",
		yearOfBirth:2001,
		yearOfDeath:2021
	},
	{
		name:"Trever",
		yearOfBirth:1990
	}
]
//findTheOldest(people);
//findTheOldest(people);
//yearOfBirth yearOfDeath
//console.log(findTheOldest(people));
// Do not edit below this line
module.exports = findTheOldest;
