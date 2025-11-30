Feature: Inventory Page Functionality

    Scenario: Adding a Product to the Cart from Listing Page

        Given User navigates to the Saucedemo login page and successfully authenticates

        When User clicks on Add to Cart button for Bike Light

        Then Product is added to the cart

    Scenario: Removing a Product from the Cart from Listing Page

        Given User navigates to the Saucedemo login page and successfully authenticates

        When User clicks on Add to Cart button for Bike Light

        And User clicks on Remove from Cart button for Bike Light

        Then Product is removed from the cart

    Scenario: Check the Cart

        Given User navigates to the Saucedemo login page and successfully authenticates

        When User clicks on a cart button

        Then User is redirected to the cart page

    Scenario: Returning to the Listing Page

        Given User navigates to the Saucedemo login page and successfully authenticates

        When User clicks on a cart button

        And User clicks on menu button

        And User clicks on All Items button

        Then User is redirected to the listing page
