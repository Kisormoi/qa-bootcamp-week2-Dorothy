import { test, expect } from '@playwright/test';
import { SortPage } from '../pages/SortPage';

test('C3 Sort by price (UI)', async ({ page }) => {

    const sortPage = new SortPage(page);

    await page.goto('/');

    // load products
    await expect(sortPage.productPrices.first()).toBeVisible();

   
    // select cheapest product by sorting lowest to highest
    await sortPage.sortProducts('price,asc');

    // wait for all displayed prices to be sorted from lowest to highest
    await expect.poll(async () => {
        const prices = (await sortPage.productPrices.allTextContents())
            .map(text => Number(text.replace(/[^0-9.]/g, '')));

        return prices.length > 0 &&
            prices.every((price, i) =>
                Number.isFinite(price) && (i === 0 || prices[i - 1] <= price)
            );
    }, { message: 'first-page prices should be in ascending order' }).toBe(true);


    
});
