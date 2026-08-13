<script lang="ts">
  /**
   * Wyrd mark — three-prong rune.
   *
   * Traced from wyrd/docs/public/favicon.svg. The source art fills the two
   * outer prongs with #7c3aed, but the brand palette this mock is built from
   * has no violet, so the prongs inherit the theme's primary instead and the
   * spine keeps the palette's lime. Swap `fill` on the two prong paths back to
   * "#7c3aed" to restore the original artwork exactly.
   */
  let { size = 26 }: { size?: number } = $props();
</script>

<svg
  width={size}
  height={size}
  viewBox="0 0 100 100"
  role="img"
  aria-label="Wyrd"
  class="block shrink-0"
>
  <path d="M42 92 L30 92 L6 8 L22 8 Z" fill="var(--wyrd-mark-prong)" />
  <path d="M58 92 L70 92 L94 8 L78 8 Z" fill="var(--wyrd-mark-prong)" />
  <path d="M44 8 h12 v84 h-12 z" fill="var(--wyrd-mark-spine)" />
</svg>
