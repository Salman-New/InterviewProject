
const { test, expect } = require('@playwright/test');

test('API Query Parameters using set()', async ({ request }) => {

    // Create URL object
    const url = new URL('https://jsonplaceholder.typicode.com/posts');

    // Add query parameters
    url.searchParams.set('userId', '5');
    url.searchParams.set('_limit', '3');

    console.log('Request URL:', url.toString());

    // Send API request using the modified URL
    const response = await request.get(url.toString());

    console.log('Status Code:', response.status());

    const responseBody = await response.json();

    console.log('Number of Posts:', responseBody.length);

    console.log('First Post ID:', responseBody[0].id);

    expect(response.status()).toBe(200);
    expect(responseBody.length).toBe(3);

});
