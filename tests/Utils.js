

import fs from "fs"

async  function getToken(page) {


  // Wait until localStorage has 'authToken'
  // waitForFunction() will Wait until the following JavaScript function  returns true
  await page.waitForFunction(  () => {
    return window.localStorage.getItem('authToken') !== null;
  }  , { timeout: 50000 }   );



  // Get values from localStorage
  // page.evaluate() method helps you to work with devtool section of your browser
  // cz here we are not working directly with UI elements
  const authToken = await page.evaluate( () => {
    return window.localStorage.getItem('authToken');
  }  );

  const authTokenData = await page.evaluate( () => {
    return window.localStorage.getItem('authTokenData');
  } );

  console.log('Auth Token Retrieved:', authToken);
  console.log('Auth Token Data Retrieved:', authTokenData);

  // Save to localstorage.json
  const tokenData = {
    authToken: authToken,
    authTokenData: authTokenData,
  };

  fs.writeFileSync('./tests/localstorage.json', JSON.stringify(tokenData, null, 2));
}


async function setAuth(page) {
  // Read from localstorage.json
  const rawData = fs.readFileSync('./tests/localstorage.json', 'utf8');
  const authObj = JSON.parse(rawData);
  const authToken = authObj.authToken;
  const authTokenData = authObj.authTokenData;

  console.log(authToken);

  //  Set values in localStorage using evaluate
  // addInitScript(...)
  //This Playwright method injects a script into the browser
  //  before any page scripts run — meaning your script runs as soon as 
  // the page starts loading, even before the page’s own JavaScript runs.


  await page.addInitScript(   ([token, tokenData]) => {
    window.localStorage.setItem('authToken', token);
    window.localStorage.setItem('authTokenData', tokenData);
  }   , 
  [authToken, authTokenData]);

  // Optional wait
  await page.waitForTimeout(2000);
}

export default  {getToken , setAuth } ;
