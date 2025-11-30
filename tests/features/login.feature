Feature: Login Page Functionality

    Scenario: Successful Authentication

        Given User navigates to the Saucedemo login page

        When User fills in the correct credentials and submits them

        Then The user is successfully authenticated

    Scenario: Locked Out User Authentication
    
        Given User navigates to the Saucedemo login page

        When User fills in the locked out user credentials and submits them

        Then The user is not authenticated and sees an error

    Scenario: Problem User Authentication

        Given User navigates to the Saucedemo login page

        When User fills in the problem user credentials and submits them

        Then The user is successfully authenticated

    Scenario: User with Performance Issues Authentication

        Given User navigates to the Saucedemo login page

        When User fills in the credentials of a user with performance issues and submits them

        Then The user is successfully authenticated

    Scenario: Erroneous User Authentication

        Given User navigates to the Saucedemo login page

        When User fills in the error user credentials and submits them

        Then The user is successfully authenticated

    Scenario: Visual User Authentication

        Given User navigates to the Saucedemo login page

        When User fills in the visual user credentials and submits them

        Then The user is successfully authenticated