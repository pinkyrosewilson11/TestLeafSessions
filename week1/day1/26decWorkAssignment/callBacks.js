let browser="chrome";
function checkBrowserVersion(callback){

    setTimeout(() => {
        callback();
    }, 2000);

}

function browsername(){

    console.log(`The browser version using callback: ${browser}`);
}

checkBrowserVersion(browsername);