import { test, expect } from '@playwright/test';

test('user can get single user', async ({ request }) => {

    const response = await request.get(
        'https://reqres.in/api/users/2',
        {
            headers: {
                'x-api-key': 'free_user_3FRv8n76OYGmUK5Q5SuYRxkoqlp'
            }
        }
    );

    expect(response.status())
        .toBe(200);

    const responseBody = await response.json();

    expect(responseBody.data.id)
        .toBe(2);

    expect(responseBody.data.first_name)
        .toBe('Janet');

    expect(responseBody.data.last_name)
        .toBe('Weaver');
});
test('user can get users by page', async ({ request }) => {

    const response = await request.get(
        'https://reqres.in/api/users?page=2',
        {
            headers: {
                'x-api-key': 'free_user_3FRv8n76OYGmUK5Q5SuYRxkoqlp'
            }
        }
    );

    expect(response.status())
        .toBe(200);

    const responseBody = await response.json();

    expect(responseBody.page)
        .toBe(2);

    expect(responseBody.data.length)
        .toBeGreaterThan(0);
});