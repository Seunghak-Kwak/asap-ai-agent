# custom/ — our override layer

All logic we add to the fork lives here. Files under `custom/` are **ours**: they don't exist upstream, so they never cause rebase conflicts, and they're auto-formatted by our prettier hook.

## The pattern (thin hook-point)

Don't edit upstream behavior inline. Instead:

1. Write the real implementation here, e.g. `custom/api/<feature>.js` or `custom/client/<Feature>.tsx`.
2. In the upstream file, add the **smallest possible** wiring — one import + one call — and mark it:

   ```js
   // CUSTOM: route asap branding through our overrides
   const { applyBranding } = require('../../custom/api/branding');
   applyBranding(app);
   ```

3. That one-line touch is the only thing exposed to the next upstream rebase. Everything substantial stays here, conflict-free.

## Suggested layout

```
custom/
  api/      # backend overrides (Express/services), imported by api/ hook-points
  client/   # frontend overrides (React), imported by client/ hook-points
  shared/   # shared helpers/types
```

Mirror upstream's structure loosely so hook-points are easy to find.
