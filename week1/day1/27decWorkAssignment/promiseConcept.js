const food_placed="false";

let promise= new Promise((resolve,reject)=> {

    if(food_placed ==="true")
    {
        resolve("The food is placed");
    }
    else
    {
        reject("The time is up");
    }
});

promise
.then((result) => {

      console.log(result)
    })

 .catch((error)=>{

    console.log(error);
 })   

