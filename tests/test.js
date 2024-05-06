import { expect, test } from '@playwright/test';

test('sanity', async ({ page }) => {
	await expect(true).toBe(true);
});
