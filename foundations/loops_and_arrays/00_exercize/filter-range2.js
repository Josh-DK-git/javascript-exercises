let arr = [5, 3, 8, 1];
//between a and n
function filterRangeInPlace(input,a,b)
{
	return input.filter((num)=>{return (num>=a && num<=b)})
}
filterRangeInPlace(arr, 1, 4); // removed the numbers except from 1 to 4

console.log(arr);
console.log(filterRangeInPlace(arr,1,4)); // [3, 1]
