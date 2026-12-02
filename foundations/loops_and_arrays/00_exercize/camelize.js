
let camelize=(userInput)=>
{
	let tempInput=userInput;
	let tempArray=new Array();
	let stop=false;
	for(let i=0;;i++)
	{
	
		let index=tempInput.indexOf("-");
		if(index==-1)
		{
			tempArray[i]=tempInput;
			break;
		}
		else 
		{
			tempArray[i]=tempInput.slice(0,index);
			tempInput=tempInput.slice(index+1);
		}
	}
	return tempArray;	
}
console.log("Method 1\nFunction camelize:");
console.log(camelize("Hello-my-name-is-Josh"));
console.log();
console.log("Method 2\nFunction camelizeNo2:");
