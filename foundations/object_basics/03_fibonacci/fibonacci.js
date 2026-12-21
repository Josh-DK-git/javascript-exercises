const fibonacci = function(member) {
	//1, 1, 2, 3, 5, 8, 13
	let num1=1;
	let num2=0;
	if(member>0 && typeof member=="number" && member!=1)
	{ 	
		for(let i=2;;i++)
		{
			let num3=num1+num2;
			num2=num1;
			num1=num3;
			if(member==i)
			return num3
		}
	}
	else if(member==1)
	{
		return num1;
	}
	else
	{
		console.log("Sorry please enter a number grater than 0");
	}
};
//console.log(fibonacci());
// Do not edit below this line
module.exports = fibonacci;
