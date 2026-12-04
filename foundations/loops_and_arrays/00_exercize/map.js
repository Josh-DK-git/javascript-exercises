let ages=[12,12,13,12,11,10];
function addAge(age)
{
	age=age+3;
	return age;
}
//let ages1=ages.map(addAge);
//let ages1=ages.map((age)=>{age=age+3;return age;});
let ages1=ages.map((age)=>age+3);
console.log(ages);
console.log(ages1);
