const fibonacci = function(member) {
	//1, 1, 2, 3, 5, 8, 13
	let num1=1;
	let num2=1;
	if(member>0 && typeof member=="number")
	{ 	
		for(let i=1;;i++)
		{
			num1=num2;
			num2=num1+num2;
			console.log(num1);
			console.log(num2);
			if(member==i)
			return num2
		}
	}
	else
	{
		console.log("Sorry please enter a number grater than 0");
	}
};
console.log(fibonacci(4));
// Do not edit below this line
module.exports = fibonacci;
