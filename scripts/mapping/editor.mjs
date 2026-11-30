// Reference syntax:
//   'editor.background'  workbench color
//   'sem:class'          semanticTokenColors entry
//   'tok:Tags'           tokenColors entry, by name

const fg = (ref, names) => Object.fromEntries(names.map((name) => [name, { fg: ref }]))
const bg = (ref, names) => Object.fromEntries(names.map((name) => [name, { bg: ref }]))

const mefItems = {
  // C#, Visual Basic and shared classifications
  ...fg('sem:comment', ['comment', 'CSS Comment', 'HTML Comment', 'VBScript Comment', 'XML Doc Comment']),
  ...fg('sem:excludedCode', ['excluded code', 'Excluded Code', 'Stale Code']),
  ...fg('sem:keyword', ['keyword', 'preprocessor keyword', 'Preprocessor Keyword', 'CSS Keyword', 'VBScript Keyword', 'LessCssKeywordFormat', 'json - keyword', 'C/C++ User Keywords', 'CppNewDeleteSemanticTokenFormat', 'RazorDirective', 'RazorDirectiveAttribute']),
  ...fg('sem:controlKeyword', ['keyword - control', 'CppControlKeywordSyntacticTokenFormat']),
  ...fg('sem:number', ['number', 'Number', 'json - number', 'VBScript Number', 'CppUDLNumberSemanticTokenFormat', 'CppUDLRawSemanticTokenFormat']),
  ...fg('sem:string', ['string', 'string - verbatim', 'json - string', 'CSS String Value', 'HTML Attribute Value', 'VBScript String', 'Markup Attribute Value', 'CppUDLStringSemanticTokenFormat', 'CppStringDelimiterCharacterSyntacticTokenFormat', 'CSS Property Value']),
  ...fg('sem:stringEscapeCharacter', ['string - escape character', 'CppStringEscapeCharacterSyntacticTokenFormat', 'HTML Entity']),
  ...fg('sem:operator', ['operator', 'Operator', 'HTML Operator', 'VBScript Operator', 'json - operator', 'CppOperatorSemanticTokenFormat', 'CppMemberOperatorSemanticTokenFormat']),
  ...fg('sem:operatorOverloaded', ['operator - overloaded']),
  ...fg('sem:punctuation', ['punctuation', 'HTML Tag Delimiter', 'json - punctuation', 'json - array', 'json - object', 'CSS Selector Operator']),
  ...fg('sem:preprocessorText', ['preprocessor text']),
  ...fg('tok:Constants', ['Literal']),

  ...fg('sem:class', ['class name', 'CppTypeSemanticTokenFormat', 'CppRefTypeSemanticTokenFormat', 'CppClassTemplateSemanticTokenFormat', 'CppGenericTypeSemanticTokenFormat', 'Type', 'json - constructor name', 'RazorComponentElement', 'RazorTagHelperElement', 'array name', 'pointer name', 'function pointer name']),
  ...fg('sem:recordClass', ['record class name']),
  ...fg('sem:recordStruct', ['record struct name']),
  ...fg('sem:delegate', ['delegate name']),
  ...fg('sem:enum', ['enum name', 'CppEnumSemanticTokenFormat']),
  ...fg('sem:interface', ['interface name']),
  ...fg('sem:struct', ['struct name', 'CppValueTypeSemanticTokenFormat']),
  ...fg('sem:typeParameter', ['type parameter name']),
  ...fg('sem:namespace', ['namespace name', 'module name', 'CppNamespaceSemanticTokenFormat', 'LessCssNamespaceReferenceFormat']),
  ...fg('sem:field', ['field name', 'CppMemberFieldSemanticTokenFormat', 'CppStaticMemberFieldSemanticTokenFormat']),
  ...fg('sem:property', ['property name', 'CppPropertySemanticTokenFormat', 'CSS Property Name', 'JSON Property Name', 'json - property name']),
  ...fg('sem:enumMember', ['enum member name']),
  ...fg('sem:constant', ['constant name']),
  ...fg('sem:variable', ['identifier', 'local name', 'CppLocalVariableSemanticTokenFormat', 'CppGlobalVariableSemanticTokenFormat', 'VBScript Identifier', 'ScssVariableDeclarationClassificationFormat', 'ScssVariableReferenceFormat', 'LessCssVariableDeclarationClassificationFormat', 'LessCssVariableReferenceFormat', 'json - text']),
  ...fg('sem:parameter', ['parameter name', 'CppParameterSemanticTokenFormat']),
  ...fg('sem:method', ['method name', 'CppFunctionSemanticTokenFormat', 'CppMemberFunctionSemanticTokenFormat', 'CppStaticMemberFunctionSemanticTokenFormat', 'CppFunctionTemplateSemanticTokenFormat', 'ScssMixinDeclarationFormat', 'ScssMixinReferenceFormat', 'LessCssMixinDeclarationFormat', 'LessCssMixinReferenceFormat']),
  ...fg('sem:extensionMethod', ['extension method name']),
  ...fg('sem:macro', ['CppMacroSemanticTokenFormat']),
  ...fg('tok:Object Properties', ['event name', 'CppEventSemanticTokenFormat']),
  ...fg('sem:label', ['label name', 'CppLabelSemanticTokenFormat']),

  ...fg('tok:Doc Comment Keywords', ['xml doc comment - attribute quotes', 'xml doc comment - attribute value']),
  ...fg('sem:xmlDocCommentName', ['xml doc comment - name']),
  ...fg('sem:xmlDocCommentAttributeName', ['xml doc comment - attribute name']),
  ...fg('sem:comment', ['xml doc comment - cdata section', 'xml doc comment - comment', 'xml doc comment - delimiter', 'xml doc comment - entity reference', 'xml doc comment - processing instruction', 'xml doc comment - text', 'xml literal - comment', 'json - comment', 'regex - comment']),
  ...fg('tok:Tags', ['xml literal - name', 'HTML Element Name', 'Markup Node', 'HTML Server-Side Script']),
  ...fg('tok:Attribute IDs', ['xml literal - attribute name', 'HTML Attribute', 'HTML Attribute Name', 'Markup Attribute', 'CSS Selector', 'RazorTagHelperAttribute', 'RazorComponentAttribute']),
  ...fg('tok:Strings, Inherited Class', ['xml literal - attribute value', 'xml literal - attribute quotes']),
  ...fg('tok:Punctuation', ['xml literal - delimiter', 'xml literal - embedded expression']),
  ...fg('tok:Escape Characters', ['xml literal - entity reference', 'regex - character class', 'regex - self escaped character', 'regex - other escape']),
  ...fg('editor.foreground', ['xml literal - text', 'xml literal - cdata section', 'xml literal - processing instruction']),
  ...fg('tok:Regular Expressions', ['regex - text', 'RegularExpressionClassificationFormat']),
  ...fg('tok:Operators', ['regex - anchor', 'regex - quantifier', 'regex - grouping', 'regex - alternation']),

  ...fg('editorBracketHighlight.foreground1', ['brace pair level one']),
  ...fg('editorBracketHighlight.foreground2', ['brace pair level two']),
  ...fg('editorBracketHighlight.foreground3', ['brace pair level three']),
  ...fg('editorBracketHighlight.unexpectedBracket.foreground', ['mismatched brace']),

  // Editor surface
  ...fg('editorLineNumber.foreground', ['Line Number']),
  ...fg('editorLineNumber.activeForeground', ['Selected Line Number']),
  ...fg('editorLink.activeForeground', ['urlformat', 'NavigableSymbolFormat']),
  ...fg('editorCursor.foreground', ['Caret', 'Caret (Primary)', 'Caret (Secondary)', 'OverviewMarginCaret']),
  ...bg('editorIndentGuide.background1', ['Block Structure Adornments']),
  // 0.15 is measured in Visual Studio 2026.
  'CurrentLineActiveFormat': { bg: 'editor.lineHighlightBackground', bgOpacity: 0.15, fg: 'editor.lineHighlightBackground' },
  'brace matching': { bg: 'editor.background', fg: 'editorBracketMatch.border' },
  'MarkerFormatDefinition/HighlightedReference': { bg: 'editor.wordHighlightBackground', fg: 'editor.wordHighlightBackground' },
  'MarkerFormatDefinition/HighlightedDefinition': { bg: 'editor.wordHighlightStrongBackground', fg: 'editor.wordHighlightStrongBackground' },
  'MarkerFormatDefinition/HighlightedWrittenReference': { bg: 'editor.wordHighlightStrongBackground', fg: 'editor.wordHighlightStrongBackground' },
  'MarkerFormatDefinition/FindHighlight': { bg: 'editor.findMatchHighlightBackground' },
  'MarkerFormatDefinition/ScopeHighlight': { bg: 'editor.findRangeHighlightBackground' },
  'MarkerFormatDefinition/BookmarkInScrollBar': { bg: 'editorInfo.foreground' },
  'MarkerFormatDefinition/BreakpointInScrollBar': { bg: 'debugIcon.breakpointForeground' },
  'outlining.square': { bg: 'editor.background', fg: 'editorRuler.foreground' },
  'outlining.verticalrule': { bg: 'editorRuler.foreground', fg: 'editorRuler.foreground' },
  'outlining.collapsehintadornment': { bg: 'editor.foldBackground', fg: 'editorRuler.foreground' },
  'OverviewMarginBackground': { bg: 'minimap.background' },
  'OverviewMarginCollapsedRegion': { bg: 'editorRuler.foreground' },
  'OverviewMarginVisible': { bg: 'scrollbarSlider.background', fg: 'scrollbarSlider.background' },
  'Track reverted changes': { bg: 'editorGutter.modifiedBackground' },
  'RazorCode': { bg: 'editor.background' },

  'deltadiff.add.line': { bg: 'diffEditor.insertedLineBackground' },
  'deltadiff.add.word': { bg: 'diffEditor.insertedTextBackground' },
  'deltadiff.remove.line': { bg: 'diffEditor.removedLineBackground' },
  'deltadiff.remove.word': { bg: 'diffEditor.removedTextBackground' },
  'mergeEditor.AcceptedLine': { bg: 'mergeEditor.change.background' },
  'mergeEditor.ConflictLine': { bg: 'merge.currentContentBackground' },

  'Peek Background': { bg: 'peekViewEditor.background' },
  'Peek Background Unfocused': { bg: 'peekViewEditor.background' },
  'Peek Focused Border': { fg: 'peekView.border' },
  'Peek Label Text': { fg: 'peekViewTitleLabel.foreground' },
  'Peek Highlighted Text': { bg: 'peekViewEditor.matchHighlightBackground' },
  'Peek Highlighted Text Unfocused': { bg: 'peekViewEditor.matchHighlightBackground' },
}

