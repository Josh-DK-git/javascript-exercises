const sumAll = function(a,b) {
	let sum=0;
	if(a<0 || b<0)
	{
		return "ERROR"
	}
	if(typeof a != "number" || b!="number")
	{
		return "ERROR"
	}
	if(a%1!=a || b%1!=b)
	{
		return "ERROR"
	}
	if(a>b)
	{
		for(let i=b;i<=a;i++)
		{
			sum+=i;
		}
	}
	else
	{
		for(let i=a;i<=b;i++)
		{
			sum+=i;
		}
	}
	return sum;
};
console.log(sumAll(2.5));
// Do not edit below this line
module.exports = sumAll;
