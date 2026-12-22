const reverseString = function(str) 
{
	if(str!="")
	{
		let len=str.length;
		let sen=new String();
		for(let i=len-1;i>=0;i--)
		{
			sen=sen.concat(str.charAt(i));
		}
		//console.log(sen);
		return sen;
	}
	else
		return str;

};
//reverseString("hello how are you")
// Do not edit below this line
module.exports = reverseString;
