//COMPLETED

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
	//console.log(arguments.length);
	if(arguments.length>1)
	{
		baseArray.shift();
		//console.log(baseArray);
	}
	//console.log(baseArray.length);
	if(baseArray.length>=1)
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
		//console.log(array);
		return array;
	}
	//return arr.filter((val)=>{return val != rem});
};
console.log(removeFromArray(["a","b","c","d","e","f","g","h","i","j"],"a"));
// Do not edit below this line
module.exports = removeFromArray;
