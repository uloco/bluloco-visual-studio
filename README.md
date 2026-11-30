<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/uloco/bluloco-visual-studio/main/screenshots/banner-dark.png">
  <img alt="Bluloco theme" src="https://raw.githubusercontent.com/uloco/bluloco-visual-studio/main/screenshots/banner-light.png">
</picture>

# Bluloco Theme for Visual Studio

A fancy but yet sophisticated designer color theme for Visual Studio, in dark and light.

Ported from the VS Code themes
[Bluloco Dark](https://github.com/uloco/theme-bluloco-dark) and
[Bluloco Light](https://github.com/uloco/theme-bluloco-light), with the same colors.

## Usage

Install the extension, restart Visual Studio and pick **Bluloco Dark** or **Bluloco Light** under
**Tools > Theme**.

Made for Visual Studio 2026. It also installs on Visual Studio 2022, but hasn't been tested there.

## Screenshots

### Bluloco Dark

![Bluloco Dark](https://raw.githubusercontent.com/uloco/bluloco-visual-studio/main/screenshots/dark.png)

### Bluloco Light

![Bluloco Light](https://raw.githubusercontent.com/uloco/bluloco-visual-studio/main/screenshots/light.png)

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
- C# attributes have the color of classes, because Visual Studio doesn't tell them apart.
- Only the first three bracket pair colors are used.
- Anything Bluloco doesn't cover uses Visual Studio's own Dark or Light theme.

## Support

If you like this theme, please consider [sponsoring](https://github.com/sponsors/uloco) or
[buying me a coffee](https://www.buymeacoffee.com/umipaloomi).

Found something that looks off? Please
[open an issue](https://github.com/uloco/bluloco-visual-studio/issues).

## License

[LGPL-3.0](https://github.com/uloco/bluloco-visual-studio/blob/main/LICENSE). The interface colors
build on mapping data from Microsoft's
[theme-converter-for-vs](https://github.com/microsoft/theme-converter-for-vs)
([MIT](https://github.com/uloco/bluloco-visual-studio/blob/main/data/theme-converter/LICENSE)).
