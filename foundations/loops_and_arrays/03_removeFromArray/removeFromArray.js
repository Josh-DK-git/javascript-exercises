const removeFromArray = function() 
{
	let array=arguments[0];
	let remove=arguments[1];
	
	console.log(`From ${array} remove ${remove}`);
	//return arr.filter((val)=>{return val != rem});
};
removeFromArray(["a","b","c","d","e","f","g","h","i","j"],4)
// Do not edit below this line
module.exports = removeFromArray;
