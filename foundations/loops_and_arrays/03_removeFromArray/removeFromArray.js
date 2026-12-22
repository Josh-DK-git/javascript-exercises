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
	let baseArray=new Array();
	for(let data in arguments)
	{
		baseArray[data]=arguments[data];
	}
	let array=baseArray[0];
	let remove=new Array();
	//console.log(baseArray);
	//console.log(array+" array");
	if(arguments.length>0)
	{
		baseArray.shift();
		//console.log(baseArray);
	}
	if(baseArray.length>1)
	{
		//console.log("Testing");
		//
		//console.log(baseArray);
		//console.log(array);
		return array.filter((val)=>!baseArray.includes(val));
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
