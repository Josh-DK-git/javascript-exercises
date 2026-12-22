const add = function(a,b) {
	return a+b;
};
const subtract = function(a,b) {
	return a-b;
};

const sum = function(numbers) {
	if(numbers[0]!==undefined)
	return numbers.reduce((a,b)=>a+b);
	else
	return 0;
};

const multiply = function(numbers) {
	return numbers.reduce((a,b)=>a*b);
};

const power = function(base,exponent) {
	return Math.pow(base,exponent);
};

const factorial = function(factorial) {
	let sum=0;
	let final=new Array();
	for(let i=factorial;i>0;i--)
	{
		final[i]=i;
	}
	if(arguments[0]!=0)
	{
		return final.reduce((a,b)=>a*b);
	}
	else
	{
		return 1;
	}
};
console.log(factorial(5));
// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
