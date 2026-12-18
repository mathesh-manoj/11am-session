// Generated from: features\login.feature
import { test } from "playwright-bdd";

test.describe('Login functionality', () => {

  test('Successfull Login', { tag: ['@smoke'] }, async ({ Given, When, Then, page }) => { 
    await Given('the user is on he Login', null, { page }); 
    await When('the user enter the valid credentials', null, { page }); 
    await Then('click the login button', null, { page }); 
    await Then('the inventory shoud be displayed', null, { page }); 
  });

  test('Login with invalid credentials', { tag: ['@invalid'] }, async ({ Given, When, Then, page }) => { 
    await Given('the user is on he Login', null, { page }); 
    await When('the user enter the invalid credentials', null, { page }); 
    await Then('click the login button', null, { page }); 
    await Then('the login error msg shoud be displayed', null, { page }); 
  });

  test.describe('Login with different credentials', () => {

    test('Example #1', { tag: ['@regression'] }, async ({ Given, When, Then, page }) => { 
      await Given('the user is on he Login', null, { page }); 
      await When('the user enter "standard_user" and "secret_sauce"', null, { page }); 
      await Then('click the login button', null, { page }); 
      await Then('the login result shoud be "success"', null, { page }); 
    });

    test('Example #2', { tag: ['@regression'] }, async ({ Given, When, Then, page }) => { 
      await Given('the user is on he Login', null, { page }); 
      await When('the user enter "standard_user" and "sadas"', null, { page }); 
      await Then('click the login button', null, { page }); 
      await Then('the login result shoud be "failure"', null, { page }); 
    });

    test('Example #3', { tag: ['@regression'] }, async ({ Given, When, Then, page }) => { 
      await Given('the user is on he Login', null, { page }); 
      await When('the user enter "visual_user" and "secret_sauce"', null, { page }); 
      await Then('click the login button', null, { page }); 
      await Then('the login result shoud be "success"', null, { page }); 
    });

    test('Example #4', { tag: ['@regression'] }, async ({ Given, When, Then, page }) => { 
      await Given('the user is on he Login', null, { page }); 
      await When('the user enter "performance_glitch_user" and "secret_sauce"', null, { page }); 
      await Then('click the login button', null, { page }); 
      await Then('the login result shoud be "success"', null, { page }); 
    });

  });

  test('login using data table', { tag: ['@smoke'] }, async ({ Given, When, Then, page }) => { 
    await Given('the user is on he Login', null, { page }); 
    await When('the user enter the following credentials', {"dataTable":{"rows":[{"cells":[{"value":"username"},{"value":"password"}]},{"cells":[{"value":"standard_user"},{"value":"secret_sauce"}]}]}}, { page }); 
    await Then('click the login button', null, { page }); 
    await Then('the inventory shoud be displayed', null, { page }); 
  });

  test('login using pom', { tag: ['@pom'] }, async ({ Given, When, Then, page }) => { 
    await Given('user is on the login page', null, { page }); 
    await When('user enter the username"standard_user"', null, { page }); 
    await When('the user enter the password"secret_sauce"', null, { page }); 
    await Then('click the login function', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":4,"tags":["@smoke"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given the user is on he Login","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When the user enter the valid credentials","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then click the login button","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then the inventory shoud be displayed","stepMatchArguments":[]}]},
  {"pwTestLine":13,"pickleLine":11,"tags":["@invalid"],"steps":[{"pwStepLine":14,"gherkinStepLine":12,"keywordType":"Context","textWithKeyword":"Given the user is on he Login","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"When the user enter the invalid credentials","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Then click the login button","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"Then the login error msg shoud be displayed","stepMatchArguments":[]}]},
  {"pwTestLine":22,"pickleLine":27,"tags":["@regression"],"steps":[{"pwStepLine":23,"gherkinStepLine":20,"keywordType":"Context","textWithKeyword":"Given the user is on he Login","stepMatchArguments":[]},{"pwStepLine":24,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"When the user enter \"standard_user\" and \"secret_sauce\"","stepMatchArguments":[{"group":{"start":15,"value":"\"standard_user\"","children":[{"start":16,"value":"standard_user","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":35,"value":"\"secret_sauce\"","children":[{"start":36,"value":"secret_sauce","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":25,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"Then click the login button","stepMatchArguments":[]},{"pwStepLine":26,"gherkinStepLine":23,"keywordType":"Outcome","textWithKeyword":"Then the login result shoud be \"success\"","stepMatchArguments":[{"group":{"start":26,"value":"\"success\"","children":[{"start":27,"value":"success","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":29,"pickleLine":28,"tags":["@regression"],"steps":[{"pwStepLine":30,"gherkinStepLine":20,"keywordType":"Context","textWithKeyword":"Given the user is on he Login","stepMatchArguments":[]},{"pwStepLine":31,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"When the user enter \"standard_user\" and \"sadas\"","stepMatchArguments":[{"group":{"start":15,"value":"\"standard_user\"","children":[{"start":16,"value":"standard_user","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":35,"value":"\"sadas\"","children":[{"start":36,"value":"sadas","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":32,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"Then click the login button","stepMatchArguments":[]},{"pwStepLine":33,"gherkinStepLine":23,"keywordType":"Outcome","textWithKeyword":"Then the login result shoud be \"failure\"","stepMatchArguments":[{"group":{"start":26,"value":"\"failure\"","children":[{"start":27,"value":"failure","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":36,"pickleLine":29,"tags":["@regression"],"steps":[{"pwStepLine":37,"gherkinStepLine":20,"keywordType":"Context","textWithKeyword":"Given the user is on he Login","stepMatchArguments":[]},{"pwStepLine":38,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"When the user enter \"visual_user\" and \"secret_sauce\"","stepMatchArguments":[{"group":{"start":15,"value":"\"visual_user\"","children":[{"start":16,"value":"visual_user","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":33,"value":"\"secret_sauce\"","children":[{"start":34,"value":"secret_sauce","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":39,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"Then click the login button","stepMatchArguments":[]},{"pwStepLine":40,"gherkinStepLine":23,"keywordType":"Outcome","textWithKeyword":"Then the login result shoud be \"success\"","stepMatchArguments":[{"group":{"start":26,"value":"\"success\"","children":[{"start":27,"value":"success","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":43,"pickleLine":30,"tags":["@regression"],"steps":[{"pwStepLine":44,"gherkinStepLine":20,"keywordType":"Context","textWithKeyword":"Given the user is on he Login","stepMatchArguments":[]},{"pwStepLine":45,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"When the user enter \"performance_glitch_user\" and \"secret_sauce\"","stepMatchArguments":[{"group":{"start":15,"value":"\"performance_glitch_user\"","children":[{"start":16,"value":"performance_glitch_user","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":45,"value":"\"secret_sauce\"","children":[{"start":46,"value":"secret_sauce","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":46,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"Then click the login button","stepMatchArguments":[]},{"pwStepLine":47,"gherkinStepLine":23,"keywordType":"Outcome","textWithKeyword":"Then the login result shoud be \"success\"","stepMatchArguments":[{"group":{"start":26,"value":"\"success\"","children":[{"start":27,"value":"success","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":52,"pickleLine":33,"tags":["@smoke"],"steps":[{"pwStepLine":53,"gherkinStepLine":34,"keywordType":"Context","textWithKeyword":"Given the user is on he Login","stepMatchArguments":[]},{"pwStepLine":54,"gherkinStepLine":35,"keywordType":"Action","textWithKeyword":"When the user enter the following credentials","stepMatchArguments":[]},{"pwStepLine":55,"gherkinStepLine":38,"keywordType":"Outcome","textWithKeyword":"Then click the login button","stepMatchArguments":[]},{"pwStepLine":56,"gherkinStepLine":39,"keywordType":"Outcome","textWithKeyword":"Then the inventory shoud be displayed","stepMatchArguments":[]}]},
  {"pwTestLine":59,"pickleLine":42,"tags":["@pom"],"steps":[{"pwStepLine":60,"gherkinStepLine":44,"keywordType":"Context","textWithKeyword":"Given user is on the login page","stepMatchArguments":[]},{"pwStepLine":61,"gherkinStepLine":45,"keywordType":"Action","textWithKeyword":"When user enter the username\"standard_user\"","stepMatchArguments":[{"group":{"start":23,"value":"\"standard_user\"","children":[{"start":24,"value":"standard_user","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":62,"gherkinStepLine":46,"keywordType":"Action","textWithKeyword":"When the user enter the password\"secret_sauce\"","stepMatchArguments":[{"group":{"start":27,"value":"\"secret_sauce\"","children":[{"start":28,"value":"secret_sauce","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":63,"gherkinStepLine":47,"keywordType":"Outcome","textWithKeyword":"Then click the login function","stepMatchArguments":[]}]},
]; // bdd-data-end