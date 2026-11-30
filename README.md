# Bluloco Theme for Visual Studio

A fancy but yet sophisticated designer color theme for Visual Studio 2022 and 2026,
ported from the VS Code themes
[Bluloco Dark](https://github.com/uloco/theme-bluloco-dark) and
[Bluloco Light](https://github.com/uloco/theme-bluloco-light).

> This port has not been checked visually in Visual Studio yet, see the [checklist](#visual-checklist).

## Install

Download the `BlulocoTheme` artifact from the latest
[build](https://github.com/uloco/bluloco-visual-studio/actions/workflows/build.yml), unzip it, close
Visual Studio and open the `.vsix`. Then pick **Bluloco Dark** or **Bluloco Light** under
**Tools > Theme**.

## Syntax palette

| Scope                | Dark      | Light     |
| -------------------- | --------- | --------- |
| Background           | `#282c34` | `#f9f9f9` |
| Foreground           | `#abb2bf` | `#383a42` |
| Comment              | `#636d83` | `#a0a1a7` |
| Keyword              | `#10b1fe` | `#0098dd` |
| Function/Method      | `#3fc56b` | `#23974a` |
| Property             | `#ce9887` | `#a05a48` |
| String               | `#f9c859` | `#c5a332` |
| Number               | `#ff78f8` | `#ce33c0` |
| Constant             | `#9f7efe` | `#823ff1` |
| Markup Tag           | `#3691ff` | `#275fe4` |
| Markup Attribute     | `#ff936a` | `#df631c` |
| Class/Type/Interface | `#ff6480` | `#d52753` |
| Operator/Punctuation | `#7a82da` | `#7a82da` |

## Differences to VS Code

- Theme files only contain colors, so there are no italic variants.
- Visual Studio ignores transparency for editor and older interface colors. Those are stored as the
  color VS Code would show, compensated where Visual Studio blends them itself.
- VS Code cycles through six bracket colors. Only the first three are mapped.
- Anything without a mapping falls back to Visual Studio's own Dark or Light theme.

## Development

The themes are generated from the VS Code themes in `source/`. Edit `scripts/mapping/`, not the
`.vstheme` files.

```sh
npm run generate  # regenerate src/*.vstheme
npm run sync      # copy the themes from ../theme-bluloco-* and regenerate
npm test
```

The VSIX is compiled on Windows: `msbuild src/BlulocoTheme.csproj -restore -p:Configuration=Release`

## Visual checklist

Check both themes, in Visual Studio 2022 and 2026:

- [ ] C#, C++, XAML, Razor, HTML, CSS and JSON syntax colors
- [ ] Selection, current line, find results, highlighted references, bracket pairs
- [ ] Breakpoints, current statement, error and warning squiggles
- [ ] Diff and merge views, Peek Definition
- [ ] Title bar, menus, toolbars, tabs, status bar (idle, building, debugging)
- [ ] Solution Explorer selection (focused and unfocused), Error List, Output
- [ ] Buttons, text boxes, combo boxes, Options and New Project dialogs

## License

[LGPL-3.0](LICENSE). The older interface colors use mapping data from Microsoft's
[theme-converter-for-vs](https://github.com/microsoft/theme-converter-for-vs), under the
[MIT license](data/theme-converter/LICENSE).
