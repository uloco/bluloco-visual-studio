// Categories taken from Microsoft's theme-converter mapping. The rest is product
// specific (designers, profilers, ...) and reads better with Microsoft's defaults.
export const categories = new Set([
  'CodeSense',
  'CodeSenseControls',
  'CommonControls',
  'CommonDocument',
  'Environment',
  'Find',
  'Header',
  'InfoBar',
  'InformationBadge',
  'ManifestDesigner',
  'NavigateTo',
  'NewProjectDialog',
  'NotificationBubble',
  'PackageManifestEditor',
  'ProgressBar',
  'ProjectDesigner',
  'SearchControl',
  'ThemedDialog',
  'ThemedUtilityDialog',
  'TreeView',
  'UserInformation',
  'UserNotifications',
  'VSSearch',
])

const isText = (name, aspect) =>
  aspect === 'Foreground' || /(Text|Glyph|Hyperlink|Link)(Active|Inactive|Disabled|Focused|Hover|MouseOver|MouseDown|Pressed|Selected)*$/.test(name)

// The converter feeds some text tokens from background keys, which would be unreadable here.
export const isUnreadable = (key, name, aspect) => /background/i.test(key) && isText(name, aspect)

export const isDisabledText = (name) => /Disabled(Text|Glyph)$|(Text|Glyph)Disabled$|^GrayText$|^CommandBarTextInactive$/.test(name)

const bg = (key) => ({ bg: key })
const same = (value, names) => Object.fromEntries(names.map((name) => [name, value]))

export const overrides = {
  Environment: {
    ...same(bg('foreground'), ['DocWellOverflowButtonGlyph', 'ComboBoxMouseDownGlyph', 'ScrollBarArrowGlyph']),
    ...same(bg('focusBorder'), ['MainWindowActiveDefaultBorder', 'ToolWindowTabSelectedBorder']),
    ...same(bg('foreground'), ['CommandBarTextMouseDown', 'CommandBarSplitButtonMouseOverGlyph', 'CommandBarSplitButtonMouseDownGlyph']),
  },
  CommonControls: {
    Button: { bg: 'button.secondaryBackground', fg: 'button.secondaryForeground' },
    ButtonFocused: { bg: 'button.secondaryBackground', fg: 'button.secondaryForeground' },
    ButtonHover: { bg: 'button.hoverBackground', fg: 'button.foreground' },
    ButtonPressed: { bg: 'button.background', fg: 'button.foreground' },
    ButtonDefault: { bg: 'button.background', fg: 'button.foreground' },
    ButtonDisabled: { bg: 'button.secondaryBackground', fg: 'tab.inactiveForeground' },
    ...same(bg('input.border'), ['ButtonBorder', 'ButtonBorderDisabled']),
    ...same(bg('focusBorder'), ['ButtonBorderFocused', 'ButtonBorderDefault', 'TextBoxBorderFocused', 'CheckBoxBorderFocused', 'ComboBoxBorderFocused']),
    ...same(bg('foreground'), ['CheckBoxText', 'CheckBoxTextFocused', 'CheckBoxTextHover', 'CheckBoxTextPressed']),
    ComboBoxListItemTextHover: bg('foreground'),
  },
  CommonDocument: {
    ...same(bg('foreground'), ['TitleText', 'HeaderText', 'ListItemTextPressed']),
    ...same(bg('focusBorder'), ['InnerTabActiveIndicator', 'InnerTabSelectedIndicator']),
  },
  InfoBar: {
    InfoBarBackground: { bg: 'notifications.background', fg: 'notifications.foreground' },
    InfoBarBorder: bg('notifications.border'),
    Hyperlink: { fg: 'textLink.foreground' },
    HyperlinkMouseOver: { fg: 'textLink.activeForeground' },
    HyperlinkMouseDown: { fg: 'textLink.activeForeground' },
  },
  NewProjectDialog: same(bg('focusBorder'), ['InputFocusBorder', 'ContentSelectedBorder']),
  SearchControl: {
    UnfocusedWatermarkText: bg('input.placeholderForeground'),
    MouseOverWatermarkText: bg('input.placeholderForeground'),
  },
  CodeSense: same({ fg: 'editorCodeLens.foreground' }, ['IndicatorText', 'IndicatorTextDisabled']),
  CodeSenseControls: { PopupHover: bg('list.hoverBackground') },
  VSSearch: { ListItemBackgroundHover: bg('list.hoverBackground') },
  ThemedDialog: {
    TemplateNewTag: { bg: 'button.background', fg: 'button.foreground' },
    TemplateNewTagSelected: { bg: 'button.background', fg: 'button.foreground' },
  },
  ProgressBar: { IndicatorFill: bg('progressBar.background'), Background: bg('panel.border') },
}
