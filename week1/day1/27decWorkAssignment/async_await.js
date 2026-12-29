const { rejects } = require("node:assert");
const { resolve } = require("node:dns");
const { promiseHooks } = require("node:v8");

const food_placed="false";

function Orderfood(){

    return new Promise ((resolve, reject)=>{

if(food_placed==="true")
{
    resolve("Food is placed")
}
else
{
    reject("The time is up")
}

});

}

async function Checkfood() {
    
    try
    {
        const result =  await Orderfood();
        console.log(result);    
    } catch (error)

    {
        console.log(error);
    }


}
Checkfood();