const languageServiceItems = {
  ...fg('sem:comment', ['Comment', 'XML Comment', 'XAML Comment']),
  ...fg('sem:keyword', ['Keyword', 'XML Keyword', 'XAML Keyword', 'XSLT Keyword', 'SQLCMD Command']),
  ...fg('sem:variable', ['Identifier', 'Text', 'XML Text', 'XAML Text', 'XML CData Section', 'XAML CData Section', 'XML Processing Instruction', 'XAML Processing Instruction']),
  ...fg('sem:string', ['String', 'SQL String', 'XML Attribute Value', 'XML Attribute Quotes', 'XAML Attribute Value', 'XAML Attribute Quotes']),
  ...fg('sem:number', ['Number']),
  ...fg('sem:operator', ['SQL Operator']),
  ...fg('sem:punctuation', ['XML Delimiter', 'XAML Delimiter']),
  ...fg('tok:Tags', ['XML Name', 'XAML Name']),
  ...fg('tok:Attribute IDs', ['XML Attribute', 'XAML Attribute']),
  ...fg('sem:class', ['XAML Markup Extension Class', 'SQL System Table']),
  ...fg('sem:property', ['XAML Markup Extension Parameter Name']),
  ...fg('sem:string', ['XAML Markup Extension Parameter Value']),
  ...fg('sem:function', ['SQL Stored Procedure', 'SQL System Function']),
  ...fg('editorError.foreground', ['Error']),
  ...fg('debugView.valueChangedHighlight', ['Memory Changed', 'Register Data Changed']),
}

