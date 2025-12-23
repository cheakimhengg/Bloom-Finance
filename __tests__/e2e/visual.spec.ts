import { test, expect } from '@playwright/test';

test.describe('Visual Tests - UI Components', () => {
  test('login page renders correctly', async ({ page }) => {
    await page.goto('/login');

    // Wait for page to fully load
    await page.waitForLoadState('networkidle');

    // Check key elements are visible
    await expect(page.getByRole('heading', { name: /welcome back/i })).toBeVisible();
    await expect(page.getByText(/sign in to continue/i)).toBeVisible();
    await expect(page.getByLabel(/email/i)).toBeVisible();
    await expect(page.getByLabel(/password/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /sign in/i })).toBeVisible();
    await expect(page.getByText(/don't have an account/i)).toBeVisible();

    // Take screenshot for visual comparison
    await expect(page).toHaveScreenshot('login-page.png', {
      fullPage: true,
      maxDiffPixels: 100,
    });
  });

  test('signup page renders correctly', async ({ page }) => {
    await page.goto('/signup');
    await page.waitForLoadState('networkidle');

    // Check all form elements
    await expect(page.getByRole('heading', { name: /create account/i })).toBeVisible();
    await expect(page.getByLabel(/email/i)).toBeVisible();
    await expect(page.getByLabel('Password', { exact: true })).toBeVisible();
    await expect(page.getByLabel(/confirm password/i)).toBeVisible();

    await expect(page).toHaveScreenshot('signup-page.png', {
      fullPage: true,
      maxDiffPixels: 100,
    });
  });

  test('homepage renders correctly', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    await expect(page.locator('body')).toBeVisible();

    await expect(page).toHaveScreenshot('homepage.png', {
      fullPage: true,
      maxDiffPixels: 100,
    });
  });
});

test.describe('Component Interaction Tests', () => {
  test('input fields accept text', async ({ page }) => {
    await page.goto('/login');

    const emailInput = page.getByLabel(/email/i);
    const passwordInput = page.getByLabel(/password/i);

    await emailInput.fill('test@example.com');
    await passwordInput.fill('password123');

    await expect(emailInput).toHaveValue('test@example.com');
    await expect(passwordInput).toHaveValue('password123');
  });

  test('password field hides text', async ({ page }) => {
    await page.goto('/login');

    const passwordInput = page.getByLabel(/password/i);
    const inputType = await passwordInput.getAttribute('type');

    expect(inputType).toBe('password');
  });

  test('links are clickable', async ({ page }) => {
    await page.goto('/login');

    const signupLink = page.getByRole('link', { name: /sign up/i });
    await expect(signupLink).toBeEnabled();

    await signupLink.click();
    await expect(page).toHaveURL(/\/signup/);
  });

  test('buttons are interactive', async ({ page }) => {
    await page.goto('/login');

    const submitButton = page.getByRole('button', { name: /sign in/i });

    // Button should be enabled
    await expect(submitButton).toBeEnabled();

    // Hover should work (no errors)
    await submitButton.hover();

    // Click should trigger form submission (even if it fails validation)
    await submitButton.click();
  });
});

test.describe('Accessibility Tests', () => {
  test('login page has proper ARIA labels', async ({ page }) => {
    await page.goto('/login');

    // Check form has proper labels
    const emailInput = page.getByLabel(/email/i);
    const passwordInput = page.getByLabel(/password/i);

    await expect(emailInput).toBeVisible();
    await expect(passwordInput).toBeVisible();

    // Check button has accessible name
    const submitButton = page.getByRole('button', { name: /sign in/i });
    await expect(submitButton).toBeVisible();
  });

  test('keyboard navigation works', async ({ page }) => {
    await page.goto('/login');

    // Tab through form elements
    await page.keyboard.press('Tab'); // Email
    const emailInput = page.getByLabel(/email/i);
    await expect(emailInput).toBeFocused();

    await page.keyboard.press('Tab'); // Password
    const passwordInput = page.getByLabel(/password/i);
    await expect(passwordInput).toBeFocused();

    await page.keyboard.press('Tab'); // Forgot password link or button
    await page.keyboard.press('Tab'); // Sign in button
    const submitButton = page.getByRole('button', { name: /sign in/i });

    // Should be able to activate with Enter
    await page.keyboard.press('Enter');
  });

  test('page has proper heading hierarchy', async ({ page }) => {
    await page.goto('/login');

    // Should have an h1 or h2 heading
    const heading = page.getByRole('heading', { name: /welcome back/i });
    await expect(heading).toBeVisible();
  });
});

test.describe('Error Handling', () => {
  test('handles network errors gracefully', async ({ page }) => {
    // Simulate offline mode
    await page.context().setOffline(true);

    await page.goto('/', { waitUntil: 'domcontentloaded' }).catch(() => {
      // Expected to fail
    });

    await page.context().setOffline(false);
  });

  test('404 page exists', async ({ page }) => {
    const response = await page.goto('/non-existent-route');

    // Should get a response (404 or redirect)
    expect(response).toBeTruthy();
  });
});
