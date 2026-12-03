let styles=["Jazz","Blue"];
styles.push("Rock-n-Roll");
console.log(styles);

let len=styles.length;
let pos=Math.floor(len/2);

styles[pos]=("Classics");
console.log(styles);
styles.shift();
console.log(styles);

styles.unshift("Rap","Reggae");
console.log(styles);

