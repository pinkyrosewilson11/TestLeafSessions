function launchBrowser (browserName){

    const browser=browserName;
if (browser==="Chrome"){ 
    
    console.log(`The Chrome browser is Launching`);
  }

    else{
  
       console.log(`The browser that launching is  ${browser}`);  

    }

}

function runTests(testType){

    const type= testType;

    switch (type) {


         case "smoke":
            console.log(`The test type is   ${type}`); 
            
            break;
        
        case "sanity":
            console.log(`The test type is   ${type}`); 
            
            break;

        case "regression":
        console.log(`The test type is   ${type}`);   
        break;
    
        default:
            console.log(`The test type is smoke`); 
            break;
    }


}
launchBrowser("Chrome");
runTests("sanity");
