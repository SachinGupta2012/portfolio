import { test, expect, type Locator } from '@playwright/test'
import { projects, profile } from '../src/data'

test.beforeEach(async ({ page }) => {
  await page.route('https://fonts.**/*', (route) => route.abort())
  await page.route('**/contact.json', (route) =>
    route.fulfill({ json: { web3formsAccessKey: '' } }),
  )
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  await expect(page.getByRole('heading', { level: 1 })).toContainText(profile.name)
})

test('each project has a working walkthrough', async ({ page }) => {
  await page.getByRole('link', { name: 'Projects', exact: true }).click()
  await expect(page.locator('#projects article')).toHaveCount(5)
  for (const p of projects) {
    await page.getByRole('button', { name: 'Explore ' + p.title }).click()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toHaveAccessibleName(p.title)
    for (const [label, body] of p.stages) {
      await dialog.getByRole('button', { name: label, exact: true }).click()
      await expect(dialog.getByText(body)).toBeVisible()
    }
    if (p.demo) await expect(dialog.getByText('Live demo')).toHaveAttribute('href', p.demo)
    if (p.source) await expect(dialog.getByText('Source code')).toHaveAttribute('href', p.source)
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
  }
})

test('terminal, resume, skills and contact', async ({ page }) => {
  await page.keyboard.press('Control+k')
  const entry = page.getByLabel('Command')
  await expect(entry).toBeFocused()
  await entry.fill('whoami')
  await entry.press('Enter')
  await expect(page.getByRole('status')).toContainText(profile.name)
  await entry.fill('resume')
  await entry.press('Enter')
  await expect(page.getByText('Print / Save PDF')).toBeVisible()
  await page.getByLabel('Close').click()
  await page.getByText('stack.json').click()
  await expect(page.locator('pre')).toContainText('PyTorch')
  await expect(page.locator('#contact .email')).toHaveAttribute('href', 'mailto:' + profile.email)
  await expect(page.getByLabel('LinkedIn')).toHaveAttribute('href', profile.linkedin)
})

test('mobile navigation, hero and responsive layout', async ({ page }) => {
  for (const width of [320, 390, 640, 768, 820, 860, 1024, 1440]) {
    await page.setViewportSize({ width, height: 820 })
    const dimensions = await page.evaluate(() => {
      const box = document.querySelector('figure')!.getBoundingClientRect()
      return [document.documentElement.scrollWidth, Math.round(box.left + box.width / 2)]
    })
    expect(dimensions[0]).toBe(width)
    if (width <= 820) expect(Math.abs(width / 2 - dimensions[1])).toBeLessThan(2)
  }
  await page.setViewportSize({ width: 375, height: 812 })
  await expect(page.locator('#home button, #home .actions, figcaption')).toHaveCount(0)
  await expect(page.locator('#home .role')).toHaveText(profile.role)
  await page.getByLabel('Toggle navigation').click()
  await page.getByRole('link', { name: 'Contact', exact: true }).click()
  await expect(page).toHaveURL(/#contact$/)
  await expect(page.locator('#contact .email')).toBeInViewport()
})

test('contact validation and copy address', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  const form = page.locator('#contact form')
  await form.getByRole('button', { name: 'Compose in Gmail' }).click()
  await expect(form.locator('input:invalid')).toHaveCount(3)
  await page.getByRole('button', { name: 'Copy email' }).click()
  await expect(page.getByRole('button', { name: 'Email copied' })).toBeVisible()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(profile.email)
})

async function fillContact(form: Locator) {
  await form.getByLabel('Name').fill('Test Visitor')
  await form.getByLabel('Email').fill('visitor+demo@example.org')
  await form.getByLabel('Subject').fill('Software & AI role')
  await form.getByLabel('Message').fill('Hello Sachin! C++')
}

test('draft mode opens a complete Gmail draft without posting the form', async ({
  page,
  context,
}) => {
  const form = page.locator('#contact form')
  const posts: string[] = []
  page.on('request', (request) => {
    if (request.method() === 'POST') posts.push(request.url())
  })
  await context.route('https://mail.google.com/**', (route) =>
    route.fulfill({ body: 'Draft test' }),
  )
  await fillContact(form)
  const opened = context.waitForEvent('page')
  await form.getByRole('button', { name: 'Compose in Gmail' }).click()
  const tab = await opened
  await tab.waitForURL('https://mail.google.com/**')
  const params = new URL(tab.url()).searchParams
  expect(params.get('to')).toBe(profile.email)
  expect(params.get('su')).toBe('Software & AI role')
  expect(params.get('body')).toBe(
    'Hello Sachin! C++\r\n\r\nTest Visitor\r\nvisitor+demo@example.org',
  )
  await expect(form.getByLabel('Message')).toHaveValue('Hello Sachin! C++')
  await expect(form.getByRole('button', { name: 'Use email app' })).toBeVisible()
  await expect(form.locator('.feedback')).toBeEmpty()
  expect(posts).toHaveLength(0)
})

test('direct sending preserves failed drafts and only resets on acknowledgement', async ({
  page,
}) => {
  await page.route('**/contact.json', (route) =>
    route.fulfill({ json: { web3formsAccessKey: 'public-test-key' } }),
  )
  const sent: string[] = []
  await page.route('https://api.web3forms.com/submit', async (route) => {
    const req = route.request()
    expect(req.method()).toBe('POST')
    expect(req.headers()['content-type']).toMatch(/^multipart\/form-data/)
    sent.push(req.postData() || '')
    if (sent.length === 1) return route.abort('failed')
    await route.fulfill({ json: { success: sent.length === 3 } })
  })
  await page.reload({ waitUntil: 'domcontentloaded' })
  const form = page.locator('#contact form')
  const submit = form.locator('button[value=send]')
  await expect(submit).toHaveText('Send message')
  await fillContact(form)
  for (let i = 0; i < 2; i++) {
    await submit.click()
    await expect(form.getByRole('button', { name: 'Compose in Gmail' })).toBeVisible()
    await expect(form.getByLabel('Message')).toHaveValue('Hello Sachin! C++')
    await expect(form).not.toContainText('confirm your submission')
    await expect(form).not.toContainText('Thank you for reaching out. I’ll get back to you as soon as possible.')
  }
  await submit.click()
  await expect(form.locator('.feedback')).toContainText('Thank you for reaching out. I’ll get back to you as soon as possible.')
  await expect(form.getByLabel('Name')).toHaveValue('')
  expect(sent).toHaveLength(3)
  for (const value of [
    'public-test-key',
    'Test Visitor',
    'visitor+demo@example.org',
    'Software & AI role',
    'Hello Sachin! C++',
  ]) {
    expect(sent[2]).toContain(value)
  }
})
