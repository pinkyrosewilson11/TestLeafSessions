const { clear } = require("node:console");

let x = 1;
while (x <= 50) {

    if (x % 5 == 0) {

        console.log("The number divisble by 5 is ", x);

    }

    x++;
}

for (let i = 1; i <= 20; i = i + 2) {

    console.log(i);
}
