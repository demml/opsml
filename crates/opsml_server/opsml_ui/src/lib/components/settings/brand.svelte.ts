import { browser } from "$app/environment";

export type Brand = "opsml" | "wyrd";

const STORAGE_KEY = "opsml-brand";
const BRANDS: Brand[] = ["opsml", "wyrd"];

/**
 * Brand (palette identity) is orthogonal to light/dark mode.
 *
 * `themeStore` owns the `theme-light` / `theme-dark` class on <html>;
 * this store owns the `data-theme` attribute, which selects which palette
 * file's rules match — `opsml-theme.css` or `wyrd-theme.css`.
 *
 * Unlike theme, brand is localStorage-only. The user settings API accepts
 * `theme_preference` but has no brand column, and this is an evaluation
 * mock — persisting it server-side would mean a migration.
 */
const PRODUCT_NAMES: Record<Brand, string> = {
  opsml: "OpsML",
  wyrd: "Wyrd",
};

class BrandStore {
  brand = $state<Brand>("opsml");

  /** Display name for user-facing copy. */
  get productName(): string {
    return PRODUCT_NAMES[this.brand];
  }

  initialize() {
    if (!browser) return;
    const stored = localStorage.getItem(STORAGE_KEY) as Brand | null;
    if (stored && BRANDS.includes(stored)) {
      this.brand = stored;
    }
    // Mostly a re-assert: the anti-FOUC script in app.html already applied
    // this pre-paint. This seeds the rune so the navbar toggle renders right.
    this.apply();
  }

  toggle() {
    this.set(this.brand === "opsml" ? "wyrd" : "opsml");
  }

  set(brand: Brand) {
    this.brand = brand;
    if (!browser) return;
    localStorage.setItem(STORAGE_KEY, brand);
    this.apply();
    // Full reload rather than reactive propagation. Charts, the markdown
    // stylesheet swap, and several module-scope colour caches all read their
    // palette once at construction; a reload is the only way to catch every
    // one of them. Brand changes are rare, so the cost is nil.
    // Same precedent as devMockStore.setEnabled.
    window.location.reload();
  }

  apply() {
    if (!browser) return;
    document.documentElement.setAttribute("data-theme", this.brand);
  }
}

export const brandStore = new BrandStore();