const breakpointStates = ['Breakpoint', 'Breakpoint - Advanced', 'Breakpoint - Mapped', 'Tracepoint', 'Tracepoint - Advanced', 'Tracepoint - Mapped']

const markerItems = {
  'compiler error': { fg: 'editorError.foreground' },
  'syntax error': { fg: 'editorError.foreground' },
  'other error': { fg: 'editorError.foreground' },
  'compiler warning': { fg: 'editorWarning.foreground' },
  'hinted suggestion': { fg: 'editorHint.foreground' },
  'Track Changes before save': { bg: 'editorGutter.modifiedBackground' },
  'Track Changes after save': { bg: 'editorGutter.addedBackground' },
  'Brace Matching (Rectangle)': { bg: 'editor.background', fg: 'editorBracketMatch.border' },
  'Current Statement': { bg: 'editor.stackFrameHighlightBackground', fg: 'editor.foreground' },
  'Call Return': { bg: 'editor.focusedStackFrameHighlightBackground', fg: 'editor.foreground' },
  'Code Snippet Field': { bg: 'editor.snippetTabstopHighlightBackground' },
  'Code Snippet Field (Selected)': { bg: 'editor.snippetFinalTabstopHighlightBackground' },
  'Read-Only Region': { bg: 'editorWidget.background' },
  'Definition Window Background': { bg: 'peekViewEditor.background' },
  'Definition Window Current Match': { bg: 'peekViewEditor.matchHighlightBackground' },
  'Collapsible Text (Collapsed)': { fg: 'sem:comment' },
  // Text on these markers keeps its syntax color, so use the error tint rather than the solid icon red.
  ...Object.fromEntries(breakpointStates.map((name) => [`${name} (Enabled)`, { bg: 'editorError.background', fg: 'editor.foreground' }])),
}

