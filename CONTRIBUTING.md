# Contributing

The themes are generated from the VS Code themes in `source/`. Edit `scripts/mapping/`, not the
`.vstheme` files.

```sh
npm run generate  # regenerate src/*.vstheme
npm run sync      # copy the themes from ../theme-bluloco-* and regenerate
npm test
```

The VSIX is compiled on Windows: `msbuild src/BlulocoTheme.csproj -restore -p:Configuration=Release`

Visual Studio ignores transparency for editor and older interface colors. Those are stored as the
color VS Code would show, compensated where Visual Studio blends them itself.
