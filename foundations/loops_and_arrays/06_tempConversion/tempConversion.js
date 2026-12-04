const convertToCelsius = function(a) 
{
	let ratio=5/9;
	return Math.round((a - 32)*ratio*10)/10;
	
};

const convertToFahrenheit = function(a) 
{
	let ratio=9/5;
	return Math.round((a + 32)*ratio*10)/10;
};
console.log(convertToFahrenheit(32));
//Because we are human, we want the result temperature to be rounded to one decimal 
//place: i.e., convertToCelsius(100) should
//return 37.8 and not 37.77777777777778.
// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};