// VS Code defaults to the selection color at half strength.
const inactiveSelection = { bg: 'editor.selectionBackground', bgAlpha: 0.5, bgOpacity: 0.4 }

const output = {
  'Plain Text': { bg: 'panel.background', fg: 'foreground' },
  'Selected Text': { bg: 'editor.selectionBackground', bgOpacity: 0.4 },
  'Inactive Selected Text': inactiveSelection,
}

export const editor = {
  'Text Editor MEF Items': mefItems,
  'Text Editor Language Service Items': languageServiceItems,
  'Text Editor Text Marker Items': markerItems,
  'Text Editor Text Manager Items': {
    'Plain Text': { bg: 'editor.background', fg: 'editor.foreground' },
    'Selected Text': { bg: 'editor.selectionBackground', bgOpacity: 0.4 },
    'Inactive Selected Text': inactiveSelection,
    'Indicator Margin': { bg: 'editor.background' },
    'Line Number': { fg: 'editorLineNumber.foreground' },
    'Selected Line Number': { fg: 'editorLineNumber.activeForeground' },
    'Visible Whitespace': { fg: 'editorWhitespace.foreground' },
  },
  'Output Window': {
    ...output,
    OutputError: { fg: 'debugConsole.errorForeground' },
    OutputHeading: { fg: 'debugConsole.infoForeground' },
  },
  'Find Results': output,
  'Immediate Window': output,
  'Command Window': output,
  'Package Manager Console': output,
  'Editor Tooltip': { 'Plain Text': { bg: 'editorHoverWidget.background', fg: 'editorHoverWidget.foreground' } },
}
