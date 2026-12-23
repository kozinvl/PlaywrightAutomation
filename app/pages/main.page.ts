import { expect } from '@playwright/test'
import { BasePage } from '../abstractClasses'

export class MainPage extends BasePage {
  public readonly pagePath = '/'

  private background = this.page.locator('.bg-background')
  private homeLoadingSpinner = this.page.locator('.loading_home')
  public readonly navigationBar: { [key: string]: string[] } = {
    tab: this.navigationItems(),
  }

  public readonly googlePlayBanner = this.page
    .getByRole('link', { name: 'Google Play' })
    .and(this.page.locator('.ma-store'))
  public readonly appleStoreBanner = this.page
    .getByRole('link', { name: 'App Store' })
    .and(this.page.locator('.ma-store'))

  navigationItems(): string[] {
    return [
      'Cars',
      'Flights',
      'Stays',
      'Tours',
      'bus',
      'eSIM',
      'ferries',
      'Visa',
      'AI Trip Planner',
    ]
  }

  async scrollToMobileAppsBanner(): Promise<void> {
    await this.page.locator('[data-lazy="app"], .ma-stores').scrollIntoViewIfNeeded()
  }

  async expectLoaded(): Promise<void> {
    await expect(this.background).toBeVisible()
  }

  async expectSpinnerToBeHidden(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded')

    await expect(this.homeLoadingSpinner).toBeHidden()
  }
}
