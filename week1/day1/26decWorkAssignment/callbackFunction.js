function test(value, callback) {

    if (value===2)
    {
        callback();
    }
    else{
     console.log("We should input the number 2");
    }

}

function Numtype(){

    console.log("The value is 2");

}

test(2,Numtype);