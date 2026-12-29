console.log("---push()---")
let ar_Push= [1,2,3,4];
console.log(`The array: ${ar_Push} `);
ar_Push.push(5,6);
console.log(`The updated array, using push(): ${ar_Push} `);
console.log("\t");
console.log("---pop()---")
let ar1_pop= [11,12,13,14];
console.log(`The array: ${ar1_pop} `);
ar1_pop.pop();
console.log(`The updated array, using pop(): ${ar1_pop} `);
console.log("\t");
console.log("---shift()---")
let ar2_shift= [20,21,22];
console.log(`The array: ${ar2_shift} `);
ar2_shift.shift();
console.log(`The updated array, using shift(): ${ar2_shift} `);
console.log("\t");


console.log("\t");
console.log("---unshift()---")
let ar3_unshift= [210,211,221];
console.log(`The array: ${ar3_unshift} `);
ar3_unshift.unshift(123);
console.log(`The updated array, using unshift(): ${ar3_unshift} `);
console.log("\t");

console.log("---includes()---")
let ar4_includes= [34,565,6,7];
console.log(`The array: ${ar4_includes} `);
let x=12;
let y= ar4_includes.includes(x);
console.log(`Checking ${x} is included in ${ar4_includes} using includes(): ${y} `);
console.log("\t");
console.log("---indexOf()---")
let ar5_index= [342,65,6,7];
console.log(`The array: ${ar5_index} `);
let i=65;
let r=ar5_index.indexOf(i);
console.log(`Checking the index of ${i} using indexOf(): ${r} `);

console.log("\t");
console.log("---join()---")
let ar6_join= [32,635,6,7];
console.log(`The array: ${ar6_join} `);
let s=ar6_join.join("*");
console.log(`Updated string using join(): ${s} `);

console.log("\t");
console.log("---reverse()---")
let ar7= [2,3,4,5,6,7];
console.log(`The array: ${ar7} `);
let q= ar7.reverse();
console.log(`Updated array using reverse(): ${q} `);

console.log("\t");
console.log("---sort()---")
let ar8= [122,131,142,15,162,17];
console.log(`The array: ${ar8} `);
let t= ar8.sort((a,b)=> a-b);
console.log(`Updated array using reverse(): ${t} `);