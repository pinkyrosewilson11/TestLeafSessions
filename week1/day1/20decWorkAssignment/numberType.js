function Numtype(number){

    const num = number;

if (num>0){
   return(`The number ${num} is Positive`); 
  
}
else if(num <0)
{
   return(`The number ${num} is Negative`); 
}
   
else
{
   return (`The number is ${num}`);
    
}

}

const result=Numtype(11);
console.log(result);
