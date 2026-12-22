const leapYears = function(year) {
	// /4 !/100 /400 
	let yearSwi=false;	
	let yearSwi1=false;

	if(year%100==0 && year%400==0)
	{
		yearSwi=true;
	}
	if(year%4==0)
	{
		yearSwi1=true;
	} 
	else
	{
		return false;
	}
	if(yearSwi==true && yearSwi1==true)
	{
		return true;
	}
	else if(yearSwi1==true && year%100!=0)
	{
		return true;
	}
	else
	{
		return false;
	}
	return yearSwi;
};
//console.log(leapYears(1996));
/*
Create a function that determines whether or not a given year is a leap year. 
Leap years are determined by the following rules: 
Leap years are years divisible by four (like 1984 and 2004).
 However, years divisible by 100 are not leap years (such as
1800 and 1900) unless they are divisible by 400 (like 1600 and 2000, which were in fact leap years).
 (Yes, it’s all pretty
confusing) 
– Learn to Program by Chris Pine 
leapYears(2000); // is a leap year: returns true
leapYears(1985); // is not a leap year: returns false

*/
// Do not edit below this line
module.exports = leapYears;
