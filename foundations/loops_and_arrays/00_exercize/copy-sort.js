let arr = ["HTML", "JavaScript", "CSS"];

function copySorted(input)
{
	let copied=input.slice();
	copied.sort();
	return copied;	
}
let sorted = copySorted(arr);
console.log( sorted ); // CSS, HTML, JavaScript
console.log( arr ); // HTML, JavaScript, CSS (no changes)
