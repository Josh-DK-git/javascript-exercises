
//I understand what maximul subarray is
/*
[0,[[0,1],[0,1,2],[0,1,2,3],[0,1,2,3,4],[0,1,2,3,4,5]]]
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

[0,1,2,3,4,5]

56 possible answers

So the approach is a main loop
starting from [0] ending with [5]
followed by a second loop starting at the number of the main loop
Store the values of all the arrays making arrays for each of the items
and compare to see which is the largest

*/

let arr = [1, -2, 3, 4, -9, 6];

let tempStore=new Array();
let tempStore2=new Array();
let switch1=new Array();
let y=0;							//	  		0	1	   2	    3		   4		   5
for(let i=0;i<arr.length;i++)//                     01    012     0123       01234       012345
{									//cell 0  -[0,[0,1],[0,1,2],[0,1,2,3],[0,1,2,3,4],[0,1,2,3,4,5]]
	//console.log("loop1");							cell[0][1][1]=1
	for(let a=0;;a++)
	{
		//console.log("loop2");
		if(a==0)
		{
			//stores the first number of each cell 1 -2 3 4 - 6
			tempStore[i]=[arr[i]];
		}
		else if(arr[a]!==undefined)//checks to see if the array still has cells
		{
			tempStore[i][a]=[];
			//t b1=0;
			for(let b=a;b<arr.length;b++)//loops through the cell each time begining on the next cell in arr
			{
				console.log(arr[b]);
				//tempStore[i][a][b1]=arr[b];
				//b1++;
				tempStore[i][a].push(arr[b]);
			}
		}
		else
		{
			break;
		}
	}	
}
/*
Visual Debugging

[1, -2, 3, 4, -9, 6];

[
  [ 1, [ 6 ], [ 6 ], [ 6 ], [ 6 ], [ 6 ] ],
  [ -2, [ 6 ], [ 6 ], [ 6 ], [ 6 ], [ 6 ] ],
  [ 3, [ 6 ], [ 6 ], [ 6 ], [ 6 ], [ 6 ] ],
  [ 4, [ 6 ], [ 6 ], [ 6 ], [ 6 ], [ 6 ] ],
  [ -9, [ 6 ], [ 6 ], [ 6 ], [ 6 ], [ 6 ] ],
  [ 6, [ 6 ], [ 6 ], [ 6 ], [ 6 ], [ 6 ] ]
]*/

console.log(tempStore);
