const getTheTitles = function(obj) {
	//console.log(obj[0].title);
	//console.log(obj.length);
	for(let data of obj)
	{
		//console.log(data.title);
	}
	return obj.map(obj=>obj.title);
	//return titles;
};

const books =
[
	{
		title:"Book",
		author: "Name",
	},
	{
		title:"Book2",
		author:"Name2",
	}
];

console.log(getTheTitles(books));
/*
const books =
[
	{
		title:"Book",
		author: "Name",
	},
	{
		title:"Book2",
		author:"Name2",
	}
];

return array of titles
*/
// Do not edit below this line
module.exports = getTheTitles;
