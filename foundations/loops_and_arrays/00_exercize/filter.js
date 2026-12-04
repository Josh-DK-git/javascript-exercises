let numbers=[1,2,3,4,5,6,7,8,9,10];
function isOdd(num)
{
	return num % 2 !== 0;
}
//let oddArray=numbers.filter(isOdd);
let oddArray=numbers.filter((num)=>num%2!==0);
console.log(oddArray);

