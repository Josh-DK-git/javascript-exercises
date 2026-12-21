const add = function(a,b) {
	return a+b;
};
const subtract = function(a,b) {
	return a-b;
};

const sum = function(numbers) {
	return numbers.reduce((a,b)=>a+b);
};

const multiply = function(numbers) {
	return numbers.reduce((a,b)=>a*b,0);
};

const power = function(base,exponent) {
	return Math.pow(base,expoenent);
};

const factorial = function(factorial) {
	let sum=0;
	for(let i=factorial;i>0;i--)
	{
		sum=factorial*i;
	}
	return sum;
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
