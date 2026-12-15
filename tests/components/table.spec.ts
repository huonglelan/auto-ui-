import { test, expect, Page } from '@playwright/test';
import { expectedTableData } from '../../data/img/table/table-test-data';

test('verify table', async ({ page }) => {
  await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/components/table');
  const expectedHeaders = ['Name', 'Address', 'Age', 'Tags'];
  const actualTableData = await getTableDataByLabel('Table', expectedHeaders, page);

  expect(sortJson(actualTableData)).toEqual(sortJson(expectedTableData));
});

async function getTableDataByLabel(label: string, expectedHeaders: string[], page: Page) {
  const tableXpath = `(//span[contains(concat(' ',@class,' '),' ant-divider-inner-text ') and normalize-space()='${label}']/following::table)[1]`;
  const tableLocator = page.locator(tableXpath);
  await tableLocator.locator('tbody tr').first().waitFor();

  const actualHeaders = (await tableLocator.locator('//thead//th').allTextContents())
    .map(h => h.trim());

  const indexMapping: Record<string, number> = {};
  for (const expectedHeader of expectedHeaders) {
    const index = actualHeaders.indexOf(expectedHeader);
    if (index === -1) throw new Error(`Không tìm thấy header "${expectedHeader}"`);
    indexMapping[expectedHeader] = index;
  }

  const rows = await tableLocator.locator('//tbody//tr').all();
  const rowsData: Record<string, string | string[]>[] = [];

  for (const row of rows) {
    const rowData: Record<string, string | string[]> = {};
    for (const expectedHeader of expectedHeaders) {
      const td = row.locator(`xpath=./td[${indexMapping[expectedHeader] + 1}]`);
      if (expectedHeader === 'Tags') {
        rowData[expectedHeader] = (await td.locator('.ant-tag').allTextContents()).map(t => t.trim());
      } else {
        rowData[expectedHeader] = ((await td.textContent()) ?? '').trim();
      }
    }
    rowsData.push(rowData);
  }

  return rowsData;
}


function sortJson(value: any): any {
  // array -> sort values
  if (Array.isArray(value)) {
    return value
      .map(sortJson)
      .sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
  }

  // object -> sort keys
  if (value !== null && typeof value === "object") {
    return Object.keys(value)
      .sort()
      .reduce((acc, key) => {
        acc[key] = sortJson(value[key]);
        return acc;
      }, {} as Record<string, any>);
  }

  // primitive (string, number, boolean, null) -> giữ nguyên
  return value;
}

