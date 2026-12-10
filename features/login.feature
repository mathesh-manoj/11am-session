Feature: Login functionality

    Scenario: Successfull Login
        Given the user is on he Login
        When the user enter the valid credentials
        Then click the login button 
        Then the inventory shoud be displayed 

    Scenario: Login with invalid credentials
        Given the user is on he Login
        When the user enter the invalid credentials
        Then click the login button 
        Then the login error msg shoud be displayed
   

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

   Scenario: login using data table
          Given the user is on he Login
          When the user enter the following credentials
                 |   username                  | password     |       
                 |   standard_user             | secret_sauce |
          Then click the login button             
          Then the inventory shoud be displayed     