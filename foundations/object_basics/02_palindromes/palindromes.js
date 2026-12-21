let data="ollllo ollllo";
const palindromes = function (string)
{
	let array=string.split("");
	let reversed=new String();
	for(let i=array.length-1;i>=0;i--)
	{
		reversed+=array[i];
	}
	if(string==reversed)
		return true;
	else
		return false;
};
//console.log(palindromes(data));
// Do not edit below this line
module.exports = palindromes;
