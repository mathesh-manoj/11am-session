Feature: Login functionality

    @smoke
    Scenario: Successfull Login
        Given the user is on he Login
        When the user enter the valid credentials
        Then click the login button 
        Then the inventory shoud be displayed 

    @invalid
    Scenario: Login with invalid credentials
        Given the user is on he Login
        When the user enter the invalid credentials
        Then click the login button 
        Then the login error msg shoud be displayed
   
   @regression
   Scenario Outline: Login with different credentials

         Given the user is on he Login
         When the user enter "<username>" and "<password>"
         Then click the login button
         Then the login result shoud be "<result>"

         Examples:
            |   username                  | password           | result     |
            |   standard_user             | secret_sauce       | success    |
            |   standard_user             | sadas              | failure    |
            |   visual_user              | secret_sauce        | success    |
            |   performance_glitch_user   | secret_sauce       | success    |
   
   @smoke
   Scenario: login using data table
          Given the user is on he Login
          When the user enter the following credentials
                 |   username                  | password     |       
                 |   standard_user             | secret_sauce |
          Then click the login button             
          Then the inventory shoud be displayed     

   @pom
   Scenario: login using pom 
          
          Given user is on the login page 
          When user enter the username"standard_user"
          When the user enter the password"secret_sauce"
          Then click the login function