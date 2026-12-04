function unique(arr) 
{
	let array=new Array();
	let i=0;
	for(let val of arr)
	{
		if(!array.includes(val))
		{
			array.push(val);
		}
	}
	return array;
}

let strings = ["Hare", "Krishna", "Hare", "Krishna",
  "Krishna", "Krishna", "Hare", "Hare", ":-O"
];

console.log( unique(strings) ); // Hare, Krishna, :-O
