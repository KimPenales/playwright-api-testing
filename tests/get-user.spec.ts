// Import Playwright built-in test runner and assertion library
import { test, expect } from '@playwright/test';

// Create a test case
// request = Playwright built-in object used for API automation
test('user can get single user', async ({ request }) => {

    // Send a GET request to the API endpoint
    // await = wait until the server returns a response
    // response = store the server's response
    const response = await request.get(

        // API endpoint
        // /api/users/2 = get user with id 2
        'https://reqres.in/api/users/2',

        {
            // Headers are additional information sent to the server
            // x-api-key is required by ReqRes for authentication
            headers: {
                'x-api-key': 'free_user_3FRv8n76OYGmUK5Q5SuYRxkoqlp'
            }
        }
    );

    // Validate HTTP status code
    // 200 = request was successful
    expect(response.status())
        .toBe(200);

    // Convert the response into JSON format
    // This allows us to access its properties
    const responseBody = await response.json();

    // Validate the returned user id
    expect(responseBody.data.id)
        .toBe(2);

    // Validate the returned first name
    expect(responseBody.data.first_name)
        .toBe('Janet');

    // Validate the returned last name
    expect(responseBody.data.last_name)
        .toBe('Weaver');
});


// Create another test case
// This test retrieves users from page 2
test('user can get users by page', async ({ request }) => {

    // Send a GET request with a query parameter
    // ?page=2 = retrieve users from page 2
    const response = await request.get(
        'https://reqres.in/api/users?page=2',

        {
            headers: {
                'x-api-key': 'free_user_3FRv8n76OYGmUK5Q5SuYRxkoqlp'
            }
        }
    );

    // Validate request was successful
    expect(response.status())
        .toBe(200);

    // Convert response into JSON format
    const responseBody = await response.json();

    // Validate the API returned page 2
    expect(responseBody.page)
        .toBe(2);

    // Validate that at least one user exists
    // data is an array
    // length counts the number of users returned
    expect(responseBody.data.length)
        .toBeGreaterThan(0);
});