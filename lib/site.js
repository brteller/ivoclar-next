/**
 * Per-site settings. This is the only file that differs between the three US
 * Tetric repos (universalcomposite.com, tetricline.com, tetricomposite.com);
 * everything else is shared code.
 *
 * keepTetricLine: true → Tetric® plus only (universalcomposite.com).
 *                 true  → Tetric® plus leads, the Tetric Line products stay below.
 */
export const SITE = {
  key: 'tetricline',
  siteName: 'Tetric® Line',
  keepTetricLine: true,
};
