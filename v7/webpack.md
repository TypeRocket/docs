Title: Webpack and Laravel Mix
Description: Moving the TypeRocket starter asset build to Vite.

---

## Asset Builds in v7

The TypeRocket v7 starter uses [Vite](/docs/v7/vite/). Its build still emits the paths and `mix-manifest.json` keys used by the starter's PHP helpers, so an existing Webpack or Laravel Mix build can continue to work if it writes the expected output.
