let input=()=>
{
	let tempArray=new Array()
	for(let i=0;;i++)
	{
		let tempInput=prompt("Hello please enter a number");
		try
		{
			tempArray[i]=parseInt(tempInput);
			console.log(typeof tempArray[i]);
			
			if(typeof tempArray[i] === NaN)
			{
			
				break;
			}
			else
			{
				alert(type of tempArray[i]);
			}
		}
		catch(err)
		{
			break;
		}
	}
	return tempArray;
}

console.log(input());
