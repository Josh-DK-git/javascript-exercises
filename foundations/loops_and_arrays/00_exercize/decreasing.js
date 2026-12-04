let arr = [5, 2, 1, -10, 8];

// ... your code to sort it in decreasing order
function decreasing(a,b)
{
	return b-a
}
//arr.sort(decreasing);
console.log( arr ); // 8, 5, 2, 1, -10
console.log(arr.sort((a,b)=>{return b-a;}));
