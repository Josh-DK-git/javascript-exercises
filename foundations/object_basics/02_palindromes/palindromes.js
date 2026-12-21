let data="hello";
const palindromes = function (string)
{
	let array=string.split("");
	let reversed=new Array();
	let c=0;
	for(let i=array.length-1;i>=0;i--)
	{
		reversed[c]=array[i];
		c++;
	}
	return reversed;
};
console.log(palindromes(data));
// Do not edit below this line
module.exports = palindromes;
