let arr = [5, 3, 8, 1];
//higher than =a lower than =b
function filterRange(input,a,b)//1,4
{
	return input.filter((num)=>{return num>=a && num<=b});	
}


let filtered = filterRange(arr, 1, 4);

console.log( filtered ); // 3,1 (matching values)

console.log( arr )
