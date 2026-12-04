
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

let arr = [14, 13, 10, -9, 5, 6];

let tempStore=new Array();
let tempStore2=new Array();
let tempStore3=new Array();
let switch1=new Array();
let y=0;
function getMaxSubSum(input)
{
								//	  		0	1	   2	    3		   4		   5
	for(let i=0;i<input.length;i++)//                     01    012     0123       01234       012345
	{									//cell 0  -[0,[0,1],[0,1,2],[0,1,2,3],[0,1,2,3,4],[0,1,2,3,4,5]]
		//console.log("loop1");							cell[0][1][1]=1
		let pos=0;
		for(let a=i;;a++)
		{
			if(a==i)
			{
				//stores the first number of each cell 1 -2 3 4 - 6
				tempStore[i]=[input[i]];
				pos++;
			}
			else if(arr[a]!==undefined)//checks to see if the array still has cells
			{
				tempStore[i][pos]=[];
				for(let b=a;b<input.length;b++)//loops through the cell each time begining on the next cell in arr
				{
					tempStore[i][pos].push(input[b]);
				}
				pos++;
			}
			else
			{
				break;
			}
		}	
	}

	//tempStore[a][b][c]
/*
	[1,[1,2],[1,2,3],[1,2,3,4]],
	[2,[2,3],[2,3,4]],
	[3,[3,4]],
	[4]
	//Multiples are stored the 2nd cell [0][1][sums to get] [0][2][sums to get]
										[1][1][sums to get] [1][2][sums to get]
*/
	let sum=0;
	let sum1=0;
	let highestVal=0;
	let c=0;
	let sumArray=new Array();
	let sumArray1=new Array();
	let arraySwi=false;
	let c1=new Array();
	let c11=0;
	//console.log(tempStore[1][0]);
	//let arr = [1, -2, 3, 4, -9, 6];
//	console.log(tempStore);
	for(let i=0;i<tempStore.length;i++)//4 cells
	{
		
		for(let i2=0;i2<tempStore[i].length;i2++)
		{
			
			if(i2!==0)
			{
				for(let i3=0;i3<tempStore[i][i2].length;i3++)
				{
					if(i3==0)
					{
						sumArray[c]=tempStore[i][i2][i3];
						//console.log("Array "+c);
						//console.log("Value if "+tempStore[i][i2][i3]);
						//console.log(sumArray[c]);
						//c++;
						arraySwi=true;
					}
					else
					{
						//console.log(sumArray[c]);
						//console.log("Value else "+tempStore[i][i2][i3]);
						//console.log(tempStore[i][i2][i3]);
						sumArray[c]+=tempStore[i][i2][i3];
					}
					if(i3==tempStore[i][i2].length-1)
					{
						c++;
						//console.log(arraySwi);
					}
				}
				//console.log("Sum of loop "+c+" :  "+sumArray[c]);
			}
			else if(tempStore[i][i2]>sum)
			{
				sum=tempStore[i][i2];
				//console.log(sum);
			}
			if(arraySwi==true && i2==0)
			{
				c1[c11]=c;
				//console.log(c1[c11]);
				c11++;
			}
						
		}
	}
	let array=new Array();
	for(let i=0;i<tempStore.length;i++)
	{
		sumArray1[i]=sumArray[i]+tempStore[i][0];
	
		//console.log(sumArray1[i]);
		//console.log(sumArray[i]+" "+tempStore[i][0]);
	}
	
	for(let sums of sumArray)
	{
		if(sums>sum1)
		{
			sum1=sums
			console.log(sum1);
		}
	}
	if(sum1>sum)
	{
		highestVal=sum1;
		console.log(highestVal);
	}
	else
	{
		highestVal=sum;
		console.log(highestVal);
	}
	for(let last of sumArray1)
	{
		if(highestVal<last)
		{
			highestVal=last;
			console.log(highestVal);
		}
	}
	console.log(input);
	console.log(tempStore);
	//console.log(sumArray[0][0]);
	//console.log(sumArray[5]+" END");
	//console.log(tempStore);
}
getMaxSubSum(arr);
let arr1=[-1, 2, 3, -9];
console.log("Test 1 : Expecing 5")
getMaxSubSum(arr1)// == 5 (the sum of highlighted items)
console.log("Test 2 : Expecing 6")
getMaxSubSum([2, -1, 2, 3, -9])// == 6
console.log("Test 3 : Expecing 11")
getMaxSubSum([-1, 2, 3, -9, 11])// == 11
console.log("Test 4 : Expecing 3")
getMaxSubSum([-2, -1, 1, 2])// == 3
console.log("Test 5 : Expecing 100")
getMaxSubSum([100, -9, 2, -3, 5]) //== 100
console.log("Test 6 : Expecing 6")
getMaxSubSum([1, 2, 3]) //== 6 (take all)
/*
Visual Debugging

Test 1 : Expecing 5
3
Test 2 : Expecing 6
3
Test 3 : Expecing 11
16
Test 4 : Expecing 3
13
Test 5 : Expecing 100
100
Test 6 : Expecing 6
6



val 1 in first cell is [0][0]
val 2 in second cell is [0][1][0]
val 3 [1][1][0]
[
  [1,[ -2, 3, 4, -9, 6 ],[ 3, 4, -9, 6 ],[ 4, -9, 6 ],[ -9, 6 ],[ 6 ]],
  [ -2, [ 3, 4, -9, 6 ], [ 4, -9, 6 ], [ -9, 6 ], [ 6 ] ],
  [ 3, [ 4, -9, 6 ], [ -9, 6 ], [ 6 ] ],
  [ 4, [ -9, 6 ], [ 6 ] ],
  [ -9, [ 6 ] ],
  [ 6 ]
]



[1, -2, 3, 4, -9, 6];
val 1 in first cell is val[0][0]

[
  [ 1, [ 6 ], [ 6 ], [ 6 ], [ 6 ], [ 6 ] ],
  [ -2, [ 6 ], [ 6 ], [ 6 ], [ 6 ], [ 6 ] ],
  [ 3, [ 6 ], [ 6 ], [ 6 ], [ 6 ], [ 6 ] ],
  [ 4, [ 6 ], [ 6 ], [ 6 ], [ 6 ], [ 6 ] ],
  [ -9, [ 6 ], [ 6 ], [ 6 ], [ 6 ], [ 6 ] ],
  [ 6, [ 6 ], [ 6 ], [ 6 ], [ 6 ], [ 6 ] ]
]*/


