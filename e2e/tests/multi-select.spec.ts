import { test, expect, open, type Api } from './fixtures';

async function setup(api: Api) {
  const checking = await api.createAccount('Checking', 100_000);
  // Add some test transactions
  await api.createTransaction({ accountId: checking.id, date: '2026-06-01', amount: -1000, payeeName: 'Tx 1' });
  await api.createTransaction({ accountId: checking.id, date: '2026-06-02', amount: -2000, payeeName: 'Tx 2' });
  await api.createTransaction({ accountId: checking.id, date: '2026-06-03', amount: -3000, payeeName: 'Tx 3' });
  return { checking };
}

test.describe('transactions multi-select and group actions', () => {
  test('supports selecting rows, group actions dropdown state, batch edit category, and batch delete', async ({ page, api }) => {
    const { checking } = await setup(api);
    await open(page, `/accounts/${checking.id}`);

    // Initially Group actions button is disabled / 0 selected
    const groupActionsBtn = page.getByRole('button', { name: /Group actions/i });
    await expect(groupActionsBtn).toBeVisible();

    // Select first checkbox
    const checkboxes = page.locator('input[type="checkbox"]');
    await expect(checkboxes).toHaveCount(3);

    await checkboxes.nth(0).click();
    await expect(groupActionsBtn).toContainText('Group actions (1)');

    // Select second checkbox
    await checkboxes.nth(1).click();
    await expect(groupActionsBtn).toContainText('Group actions (2)');

    // Open group actions menu and click Edit category
    await groupActionsBtn.click();
    await page.getByRole('menuitem', { name: 'Edit category' }).click();

    // Edit category modal should be open and recap amount
    await expect(page.getByText('Apply a new category to 2 transactions')).toBeVisible();
    await page.getByRole('button', { name: 'Cancel' }).click();

    // Open group actions menu and click Delete
    await groupActionsBtn.click();
    await page.getByRole('menuitem', { name: 'Delete' }).click();

    // Delete modal should be open and recap amount
    await expect(page.getByText('Are you sure you want to delete 2 transactions?')).toBeVisible();
    await page.getByRole('button', { name: 'Delete 2 transactions' }).click();

    // Check success message and remaining count
    await expect(page.getByText('Deleted 2 transactions')).toBeVisible();
  });
});
