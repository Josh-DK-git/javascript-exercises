const removeFromArray = function() 
{
	//undefined arguments
	/*{
		'0':{},
		'1':{},
		'2':{},
		'3':{},
			etc...
	*/
	let baseArray=arguments;
	let array=baseArray[0];
	let remove=new Array();
	console.log(baseArray+" Base array");
	if(arguments>0)
	{
		baseArray=baseArray.shift();
	}
	if(baseArray>1)
	{
		console.log("Testing");
		for(let i=0;i<baseArray.length;i++)
		{
			remove[i]=baseArray[i];
		}
		
		let data= array.filter((val)=>
		{
			!remove.includes(val)
		});
		console.log(data);
	}
	else
	{
		//baseArray
	}
	//return arr.filter((val)=>{return val != rem});
};
removeFromArray(["a","b","c","d","e","f","g","h","i","j"],"a","b","c");
// Do not edit below this line
module.exports = removeFromArray;
