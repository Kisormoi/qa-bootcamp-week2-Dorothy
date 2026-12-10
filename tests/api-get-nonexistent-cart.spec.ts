
import { test, expect } from '@playwright/test';

const Base_Url = 'https://api.practicesoftwaretesting.com';

test('GET - Returns 404 for cart ID that does not exist', async ({ request }) => {

    const cartResponse = await request.get(`${Base_Url}/carts/1234567`);

    expect(cartResponse.status()).toBe(404);

});
