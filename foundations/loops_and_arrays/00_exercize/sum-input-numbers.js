let input=()=>
{
	let tempArray=new Array()
	for(let i=0;;i++)
	{
		let tempInput=prompt("Hello please enter a number");
		try
		{
			tempArray[i]=parseInt(tempInput,10);
			console.log(typeof tempArray[i]);
			if(tempArray[i] !== tempArray[i])
			{
			
				tempArray.pop();
				break;
			}
			else
			{
				//alert(typeof tempArray[i]);
			}
			
		}
		catch(err)
		{
			break;
		}
	}
	let sum=0;
	for(let array of tempArray)
	{
		sum+=array;
	}
	return sum;
	
}

console.log(input());
