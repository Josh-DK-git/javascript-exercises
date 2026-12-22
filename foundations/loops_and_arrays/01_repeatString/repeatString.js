const repeatString = function(str,num) 
{
	let fullstr=new String();
	if(num<0)
	{
		fullstr="ERROR";
	}
	else
	{
		for(let i=0;i<num;i++)
		{
			fullstr=fullstr.concat(str);
		}
		if(num==0)
		{
			fullstr="";
		}
	}
	return fullstr;
};

// Do not edit below this line
module.exports = repeatString;
