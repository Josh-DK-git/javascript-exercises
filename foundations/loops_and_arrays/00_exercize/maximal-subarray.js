let arr = [1, -2, 3, 4, -9, 6];

//I understand what maximul subarray is
/*

[0] 
	[0][1]
	[0][1][2]
	[0][1][2][3]
	[0][1][2][3][4]
	[0][1][2][3][4][5]
[1]
	[1][2]
	[1][2][3]
	[1][2][3][4]
	[1][2][3][4][5]
[2]
	[2][3]
	[2][3][4]
	[2][3][4][5]
[3]
	[3][4]
	[3][4][5]
[4]
	[4][5]
[5]

56 possible answers

So the approach is a main loop
starting from [0] ending with [5]
followed by a second loop starting at the number of the main loop
Store the values of all the arrays making arrays for each of the items
and compare to see which is the largest

*/
let tempStore=new Array();
let switch1=false;
for(let i=0;arr.length;i++)
{
	for(let a=0;;a++)
	{
		if(switch1!=true)
		{
			if(arr[a]!=undefined)
			{
				tempStore[a]=arr[a];
				console.log(arr[a]);
			}
			else
			{
				switch1=true;
				break;
			}
		}
			
	}
	console.log("Outerloop");	
}
console.log(tempStore);
