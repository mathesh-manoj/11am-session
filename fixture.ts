

type testfixture ={

browser:string;
username : string[];


}

type loginfixture = {

    user:string;
    password:string;

}


  
type testconfig= testfixture & loginfixture;


const test :testconfig = {
    browser: 'chromium',
    username: ['standard_user', 'locked_out_user', 'problem_user', 'performance_glitch_user'],
    user: 'standard_user',
    password: 'secret_sauce'
};
     