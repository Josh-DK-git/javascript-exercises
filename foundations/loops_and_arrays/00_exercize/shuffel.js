let arr = [1, 2, 3];
let c=0;


function shuffle(input)
{
	for(let i=input.length-1;i>=0;i--)
	{
		let ran=Math.floor(Math.random()*(i+1));
		[arr[i],arr[ran]]=[arr[ran],arr[i]];		
	}
	console.log(arr);
}

shuffle(arr);
// arr = [3, 2, 1]

//shuffle(arr);
// arr = [2, 1, 3]

//shuffle(arr);
// arr = [3, 1, 2]
// ...
