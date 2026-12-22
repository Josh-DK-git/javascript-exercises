//COMPLETED

let data="A car, a man, a maraca";
const palindromes = function ()
{
	let string=arguments[0];
	let editedStr=string.toLowerCase();
	let arrayStr=editedStr.split("");
	let punct=["!",",",".","?",":",":"," "];
	let arrayStrEdit=arrayStr.filter((val)=>!punct.includes(val));
	let reversedStr=new String();
	string=new String();
	let b=0;
	for(let i=arrayStrEdit.length-1;i>=0;i--)
	{
		reversedStr+=arrayStrEdit[i];
		string+=arrayStrEdit[b];
		b++;
	}
	console.log(string);
	console.log(reversedStr);
	if(string===reversedStr)
	{
		return true;
	}
	else
	{
		return false;
	}
};
//console.log(palindromes(data));
// Do not edit below this line
module.exports = palindromes;
