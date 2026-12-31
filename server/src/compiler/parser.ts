import { ACatchExpression, CatchModifier, AwaitExpression, CoroutineCallExpression, DecltypeExpression, LpcTypeLiteralExpression, CoroutineInstruction, PromiseTypeNode, AmpersandToken, ArrayLiteralExpression, ArrayTypeNode, BaseNodeFactory, BinaryExpression, BinaryOperatorToken, BindingPattern, Block, BooleanLiteral, BreakOrContinueStatement, BreakStatement, ByRefElement, CallExpression, CaseBlock, CaseClause, CaseOrDefaultClause, CastExpression, CatchExpression, CatchStatement, TimeExpression, CharacterCodes, CloneObjectExpression, CommaListExpression, CommentRange, ConditionalExpression, ContinueStatement, Debug, DefaultClause, DefineDirective, Diagnostic, DiagnosticArguments, DiagnosticMessage, DiagnosticWithDetachedLocation, Diagnostics, DoWhileStatement, ElementAccessExpression, EndOfFileToken, EntityName, EvaluateExpression, Expression, ExpressionStatement, ExpressionWithTypeArguments, Extension, ForEachChildNodes, ForEachStatement, ForStatement, FunctionDeclaration, FunctionExpression, HasJSDoc, Identifier, IfStatement, ImpliedStringConcatExpression, ImportCandidateNode, IncludeDirective, IncludeDiagnosticOrigin, IncludeParseDiagnostic, InferTypeNode, InheritClauseNodeType, InheritDeclaration, InlineClosureExpression, IntersectionTypeNode, IterationStatement, JSDoc, JSDocAugmentsTag, JSDocAuthorTag, JSDocCallbackTag, JSDocClassTag, JSDocComment, JSDocDeprecatedTag, JSDocImplementsTag, JSDocLink, JSDocLinkCode, JSDocLinkPlain, JSDocMemberName, JSDocNameReference, JSDocOverloadTag, JSDocOverrideTag, JSDocParameterTag, JSDocParsingMode, JSDocPrivateTag, JSDocPropertyLikeTag, JSDocPropertyTag, JSDocProtectedTag, JSDocPublicTag, JSDocReturnTag, JSDocSatisfiesTag, JSDocSeeTag, JSDocSignature, JSDocSyntaxKind, JSDocTag, JSDocTemplateTag, JSDocText, JSDocThisTag, JSDocThrowsTag, JSDocTypeExpression, JSDocTypeLiteral, JSDocTypeTag, JSDocTypedefTag, JSDocUnknownTag, JSDocVariableTag, JSDocVariadicType, JsonMinusNumericLiteral, JsonObjectExpressionStatement, JsonSourceFile, KeywordSyntaxKind, LabeledStatement, LambdaExpression, LambdaIdentifierExpression, LambdaOperatorExpression, LambdaOperatorToken, QuotedArrayExpression, LanguageVariant, LeftHandSideExpression, LiteralExpression, LiteralLikeNode, LiteralTypeNode, createMacroEnvironment, MacroEnvironment, MacroPositionSnapshot, evaluatePreprocessorCondition, EfunDefinedOperator, PreprocessorToken, LpcFileHandler, LpcLoadImportResult, Macro, MacroParameter, PreserveDirectivesOptions, PreservedDirective, PreservedToken, isLineBreak, isWhiteSpaceSingleLine, getCommentOpenPosition, getLineCommentEnd, isShebangTrivia, scanShebangTrivia, MapLike, MappingEntryExpression, MappingLiteralExpression, MappingTypeNode, MappingTypeEntryNode, MemberExpression, MethodSignature, MissingDeclaration, Modifier, ModifierFlags, ModifierLike, Mutable, modifierToFlag, modifiersToFlags, isModifier, MutableNodeArray, NamedObjectTypeNode, NewExpression, NewExpressionArgument, NewStructExpression, Node, NodeArray, NodeFactory, NodeFactoryFlags, NodeFlags, NullLiteral, NumericLiteral, ObjectLiteralElementLike, ObjectLiteralExpression, OperatorPrecedence, ParameterDeclaration, ParenthesizedExpression, ParenthesizedTypeNode, PositionState, PostfixUnaryExpression, PostfixUnaryOperator, PragmaContext, PragmaDefinition, PragmaDirective, PragmaKindFlags, PragmaMap, PragmaPseudoMap, PragmaPseudoMapEntry, PrefixUnaryExpression, PrefixUnaryOperator, PreprocessorDirective, PrimaryExpression, PropertyAccessEntityNameExpression, PropertyAccessExpression, PropertyAccessToken, PropertyAssignment, PropertyDeclaration, PropertyName, PropertySignature, PunctuationOrKeywordSyntaxKind, PunctuationSyntaxKind, QualifiedName, QuestionDotToken, RangeExpression, RefToken, ResolutionMode, ReturnStatement, ScriptKind, ScriptTarget, ShorthandPropertyAssignment, SourceFile, SpreadElement, Statement, StringLiteral, StructDeclaration, StructNameQualifier, StructTypeNode, SuperAccessExpression, SwitchStatement, SyntaxKind, TemplateExpression, TemplateSpan, Ternary, TextChangeRange, TextRange, Token, TupleTypeNode, TypeAssertion, TypeElement, TypeLiteralNode, TypeNode, TypeParameterDeclaration, TypePredicateNode, TypeReferenceNode, UnaryExpression, UndefDirective, UnionTypeNode, UpdateExpression, VariableDeclaration, VariableDeclarationList, VariableStatement, WhileStatement, addRange, addRelatedInfo, append, attachFileToDiagnostics, canHaveJSDoc, commentPragmas, concatenate, containsParseError, createDetachedDiagnostic, createNodeFactory, createScanner, emptyArray, emptyMap, fileExtensionIs, first, firstOrUndefined, flatten, forEach, forEachEntry, getAnyExtensionFromPath, getBaseFileName, getBinaryOperatorPrecedence, getDirectoryPath, getFullWidth, getJSDocCommentRanges, getLeadingCommentRanges, getSpellingSuggestion, idText, identity, isArray, isArrayTypeNode, isAssignmentOperator, isBinaryExpression, isIdentifier as isIdentifierNode, isIdentifierText, isJSDocReturnTag, isJSDocTypeTag, isKeyword, isKeywordOrPunctuation, isLeftHandSideExpression, isLiteralKind, isModifierKind, isNonReservedKeyword, isParenthesizedExpression, isStringLiteral, isStringOrNumericLiteralLike, isStructTypeNode, isTemplateExpression, isTypeReferenceNode, last, lastOrUndefined, map, mapDefined, nodeIsMissing, nodeIsPresent, objectAllocator, performance, setNodeFlags, setParent, setParentRecursive, setTextRangePos, setTextRangePosEnd, setTextRangePosWidth, skipTrivia, some, startsWith, supportedDeclarationExtensions, textToKeywordObj, toArray, tokenIsIdentifierOrKeyword, tokenToString, tracing } from "./_namespaces/lpc";

const enum SpeculationKind {
    TryParse,
    Lookahead,
    Reparse,
}

const enum SignatureFlags {
    None = 0,
    Yield = 1 << 0,
    Await = 1 << 1,
    Type = 1 << 2,
    IgnoreMissingOpenBrace = 1 << 4,
    JSDoc = 1 << 5,
}

const MAX_STRING_INTERN_LEN = 8;

const macroAllocator = () => Macro as any;
function Macro(this: Macro, name: string, fileName: string, getText: () => string, range: TextRange) {
    this.directive = undefined;
    this.name = name;
    this.isBuiltIn = false;
    this.includeFilename = fileName;
    this.includeDirPos = undefined;
    this.includeDirEnd = undefined;
    this.disabled = false;
    this.pos = undefined;
    this.end = undefined;
    this.argsIn = undefined;
    this.range = range;
    this.arguments = undefined;
    this.getText = getText;
    this.originFilename = undefined;
    this.posInOrigin = undefined;
    this.endInOrigin = undefined;
}

/**
 * One `#include` whose text is being read.
 *
 * Both drivers preprocess as C does: an `#include` may start any line, and the text of the
 * file takes the place of that line. So an include is a stream of tokens, not a list of
 * statements. Its frame is pushed when the directive is read and popped when the scanner
 * runs off the end of its text, wherever the parser happens to be at either moment.
 * Frames are never changed once made (the `eof*` fields are write-once facts about the
 * text), so speculation saves and restores the whole include state as one reference.
 */
interface IncludeFrame {
    readonly directive: IncludeDirective;
    readonly parent: IncludeFrame | undefined;
    /** The `#include` of the root file that led to this one. */
    readonly root: IncludeDirective;
    readonly fileName: string;
    readonly text: string;
    /** Puts the scanner back on the including stream. */
    readonly release: () => boolean | undefined;
    /** Conditional nesting when the include was entered; one left open is closed at its end. */
    readonly condTop: CondFrame | undefined;
    /** Nesting of statement lists when the include was entered. */
    readonly listDepth: number;
    /** Where the end-of-file token starts (after the last token), once the text was read to its end. */
    eofFullStart: number;
    eofHasJSDoc: boolean;
}

/** An `#include` read since the current token was scanned, which a statement list may still adopt. */
interface PendingInclude {
    readonly directive: IncludeDirective;
    /** Undefined when the file was not entered (not found, empty, or already being read). */
    readonly frame: IncludeFrame | undefined;
    /** The include whose text holds the directive. */
    readonly parent: IncludeFrame | undefined;
}

/**
 * One level of `#if`/`#ifdef`/`#elif`/`#else`/`#endif` nesting. Frames are immutable and
 * linked to the enclosing one, so a lookahead that reads a conditional directive is undone
 * by restoring one reference.
 * - `parentActive`: whether the enclosing region emits code (a nested conditional
 *    inside a disabled block never activates).
 * - `taken`: whether any arm of this chain has already been active -- once true, no
 *    later `#elif`/`#else` arm may activate (fixes the sticky-taken-branch bug).
 * - `active`: whether the current arm is active.
 * - `seenElse`: guards against arms after `#else`.
 */
interface CondFrame {
    readonly parent: CondFrame | undefined;
    readonly parentActive: boolean;
    readonly taken: boolean;
    readonly active: boolean;
    readonly seenElse: boolean;
}


export namespace LpcParser {
    // Share a single scanner across all calls to parse a source file.  This helps speed things
    // up by avoiding the cost of creating/compiling scanners over and over again.
    var scanner = createScanner(ScriptTarget.Latest, /*skipTrivia*/ true, /*shouldSkipNonParsableDirectives*/ false);

    /** The include whose text is being scanned (innermost), if any. */
    var includeTop: IncludeFrame | undefined;
    /** Includes read by the scan that produced the current token (see PendingInclude). Replaced, never changed in place. */
    var pendingIncludes: readonly PendingInclude[] | undefined;
    /** Every `#include` of this parse, in the order read. */
    var includeDirectives: IncludeDirective[];
    /** The includes a statement list took in as a statement. The others float (see finishIncludes). */
    var adoptedIncludes: Set<IncludeDirective>;
    /** The frame last made for each included file, to tie a position in that file to a directive. */
    var includeFramesByFile: Map<string, IncludeFrame>;
    /** Global includes from the config, read before the file's first token; and how many were. */
    var globalIncludeDirectives: IncludeDirective[];
    var globalIncludeIndex: number;
    /**
     * Greater than 0 while a directive line is read or an include is entered or left. The
     * end of an include's text then ends the line (as the end of a file does) instead of
     * being scanned over, and no include is entered.
     */
    var preprocessorDepth = 0;
    /**
     * Whether LDMud's `#pragma pedantic` is in force where the scanner is (`sloppy` turns it
     * off). The driver's lexer applies a pragma when it reads the line and keeps it in one
     * global that an `#include` does not save or restore, so it is tracked the same way here,
     * for what the preprocessor itself reports. (The checker works out the pragmas in force
     * at a node on its own, see computeDriverPragmaStates.)
     */
    var pedantic = false;
    /** Greater than 0 while a macro use is being replaced by its text, which consumes no token. */
    var macroScanDepth = 0;
    /**
     * The file whose coordinates a node has by its place in the tree: that of the include whose
     * statements are being collected, or the root file. A node that starts in another file
     * (include text spliced into an expression, or a statement that runs past the end of its
     * include) is recorded in `nodeOrigins`.
     */
    var structuralFileName: string;
    var nodeOrigins: Map<Node, IncludeDirective | undefined> | undefined;
    /** Every identifier made from the word `in`, including any a lookahead discarded. */
    var inKeywordIdentifiers: Identifier[] | undefined;
    /** Nesting of statement lists (source elements, blocks, switch clauses). */
    var statementListDepth = 0;
    /**
     * At least 0 after an include ended in the middle of a statement that it did not start:
     * a node of the include may still be open, so each node finished is recorded until a
     * statement starts at this list depth or above.
     */
    var originTaintDepth = -1;
    /**
     * Modifiers that are followed by a directive line instead of their declaration:
     *     public
     *     #include "defs.h"
     *     reset(arg) { ... }
     * To the driver the directive is no part of the program text, so the modifiers go with
     * the next declaration. They are kept here while the directives are read as statements.
     */
    var carriedModifiers: { modifiers: NodeArray<ModifierLike>; pos: PositionState; hasJSDoc: boolean; fileName: string; } | undefined;
    var lastFinishedNode: Node | undefined;
    var lastFinishedOrigin: string | undefined;
    /** Set while a doc comment is parsed: whether its owner came from an include. */
    var explicitIncludeContext: boolean | undefined;
    /**
     * Origin of every parse diagnostic raised while reading an `#include`, keyed by the
     * diagnostic itself: the top-level directive to report it on, and the directive whose
     * file the position actually indexes (that node doubles as the file's SourceFileBase).
     * Keyed rather than accumulated, so that a speculative parse which is rolled back --
     * `parseDiagnostics` is truncated, any parallel array would not be -- cannot leave a
     * phantom error behind. The bucket is built at the end from the diagnostics that
     * actually survived.
     */
    /** True while the line of a #define is scanned. */
    var inDefineDirective = false;
    /** Texts of macro literals rescanned after parameter substitution (LDMud). */
    var macroLiteralTexts: Set<string>;
    var includeDiagnosticOrigins: Map<DiagnosticWithDetachedLocation, IncludeDiagnosticOrigin>;

    var disallowInAndDecoratorContext = NodeFlags.DisallowInContext;//| NodeFlags.DecoratorContext;
            
    // capture constructors in 'initializeState' to avoid null checks
    var NodeConstructor: new (kind: SyntaxKind, pos: number, end: number) => Node; 
    var TokenConstructor: new (kind: SyntaxKind, pos: number, end: number) => Node; 
    var IdentifierConstructor: new (kind: SyntaxKind.Identifier, pos: number, end: number) => Identifier;     
    var SourceFileConstructor: new (kind: SyntaxKind.SourceFile, pos: number, end: number) => SourceFile; 
    var MacroConstructor: new (name: string, fileName: string, getText: () => string, range: TextRange) => Macro; 

    var fileName: string;
    var fileHandler: LpcFileHandler;
    var sourceFlags: NodeFlags;
    var sourceText: string;    

    var languageVersion: ScriptTarget;
    var scriptKind: ScriptKind;
    var languageVariant: LanguageVariant;

    var macroEnv: MacroEnvironment;
    var currentMacro: Macro;
    var allowMacroProcessing: boolean = true;    
    /**
     * Macro calls whose text the scanner has entered without the parser consuming any of
     * its tokens yet. Until it does, the calling stream counts as consumed only up to the
     * macro name; consuming a token moves it past the whole call (see processMacroSubstitution).
     */
    var pendingMacroCallEnds: readonly { stateId: number; end: number; }[] | undefined;

    var condTop: CondFrame | undefined;
    var isCodeExecutable: Ternary = Ternary.Unknown;

    /**
     * Set for a parse that keeps the directives of the file instead of acting on them (see
     * PreserveDirectivesOptions). The token layer alone knows of it: a directive never gets
     * to the parse functions (see scanNextTokenPreservingDirectives).
     */
    var preserveDirectives: PreserveDirectivesOptions | undefined;
    /** Every directive read by such a parse, in the order of the text. */
    var preservedDirectives: PreservedDirective[];
    /**
     * For each directive read, by its position: where the text goes on if its branch is not
     * parsed, or -1. A directive is acted on the first time it is read, and a lookahead that
     * was undone finds here what was decided then, so none of this is state to restore.
     */
    var preservedDirectiveResumes: Map<number, number>;
    /**
     * The lines of the branches that such a parse did not read, in the order of the text. (Not
     * kept in `inactiveRanges`, which a lookahead that is undone takes its ranges out of.)
     */
    var preservedSkippedRanges: TextRange[];
    /** The kind, start and end of every token consumed by such a parse (three numbers each). */
    var tokenLog: number[] | undefined;

    var topLevel: boolean = true;
    /** LDMud's `default` visibility (prolang.y default_funmod, default_varmod, default_structmod). */
    var defaultVisibility: { functions: ModifierFlags; variables: ModifierFlags; structs: ModifierFlags } = { functions: 0, variables: 0, structs: 0 };
    /**
     * When true, a statement must be terminated by a real `;` -- automatic semicolon
     * insertion is suppressed. Only set while parsing the body of a `time_expression`
     * block, where FluffOS rejects `time_expression { foo() }` outright.
     *
     * LPC as a whole is not ASI-free in this parser (several constructs currently rely on
     * insertion), so this is deliberately scoped rather than applied globally.
     */
    var suppressSemicolonInsertion: boolean = false;
    /** An `#include` named a file that could not be read, so there may be macros that are not known. */
    var includeNotRead: boolean = false;
    /** Where the statement that is being parsed starts, and in which file. */
    var statementStart: number = 0;
    var statementFileName: string = "";
    var contextFlags: NodeFlags;
    var parseErrorBeforeNextFinishedNode = false;
    var parseDiagnostics: DiagnosticWithDetachedLocation[];
    var jsDocDiagnostics: DiagnosticWithDetachedLocation[];    
    var syntaxCursor: IncrementalParser.SyntaxCursor | undefined;
    
    /** indicates if we are inside the speculation helper */
    var isSpeculating: boolean = false;
    var currentToken: SyntaxKind;
    var nodeCount: number;
    var identifiers: Map<string, string>;    
    var identifierCount: number;
    var includeFileCache: Map<string, string>;
    var inherits: InheritDeclaration[];    
    var inactiveRanges: TextRange[];
    var importCandidates: ImportCandidateNode[];
    var nodeMacroMap: Map<Node, string>;

    // TODO(jakebailey): This type is a lie; this value actually contains the result
    // of ORing a bunch of `1 << ParsingContext.XYZ`.
    var parsingContext: ParsingContext;
    var currentParsingContext: ParsingContext;

    function countNode(node: Node) {
        nodeCount++;
        return node;
    }

    // Rather than using `createBaseNodeFactory` here, we establish a `BaseNodeFactory` that closes over the
    // constructors above, which are reset each time `initializeState` is called.    
    var baseNodeFactory: BaseNodeFactory = {
        createBaseSourceFileNode: kind => countNode(new SourceFileConstructor(kind, /*pos*/ 0, /*end*/ 0)),
        createBaseIdentifierNode: kind => countNode(new IdentifierConstructor(kind, /*pos*/ 0, /*end*/ 0)),        
        createBaseTokenNode: kind => countNode(new TokenConstructor(kind, /*pos*/ 0, /*end*/ 0)),
        createBaseNode: kind => countNode(new NodeConstructor(kind, /*pos*/ 0, /*end*/ 0)),
    };

    var factory = createNodeFactory(NodeFactoryFlags.NoParenthesizerRules | NodeFactoryFlags.NoNodeConverters | NodeFactoryFlags.NoOriginalNode, baseNodeFactory);

    var {
        createObjectLiteralExpression: factoryCreateObjectLiteralExpression,
        createElementAccessExpression: factoryCreateElementAccessExpression,
        createForStatement: factoryCreateForStatement,
        createIfStatement: factoryCreateIfStatement,
        createCallExpression: factoryCreateCallExpression,
        createArrayLiteralExpression: factoryCreateArrayLiteralExpression,
        createParenthesizedExpression: factoryCreateParenthesizedExpression,
        createPropertyAccessExpression: factoryCreatePropertyAccessExpression,
        createVariableDeclaration: factoryCreateVariableDeclaration,
        createVariableDeclarationList: factoryCreateVariableDeclarationList,
        createVariableStatement: factoryCreateVariableStatement,
        createBlock: factoryCreateBlock,
        createNodeArray: factoryCreateNodeArray,
        createIntLiteral: factoryCreateIntLiteral,
        createFloatLiteral: factoryCreateFloatLiteral,
        createStringLiteral: factoryCreateStringLiteral,
        createBytesLiteral: factoryCreateBytesLiteral,
        createLiteralLikeNode: factoryCreateLiteralLikeNode,
        createIdentifier: factoryCreateIdentifier,
        createToken: factoryCreateToken,
        createExpressionStatement: factoryCreateExpressionStatement,
        createNewExpression: factoryCreateNewExpression,
    } = factory;

    function initState(
        _fileName: string,
        _sourceText: string,
        _globalIncludes: string[],
        _configDefines: ReadonlyMap<string, string>,
        _languageVersion: ScriptTarget, 
        _syntaxCursor: IncrementalParser.SyntaxCursor | undefined, 
        _scriptKind: ScriptKind,        
        _fileHandler: LpcFileHandler,
        _jsDocParsingMode: JSDocParsingMode,
        _languageVariant: LanguageVariant,
        _preserveDirectives?: PreserveDirectivesOptions
    ) {
        NodeConstructor = objectAllocator.getNodeConstructor();
        TokenConstructor = objectAllocator.getTokenConstructor();
        IdentifierConstructor = objectAllocator.getIdentifierConstructor();        
        SourceFileConstructor = objectAllocator.getSourceFileConstructor();
        MacroConstructor = macroAllocator();
        
        fileName = _fileName;
        fileHandler = _fileHandler;
        sourceText = _sourceText;
        
        sourceText = _sourceText;
        languageVersion = _languageVersion;
        syntaxCursor = _syntaxCursor;
        scriptKind = _scriptKind;
        languageVariant = _languageVariant;

        // __FILE__ and __DIR__ name the file as the driver does, from the mudlib root
        // ("/obj/sefun.c" and "/obj/"), not by its path on disk, so `#include __DIR__"x.c"`
        // resolves (LDMud lex.c get_current_file/get_current_dir, FluffOS lex.cc start_new_file).
        const driverFileName = fileHandler?.getDriverFileName?.(fileName) ?? fileName;
        let fileDir = getDirectoryPath(driverFileName);
        if (fileDir && !fileDir.endsWith("/")) fileDir = fileDir + "/";

        nodeMacroMap = new Map<Node, string>();
        macroEnv = createMacroEnvironment();
        macroEnv.define("__DIR__", createBuiltInMacro("__DIR__", `"${fileDir}"`));
        macroEnv.define("__FILE__", createBuiltInMacro("__FILE__", `"${driverFileName}"`));

        forEachEntry(_configDefines || emptyMap, (value, key) => {
            macroEnv.define(key, createBuiltInMacro(key, value));
        });

        condTop = undefined;
        isCodeExecutable = Ternary.Unknown;
        currentMacro = undefined!;
        pendingMacroCallEnds = undefined;

        preserveDirectives = _preserveDirectives;
        if (_preserveDirectives !== undefined) {
            preservedDirectives = [];
            preservedDirectiveResumes = new Map();
            preservedSkippedRanges = [];
            tokenLog = [];
        }
                
        includeDiagnosticOrigins = new Map();
        macroLiteralTexts = new Set();
        includeFileCache = new Map<string, string>();
        includeFileCache.set(fileName, sourceText);
        includeTop = undefined;
        pendingIncludes = undefined;
        includeDirectives = [];
        adoptedIncludes = new Set();
        includeFramesByFile = new Map();
        globalIncludeIndex = 0;
        preprocessorDepth = 0;
        macroScanDepth = 0;
        pedantic = false;
        // `defaultPragmas` act as `#pragma` lines at the very top of the file
        forEach(languageVariant === LanguageVariant.LDMud ? fileHandler?.getDefaultPragmas?.() : undefined, applyPedanticPragma);
        structuralFileName = fileName;
        nodeOrigins = undefined;
        inKeywordIdentifiers = undefined;
        statementListDepth = 0;
        originTaintDepth = -1;
        carriedModifiers = undefined;
        lastFinishedNode = undefined;
        lastFinishedOrigin = undefined;
        explicitIncludeContext = undefined;

        // A global include is read as if an `#include` line for it came before the file's first line.
        globalIncludeDirectives = [];
        // (no file is included when directives are preserved)
        forEach(_preserveDirectives !== undefined ? undefined : _globalIncludes, include => {            
            const includeLiteral = factory.createStringLiteral(include);
            setTextRangePosEnd(includeLiteral, 0, 0);
            const syntheticInclude = factory.createIncludeDirective([includeLiteral], false);
            setNodeFlags(syntheticInclude, NodeFlags.Synthesized);
            globalIncludeDirectives.push(finishNode(syntheticInclude, 0, 0));
        });

        parseDiagnostics = [];
        nodeCount = 0;
        topLevel = true;
        defaultVisibility = { functions: 0, variables: 0, structs: 0 };
        suppressSemicolonInsertion = false;
        includeNotRead = false;
        statementStart = 0;
        statementFileName = "";
        identifiers = new Map<string, string>();        
        identifierCount = 0;                
        inherits = [];
        inactiveRanges = [];
        importCandidates = [];

        // Initialize and prime the scanner before parsing the source elements.        
        scanner.resetSavedStates();
        scanner.setText(sourceText);
        scanner.setFileName(fileName);
        scanner.setOnError(scanError);
        scanner.setScriptTarget(languageVersion);
        scanner.setLanguageVariant(_languageVariant);
        scanner.setScriptKind(scriptKind);
        scanner.setInDocComment(() => inContext(NodeFlags.JSDoc));
        scanner.setJSDocParsingMode(_jsDocParsingMode);        
        scanner.setPreserveDirectives(_preserveDirectives !== undefined);
    }

    function clearState() {
        // Clear out the text the scanner is pointing at, so it doesn't keep anything alive unnecessarily.
        scanner.clearCommentDirectives();
        scanner.setText("");
        scanner.setOnError(undefined);
        scanner.setScriptKind(ScriptKind.Unknown);
        scanner.setInDocComment(undefined);
        scanner.setJSDocParsingMode(JSDocParsingMode.ParseAll);        
        scanner.setPreserveDirectives(false);
        scanner.setFileName(undefined);
        scanner.resetSavedStates();        

        // Clear any data.  We don't want to accidentally hold onto it for too long.
        sourceText = undefined!;
        languageVersion = undefined!;
        syntaxCursor = undefined;
        scriptKind = undefined!;
        languageVariant = undefined!;
        sourceFlags = 0;
        parseDiagnostics = undefined!;
        jsDocDiagnostics = undefined!;
        parsingContext = 0;
        identifiers = undefined!;        
        inherits = undefined!;
        topLevel = true;   
        suppressSemicolonInsertion = false;
        includeFileCache = undefined!;                
 includeDiagnosticOrigins = undefined!;
        macroLiteralTexts = undefined!;
        condTop = undefined;
        isCodeExecutable = Ternary.Unknown;
        inactiveRanges = undefined!;
        importCandidates = undefined!;
        
        includeTop = undefined;
        pendingIncludes = undefined;
        includeDirectives = undefined!;
        adoptedIncludes = undefined!;
        includeFramesByFile = undefined!;
        globalIncludeDirectives = undefined!;
        preprocessorDepth = 0;
        structuralFileName = undefined!;
        nodeOrigins = undefined;
        inKeywordIdentifiers = undefined;
        statementListDepth = 0;
        originTaintDepth = -1;
        lastFinishedNode = undefined;
        lastFinishedOrigin = undefined;
        explicitIncludeContext = undefined;
        
        // clear macro data       
        nodeMacroMap = undefined!;
        macroEnv = undefined!;
        currentMacro = undefined!;        
        pendingMacroCallEnds = undefined;
        allowMacroProcessing = true;

        preserveDirectives = undefined;
        preservedDirectives = undefined!;
        preservedDirectiveResumes = undefined!;
        preservedSkippedRanges = undefined!;
        tokenLog = undefined;
    }

    function scanError(message: DiagnosticMessage, length: number, arg0?: any): void {
        // LDMud keeps a macro body as text: an illegal character in it ('#name', 'a##b') is reported only where the
        // macro is used, at the outermost macro use (the driver's line), and never for an unused macro or in an inactive
        // #if branch.
        if (languageVariant === LanguageVariant.LDMud && message === Diagnostics.Invalid_character) {
            if (inDefineDirective || isCodeExecutable === Ternary.False) return;
            if (currentMacro) {
                const rootMacro = getRootMacro(currentMacro);
                if (rootMacro.pos?.fileName) {
                    const start = rootMacro.pos.tokenStart ?? rootMacro.pos.pos;
                    parseErrorAtPosition(start, Math.max(1, (rootMacro.end ?? start) - start), rootMacro.pos.fileName, message, arg0);
                    return;
                }
            }
        }
        parseErrorAtPosition(scanner.getTokenEnd(), length, scanner.getFileName(), message, arg0);
    }

    // Use this function to access the current token instead of reading the currentToken
    // variable. Since function results aren't narrowed in control flow analysis, this ensures
    // that the type checker doesn't make wrong assumptions about the type of the current
    // token (e.g. a call to nextToken() changes the current token but the checker doesn't
    // reason about this side effect).  Mainstream VMs inline simple functions like this, so
    // there is no performance penalty.
    function token(): SyntaxKind {
        return currentToken;
    }        
    
    export function parseJsonText(fileName: string, sourceText: string, languageVersion: ScriptTarget = ScriptTarget.LPC, syntaxCursor?: IncrementalParser.SyntaxCursor, setParentNodes = false): JsonSourceFile {
        initState(fileName, sourceText, emptyArray, emptyMap, languageVersion, syntaxCursor, ScriptKind.JSON, undefined, JSDocParsingMode.ParseAll, LanguageVariant.Standard);
        sourceFlags = contextFlags;

        // Prime the scanner.
        nextToken();
        const pos = getPositionState();
        let statements, endOfFileToken;
        if (token() === SyntaxKind.EndOfFileToken) {
            statements = createNodeArray([], pos.pos, pos.pos);
            endOfFileToken = parseTokenNode<EndOfFileToken>();
        }
        else {
            // Loop and synthesize an ArrayLiteralExpression if there are more than
            // one top-level expressions to ensure all input text is consumed.
            let expressions: Expression[] | Expression | undefined;
            while (token() !== SyntaxKind.EndOfFileToken) {
                let expression;
                switch (token()) {
                    case SyntaxKind.OpenBracketToken:
                        expression = parseJsonArrayLiteralExpression();
                        break;
                    case SyntaxKind.TrueKeyword:
                    case SyntaxKind.FalseKeyword:
                    case SyntaxKind.NullKeyword:
                        expression = parseTokenNode<BooleanLiteral | NullLiteral>();
                        break;
                    case SyntaxKind.MinusToken:
                        if (lookAhead(() => nextToken() === SyntaxKind.NumericLiteral && nextToken() !== SyntaxKind.ColonToken)) {
                            expression = parsePrefixUnaryExpression() as JsonMinusNumericLiteral;
                        }
                        else {
                            expression = parseJsonObjectLiteralExpression();
                        }
                        break;
                    case SyntaxKind.NumericLiteral:
                    case SyntaxKind.StringLiteral:
                        if (lookAhead(() => nextToken() !== SyntaxKind.ColonToken)) {
                            expression = parseLiteralNode() as StringLiteral | NumericLiteral;
                            break;
                        }
                        // falls through
                    default:
                        expression = parseJsonObjectLiteralExpression();
                        break;
                }

                // Error recovery: collect multiple top-level expressions
                if (expressions && isArray(expressions)) {
                    expressions.push(expression);
                }
                else if (expressions) {
                    expressions = [expressions, expression];
                }
                else {
                    expressions = expression;
                    if (token() !== SyntaxKind.EndOfFileToken) {
                        parseErrorAtCurrentToken(Diagnostics.Unexpected_token);
                    }
                }
            }

            const expression = isArray(expressions) ? finishNode(factoryCreateArrayLiteralExpression(expressions), pos) : Debug.checkDefined(expressions);
            const statement = factoryCreateExpressionStatement(expression) as JsonObjectExpressionStatement;
            finishNode(statement, pos);
            statements = createNodeArray([statement], pos);
            endOfFileToken = parseExpectedToken(SyntaxKind.EndOfFileToken, Diagnostics.Unexpected_token) as EndOfFileToken;
        }

        // Set source file so that errors will be reported with this file name
        const sourceFile = createSourceFile(fileName, statements, endOfFileToken, LanguageVariant.Standard);

        if (setParentNodes) {
            fixupParentReferences(sourceFile);
        }

        sourceFile.nodeCount = nodeCount;
        sourceFile.identifierCount = identifierCount;
        sourceFile.identifiers = identifiers;
        sourceFile.parseDiagnostics = attachFileToDiagnostics(parseDiagnostics, sourceFile);
        sourceFile.includeParseDiagnostics = collectIncludeParseDiagnostics();
        if (jsDocDiagnostics) {
            sourceFile.jsDocDiagnostics = attachFileToDiagnostics(jsDocDiagnostics, sourceFile);
        }

        const result = sourceFile as JsonSourceFile;
        clearState();
        return result;
    }

    function parseJsonObjectLiteralExpression(): ObjectLiteralExpression {
        const pos = getPositionState();
        const openBracePosition = scanner.getTokenStart();
        const openBraceParsed = parseExpected(SyntaxKind.OpenBraceToken);
        const multiLine = scanner.hasPrecedingLineBreak();
        const properties = parseDelimitedList(ParsingContext.ObjectLiteralMembers, parseJsonObjectLiteralElement, /*considerSemicolonAsDelimiter*/ true);
        parseExpectedMatchingBrackets(SyntaxKind.OpenBraceToken, SyntaxKind.CloseBraceToken, openBraceParsed, openBracePosition, pos.fileName);
        return finishNode(factoryCreateObjectLiteralExpression(properties, multiLine), pos);
    }   

    /**
     * This method parses object literal elements for JSON purposes only. 
     * @returns 
     */
    function parseJsonObjectLiteralElement(): ObjectLiteralElementLike {
        const pos = getPositionState();
        const hasJSDoc = hasPrecedingJSDocComment();

        const modifiers = parseModifiers(/*allowDecorators*/ true);        
        const asteriskToken = parseOptionalToken(SyntaxKind.AsteriskToken);
        const tokenIsIdentifier = isIdentifier();
        const name = parsePropertyName();

        // Disallowing of optional property assignments and definite assignment assertion happens in the grammar checker.
        const questionToken = parseOptionalToken(SyntaxKind.QuestionToken);
        const exclamationToken = parseOptionalToken(SyntaxKind.ExclamationToken);

        // check if it is short-hand property assignment or normal property assignment
        // NOTE: if token is EqualsToken it is interpreted as CoverInitializedName production
        // CoverInitializedName[Yield] :
        //     IdentifierReference[?Yield] Initializer[In, ?Yield]
        // this is necessary because ObjectLiteral productions are also used to cover grammar for ObjectAssignmentPattern
        let node: Mutable<ShorthandPropertyAssignment | PropertyAssignment>;
        // const isShorthandPropertyAssignment = tokenIsIdentifier && (token() !== SyntaxKind.ColonToken);
        // if (isShorthandPropertyAssignment) {
        //     const equalsToken = parseOptionalToken(SyntaxKind.EqualsToken);
        //     const objectAssignmentInitializer = equalsToken ? allowInAnd(() => parseAssignmentExpressionOrHigher(/*allowReturnTypeInArrowFunction*/ true)) : undefined;
        //     node = factory.createShorthandPropertyAssignment(name as Identifier, objectAssignmentInitializer);
        //     // Save equals token for error reporting.
        //     // TODO(rbuckton): Consider manufacturing this when we need to report an error as it is otherwise not useful.
        //     node.equalsToken = equalsToken;
        // }
        // else {
            parseExpected(SyntaxKind.ColonToken);
            const initializer = allowInAnd(() => parseAssignmentExpressionOrHigher(/*allowReturnTypeInArrowFunction*/ true));
            node = factory.createPropertyAssignment(name, initializer);
        // }
        // Decorators, Modifiers, questionToken, and exclamationToken are not supported by property assignments and are reported in the grammar checker
        node.modifiers = modifiers;        
        return withJSDoc(finishNode(node, pos), hasJSDoc);
    }

    function isConditionalDirective(kind: SyntaxKind): boolean {
        switch (kind) {
            case SyntaxKind.IfDirective:
            case SyntaxKind.IfDefDirective:
            case SyntaxKind.IfNDefDirective:
            case SyntaxKind.ElseIfDirective:
            case SyntaxKind.ElseDirective:
            case SyntaxKind.EndIfDirective:
                return true;
        }
        return false;
    }

    /** whether the region enclosing the current conditional emits code */
    function conditionalParentActive(): boolean {
        return condTop === undefined || condTop.active;
    }

    /** derive the legacy `isCodeExecutable` signal from the conditional frame stack */
    function syncConditionalState() {
        isCodeExecutable = condTop === undefined
            ? Ternary.Unknown
            : (condTop.active ? Ternary.True : Ternary.False);
    }

    /**
     * Scan the remainder of a directive line into raw tokens (macros are NOT expanded
     * here -- the `#if` evaluator does its own expansion). Leaves the scanner on the
     * terminating newline/EOF, which is returned as `terminator`.
     */
    /**
     * @param nameOnly The line is an `#ifdef`/`#ifndef` name. The driver takes any word there
     * (`#ifdef 3K` is simply not defined), so the scanner's "identifier cannot immediately follow
     * a numeric literal" error is dropped.
     */
    function collectConditionTokens(nameOnly = false): { tokens: PreprocessorToken[]; terminator: SyntaxKind } {
        if (nameOnly) {
            scanner.setOnError((message, length, arg0) => {
                if (message !== Diagnostics.An_identifier_or_keyword_cannot_immediately_follow_a_numeric_literal) scanError(message, length, arg0);
            });
        }
        try {
            const tokens: PreprocessorToken[] = [];
            let t = scanner.scan();
            while (t !== SyntaxKind.NewLineTrivia && t !== SyntaxKind.EndOfFileToken) {
                // The scanner always emits a bare `>` (to keep nested generics like `>>`
                // splittable); recombine it into the real operator (`>=`, `>>`, `>>>`, ...)
                // so `#if` relational/shift expressions evaluate correctly.
                if (t === SyntaxKind.GreaterThanToken) {
                    t = scanner.reScanGreaterToken();
                }
                tokens.push({ kind: t, value: scanner.getTokenValue() });
                t = scanner.scan();
            }
            return { tokens, terminator: t };
        }
        finally {
            if (nameOnly) scanner.setOnError(scanError);
        }
    }

    function firstConditionName(tokens: readonly PreprocessorToken[]): PreprocessorToken | undefined {
        // Any word is a macro name to LDMud's preprocessor (`#ifdef private`); `#ifdef 0` names nothing defined.
        return firstOrUndefined(tokens.filter(t => tokenIsIdentifierOrKeyword(t.kind) || t.kind === SyntaxKind.NumericLiteral || t.kind === SyntaxKind.IntLiteral));
    }

    /**
     * Process a preprocessor conditional directive (`#if`/`#ifdef`/`#ifndef`/`#elif`/
     * `#else`/`#endif`), updating the conditional frame stack and the inactive-range
     * list. Handles both active and inactive contexts uniformly.
     */
    function processConditionalDirective(directive: SyntaxKind): void {
        const wasInactive = isCodeExecutable === Ternary.False;
        const directiveStart = scanner.getTokenFullStart();
        scanner.setReportLineBreak(true);

        let terminator: SyntaxKind;

        switch (directive) {
            case SyntaxKind.IfDirective:
            case SyntaxKind.IfDefDirective:
            case SyntaxKind.IfNDefDirective: {
                const parentActive = conditionalParentActive();
                const collected = collectConditionTokens(/*nameOnly*/ directive !== SyntaxKind.IfDirective);
                terminator = collected.terminator;

                let condition = false;
                // Only evaluate when the enclosing region is live; a conditional inside a
                // disabled block is tracked for nesting but never activates (and its
                // macro reads must not be recorded).
                if (parentActive) {
                    if (directive === SyntaxKind.IfDirective) {
                        if (collected.tokens.length === 0) {
                            parseErrorAt(scanner.getTokenStart(), scanner.getTokenEnd(), scanner.getFileName(), Diagnostics.Expression_expected);
                        }
                        condition = evaluatePreprocessorCondition(collected.tokens, macroEnv, getEfunDefinedOperator());
                    }
                    else {
                        const nameTok = firstConditionName(collected.tokens);
                        if (!nameTok) {
                            parseErrorAtCurrentToken(Diagnostics.Identifier_expected);
                        }
                        const defined = nameTok ? macroEnv.isDefined(nameTok.value) : false;
                        condition = directive === SyntaxKind.IfDefDirective ? defined : !defined;
                    }
                }

                const active = parentActive && condition;
                condTop = { parent: condTop, parentActive, taken: active, active, seenElse: false };
                break;
            }
            case SyntaxKind.ElseIfDirective: {
                const frame = condTop;
                const collected = collectConditionTokens();
                terminator = collected.terminator;

                if (!frame) {
                    parseErrorAtCurrentToken(Diagnostics.Elseif_directive_without_if);
                }
                else if (frame.parentActive && !frame.taken && !frame.seenElse) {
                    // this chain has not yet taken a branch -- evaluate this arm
                    const condition = evaluatePreprocessorCondition(collected.tokens, macroEnv, getEfunDefinedOperator());
                    condTop = { parent: frame.parent, parentActive: frame.parentActive, taken: condition, active: condition, seenElse: false };
                }
                else if (frame.active) {
                    // parent disabled, an earlier arm was taken, or after #else
                    condTop = { parent: frame.parent, parentActive: frame.parentActive, taken: frame.taken, active: false, seenElse: frame.seenElse };
                }
                break;
            }
            case SyntaxKind.ElseDirective: {
                const frame = condTop;
                terminator = scanner.scan();

                if (!frame) {
                    parseErrorAtCurrentToken(Diagnostics.Else_directive_without_if);
                }
                else {
                    const active = frame.parentActive && !frame.taken && !frame.seenElse;
                    condTop = { parent: frame.parent, parentActive: frame.parentActive, taken: frame.taken || active, active, seenElse: true };
                }
                break;
            }
            case SyntaxKind.EndIfDirective:
            default: {
                terminator = scanner.scan();
                if (condTop !== undefined) {
                    condTop = condTop.parent;
                }
                break;
            }
        }

        syncConditionalState();

        // Maintain the (single, open-at-a-time) inactive range as the active state
        // transitions across this directive.
        const nowInactive = isCodeExecutable === Ternary.False;
        if (wasInactive && !nowInactive) {
            endInactiveRange(directiveStart);
        }
        else if (!wasInactive && nowInactive) {
            startInactiveRange();
        }

        if (terminator !== SyntaxKind.NewLineTrivia && terminator !== SyntaxKind.EndOfFileToken) {
            // Text after `#else` or `#endif` (`#endif DEBUG`). Neither driver reads it: FluffOS
            // says nothing (lex.cc handle_else, handle_endif), LDMud warns of "trailing
            // characters", which is an error under #pragma pedantic (lex.c warn_trailing_chars).
            if (languageVariant !== LanguageVariant.FluffOS) {
                const textStart = scanner.getTokenStart();
                let textEnd = scanner.getTokenEnd();
                while (terminator !== SyntaxKind.NewLineTrivia && terminator !== SyntaxKind.EndOfFileToken) {
                    textEnd = scanner.getTokenEnd();
                    terminator = scanner.scan();
                }
                // the node finished next has no error for it
                const saveParseErrorBeforeNextFinishedNode = parseErrorBeforeNextFinishedNode;
                parseErrorAtPosition(textStart, textEnd - textStart, scanner.getFileName(),
                    pedantic ? Diagnostics.Text_after_0_is_not_allowed_under_pragma_pedantic : Diagnostics.Text_after_0_is_ignored,
                    directive === SyntaxKind.ElseDirective ? "#else" : "#endif");
                parseErrorBeforeNextFinishedNode = saveParseErrorBeforeNextFinishedNode;
            }
            // the rest of the line is no code
            while (terminator !== SyntaxKind.NewLineTrivia && terminator !== SyntaxKind.EndOfFileToken) {
                terminator = scanner.scan();
            }
        }

        scanner.setReportLineBreak(false);
    }

    function nextToken(): SyntaxKind {
        // if the keyword had an escape
        if (isKeyword(currentToken) && (scanner.hasUnicodeEscape() || scanner.hasExtendedUnicodeEscape())) {
            // issue a parse error for the escape
            parseErrorAt(scanner.getTokenStart(), scanner.getTokenEnd(), scanner.getFileName(), Diagnostics.Keywords_cannot_contain_escape_characters);
        }
        return nextTokenWithoutCheck();
    }

    /**
     * scans the token stream for macro arguments. this doesn't create any nodes, but stores
     * the ranges of the arguments in the macro object
     * @returns 
     */
    function parseMacroArguments() {
        const args: MacroParameter[] = [];        
        // `M(*= ...)` scans as FluffOS's `(*` (`(*f)(x)`); here it is the call's `(` and an
        // argument that starts with `*` (t-lvalues.c's `MAKE_OP_TEST(*=, ...)`).
        const startsWithAsterisk = token() === SyntaxKind.OpenParenAsteriskToken;
        let parenCount = startsWithAsterisk || parseExpected(SyntaxKind.OpenParenToken, undefined, false) ? 1 : 0;
        let paramText = startsWithAsterisk ? "*" : "";
        let pos: number = startsWithAsterisk ? scanner.getTokenStart() + 1 : scanner.getTokenFullStart();

        if (parenCount === 0) {
            // missing open paren.  advance scanner (because open paren didnt) and return
            nextToken();
            return args;
        }

        while (parenCount > 0) {
            const kind = nextToken();
            switch (kind) {
                case SyntaxKind.EndOfFileToken:
                    // The arguments go on in the stream the macro's text was used in. The end of
                    // an include's text is not such a stream's end: only leaveInclude() pops it.
                    if (parenCount > 0 && scanner.getStateId() > 1 && !(includeTop !== undefined && scanner.getText() === includeTop.text)) {
                        scanner.releaseState();
                        continue;
                    }
                    if (parenCount > 0) {
                        parseErrorAtPosition(pos, scanner.getTokenEnd() - pos, scanner.getFileName(), Diagnostics.Unterminated_macro_arguments_list);
                    }
                    parenCount=0;
                    break;
                case SyntaxKind.OpenParenToken:
                    parenCount++;
                    paramText += scanner.getTokenText();
                    break;
                case SyntaxKind.CloseParenToken:
                    parenCount--;
                    if (parenCount > 0) {
                        paramText += scanner.getTokenText();
                    }
                    break;    
                case SyntaxKind.OpenParenBraceToken:
                case SyntaxKind.OpenParenBracketToken:
                    parenCount++;
                    paramText += scanner.getTokenText();
                    break;
                case SyntaxKind.CommaToken:
                    if (parenCount === 1) {
                        args.push({
                            text: paramText,
                            disabled: false,
                            posInOrigin: pos,
                            endInOrigin: scanner.getTokenFullStart(),
                            originFilename: scanner.getFileName(),
                            pos: 0,
                            end: paramText.length
                        });
                        paramText = "";
                        pos = scanner.getTokenEnd()
                        break;
                    }
                    // fall through            
                
                default:
                    paramText += scanner.getTokenText();
                    break;                    
            }           
        }
        
        if (paramText.length > 0) {
            args.push({
                text: paramText,
                disabled: false,
                posInOrigin: pos,
                endInOrigin: scanner.getTokenFullStart(),
                originFilename: scanner.getFileName(),
                pos: 0,
                end: paramText.length
            });
        }

        parseExpected(SyntaxKind.CloseParenToken, undefined, false);

        return args;
    }

    function getEfunDefinedOperator(): EfunDefinedOperator | undefined {
        const isEfunDefined = fileHandler?.isEfunDefined;
        if (!isEfunDefined) return undefined;
        const name = languageVariant === LanguageVariant.LDMud ? "__EFUN_DEFINED__" : languageVariant === LanguageVariant.FluffOS ? "efun_defined" : undefined;
        return name ? { name, isEfunDefined: n => isEfunDefined.call(fileHandler, n) } : undefined;
    }

    function startInactiveRange() {
        if (scanner.getFileName() === fileName) {
            inactiveRanges.push({ pos: scanner.getTokenFullStart(), end: 0 });
        }
    }

    function endInactiveRange(end?: number) {
        if (scanner.getFileName() === fileName) {
            // The region may have been opened by a directive in an include, which has no range here.
            const range = lastOrUndefined(inactiveRanges);
            if (range && range.end === 0) {
                range.end = end || scanner.getTokenFullStart();
            }
        }
    }
    
    function nextTokenWithoutCheck() {
        // The current token is being consumed. If it is the first one taken from a macro's
        // text, anything that ends from here on covers the whole macro call.
        if (pendingMacroCallEnds) {
            for (const { stateId, end } of pendingMacroCallEnds) scanner.setStateEnd(stateId, end);
            pendingMacroCallEnds = undefined;
        }
        // An include read just before the token now being consumed was not taken in by a
        // statement list: its text is part of whatever is being parsed.
        if (pendingIncludes !== undefined && preprocessorDepth === 0 && macroScanDepth === 0) {
            pendingIncludes = undefined;
        }
        // The token is logged as it is consumed, which is after the parser has rescanned it.
        if (tokenLog !== undefined && currentToken !== SyntaxKind.EndOfFileToken) {
            tokenLog.push(currentToken, scanner.getTokenStart(), scanner.getTokenEnd());
        }
        return scanNextToken();
    }

    /**
     * Scans the next token for a parse that preserves directives (see PreserveDirectivesOptions).
     * A directive is trivia: it is recorded and read over, wherever it is, so the parser sees
     * the tokens around it as if it were a comment. Nothing is evaluated, expanded or included.
     */
    function scanNextTokenPreservingDirectives(): SyntaxKind {
        let incomingToken = scanner.scan();
        // (a line of a doc comment's type is no directive)
        if (incomingToken === SyntaxKind.DirectiveTrivia && !inContext(NodeFlags.JSDoc)) {
            // A node that ends before the directive ends where its last token does, as before a comment.
            const stateId = scanner.getStateId();
            const consumedEnd = scanner.getTokenFullStart();
            do {
                readPreservedDirective();
                incomingToken = scanner.scan();
            }
            while (incomingToken === SyntaxKind.DirectiveTrivia);
            scanner.setStateEnd(stateId, consumedEnd);
        }

        // see scanNextToken
        if (incomingToken === SyntaxKind.Identifier && inContext(NodeFlags.JSDoc)) {
            const value = scanner.getTokenValue();
            if (value === "any") incomingToken = SyntaxKind.AnyKeyword;
            else if (value === "unknown") incomingToken = SyntaxKind.UnknownKeyword;
        }
        return currentToken = incomingToken;
    }

    /**
     * Acts on the directive the scanner is on. If its branch is not to be parsed, the scanner is
     * moved to the directive that ends the branch.
     */
    function readPreservedDirective(): void {
        const pos = scanner.getTokenStart();
        const resume = preservedDirectiveResumes.get(pos);
        if (resume !== undefined) {
            // read before, by a lookahead that was undone
            if (resume >= 0) skipToPreservedDirective(resume);
            return;
        }

        const directive = recordPreservedDirective();
        const bodyStart = getBranchBodyStart(directive);
        let bodyEnd = -1;
        if (isDisabledBranch(directive)) {
            scanner.resetTokenState(bodyStart);
            scanner.skipDisabledBranch();
            bodyEnd = scanner.getTokenEnd();
        }
        else if (opensBranch(directive.name) && preserveDirectives!.includeBranch !== undefined && !preserveDirectives!.includeBranch(directive)) {
            bodyEnd = skipPreservedBranch();
        }

        preservedDirectiveResumes.set(pos, bodyEnd);
        if (bodyEnd >= 0) {
            if (bodyEnd > bodyStart) preservedSkippedRanges.push({ pos: bodyStart, end: bodyEnd });
            skipToPreservedDirective(bodyEnd);
        }
    }

    function recordPreservedDirective(): PreservedDirective {
        const directive: PreservedDirective = {
            pos: scanner.getTokenStart(),
            end: scanner.getTokenEnd(),
            name: scanner.getTokenValue(),
            argument: { pos: scanner.getDirectiveArgumentStart(), end: scanner.getTokenEnd() },
        };
        preservedDirectives.push(directive);
        return directive;
    }

    /** Puts the scanner at the start of a line, where the text goes on after a branch that is not parsed. */
    function skipToPreservedDirective(lineStart: number): void {
        scanner.resetTokenState(lineStart);
        scanner.setPrecedingLineBreak();
    }

    function opensBranch(directiveName: string): boolean {
        switch (directiveName) {
            case "if":
            case "ifdef":
            case "ifndef":
            case "elif":
            case "else":
                return true;
        }
        return false;
    }

    /** Whether a directive is an `#if 0` or `#elif 0`. What it disables need not be code, so it is never read as tokens. */
    function isDisabledBranch(directive: PreservedDirective): boolean {
        if (directive.name !== "if" && directive.name !== "elif") return false;
        // (a line that ends in a backslash goes on in the next one: `#if \` and `0` are an `#if 0`)
        const condition = sourceText.substring(directive.argument.pos, directive.argument.end).replace(/\\\r?\n|\\\r/g, "").replace(/\/\*[^]*?\*\//g, " ").replace(/\/\/.*$/, "");
        return /^\(*\s*0+\s*\)*$/.test(condition.trim());
    }

    /**
     * Where the lines after a directive start. A block comment that the directive's line ends
     * in may go on in further lines. It is no part of the directive then (see the scanner's
     * scanDirectiveLineEnd), and the lines that it covers are none of a branch: both drivers
     * read the comment as white space of the directive's line.
     */
    function getBranchBodyStart(directive: PreservedDirective): number {
        let pos = directive.end;
        while (isWhiteSpaceSingleLine(sourceText.charCodeAt(pos))) pos++;
        if (sourceText.charCodeAt(pos) === CharacterCodes.slash) {
            // (the comment may start with a slash and an asterisk on two lines, one continued by the other)
            const open = getCommentOpenPosition(sourceText, pos);
            if (sourceText.charCodeAt(open) === CharacterCodes.asterisk) {
                const close = sourceText.indexOf("*/", open + 1);
                if (close >= 0) pos = close + 2;
            }
        }
        return getStartOfNextLine(pos);
    }

    function getStartOfNextLine(pos: number): number {
        while (pos < sourceText.length) {
            const ch = sourceText.charCodeAt(pos++);
            if (ch === CharacterCodes.lineFeed) break;
            if (ch === CharacterCodes.carriageReturn) {
                if (sourceText.charCodeAt(pos) === CharacterCodes.lineFeed) pos++;
                break;
            }
        }
        return pos;
    }

    /**
     * Reads over a branch that is not parsed, the scanner being on the directive that opens
     * it, and returns the start of the line of the directive that ends it (or the end of the text).
     *
     * The branch is still read as tokens, which are dropped. So whether a line is a directive
     * does not depend on which branches are parsed: one in a string, a comment or a text
     * block is none here either. The directives of the branch are recorded.
     */
    function skipPreservedBranch(): number {
        // a parse that takes the branch reports what is wrong with it
        scanner.setOnError(undefined);
        let depth = 0;
        let end = -1;
        // a template has to be scanned as one here too, see scanNextToken
        let templateBraceDepths: number[] | undefined;
        let braceDepth = 0;
        let kind = scanner.scan();
        while (true) {
            if (kind === SyntaxKind.EndOfFileToken) {
                end = sourceText.length;
                break;
            }
            switch (kind) {
                case SyntaxKind.DirectiveTrivia: {
                    const name = scanner.getTokenValue();
                    if (name === "if" || name === "ifdef" || name === "ifndef") {
                        depth++;
                    }
                    else if (name === "endif" || name === "elif" || name === "else") {
                        if (depth === 0) {
                            // back to the start of its line, over the white space before the `#`
                            end = scanner.getTokenStart();
                            while (end > 0 && !isLineBreak(sourceText.charCodeAt(end - 1))) end--;
                            break;
                        }
                        if (name === "endif") depth--;
                    }
                    const directive = recordPreservedDirective();
                    if (isDisabledBranch(directive)) {
                        scanner.resetTokenState(getStartOfNextLine(directive.end));
                        scanner.skipDisabledBranch();
                    }
                    break;
                }
                case SyntaxKind.LambdaToken:
                    // The operator of a closure is one token, as the parser reads it (see
                    // parseLambdaExpression): the `({` of `#'({` opens no brace. (A lambda token
                    // of one character is the quote of a symbol.)
                    if (scanner.getTokenEnd() - scanner.getTokenStart() === 2) {
                        kind = scanner.scan();
                        if (kind !== SyntaxKind.EndOfFileToken && kind !== SyntaxKind.DirectiveTrivia && kind !== SyntaxKind.ColonColonToken && !tokenIsIdentifierOrKeyword(kind)) {
                            kind = scanner.reScanClosureOperatorToken();
                        }
                        continue;
                    }
                    break;
                case SyntaxKind.TemplateHead:
                case SyntaxKind.TemplateMiddle:
                    (templateBraceDepths ??= []).push(braceDepth);
                    break;
                case SyntaxKind.OpenBraceToken:
                case SyntaxKind.OpenParenBraceToken:
                    braceDepth++;
                    break;
                case SyntaxKind.CloseBraceToken:
                    if (templateBraceDepths?.length && last(templateBraceDepths) === braceDepth) {
                        templateBraceDepths.pop();
                        kind = scanner.reScanTemplateToken(/*isTaggedTemplate*/ false);
                        continue;
                    }
                    if (braceDepth > 0) braceDepth--;
                    break;
            }
            if (end >= 0) break;
            kind = scanner.scan();
        }
        scanner.setOnError(scanError);
        return end;
    }

    /**
     * The tokens of a file that was parsed with its directives preserved: those the parser
     * consumed, and between them the directives, the branches that were not parsed and the
     * comments, none of which the tree has.
     */
    function createPreservedTokens(): PreservedToken[] {
        const text = sourceText;
        const log = tokenLog!;
        const result: PreservedToken[] = [];
        let pos = isShebangTrivia(text, 0) ? scanShebangTrivia(text, 0) : 0;
        let directiveIndex = 0;
        let rangeIndex = 0;

        for (let i = 0; i <= log.length; i += 3) {
            const tokenPos = i < log.length ? log[i + 1] : text.length;
            while (true) {
                // (a directive of a branch that was not parsed is part of that branch)
                while (directiveIndex < preservedDirectives.length && preservedDirectives[directiveIndex].pos < pos) directiveIndex++;
                const directive = directiveIndex < preservedDirectives.length && preservedDirectives[directiveIndex].pos < tokenPos ? preservedDirectives[directiveIndex] : undefined;
                const range = rangeIndex < preservedSkippedRanges.length && preservedSkippedRanges[rangeIndex].pos < tokenPos ? preservedSkippedRanges[rangeIndex] : undefined;
                if (directive !== undefined && (range === undefined || directive.pos < range.pos)) {
                    addComments(pos, directive.pos);
                    result.push({ kind: SyntaxKind.DirectiveTrivia, pos: directive.pos, end: pos = directive.end });
                    directiveIndex++;
                }
                else if (range !== undefined) {
                    addComments(pos, range.pos);
                    result.push({ kind: SyntaxKind.SkippedBranchTrivia, pos: range.pos, end: pos = range.end });
                    rangeIndex++;
                }
                else {
                    break;
                }
            }
            addComments(pos, tokenPos);
            if (i < log.length) {
                result.push({ kind: log[i], pos: tokenPos, end: pos = log[i + 2] });
            }
        }
        return result;

        /** What the scanner read over between two tokens is white space and comments. */
        function addComments(from: number, to: number): void {
            for (let p = from; p < to; p++) {
                if (text.charCodeAt(p) !== CharacterCodes.slash) continue;
                // (as the scanner reads them: see its `/` case)
                const open = getCommentOpenPosition(text, p);
                const next = text.charCodeAt(open);
                if (next === CharacterCodes.slash) {
                    const start = p;
                    p = getLineCommentEnd(text, open + 1, languageVariant === LanguageVariant.LDMud, to);
                    result.push({ kind: SyntaxKind.SingleLineCommentTrivia, pos: start, end: p });
                }
                else if (next === CharacterCodes.asterisk) {
                    const close = text.indexOf("*/", open + 1);
                    const end = close < 0 || close + 2 > to ? to : close + 2;
                    result.push({ kind: SyntaxKind.MultiLineCommentTrivia, pos: p, end });
                    p = end - 1;
                }
            }
        }
    }

    /** Scans the next token the parser gets to see, running the preprocessor on the way. */
    function scanNextToken(): SyntaxKind {
        if (preserveDirectives !== undefined) {
            return scanNextTokenPreservingDirectives();
        }
        let incomingToken = scanner.scan();

        // Drive preprocessor conditionals and skip over disabled regions. A conditional
        // directive is always processed (nesting must be tracked even while inactive);
        // any other token inside a disabled region is discarded.
        //
        // A template still has to be *scanned* as a template while it is being discarded.
        // In executable code the parser drives the continuation, re-scanning the `}` that
        // ends each substitution (see parseTemplateSpan); nothing drives it here. Left to
        // plain scanning, that `}` comes back as a close brace and the closing backtick
        // opens a fresh template head that runs to end of file -- swallowing the `#endif`
        // and reporting an unterminated string plus an unmatched conditional directive.
        let templateBraceDepths: number[] | undefined;
        let braceDepth = 0;
        while (true) {
            if (incomingToken === SyntaxKind.EndOfFileToken) {
                // The end of an include's text: the including file goes on where its `#include` line ended.
                if (includeTop !== undefined && preprocessorDepth === 0 && scanner.getText() === includeTop.text && scanner.getTokenEnd() >= includeTop.text.length) {
                    leaveInclude(includeTop);
                    incomingToken = scanner.scan();
                    continue;
                }
                break;
            }
            if (isConditionalDirective(incomingToken)) {
                processConditionalDirective(incomingToken);
                // An inactive region of a file is skipped a line at a time, as the drivers do
                // (lex.c skip_to): nothing in it is a token, and only a conditional directive
                // at the start of a line ends it.
                if (isCodeExecutable === Ternary.False && !currentMacro) {
                    scanner.skipInactiveLines();
                }
                incomingToken = scanner.scan();
                continue;
            }
            if (isCodeExecutable !== Ternary.False && incomingToken === SyntaxKind.IncludeDirective && preprocessorDepth === 0 && scriptKind !== ScriptKind.JSON && !inContext(NodeFlags.JSDoc)) {
                processIncludeLine();
                incomingToken = scanner.scan();
                continue;
            }
            if (isCodeExecutable === Ternary.False) {
                switch (incomingToken) {
                    case SyntaxKind.TemplateHead:
                    case SyntaxKind.TemplateMiddle:
                        // The `${` is part of the token, so the substitution's expression
                        // begins at the depth we are already at.
                        (templateBraceDepths ??= []).push(braceDepth);
                        break;
                    case SyntaxKind.OpenBraceToken:
                    // `({` is a single token, but it closes with a plain `}` followed by
                    // `)`. Without counting it, an array literal inside a substitution
                    // would look like the brace that ends the substitution.
                    case SyntaxKind.OpenParenBraceToken:
                        braceDepth++;
                        break;
                    case SyntaxKind.CloseBraceToken:
                        if (templateBraceDepths?.length && last(templateBraceDepths) === braceDepth) {
                            templateBraceDepths.pop();
                            // Re-scanning yields TemplateMiddle (another substitution
                            // follows) or TemplateTail (the literal ends). Loop around so
                            // the result is classified like any other discarded token.
                            incomingToken = scanner.reScanTemplateToken(/*isTaggedTemplate*/ false);
                            continue;
                        }
                        if (braceDepth > 0) {
                            braceDepth--;
                        }
                        break;
                }
                incomingToken = scanner.scan();
                continue;
            }
            break;
        }

        // `any` and `unknown` are names in LPC code (neither driver reserves them; see isKeywordInLanguageVariant),
        // but in a doc comment they are LPCDoc type keywords: `@param {any} x`, `@returns {unknown}`.
        if (incomingToken === SyntaxKind.Identifier && inContext(NodeFlags.JSDoc)) {
            const value = scanner.getTokenValue();
            if (value === "any") incomingToken = SyntaxKind.AnyKeyword;
            else if (value === "unknown") incomingToken = SyntaxKind.UnknownKeyword;
        }

        switch (incomingToken) {
            case SyntaxKind.StringLiteral:
            case SyntaxKind.CharLiteral:
                // LDMud substitutes function-like macro parameters inside string and character literals of the macro
                // body (whole [A-Za-z0-9_] words only: "name" -> "x", "xname"/"name9" stay). The literal is replaced
                // by the substituted text and rescanned, so `#define M(name) (["name":name])` with M("x") gives
                // `""x""` as in the driver. Only tokens read from the body text itself qualify, not argument text or
                // a previous substitution.
                if (allowMacroProcessing && languageVariant === LanguageVariant.LDMud && currentMacro?.argsIn && currentMacro.range &&
                    scanner.getText() === currentMacro.getText() &&
                    scanner.getTokenStart() >= currentMacro.range.pos && scanner.getTokenEnd() <= currentMacro.range.end) {
                    const literalArgs = currentMacro.argsIn;
                    const literalText = scanner.getTokenText();
                    const substituted = literalText.replace(/[A-Za-z0-9_]+/g, word =>
                        Object.prototype.hasOwnProperty.call(literalArgs, word) ? literalArgs[word].text.substring(literalArgs[word].pos, literalArgs[word].end) : word);
                    if (substituted !== literalText) {
                        macroLiteralTexts.add(substituted);
                        scanner.switchStream("", substituted, 0, substituted.length, /*revertOnEOF*/ true, () => false);
                        return scanMacroText();
                    }
                }
                break;
            default:
                // Inside a JSDoc comment, keywords are LPCDoc type vocabulary (`undefined`,
                // `object`, `function`, ...) and must win over same-named macros (e.g. a
                // mudlib's `#define undefined ([])[0]`); plain identifiers still expand so
                // macro-valued doc types like `{STD_BODY}` keep resolving.
                // A keyword expands too, when a macro has its name (`#define bytes string`).
                if (allowMacroProcessing && (incomingToken == SyntaxKind.Identifier || (isKeyword(incomingToken) && !inContext(NodeFlags.JSDoc)))) {
                    const tokenValue = scanner.getTokenValue();
                    let macro: Macro;
        
                    // check macro params first - even if tokenValue matches a macro, we should not substitute if it is a macro param
                    if (currentMacro && currentMacro.argsIn?.[tokenValue] && currentMacro.argsIn?.[tokenValue].disabled !== true) {
                        return processMacroParamSubstitution(incomingToken, tokenValue, currentMacro);
                    } else if ((macro = macroEnv.lookup(tokenValue)) && macro.disabled !== true && macro.range) {
                        return processMacroSubstitution(incomingToken, tokenValue, macro);
                    } 
                }
                break;
        }
      
        return currentToken = incomingToken;
    }

    /**
     * Reads an `#include` line, the scanner being on its directive token, and switches the
     * scanner to the text of the file. The caller scans on: the next token is the first one
     * of the include, or of the line after the directive if the file is not entered.
     */
    function processIncludeLine(): void {
        preprocessorDepth++;
        const saveContextFlags = contextFlags;
        const saveParseErrorBeforeNextFinishedNode = parseErrorBeforeNextFinishedNode;
        contextFlags = NodeFlags.None;
        currentToken = SyntaxKind.IncludeDirective;
        // The nodes of the line are in the file being read. Where the directive ends up in the
        // tree is not known yet (see parseAdoptedInclude and finishIncludes).
        const saveStructuralFileName = structuralFileName;
        const saveOriginTaintDepth = originTaintDepth;
        structuralFileName = getCurrentFileName();
        originTaintDepth = -1;

        scanner.setReportLineBreak(true);
        const directive = parseIncludeDirective();
        if (token() !== SyntaxKind.NewLineTrivia && token() !== SyntaxKind.EndOfFileToken) {
            parseErrorAtCurrentToken(Diagnostics.Expected_newline_after_directive);
            while (token() !== SyntaxKind.NewLineTrivia && token() !== SyntaxKind.EndOfFileToken) {
                currentToken = scanner.scan();
            }
        }
        scanner.setReportLineBreak(false);

        structuralFileName = saveStructuralFileName;
        originTaintDepth = saveOriginTaintDepth;
        contextFlags = saveContextFlags;
        parseErrorBeforeNextFinishedNode = saveParseErrorBeforeNextFinishedNode;

        const parent = includeTop;
        const frame = enterInclude(directive);
        includeDirectives.push(directive);
        pendingIncludes = pendingIncludes === undefined ? [{ directive, frame, parent }] : [...pendingIncludes, { directive, frame, parent }];
        // the token after an `#include` line, in either file, is the first one on its line
        scanner.setPrecedingLineBreak();
        preprocessorDepth--;
    }

    /**
     * Resolves the file of an `#include` and switches the scanner to its text. Returns
     * undefined if there is nothing to read: the file was not found (the checker reports
     * that), is empty, or is being read already. The drivers have no check for the last
     * one, only a depth limit; a header that is being read is skipped here as its include
     * guard would have it skipped.
     */
    function enterInclude(directive: IncludeDirective): IncludeFrame | undefined {
        const localFilename = directive.content.length === 1 ? directive.content[0].text : directive.content.map(literal => literal.text).join("");
        // (a parse that was given nothing to read files with finds none)
        if (fileHandler === undefined) {
            includeNotRead = true;
            return undefined;
        }
        const includeFile = fileHandler.loadIncludeFile(includeTop !== undefined ? includeTop.fileName : fileName, localFilename, directive.localFirst);
        const resolvedFilename = internIdentifier(includeFile.filename);

        if (resolvedFilename === fileName) {
            return undefined;
        }

        // store the resolved filename; the checker reports a file that was not found
        (directive as Mutable<IncludeDirective>).fileName = resolvedFilename;
        if (includeTop !== undefined) {
            (directive as Mutable<IncludeDirective>).includedFrom = includeTop.directive;
        }

        const source = includeFile.source;
        if (!(source?.length > 0)) {
            if (source === undefined) includeNotRead = true;
            return undefined;
        }

        // store the text inside the node, which stands in for a source file
        (directive as Mutable<IncludeDirective>).text = source;

        for (let frame = includeTop; frame !== undefined; frame = frame.parent) {
            if (frame.fileName === resolvedFilename) {
                return undefined;
            }
        }

        addImportCandidate(directive);
        includeFileCache.set(resolvedFilename, source);

        const release = scanner.switchStream(resolvedFilename, source, 0, source.length, /*revertOnEOF*/ false);
        const frame: IncludeFrame = {
            directive,
            parent: includeTop,
            root: includeTop !== undefined ? includeTop.root : directive,
            fileName: resolvedFilename,
            text: source,
            release,
            condTop,
            listDepth: statementListDepth,
            eofFullStart: -1,
            eofHasJSDoc: false,
        };
        includeFramesByFile.set(resolvedFilename, frame);
        return includeTop = frame;
    }

    /** The scanner ran off the end of the innermost include: go back to the stream that included it. */
    function leaveInclude(frame: IncludeFrame): void {
        frame.eofFullStart = scanner.getTokenFullStart();
        frame.eofHasJSDoc = scanner.hasPrecedingJSDocComment();

        // A conditional the include left open ends with it (the drivers report it as missing its #endif).
        if (condTop !== frame.condTop) {
            let open = condTop;
            while (open !== undefined && open !== frame.condTop) open = open.parent;
            if (open === frame.condTop) {
                condTop = frame.condTop;
                syncConditionalState();
            }
        }

        // If the include ends inside a statement that started outside of it, a node that
        // started in the include can still be open. Nodes of the including file that end up
        // under it are recorded with their own file (see finishNode).
        if (structuralFileName !== frame.fileName) {
            originTaintDepth = originTaintDepth < 0 ? frame.listDepth : Math.min(originTaintDepth, frame.listDepth);
        }

        frame.release();
        includeTop = frame.parent;
        scanner.setPrecedingLineBreak();

        if (includeTop === undefined && globalIncludeIndex < globalIncludeDirectives.length) {
            enterNextGlobalInclude();
        }
    }

    /** Enters the next global include that has text to read. */
    function enterNextGlobalInclude(): void {
        while (globalIncludeIndex < globalIncludeDirectives.length) {
            const directive = globalIncludeDirectives[globalIncludeIndex++];
            const frame = enterInclude(directive);
            includeDirectives.push(directive);
            pendingIncludes = pendingIncludes === undefined ? [{ directive, frame, parent: undefined }] : [...pendingIncludes, { directive, frame, parent: undefined }];
            if (frame !== undefined) {
                return;
            }
        }
    }

    function isStatementListContext(kind: ParsingContext): boolean {
        return kind === ParsingContext.SourceElements || kind === ParsingContext.BlockStatements || kind === ParsingContext.SwitchClauseStatements;
    }

    function isIncludeActive(frame: IncludeFrame): boolean {
        for (let current = includeTop; current !== undefined; current = current.parent) {
            if (current === frame) return true;
        }
        return false;
    }

    /**
     * Takes the first pending include into a statement list as a statement. The statements
     * that start in its text, and the includes read in it, become its children, so the
     * directive stands for the included file in the tree as a source file does for its own.
     * A statement that runs past the end of the include is still a statement of the include.
     */
    function parseAdoptedInclude<T extends Node>(kind: ParsingContext, parseElement: () => T): IncludeDirective {
        const entry = pendingIncludes![0];
        pendingIncludes = pendingIncludes!.length === 1 ? undefined : pendingIncludes!.slice(1);

        const { directive, frame } = entry;
        adoptedIncludes.add(directive);
        // the list may belong to another file than the one that holds the directive
        const directiveFileName = entry.parent !== undefined ? entry.parent.fileName : fileName;
        if (directiveFileName !== structuralFileName || originTaintDepth >= 0) {
            recordNodeOrigin(directive, directiveFileName);
        }
        if (frame === undefined) {
            return directive;
        }

        const saveStructuralFileName = structuralFileName;
        structuralFileName = frame.fileName;

        const statements: T[] = [];
        while (true) {
            if (pendingIncludes !== undefined) {
                if (pendingIncludes[0].parent !== frame) break;
                statements.push(parseAdoptedInclude(kind, parseElement) as Node as T);
                continue;
            }
            if (!isIncludeActive(frame) || isListTerminator(kind)) {
                break;
            }
            if (originTaintDepth >= statementListDepth) originTaintDepth = -1;
            if (isListElement(kind, /*inErrorRecovery*/ false)) {
                const startPos = scanner.getTokenFullStart();
                const startStream = scanner.getStateId();
                statements.push(parseListElement(kind, parseElement));
                // see parseList
                if (scanner.getTokenFullStart() === startPos && scanner.getStateId() === startStream) {
                    parseErrorAtCurrentToken(Diagnostics.Unexpected_token);
                    nextToken();
                }
                continue;
            }
            if (abortParsingListOrMoveToNextToken(kind)) {
                break;
            }
        }

        (directive as Mutable<IncludeDirective>).statements = factory.createNodeArray(statements as Node[] as Statement[]);
        if (frame.eofFullStart >= 0 && !isIncludeActive(frame)) {
            // The end-of-file token holds the doc comments after the last statement of the file.
            const endOfFileToken = factoryCreateToken(SyntaxKind.EndOfFileToken) as Mutable<EndOfFileToken>;
            setTextRangePosEnd(endOfFileToken, frame.eofFullStart, frame.text.length);
            endOfFileToken.flags |= NodeFlags.IncludeContext;
            lastFinishedNode = endOfFileToken;
            lastFinishedOrigin = frame.fileName;
            (directive as Mutable<IncludeDirective>).endOfFileToken = withJSDoc(endOfFileToken as EndOfFileToken, frame.eofHasJSDoc);
        }

        structuralFileName = saveStructuralFileName;
        return directive;
    }

    /**
     * Ties up the includes once the file is parsed. One that no statement list took in
     * floats: its text was read in the middle of an expression or a declaration, so its
     * directive is in no list of statements. It is given a parent and an empty statement
     * list, so that it can stand for its file as any other include does.
     */
    function finishIncludes(sourceFile: SourceFile): void {
        if (!includeDirectives.length) return;
        sourceFile.includes = includeDirectives;
        for (const directive of includeDirectives) {
            if (adoptedIncludes.has(directive)) {
                if (directive.text !== undefined && directive.statements === undefined) {
                    (directive as Mutable<IncludeDirective>).statements = factory.createNodeArray<Statement>([]);
                }
                continue;
            }
            (directive as Mutable<IncludeDirective>).isFloating = true;
            if (directive.text !== undefined) {
                (directive as Mutable<IncludeDirective>).statements = factory.createNodeArray<Statement>([]);
            }
            setParent(directive, directive.includedFrom ?? sourceFile);
            forEach(directive.content, literal => { setParent(literal, directive); });
        }
        sourceFile.nodeOrigins = nodeOrigins;
    }

    function processMacroParamSubstitution(incomingToken: SyntaxKind, tokenValue: string, macro: Macro): SyntaxKind {
        // this is a macro parameter
        const arg = macro.argsIn[tokenValue];                
        arg.disabled = true;                

        // const argIndex = macro.arguments?.findIndex(a => (a.name as Identifier)?.text === tokenValue) ?? -1;
        const revertOnEOF = true;//argIndex !== macro.arguments?.length - 1;

        scanner.switchStream(
            "", arg.text, arg.pos, arg.end, revertOnEOF,
            () => {
                arg.disabled = false;
                return false;
            }
        );                               

        return scanMacroText();
    }

    /** Scans the first token of a macro's or an argument's text. The parser has not consumed a token by this. */
    function scanMacroText(): SyntaxKind {
        macroScanDepth++;
        const result = nextTokenWithoutCheck();
        macroScanDepth--;
        return result;
    }

    function processMacroSubstitution(incomingToken: SyntaxKind, tokenValue: string, macro: Macro): SyntaxKind {
        // we are in a macro substitution
        macro.disabled = true;
        macro.originFilename = scanner.getFileName();
        macro.posInOrigin = scanner.getTokenFullStart();
        macro.endInOrigin = scanner.getTokenFullStart() + tokenValue.length + 1;
        macro.pos = getPositionState();
        macro.end = macro.pos.tokenStart + tokenValue.length;
        const callStateId = scanner.getStateId();
        const callStart = scanner.getTokenFullStart();
        
        const { range, arguments: macroArgsDef } = macro;  
       
        // check if this macro has argumnets                
        const argValsByName: MapLike<MacroParameter> = {};
        // a function-like macro, also one without parameters (`#define f() ...`), consumes its arguments
        if (macroArgsDef !== undefined) {
            // scan the next token, which should be an open paren.. parseArg wil check it.
            macroScanDepth++;
            currentToken = nextTokenWithoutCheck();
            
            const values = parseMacroArguments();
            macroScanDepth--;
            const valuesEndPos = scanner.getTokenFullStart();                    

            // now organize macro params by name
            let lastArg = lastOrUndefined(values);                    
            forEach(macroArgsDef, (arg, i) => {
                Debug.assertIsDefined(arg.name);
                const argName = (arg.name as Identifier).text;                        
                if (values.length > i) {
                    const argVal = values[i];                            
                    argValsByName[argName] = argVal;            
                } else {
                    parseErrorAt(lastArg?.end ?? valuesEndPos, valuesEndPos, scanner.getFileName(), Diagnostics.Missing_argument_for_macro_0, argName);
                    argValsByName[argName] = {
                        posInOrigin: lastArg?.end ?? valuesEndPos,
                        endInOrigin: lastArg?.end ?? valuesEndPos,
                        pos: 0,
                        end: 0,
                        text: "",
                        disabled: false,
                    }
                }
            });

            macro.argsIn = argValsByName;
        }
        
        // Scanning the arguments moved the calling stream's consumed position past the `)`,
        // though the parser has consumed nothing of the call yet. Put it back to where the
        // call starts, so a node finished now (one ending just before the call) does not
        // take in the call's name and arguments; consuming a token of the macro's text
        // moves it past the call again (see nextTokenWithoutCheck).
        const callEnd = scanner.getTokenEnd();
        const isWholeCallInStream = scanner.getStateId() === callStateId &&
            (!(macroArgsDef?.length > 0) || token() === SyntaxKind.CloseParenToken);
        if (isWholeCallInStream) scanner.setStateEnd(callStateId, callStart);

        // create a scanner for this macro                                              
        const saveCurrentMacro = currentMacro;                
        
        scanner.switchStream(
            macro.includeFilename ?? macro.originFilename, macro.getText(), range.pos, range.end - range.pos, true /* revertOnEOF */,
            () => {
                // re-enable the macro
                Debug.assertIsDefined(macro);
                macro.disabled = false;
                macro.argsIn = undefined;                    
                macro.originFilename = undefined!;
                macro.posInOrigin = undefined!;
                macro.endInOrigin = undefined!;
                macro.pos = undefined!;
                currentMacro = saveCurrentMacro!;
                                                        
                return false;//macroArgsDef?.length > 0;
            }
        );
        
        currentMacro = macro;                
                                      
        // scan again using the new scanner
        const firstToken = scanMacroText();
        if (isWholeCallInStream) {
            pendingMacroCallEnds = [...(pendingMacroCallEnds ?? []), { stateId: callStateId, end: callEnd }];
        }
        return firstToken;
    }

    function nextTokenAnd<T>(func: () => T): T {
        nextToken();
        return func();
    }

    function nextTokenIsIdentifierOrKeyword() {
        nextToken();
        return tokenIsIdentifierOrKeyword(token());
    }

    function nextTokenIsIdentifierOrKeywordOnSameLine() {
        nextToken();
        return tokenIsIdentifierOrKeyword(token()) && !scanner.hasPrecedingLineBreak();
    }

    /**
     * Returns true if the next token is an identifier, and the token after that is an open paren
     * i.e.  "identifier("
     */
    function nextTokenIsIdentifierFollowedByParen() {
        nextToken();
        return tokenIsIdentifierOrKeyword(token()) && nextToken() === SyntaxKind.OpenParenToken;
    }

    function nextTokenIsOpenParen() {
        return nextToken() === SyntaxKind.OpenParenToken;
    }

    function nextTokenIsOpenBrace() {
        return nextToken() === SyntaxKind.OpenBraceToken;
    }

    function nextTokenIsSlash() {
        return nextToken() === SyntaxKind.SlashToken;
    }

    function nextTokenIsNumericOrBigIntLiteral() {
        nextToken();
        return token() === SyntaxKind.IntLiteral || token() === SyntaxKind.FloatLiteral || token() === SyntaxKind.CharLiteral;
    }

    function reScanLessThanToken(): SyntaxKind {
        return currentToken = scanner.reScanLessThanToken();
    }

    function reScanGreaterToken(): SyntaxKind {
        return currentToken = scanner.reScanGreaterToken();
    }

    export function parseSourceFile(
        fileName: string,
        sourceText: string,        
        globalIncludes: string[],
        configDefines: ReadonlyMap<string, string>,
        fileHandler: LpcFileHandler,
        languageVersion: ScriptTarget,
        syntaxCursor: IncrementalParser.SyntaxCursor | undefined,
        setParentNodes = false,
        scriptKind?: ScriptKind,
        setExternalModuleIndicator?: (file: SourceFile) => void,
        jsDocParsingMode = JSDocParsingMode.ParseAll,
        languageVariant: LanguageVariant = LanguageVariant.LDMud,
        reportParsedDefines: boolean = false,
        preserveDirectives?: PreserveDirectivesOptions
    ) {
        // console.debug("Start parsing source file: " + fileName);
        initState(fileName, sourceText, globalIncludes, configDefines, languageVersion, syntaxCursor, scriptKind, fileHandler, jsDocParsingMode, languageVariant, preserveDirectives);
        // console.debug("Parsing source file: " + fileName);        
        try {
            const result = parseSourceFileWorker(languageVersion, languageVariant, setParentNodes, scriptKind || ScriptKind.LPC, jsDocParsingMode, reportParsedDefines);
            clearState();            

            // console.debug("DONE parsing source file: " + fileName);
            return result;
        } catch (e) {
            console.error(e);            
            clearState();
            throw e;
        } 
    }

    function parseSourceFileWorker(languageVersion: ScriptTarget, languageVariant: LanguageVariant, setParentNodes: boolean, scriptKind: ScriptKind, jsDocParsingMode: JSDocParsingMode, reportParsedDefines: boolean): SourceFile {
              
        // if there is a global include, we want to grab the position state before that happens so that the statement list 
        // is tied to the original file
        const pos = getPositionState();

        // The global includes come before the first line of the file.
        enterNextGlobalInclude();

        // prime the scanner
        currentToken = scanNextToken();

        const statements = parseList(ParsingContext.SourceElements, parseStatement, pos);

        Debug.assert(token() === SyntaxKind.EndOfFileToken);
        // Debug.assert(!currentMacro);                

        const endHasJSDoc = hasPrecedingJSDocComment();
        const endOfFileToken = withJSDoc(parseTokenNode<EndOfFileToken>(), endHasJSDoc);
        
        const sourceFile = createSourceFile(fileName, statements, endOfFileToken, languageVariant);//, sourceFlags);

        // A member of ReadonlyArray<T> isn't assignable to a member of T[] (and prevents a direct cast) - but this is where we set up those members so they can be readonly in the future
        processCommentPragmas(sourceFile as {} as PragmaContext, sourceText);
        processPragmasIntoFields(sourceFile as {} as PragmaContext, reportPragmaDiagnostic);
                
        // check for unterminate conditional directives before the diagnostics are stored in the sourcefile
        const lastInactiveRange = lastOrUndefined(inactiveRanges);
        if (lastInactiveRange && lastInactiveRange.end === 0) {
            parseErrorAtPosition(lastInactiveRange.pos, 1, fileName, Diagnostics.Unmatched_conditional_directive);
            lastInactiveRange.end = scanner.getTokenEnd();
        }

        sourceFile.commentDirectives = scanner.getCommentDirectives();
        sourceFile.nodeCount = nodeCount;
        sourceFile.identifierCount = identifierCount;
        sourceFile.identifiers = identifiers;
        sourceFile.heritageClauses = factory.createNodeArray(inherits);
        sourceFile.parseDiagnostics = attachFileToDiagnostics(parseDiagnostics, sourceFile);
        sourceFile.includeParseDiagnostics = collectIncludeParseDiagnostics();
        sourceFile.inactiveCodeRanges = inactiveRanges;        
        sourceFile.importCandidates = importCandidates;
        sourceFile.jsDocParsingMode = jsDocParsingMode;
        if (jsDocDiagnostics) {
            sourceFile.jsDocDiagnostics = attachFileToDiagnostics(jsDocDiagnostics, sourceFile);
        }        

        sourceFile.nodeMacroMap = nodeMacroMap;
        finishIncludes(sourceFile);
        if (preserveDirectives !== undefined) {
            sourceFile.preservedDirectives = preservedDirectives;
            sourceFile.inactiveCodeRanges = preservedSkippedRanges;
            sourceFile.preservedTokens = createPreservedTokens();
        }
        sourceFile.inKeywordIdentifiers = inKeywordIdentifiers;
        
        if (reportParsedDefines) {
            // store parsed macros 
            const parsedMacros = new Map<string, string>();            
            macroEnv.forEach((macro, _key) => {
                // exclude built-in macros
                if (macro.includeFilename != "macro" && !macro.isBuiltIn) {
                    const { name, range } = macro;
                    parsedMacros.set(name, range ? macro.getText()?.substring(range.pos, range.end) ?? "" : "");
                }
                // wipe out any state data while we're here
                macro.argsIn = undefined;            
            });
            
            sourceFile.parsedMacros = parsedMacros;            
        }

        if (setParentNodes) {
            fixupParentReferences(sourceFile);
        }

        return sourceFile;

        function reportPragmaDiagnostic(pos: number, end: number, diagnostic: DiagnosticMessage) {
            parseDiagnostics.push(createDetachedDiagnostic(fileName, sourceText, pos, end, diagnostic));
        }
    }

    function createSourceFile(
        fileName: string,
        statements: readonly Statement[],
        endOfFileToken: EndOfFileToken,
        languageVariant: LanguageVariant
    ): SourceFile {
        let sourceFile = factory.createSourceFile(
            statements,
            endOfFileToken,
            0
        );
        setTextRangePosWidth(sourceFile, 0, sourceText.length);

        sourceFile.fileName = fileName;
        sourceFile.text = sourceText;
        sourceFile.bindDiagnostics = [];
        sourceFile.bindSuggestionDiagnostics = undefined;
        sourceFile.languageVersion = languageVersion || ScriptTarget.LPC;
        sourceFile.fileName = fileName;
        sourceFile.languageVariant = languageVariant;
        sourceFile.isDeclarationFile = false;
        sourceFile.scriptKind = scriptKind || ScriptKind.LPC;
        
        return sourceFile;
    }

    function parseErrorAtPosition(start: number, errLength: number, fileName: string, message: DiagnosticMessage, ...args: DiagnosticArguments): DiagnosticWithDetachedLocation | undefined {
        // An error inside a rescanned macro literal (stream "" whose positions index no file) is reported at the
        // outermost macro use instead of being dropped.
        if (fileName === "" && currentMacro && macroLiteralTexts.has(scanner.getText())) {
            const rootMacro = getRootMacro(currentMacro);
            if (rootMacro.pos?.fileName) {
                fileName = rootMacro.pos.fileName;
                start = rootMacro.pos.tokenStart ?? rootMacro.pos.pos;
                errLength = Math.max(1, (rootMacro.end ?? start) - start);
            }
        }
        // Don't report another error if it would just be at the same position as the last error.
        const lastError = lastOrUndefined(parseDiagnostics);
        let result: DiagnosticWithDetachedLocation | undefined;
        if (!lastError || start !== lastError.start) {            
            result = createDetachedDiagnostic(fileName, includeFileCache.get(fileName) ?? scanner.getText(), start, errLength, message, ...args);            
            parseDiagnostics.push(result);
            // An error inside an #include is about to be filtered out of parseDiagnostics
            // by attachFileToDiagnostics(), because its position indexes the INCLUDED
            // file's text rather than this one's. Remember where it came from so the
            // checker can surface it on the top-level directive that pulled the file in.
            // The file is taken from the position, not from where the scanner is: an
            // error in a statement that runs past the end of its include can be raised
            // after the include was left, or in the including file while inside of it.
            if (!isRootFileName(fileName)) {
                // (An error in the text of a macro from a header, raised where the root
                // file uses the macro, is not an error of that header.)
                const frame = includeTop !== undefined || !currentMacro ? includeFramesByFile.get(fileName) : undefined;
                if (frame !== undefined) {
                    // The directive carries the text of the file the position indexes,
                    // which makes it usable as that file's SourceFileBase -- and that is
                    // what lets the editor navigate to the error instead of printing it
                    // as inert text.
                    includeDiagnosticOrigins.set(result, { include: frame.root, file: frame.directive });
                }
                else if (includeTop !== undefined) {
                    includeDiagnosticOrigins.set(result, { include: includeTop.root, file: undefined });
                }
            }
        }

        // Mark that we've encountered an error.  We'll set an appropriate bit on the next
        // node we finish so that it can't be reused incrementally.
        parseErrorBeforeNextFinishedNode = true;
        return result;
    }
    
    function isRootFileName(name: string): boolean {
        return name === fileName;
    }

    function parseErrorAt(start: number, end: number, fileName: string, message: DiagnosticMessage, ...args: DiagnosticArguments): DiagnosticWithDetachedLocation | undefined {
        return parseErrorAtPosition(start, end - start, fileName, message, ...args);
    }

    function parseErrorAtRange(range: TextRange, fileName: string, message: DiagnosticMessage, ...args: DiagnosticArguments): void {
        parseErrorAt(range.pos, range.end, fileName, message, ...args);
    }

    /**
     * Rebuild the include-error bucket from the diagnostics that actually survived the
     * parse. Reading it back out of `parseDiagnostics`/`jsDocDiagnostics` -- rather than
     * appending to a list as errors are raised -- is what keeps a rolled-back speculative
     * parse from leaving a phantom error on someone's `#include` line.
     */
    function collectIncludeParseDiagnostics(): IncludeParseDiagnostic[] | undefined {
        if (!includeDiagnosticOrigins.size) return undefined;

        let result: IncludeParseDiagnostic[] | undefined;
        const collect = (diagnostic: DiagnosticWithDetachedLocation) => {
            const origin = includeDiagnosticOrigins.get(diagnostic);
            if (origin) {
                result = append(result, { include: origin.include, file: origin.file, diagnostic });
            }
        };
        forEach(parseDiagnostics, collect);
        forEach(jsDocDiagnostics, collect);
        return result;
    }

    function isPosition(pos: any): pos is Position {
        return (typeof pos==="object") && (typeof pos["pos"]==="number");
    }    

    function createMissingNode<T extends Node>(kind: T["kind"], reportAtCurrentPosition: false, diagnosticMessage?: DiagnosticMessage, ...args: DiagnosticArguments): T;
    function createMissingNode<T extends Node>(kind: T["kind"], reportAtCurrentPosition: boolean, diagnosticMessage: DiagnosticMessage, ...args: DiagnosticArguments): T;
    function createMissingNode<T extends Node>(kind: T["kind"], reportAtCurrentPosition: boolean, diagnosticMessage?: DiagnosticMessage, ...args: DiagnosticArguments): T {
        const pos = getPositionState();
        if (reportAtCurrentPosition) {
            parseErrorAtPosition(scanner.getTokenFullStart(), 0, pos.fileName, diagnosticMessage!, ...args);
        }
        else if (diagnosticMessage) {
            parseErrorAtCurrentToken(diagnosticMessage, ...args);
        }
        
        const result = kind === SyntaxKind.Identifier ? factoryCreateIdentifier("", /*originalKeywordKind*/ undefined) :            
            kind === SyntaxKind.IntLiteral ? factoryCreateIntLiteral("", /*numericLiteralFlags*/ undefined) :
            kind === SyntaxKind.CharLiteral ? factoryCreateIntLiteral("", /*numericLiteralFlags*/ undefined) :
            kind === SyntaxKind.FloatLiteral ? factoryCreateFloatLiteral("", /*numericLiteralFlags*/ undefined) :
            kind === SyntaxKind.StringLiteral ? factoryCreateStringLiteral("", /*isSingleQuote*/ undefined) :
            kind === SyntaxKind.MissingDeclaration ? factory.createMissingDeclaration() :
            factoryCreateToken(kind);
        return finishNode(result, pos.pos, pos.pos) as T;
    }

    interface MissingList<T extends Node> extends NodeArray<T> {
        isMissingList: true;
    }

    function createMissingList<T extends Node>(): MissingList<T> {
        const list = createNodeArray<T>([], getPositionState()) as MissingList<T>;
        list.isMissingList = true;
        return list;
    }

    function isMissingList(arr: NodeArray<Node>): boolean {
        return !!(arr as MissingList<Node>).isMissingList;
    }
                    
    interface Position { pos: number; end: number; __positionBrand:any; };
    
    function getPositionState(): PositionState {
        return {
            pos: getNodePos(),
            tokenStart: scanner.getTokenStart(),
            fileName: scanner.getFileName(),
            include: includeTop === undefined ? undefined! : includeTop.root,
            // Snapshot only the macro fields that are read back (see
            // MacroPositionSnapshot). Cloning the whole Macro here was ~30% of parse
            // time on macro-heavy files, since this runs for every parse function.
            macro: currentMacro
                ? { name: currentMacro.name, pos: currentMacro.pos, end: currentMacro.end }
                : undefined,
            stateId: scanner.getStateId()
        }
    }

    function getNodePos(): number {
        return scanner.getTokenFullStart();
    }    
    
    function parseErrorAtCurrentToken(message: DiagnosticMessage, ...args: DiagnosticArguments): DiagnosticWithDetachedLocation | undefined {
        return parseErrorAt(scanner.getTokenStart(), scanner.getTokenEnd(), scanner.getFileName(), message, ...args);
    }

    function parseList<T extends NodeArray<any>>(kind: ParsingContext, parseElement: () => T, start?: PositionState): T[];
    function parseList<T extends Node>(kind: ParsingContext, parseElement: () => T, start?: PositionState): NodeArray<T>;
    function parseList<T extends Node>(kind: ParsingContext, parseElement: () => T, start?: PositionState): NodeArray<T> | T[] {
        const saveCurrentParsingContext = currentParsingContext;
        const saveParsingContext = parsingContext;
        parsingContext |= 1 << kind;
        currentParsingContext = kind;

        const list = [];        
        start ??= getPositionState();

        // A list of statements takes in the includes read at the start of one of its statements.
        const isStatementList = isStatementListContext(kind);
        if (isStatementList) statementListDepth++;

        while (true) {
            if (isStatementList) {
                if (originTaintDepth >= statementListDepth) originTaintDepth = -1;
                if (pendingIncludes !== undefined) {
                    list.push(parseAdoptedInclude(kind, parseElement));
                    continue;
                }
            }
            if (isListTerminator(kind)) break;
            if (isListElement(kind, /*inErrorRecovery*/ false)) {
                const startPos = scanner.getTokenFullStart();
                const startStream = scanner.getStateId();
                list.push(parseListElement(kind, parseElement));

                // A list element that consumed NOTHING would spin here forever. That is
                // always a parser bug -- isListElement() accepted a token the grammar has
                // no production for -- but a hang is the worst way to surface one: the
                // parse never returns, so `finishNode` piles nodes into `nodeFileMap`
                // until the Map hits its ~16.7M cap and throws RangeError from whatever
                // unrelated place happens to be on the stack. The project then fails to
                // build and EVERY file silently loses diagnostics, with nothing pointing
                // at the offending token.
                //
                // Seen with `async` on a build without FluffOS coroutine support: the
                // scanner still produces AsyncKeyword, no declaration production accepts
                // it, and one such line in an included header took down a whole project.
                //
                // Report it where it actually is and step over the token.
                //
                // The offset alone does not say that, though: a macro body is scanned as
                // its own stream with its own offsets. An element whose last token expanded
                // a macro leaves the scanner sitting inside that body, and the offset there
                // can equal the one the element started at -- which it does whenever the
                // *previous* element also began with that same macro. Compare the stream
                // too, or a nested object-path macro loses its first token on every other
                // use (`MOVE_D->f()` resolving to `daemons/movement`, not `/adm/daemons/movement`).
                if (scanner.getTokenFullStart() === startPos && scanner.getStateId() === startStream) {
                    parseErrorAtCurrentToken(Diagnostics.Unexpected_token);
                    nextToken();
                }

                continue;
            }

            if (abortParsingListOrMoveToNextToken(kind)) {
                break;
            }
        }

        if (isStatementList) statementListDepth--;
        parsingContext = saveParsingContext;
        currentParsingContext = saveCurrentParsingContext;
        return createNodeArray(list, start);
    }

    // Returns true if we should abort parsing.
    function abortParsingListOrMoveToNextToken(kind: ParsingContext) {
        parsingContextErrors(kind);
        if (isInSomeParsingContext()) {
            return true;
        }

        nextToken();
        return false;
    }

    // True if positioned at element or terminator of the current list or any enclosing list
    function isInSomeParsingContext(): boolean {
        // We should be in at least one parsing context, be it SourceElements while parsing
        // a SourceFile, or JSDocComment when lazily parsing JSDoc.
        Debug.assert(parsingContext, "Missing parsing context");
        for (let kind = 0; kind < ParsingContext.Count; kind++) {
            if (parsingContext & (1 << kind)) {
                if (isListElement(kind, /*inErrorRecovery*/ true) || isListTerminator(kind)) {
                    return true;
                }
            }
        }

        return false;
    }

    function parsingContextErrors(context: ParsingContext) {
        switch (context) {
            case ParsingContext.SourceElements:
                return parseErrorAtCurrentToken(Diagnostics.Declaration_or_statement_expected);
            case ParsingContext.BlockStatements:
                return parseErrorAtCurrentToken(Diagnostics.Declaration_or_statement_expected);
            case ParsingContext.SwitchClauses:
                return parseErrorAtCurrentToken(Diagnostics.case_or_default_expected);
            case ParsingContext.SwitchPreBlock:
            case ParsingContext.SwitchClauseStatements:
                return parseErrorAtCurrentToken(Diagnostics.Statement_expected);
            case ParsingContext.RestProperties: // fallthrough
            case ParsingContext.TypeMembers:
                return parseErrorAtCurrentToken(Diagnostics.Property_or_signature_expected);
            case ParsingContext.ClassMembers:
                return parseErrorAtCurrentToken(Diagnostics.Unexpected_token_A_constructor_method_accessor_or_property_was_expected);
        //     case ParsingContext.EnumMembers:
        //         return parseErrorAtCurrentToken(Diagnostics.Enum_member_expected);
            case ParsingContext.HeritageClauseElement:
                return parseErrorAtCurrentToken(Diagnostics.Expression_expected);
            case ParsingContext.VariableDeclarations:
                return isKeyword(token())
                    ? parseErrorAtCurrentToken(Diagnostics._0_is_not_allowed_as_a_variable_declaration_name, tokenToString(token())!)
                    : parseErrorAtCurrentToken(Diagnostics.Variable_declaration_expected);
            case ParsingContext.ObjectBindingElements:
                return parseErrorAtCurrentToken(Diagnostics.Property_destructuring_pattern_expected);
            case ParsingContext.ArrayBindingElements:
                return parseErrorAtCurrentToken(Diagnostics.Array_element_destructuring_pattern_expected);
            case ParsingContext.ArgumentExpressions:
                return parseErrorAtCurrentToken(Diagnostics.Argument_expression_expected);
            case ParsingContext.ObjectLiteralMembers:
                return parseErrorAtCurrentToken(Diagnostics.Property_assignment_expected);
            case ParsingContext.JsonArrayLiteralMembers:
            case ParsingContext.ArrayLiteralMembers:
                return parseErrorAtCurrentToken(Diagnostics.Expression_or_comma_expected);
            case ParsingContext.MappingLiteralMembers:
            case ParsingContext.MappingEntryMembers:
                return parseErrorAtCurrentToken(Diagnostics.Expression_or_comma_expected);
            case ParsingContext.JSDocParameters:
                return parseErrorAtCurrentToken(Diagnostics.Parameter_declaration_expected);
            case ParsingContext.Parameters:
                return isKeyword(token())
                    ? parseErrorAtCurrentToken(Diagnostics._0_is_not_allowed_as_a_parameter_name, tokenToString(token())!)
                    : parseErrorAtCurrentToken(Diagnostics.Parameter_declaration_expected);
            case ParsingContext.TypeParameters:
                return parseErrorAtCurrentToken(Diagnostics.Type_parameter_declaration_expected);
            case ParsingContext.MappingTypeValues:
            case ParsingContext.TypeArguments:
                return parseErrorAtCurrentToken(Diagnostics.Type_argument_expected);
            case ParsingContext.TupleElementTypes:
                return parseErrorAtCurrentToken(Diagnostics.Type_expected);
            case ParsingContext.HeritageClauses:
                return parseErrorAtCurrentToken(Diagnostics.Unexpected_token_expected);
            case ParsingContext.ForEachInitializers:
                return parseErrorAtCurrentToken(Diagnostics.Variable_declaration_expected);
        //     case ParsingContext.ImportOrExportSpecifiers:
        //         if (token() === SyntaxKind.FromKeyword) {
        //             return parseErrorAtCurrentToken(Diagnostics._0_expected, "}");
        //         }
        //         return parseErrorAtCurrentToken(Diagnostics.Identifier_expected);
        
            case ParsingContext.JSDocComment:
                return parseErrorAtCurrentToken(Diagnostics.Identifier_expected);
            case ParsingContext.Count:
                return Debug.fail("ParsingContext.Count used as a context"); // Not a real context, only a marker.
            case ParsingContext.PragmaArguments:
                return parseErrorAtCurrentToken(Diagnostics.Pragma_option_expected);
            case ParsingContext.InlineClosure:
                return parseErrorAtCurrentToken(Diagnostics.Expression_or_comma_expected);
            case ParsingContext.PropertySignatureNames:
                return parseErrorAtCurrentToken(Diagnostics.Property_or_signature_expected);
            default:
                Debug.fail("Unknown ParsingContext");
                console.debug("todo - parsingContextErrors");
        //         Debug.assertNever(context);
        }
    }

    // True if positioned at the start of a list element
    function isListElement(parsingContext: ParsingContext, inErrorRecovery: boolean): boolean {
        const node = currentNode(parsingContext);
        if (node) {
            return true;
        }

        switch (parsingContext) {
            case ParsingContext.SourceElements:
            case ParsingContext.BlockStatements:
            case ParsingContext.SwitchPreBlock:
            case ParsingContext.SwitchClauseStatements:
                // If we're in error recovery, then we don't want to treat ';' as an empty statement.
                // The problem is that ';' can show up in far too many contexts, and if we see one
                // and assume it's a statement, then we may bail out inappropriately from whatever
                // we're parsing.  For example, if we have a semicolon in the middle of a class, then
                // we really don't want to assume the class is over and we're on a statement in the
                // outer module.  We just want to consume and move on.
                return !(token() === SyntaxKind.SemicolonToken && inErrorRecovery) && isStartOfStatement();
            case ParsingContext.SwitchClauses:
                return token() === SyntaxKind.CaseKeyword || token() === SyntaxKind.DefaultKeyword;
            case ParsingContext.TypeMembers:
                return lookAhead(isTypeMemberStart);
            case ParsingContext.PropertySignatureNames:
                // `*` starts an array member after a comma: `int one, *two;` (two stars are one token)
                return token() === SyntaxKind.AsteriskToken || token() === SyntaxKind.AsteriskAsteriskToken || tokenIsIdentifierOrKeyword(token());
            // case ParsingContext.ClassMembers:
            //     // We allow semicolons as class elements (as specified by ES6) as long as we're
            //     // not in error recovery.  If we're in error recovery, we don't want an errant
            //     // semicolon to be treated as a class member (since they're almost always used
            //     // for statements.
            //     return lookAhead(isClassMemberStart) || (token() === SyntaxKind.SemicolonToken && !inErrorRecovery);
            // case ParsingContext.EnumMembers:
            //     // Include open bracket computed properties. This technically also lets in indexers,
            //     // which would be a candidate for improved error reporting.
            //     return token() === SyntaxKind.OpenBracketToken || isLiteralPropertyName();
            case ParsingContext.ObjectLiteralMembers:
                switch (token()) {
                    case SyntaxKind.OpenBracketToken:
                    case SyntaxKind.AsteriskToken:
                    case SyntaxKind.DotDotDotToken:
                    case SyntaxKind.DotToken: // Not an object literal member, but don't want to close the object (see `tests/cases/fourslash/completionsDotInObjectLiteral.ts`)
                        return true;
                    default:
                        return isLiteralPropertyName();
                }
            case ParsingContext.RestProperties:
                return isLiteralPropertyName();
            // case ParsingContext.ObjectBindingElements:
            //     return token() === SyntaxKind.OpenBracketToken || token() === SyntaxKind.DotDotDotToken || isLiteralPropertyName();
            // case ParsingContext.ImportAttributes:
            //     return isImportAttributeName();
            // case ParsingContext.HeritageClauseElement:
            //     // If we see `{ ... }` then only consume it as an expression if it is followed by `,` or `{`
            //     // That way we won't consume the body of a class in its heritage clause.
            //     if (token() === SyntaxKind.OpenBraceToken) {
            //         return lookAhead(isValidHeritageClauseObjectLiteral);
            //     }

            //     if (!inErrorRecovery) {
            //         return isStartOfLeftHandSideExpression() && !isHeritageClauseExtendsOrImplementsKeyword();
            //     }
            //     else {
            //         // If we're in error recovery we tighten up what we're willing to match.
            //         // That way we don't treat something like "this" as a valid heritage clause
            //         // element during recovery.
            //         return isIdentifier() && !isHeritageClauseExtendsOrImplementsKeyword();
            //     }
            case ParsingContext.VariableDeclarations:
                // (two stars are one token: `string a, **b;`)
                return isBindingIdentifier() || token() === SyntaxKind.AsteriskToken || token() === SyntaxKind.AsteriskAsteriskToken;
            case ParsingContext.ForEachInitializers:
                return isBindingIdentifier() || isTypeMemberStart();
            case ParsingContext.PragmaArguments:
                return isBindingIdentifier();
            case ParsingContext.ArrayBindingElements:
                return token() === SyntaxKind.CommaToken || token() === SyntaxKind.DotDotDotToken || isBindingIdentifier();
            case ParsingContext.TypeParameters:
                return token() === SyntaxKind.InKeyword /*|| token() === SyntaxKind.ConstKeyword*/ || isIdentifier();
            case ParsingContext.MappingLiteralMembers:
            case ParsingContext.JsonArrayLiteralMembers:
            case ParsingContext.ArrayLiteralMembers:
                switch (token()) {
                    case SyntaxKind.CommaToken:
                    case SyntaxKind.DotToken: // Not an array literal member, but don't want to close the array (see `tests/cases/fourslash/completionsDotInArrayLiteralInObjectLiteral.ts`)
                        return true;
                }
                // falls through                        
            case ParsingContext.ArgumentExpressions:
            case ParsingContext.InlineClosure:
                return token() === SyntaxKind.DotDotDotToken || isStartOfExpression();
            case ParsingContext.MappingEntryMembers:
                return token() === SyntaxKind.SemicolonToken || isStartOfExpression();
            case ParsingContext.Parameters:
                return isStartOfParameter(/*isJSDocParameter*/ false);
            case ParsingContext.JSDocParameters:
                return isStartOfParameter(/*isJSDocParameter*/ true);
            case ParsingContext.TypeArguments:
            case ParsingContext.TupleElementTypes:
                return token() === SyntaxKind.CommaToken || isStartOfType();
            case ParsingContext.MappingTypeValues:
                // A value is a TYPE (TypeArguments' test) but the list ends at the next entry's
                // comma or the closing bracket (MappingEntryMembers' terminator). Neither
                // existing context pairs those, which is why this one exists.
                return token() === SyntaxKind.SemicolonToken || isStartOfType();
            // case ParsingContext.HeritageClauses:
            //     return isHeritageClause();
            // case ParsingContext.ImportOrExportSpecifiers:
            //     // bail out if the next token is [FromKeyword StringLiteral].
            //     // That means we're in something like `import { from "mod"`. Stop here can give better error message.
            //     if (token() === SyntaxKind.FromKeyword && lookAhead(nextTokenIsStringLiteral)) {
            //         return false;
            //     }
            //     return tokenIsIdentifierOrKeyword(token());
            // case ParsingContext.JsxAttributes:
            //     return tokenIsIdentifierOrKeyword(token()) || token() === SyntaxKind.OpenBraceToken;
            // case ParsingContext.JsxChildren:
            //     return true;
            // case ParsingContext.JSDocComment:
            //     return true;
            case ParsingContext.Count:
                return Debug.fail("ParsingContext.Count used as a context"); // Not a real context, only a marker.
            // default:
            //     Debug.assertNever(parsingContext, "Non-exhaustive case in 'isListElement'.");
        }
    }

    function isStartOfParameter(isJSDocParameter: boolean): boolean {
        return token() === SyntaxKind.DotDotDotToken ||
            isBindingIdentifier() ||
            isModifierKind(token()) ||
            token() === SyntaxKind.AtToken ||
            token() === SyntaxKind.AmpersandToken ||
            token() === SyntaxKind.StructKeyword ||
            isStartOfType(/*inStartOfParameter*/ !isJSDocParameter);
    }

    function isStartOfStatement(): boolean {
        switch (token()) {
            case SyntaxKind.OpenParenAsteriskToken:            
            case SyntaxKind.SemicolonToken:
            case SyntaxKind.OpenBraceToken:
            case SyntaxKind.InheritKeyword:
            case SyntaxKind.StructKeyword:
            case SyntaxKind.ClosureKeyword:
            // case SyntaxKind.VarKeyword:
            // case SyntaxKind.LetKeyword:
            // case SyntaxKind.UsingKeyword:            
            case SyntaxKind.ClassKeyword:            
            case SyntaxKind.IfKeyword:
            case SyntaxKind.DoKeyword:
            case SyntaxKind.WhileKeyword:
            case SyntaxKind.ForKeyword:
            case SyntaxKind.ForEachKeyword:
            case SyntaxKind.ContinueKeyword:
            case SyntaxKind.BreakKeyword:
            case SyntaxKind.ReturnKeyword:
            case SyntaxKind.SwitchKeyword:
            // case SyntaxKind.ThrowKeyword:
            // case SyntaxKind.TryKeyword:
            // case SyntaxKind.DebuggerKeyword:
            // 'catch' and 'finally' do not actually indicate that the code is part of a statement,
            // however, we say they are here so that we may gracefully parse them and error later.
            // falls through
            // case SyntaxKind.CatchKeyword:
            // case SyntaxKind.FinallyKeyword:
                return true;

            // case SyntaxKind.ImportKeyword:
            //     return isStartOfDeclaration() || lookAhead(nextTokenIsOpenParenOrLessThanOrDot);

            // case SyntaxKind.ConstKeyword:
            // case SyntaxKind.ExportKeyword:
            //     return isStartOfDeclaration();

            case SyntaxKind.AsyncKeyword:
            // case SyntaxKind.DeclareKeyword:
            // case SyntaxKind.InterfaceKeyword:
            // case SyntaxKind.ModuleKeyword:
            // case SyntaxKind.NamespaceKeyword:
            // case SyntaxKind.TypeKeyword:
            // case SyntaxKind.GlobalKeyword:
                // When these don't start a declaration, they're an identifier in an expression statement
                return true;

            // case SyntaxKind.AccessorKeyword:
            case SyntaxKind.PublicKeyword:
            case SyntaxKind.VisibleKeyword:
            case SyntaxKind.PrivateKeyword:
            case SyntaxKind.ProtectedKeyword:
            case SyntaxKind.StaticKeyword:
            case SyntaxKind.NoMaskKeyword:
            case SyntaxKind.NoSaveKeyword:
            case SyntaxKind.NoShadowKeyword:   
            case SyntaxKind.DeprecatedKeyword:
            case SyntaxKind.VarArgsKeyword:
            case SyntaxKind.FunctionKeyword:
            case SyntaxKind.IntKeyword:
            case SyntaxKind.FloatKeyword:
            case SyntaxKind.StringKeyword:
            case SyntaxKind.MixedKeyword:
            case SyntaxKind.VoidKeyword:
            case SyntaxKind.ObjectKeyword:
            case SyntaxKind.MappingKeyword:                
            case SyntaxKind.BytesKeyword:  
            case SyntaxKind.StatusKeyword:
            case SyntaxKind.LwObjectKeyword:   
            case SyntaxKind.CoroutineKeyword:
            case SyntaxKind.LpcTypeKeyword:
            case SyntaxKind.SymbolKeyword:
            case SyntaxKind.BufferKeyword:            
            case SyntaxKind.PromiseKeyword:
            // case SyntaxKind.ClosureKeyword:
                // When these don't start a declaration, they may be the start of a class member if an identifier
                // immediately follows. Otherwise they're an identifier in an expression statement.
                return isStartOfDeclaration() || !lookAhead(nextTokenIsIdentifierOrKeywordOnSameLine);
            case SyntaxKind.DefaultKeyword:
                // LDMud's `default private functions;` (see isDeclaration)
                return isStartOfDeclaration();
            case SyntaxKind.AtToken:
                return inContext(NodeFlags.JSDoc);
            default:
                return isDirective() || isStartOfExpression();
        }
    }

    function isDirective(): boolean {
        switch (token()) {
            case SyntaxKind.IncludeDirective:
            case SyntaxKind.DefineDirective:
            case SyntaxKind.UndefDirective:
            case SyntaxKind.IfDirective:
            case SyntaxKind.ElseDirective:
            case SyntaxKind.ElseIfDirective:
            case SyntaxKind.EndIfDirective:
            case SyntaxKind.PragmaDirective:
                return true;
        }
    }

    function isDeclaration(): boolean {
        while (true) {
            switch (token()) {                
                case SyntaxKind.FunctionKeyword:
                case SyntaxKind.ClassKeyword:
                case SyntaxKind.StructKeyword:
                case SyntaxKind.ClosureKeyword:                
                    return true;
                // case SyntaxKind.UsingKeyword:
                //     return isUsingDeclaration();
                // case SyntaxKind.AwaitKeyword:
                //     return isAwaitUsingDeclaration();                                
                case SyntaxKind.DefaultKeyword:
                    // LDMud's default visibility, `default private functions;`; `default:` is a switch label
                    return languageVariant === LanguageVariant.LDMud && lookAhead(() => nextToken() !== SyntaxKind.ColonToken);
                case SyntaxKind.AsyncKeyword:                
                case SyntaxKind.PrivateKeyword:
                case SyntaxKind.ProtectedKeyword:
                case SyntaxKind.PublicKeyword:
                case SyntaxKind.VisibleKeyword:
                case SyntaxKind.StaticKeyword:
                case SyntaxKind.NoMaskKeyword:
                case SyntaxKind.DeprecatedKeyword:
                case SyntaxKind.NoSaveKeyword:
                case SyntaxKind.VarArgsKeyword:
                case SyntaxKind.NoShadowKeyword:
                case SyntaxKind.VirtualKeyword: // LDMud `virtual inherit "x";`
                case SyntaxKind.BytesKeyword:                
                case SyntaxKind.LwObjectKeyword:
                case SyntaxKind.CoroutineKeyword:
                case SyntaxKind.LpcTypeKeyword:
                // case SyntaxKind.ClosureKeyword:                                
                case SyntaxKind.IntKeyword:
                case SyntaxKind.FloatKeyword:
                case SyntaxKind.StringKeyword:
                case SyntaxKind.MixedKeyword:
                case SyntaxKind.VoidKeyword:                
                case SyntaxKind.MappingKeyword:     
                case SyntaxKind.LessThanToken: // start of array union type  
                case SyntaxKind.AsteriskToken:                                             
                    return true;        
                    // const previousToken = token();
                    // nextToken();
                    // // ASI takes effect for this modifier.
                    // if (scanner.hasPrecedingLineBreak()) {
                    //     return false;
                    // }
                    // // if (previousToken === SyntaxKind.DeclareKeyword && token() === SyntaxKind.TypeKeyword) {
                    // //     // If we see 'declare type', then commit to parsing a type alias. parseTypeAliasDeclaration will
                    // //     // report Line_break_not_permitted_here if needed.
                    // //     return true;
                    // // }
                    // continue;                        
                case SyntaxKind.ObjectKeyword:
                    return lookAhead(()=>nextToken() !== SyntaxKind.ColonColonToken);
                case SyntaxKind.StatusKeyword:
                case SyntaxKind.SymbolKeyword:
                case SyntaxKind.BufferKeyword:
                case SyntaxKind.PromiseKeyword:
                    // The scanner only yields these tokens in the driver where they are
                    // types, so reaching here means we're in that driver.
                    return true;
                case SyntaxKind.Identifier:
                    // probably a function without modifier or type
                    // but that can only happen if we're parsing in the source context
                    return (parsingContext === 1 << ParsingContext.SourceElements) && lookAhead(()=>nextToken() === SyntaxKind.OpenParenToken);
                default:
                    return false;
            }
        }
    }

    function isStartOfDeclaration(): boolean {
        // TODO: this lookahead is very expensive... find a better solution
        return isDeclaration();
    }

    // True if positioned at a list terminator
    function isListTerminator(kind: ParsingContext): boolean {
        
        if (token() === SyntaxKind.EndOfFileToken) {                       
            // Being at the end of the file ends all lists.
            return true;            
        }

        switch (kind) {
            case ParsingContext.BlockStatements:
            case ParsingContext.SwitchClauses:
            case ParsingContext.TypeMembers:
            case ParsingContext.ClassMembers:
            case ParsingContext.EnumMembers:            
            case ParsingContext.ObjectBindingElements:
            case ParsingContext.ImportOrExportSpecifiers:
            case ParsingContext.ImportAttributes:
                return token() === SyntaxKind.CloseBraceToken || token() === SyntaxKind.ColonCloseParenToken || token() === SyntaxKind.NewLineTrivia || token() === SyntaxKind.ColonToken;
            case ParsingContext.InlineClosure:
                // `(: expr; expr :)`: ';' separates expressions too
                return token() === SyntaxKind.ColonToken || token() === SyntaxKind.SemicolonToken;
            case ParsingContext.ObjectLiteralMembers:
                return token() === SyntaxKind.CloseBraceToken;
            case ParsingContext.PragmaArguments:
                return token() === SyntaxKind.NewLineTrivia;
            case ParsingContext.SwitchPreBlock:                
            case ParsingContext.SwitchClauseStatements:
                return token() === SyntaxKind.CloseBraceToken || token() === SyntaxKind.CaseKeyword || token() === SyntaxKind.DefaultKeyword;
            // case ParsingContext.HeritageClauseElement:
            //     return token() === SyntaxKind.OpenBraceToken || token() === SyntaxKind.ExtendsKeyword || token() === SyntaxKind.ImplementsKeyword;
            case ParsingContext.ForEachInitializers:
            case ParsingContext.VariableDeclarations:                
                return isVariableDeclaratorListTerminator();
            // case ParsingContext.TypeParameters:
            //     // Tokens other than '>' are here for better error recovery
            //     return token() === SyntaxKind.GreaterThanToken || token() === SyntaxKind.OpenParenToken || token() === SyntaxKind.OpenBraceToken || token() === SyntaxKind.ExtendsKeyword || token() === SyntaxKind.ImplementsKeyword;            
            case ParsingContext.ArgumentExpressions:
                // Tokens other than ')' are here for better error recovery
                return token() === SyntaxKind.CloseParenToken || token() === SyntaxKind.SemicolonToken;                
            case ParsingContext.JsonArrayLiteralMembers:
                return token() === SyntaxKind.CloseBracketToken;
            case ParsingContext.ArrayLiteralMembers:
                return token() === SyntaxKind.CloseBraceToken;
            case ParsingContext.TupleElementTypes:
            case ParsingContext.ArrayBindingElements:
                return token() === SyntaxKind.CloseBracketToken;
            case ParsingContext.MappingLiteralMembers:
                return token() === SyntaxKind.CloseBracketToken;
            case ParsingContext.MappingEntryMembers:
                return token() === SyntaxKind.CloseBracketToken || token() === SyntaxKind.CommaToken;
            case ParsingContext.JSDocParameters:
            case ParsingContext.Parameters:
            case ParsingContext.RestProperties:
                // Tokens other than ')' and ']' (the latter for index signatures) are here for better error recovery
                return token() === SyntaxKind.CloseParenToken || token() === SyntaxKind.CloseBracketToken /*|| token === SyntaxKind.OpenBraceToken*/;
            case ParsingContext.MappingTypeValues:
                return token() === SyntaxKind.CloseBracketToken || token() === SyntaxKind.CommaToken;
            case ParsingContext.TypeArguments:
                // All other tokens should cause the type-argument to terminate except comma token
                return token() !== SyntaxKind.CommaToken;
            case ParsingContext.HeritageClauses:
                return token() === SyntaxKind.OpenBraceToken || token() === SyntaxKind.CloseBraceToken;            
            case ParsingContext.PropertySignatureNames:
                return token() === SyntaxKind.SemicolonToken;
            default:
                return false;
        }
    }

    function isVariableDeclaratorListTerminator(): boolean {
        // If we can consume a semicolon (either explicitly, or with ASI), then consider us done
        // with parsing the list of variable declarators.
        if (canParseSemicolon()) {
            return true;
        }

        // An LDMud inline closure's context declarations end at the body's '{'.
        if (inInlineClosureContext && token() === SyntaxKind.OpenBraceToken) {
            return true;
        }

        // in the case where we're parsing the variable declarator of a 'for-in' statement, we
        // are done if we see an 'in' keyword in front of us. Same with for-of
        if (isInOrOfKeyword(token())) {
            return true;
        }

        // ERROR RECOVERY TWEAK:
        // For better error recovery, if we see an '=>' then we just stop immediately.  We've got an
        // arrow function here and it's going to be very unlikely that we'll resynchronize and get
        // another variable declaration.
        if (token() === SyntaxKind.EqualsGreaterThanToken) {
            return true;
        }

        // Keep trying to parse out variable declarators.
        return false;
    }


    function parseListElement<T extends Node | undefined>(parsingContext: ParsingContext, parseElement: () => T): T {
        const node = currentNode(parsingContext);
        if (node) {
            return consumeNode(node) as T;
        }

        return parseElement();
    }

    function isReusableParsingContext(parsingContext: ParsingContext): boolean {
        switch (parsingContext) {
            case ParsingContext.ClassMembers:
            case ParsingContext.SwitchClauses:
            case ParsingContext.SourceElements:
            case ParsingContext.BlockStatements:
            case ParsingContext.SwitchClauseStatements:
            case ParsingContext.EnumMembers:
            case ParsingContext.TypeMembers:
            case ParsingContext.VariableDeclarations:
            case ParsingContext.JSDocParameters:
            case ParsingContext.Parameters:
                return true;
        }
        return false;
    }

    function currentNode(parsingContext: ParsingContext, pos?: number): Node | undefined {
        // If we don't have a cursor or the parsing context isn't reusable, there's nothing to reuse.
        //
        // If there is an outstanding parse error that we've encountered, but not attached to
        // some node, then we cannot get a node from the old source tree.  This is because we
        // want to mark the next node we encounter as being unusable.
        //
        // Note: This may be too conservative.  Perhaps we could reuse the node and set the bit
        // on it (or its leftmost child) as having the error.  For now though, being conservative
        // is nice and likely won't ever affect perf.
        if (!syntaxCursor || !isReusableParsingContext(parsingContext) || parseErrorBeforeNextFinishedNode) {
            return undefined;
        }

        const node = syntaxCursor.currentNode(pos ?? scanner.getTokenFullStart());

        // Can't reuse a missing node.
        // Can't reuse a node that intersected the change range.
        // Can't reuse a node that contains a parse error.  This is necessary so that we
        // produce the same set of errors again.
        if (nodeIsMissing(node) || intersectsIncrementalChange(node) || containsParseError(node)) {
            return undefined;
        }

        // We can only reuse a node if it was parsed under the same strict mode that we're
        // currently in.  i.e. if we originally parsed a node in non-strict mode, but then
        // the user added 'using strict' at the top of the file, then we can't use that node
        // again as the presence of strict mode may cause us to parse the tokens in the file
        // differently.
        //
        // Note: we *can* reuse tokens when the strict mode changes.  That's because tokens
        // are unaffected by strict mode.  It's just the parser will decide what to do with it
        // differently depending on what mode it is in.
        //
        // This also applies to all our other context flags as well.
        const nodeContextFlags = node.flags & NodeFlags.ContextFlags;
        if (nodeContextFlags !== contextFlags) {
            return undefined;
        }

        // Ok, we have a node that looks like it could be reused.  Now verify that it is valid
        // in the current list parsing context that we're currently at.
        if (!canReuseNode(node, parsingContext)) {
            return undefined;
        }

        if (canHaveJSDoc(node) && node.jsDoc?.jsDocCache) {
            // jsDocCache may include tags from parent nodes, which might have been modified.
            node.jsDoc.jsDocCache = undefined;
        }

        return node;
    }

    function canReuseNode(node: Node, parsingContext: ParsingContext): boolean {
        switch (parsingContext) {
            // case ParsingContext.ClassMembers:
            //     return isReusableClassMember(node);

            // case ParsingContext.SwitchClauses:
            //     return isReusableSwitchClause(node);

            // case ParsingContext.SourceElements:
            // case ParsingContext.BlockStatements:
            // case ParsingContext.SwitchClauseStatements:
            //     return isReusableStatement(node);

            // case ParsingContext.EnumMembers:
            //     return isReusableEnumMember(node);

            // case ParsingContext.TypeMembers:
            //     return isReusableTypeMember(node);

            // case ParsingContext.VariableDeclarations:
            //     return isReusableVariableDeclaration(node);

            // case ParsingContext.JSDocParameters:
            // case ParsingContext.Parameters:
            //     return isReusableParameter(node);

                // Any other lists we do not care about reusing nodes in.  But feel free to add if
                // you can do so safely.  Danger areas involve nodes that may involve speculative
                // parsing.  If speculative parsing is involved with the node, then the range the
                // parser reached while looking ahead might be in the edited range (see the example
                // in canReuseVariableDeclaratorNode for a good case of this).

                // case ParsingContext.HeritageClauses:
                // This would probably be safe to reuse.  There is no speculative parsing with
                // heritage clauses.

                // case ParsingContext.TypeParameters:
                // This would probably be safe to reuse.  There is no speculative parsing with
                // type parameters.  Note that that's because type *parameters* only occur in
                // unambiguous *type* contexts.  While type *arguments* occur in very ambiguous
                // *expression* contexts.

                // case ParsingContext.TupleElementTypes:
                // This would probably be safe to reuse.  There is no speculative parsing with
                // tuple types.

                // Technically, type argument list types are probably safe to reuse.  While
                // speculative parsing is involved with them (since type argument lists are only
                // produced from speculative parsing a < as a type argument list), we only have
                // the types because speculative parsing succeeded.  Thus, the lookahead never
                // went past the end of the list and rewound.
                // case ParsingContext.TypeArguments:

                // Note: these are almost certainly not safe to ever reuse.  Expressions commonly
                // need a large amount of lookahead, and we should not reuse them as they may
                // have actually intersected the edit.
                // case ParsingContext.ArgumentExpressions:

                // This is not safe to reuse for the same reason as the 'AssignmentExpression'
                // cases.  i.e. a property assignment may end with an expression, and thus might
                // have lookahead far beyond it's old node.
                // case ParsingContext.ObjectLiteralMembers:

                // This is probably not safe to reuse.  There can be speculative parsing with
                // type names in a heritage clause.  There can be generic names in the type
                // name list, and there can be left hand side expressions (which can have type
                // arguments.)
                // case ParsingContext.HeritageClauseElement:

                // Perhaps safe to reuse, but it's unlikely we'd see more than a dozen attributes
                // on any given element. Same for children.
                // case ParsingContext.JsxAttributes:
                // case ParsingContext.JsxChildren:
        }

        return false;
    }

    function consumeNode(node: Node) {
        // Move the scanner so it is after the node we just consumed.
        scanner.resetTokenState(node.end);
        nextToken();
        return node;
    }
    
    function createNodeArray<T extends Node>(elements: T[], pos: number, end: number, hasTrailingComma?: boolean): NodeArray<T> 
    function createNodeArray<T extends Node>(elements: T[], pos: PositionState, end?: number, hasTrailingComma?: boolean): NodeArray<T> 
    function createNodeArray<T extends Node>(elements: T[], pos: PositionState | number, end?: number, hasTrailingComma?: boolean): NodeArray<T> {
        const array = factoryCreateNodeArray(elements, hasTrailingComma);
        let arrayPos: number;
        if (typeof pos == "number") {
            arrayPos = pos;
            end ??= scanner.getTokenFullStart();
        } else {
            if (pos.macro?.pos) {
                // arrayPos = pos.macro.pos.pos;
                
                const rootMacro = pos.macro ? getRootMacro(pos.macro) : undefined;            
                const currentState = getPositionState();
                const endToUse = Math.max((currentState.fileName === fileName && !currentState.macro) ? currentState.pos : rootMacro.end, end || 0);

                arrayPos = rootMacro.pos.pos;
                end = endToUse;
            } else {
                arrayPos = pos.pos;
                end ??= scanner.getState(pos.stateId)?.end;                            
            }
        }
        setTextRangePosEnd(array, arrayPos, end);
        return array;
    }

    function parseStatement(): Statement {
        const saveStatementStart = statementStart;
        const saveStatementFileName = statementFileName;
        statementStart = scanner.getTokenStart();
        statementFileName = scanner.getFileName();
        const statement = parseStatementWorker();
        statementStart = saveStatementStart;
        statementFileName = saveStatementFileName;
        return statement;
    }

    function parseStatementWorker(): Statement {
        switch (token()) {            
            case SyntaxKind.InheritKeyword:                
                return parseInheritStatement();
            case SyntaxKind.SemicolonToken:
                return parseEmptyStatement();
            case SyntaxKind.OpenBraceToken:
                return parseBlock(/*ignoreMissingOpenBrace*/ false);                        
            case SyntaxKind.IfKeyword:
                return parseIfStatement();
            case SyntaxKind.DoKeyword:
                return parseDoStatement();
            case SyntaxKind.WhileKeyword:
                return parseWhileStatement();
            case SyntaxKind.ForKeyword:
                return parseForStatement();
            case SyntaxKind.ForEachKeyword:
                return parseForEachStatement();
            case SyntaxKind.ContinueKeyword:
                return parseBreakOrContinueStatement(SyntaxKind.ContinueStatement);
            case SyntaxKind.BreakKeyword:
                return parseBreakOrContinueStatement(SyntaxKind.BreakStatement);
            case SyntaxKind.ReturnKeyword:
                return parseReturnStatement();            
            case SyntaxKind.SwitchKeyword:
                return parseSwitchStatement();            
            case SyntaxKind.CatchKeyword:
                return parseCatchStatement();                   
            case SyntaxKind.ClassKeyword:
            case SyntaxKind.DefaultKeyword:
                // LDMud's `default private functions;` (see isDeclaration)
                if (isStartOfDeclaration()) {
                    return parseDeclaration();
                }
                break;
            case SyntaxKind.StructKeyword:
                if (isStartOfDeclaration()) {
                    return parseDeclaration();
                }
            // `async` is a function modifier (FluffOS only), so it starts a declaration the
            // same way `private`/`static` do -- without this case the modifier list is never
            // entered and the statement parser cannot make progress past the keyword.
            case SyntaxKind.AsyncKeyword:
            case SyntaxKind.PrivateKeyword:
            case SyntaxKind.ProtectedKeyword:
            case SyntaxKind.PublicKeyword:            
            case SyntaxKind.VisibleKeyword:
            case SyntaxKind.StaticKeyword:    
            case SyntaxKind.NoMaskKeyword:
            case SyntaxKind.DeprecatedKeyword:
            case SyntaxKind.NoSaveKeyword:
            case SyntaxKind.NoShadowKeyword:                         
            case SyntaxKind.VarArgsKeyword:
            case SyntaxKind.VirtualKeyword: // LDMud `virtual inherit "x";`
            // primitive types               
            case SyntaxKind.FunctionKeyword: 
            case SyntaxKind.BytesKeyword:
            case SyntaxKind.StatusKeyword:
            case SyntaxKind.LwObjectKeyword:
            case SyntaxKind.CoroutineKeyword:
            case SyntaxKind.LpcTypeKeyword:
            case SyntaxKind.ClosureKeyword:
            case SyntaxKind.SymbolKeyword:
            case SyntaxKind.BufferKeyword:
            case SyntaxKind.PromiseKeyword:
            case SyntaxKind.VoidKeyword:
            case SyntaxKind.IntKeyword:
            case SyntaxKind.FloatKeyword:
            case SyntaxKind.StringKeyword:
            case SyntaxKind.MixedKeyword:
            case SyntaxKind.MappingKeyword:
            case SyntaxKind.ObjectKeyword:            
            case SyntaxKind.Identifier:
            case SyntaxKind.LessThanToken: // start of union type                
            case SyntaxKind.AsteriskToken: // See https://github.com/jlchmura/lpc-language-server/issues/203
                if (isStartOfDeclaration()) {
                    return parseDeclaration();
                }            
        }

        if (isDirective()) {
            return parseDirective();
        }

        // modifiers with no declaration after them are dropped
        carriedModifiers = undefined;
        return parseExpressionOrLabeledStatement();
    }

    function hasPrecedingJSDocComment() {
        return scanner.hasPrecedingJSDocComment();
    }

    function parseEmptyStatement(): Statement {
        const pos = getPositionState();
        const hasJSDoc = hasPrecedingJSDocComment();
        parseExpected(SyntaxKind.SemicolonToken);
        return withJSDoc(finishNode(factory.createEmptyStatement(), pos), hasJSDoc);
    }

    function parseValidDirectiveEnd() {
        if (token() == SyntaxKind.NewLineTrivia || token() == SyntaxKind.EndOfFileToken) {
            return true;
        } else {
            parseErrorAtCurrentToken(Diagnostics.Expected_newline_after_directive);
            // the rest of the line belongs to the directive, and is no statement of its own
            while (token() !== SyntaxKind.NewLineTrivia && token() !== SyntaxKind.EndOfFileToken) {
                nextToken();
            }
            return true;
        }            
    }

    /**
     * Both drivers preprocess as C does: a `#define` or `#undef` may start any line, also one in
     * the middle of an expression or a list, as in
     *     ({ 1,
     *     #define X 2
     *        X })
     * (t-0000432/master.c). A statement-level directive is a statement (see parseStatement); one
     * here only changes the macro table, and is not kept in the tree.
     */
    function parseDirectivesInExpression(): void {
        while (token() === SyntaxKind.DefineDirective || token() === SyntaxKind.UndefDirective) {
            parseDirective();
        }
    }

    function parseDirective(): PreprocessorDirective {
        scanner.setReportLineBreak(true);
        // the line ends where the text of its file does
        preprocessorDepth++;

        let directive: PreprocessorDirective | undefined;
        switch (token()) {
            case SyntaxKind.IncludeDirective:
                directive = parseIncludeDirective();
                break;
            case SyntaxKind.DefineDirective:
                directive = disallowMacroProcessing(parseDefineDirective);
                break;
            case SyntaxKind.UndefDirective:
                directive = disallowMacroProcessing(parseUndefDirective);
                break;
            case SyntaxKind.PragmaDirective:
                directive = parsePragmaDirective();
                break;
            case SyntaxKind.EndIfDirective:                
                directive = createMissingNode(SyntaxKind.EndIfDirective, /*reportAtCurrentPosition*/ true, Diagnostics.Unexpected_endIf_directive);
                // falls through
            default:                
                nextToken();
                const directiveContent = [];
                while (token() !== SyntaxKind.NewLineTrivia && token() !== SyntaxKind.EndOfFileToken) {
                    directiveContent.push(token());
                    nextToken();            
                }
        }
        
        const advance = parseValidDirectiveEnd();
        scanner.setReportLineBreak(false);
        preprocessorDepth--;

        if (!directive) {
            directive = createMissingNode(SyntaxKind.IncludeDirective, /*reportAtCurrentPosition*/ true, Diagnostics.Unexpected_keyword_or_identifier);
        }
        
        if (advance) {
            nextToken(); // advance past newline
        }

        return directive;
    }

    function parsePragmaDirective(): PragmaDirective {
        const pos = getPositionState();

        parseExpected(SyntaxKind.PragmaDirective);
        let pragmaArgs = parseDelimitedList(ParsingContext.PragmaArguments, (_ix) => parseIdentifier());

        if (pragmaArgs.length === 0) {
            pragmaArgs = createMissingList<Identifier>();
            parseErrorAtCurrentToken(Diagnostics.Pragma_directive_requires_at_least_one_argument);
        }

        // TODO: validate pragma arguments here, similar to modifiers
        if (languageVariant === LanguageVariant.LDMud) {
            forEach(pragmaArgs, arg => applyPedanticPragma(arg.text));
        }

        return finishNode(factory.createPragmaDirective(pragmaArgs), pos);
    }

    function applyPedanticPragma(name: string): void {
        if (name === "pedantic") pedantic = true;
        else if (name === "sloppy") pedantic = false;
    }

    function parseIncludeDirective(): IncludeDirective {
        const pos = getPositionState();
        const hasJSDoc = hasPrecedingJSDocComment();
        
        const directiveContent: StringLiteral[] = [];

        parseExpected(SyntaxKind.IncludeDirective);

        let localFirst = false;
        if (token() === SyntaxKind.LessThanToken) {
            currentToken = scanner.reScanLessThanTokenAsStringLiteral();
            directiveContent.push(parseLiteralNode() as StringLiteral);            
        } else {
            while (token() === SyntaxKind.StringLiteral) {
                directiveContent.push(parseLiteralNode() as StringLiteral);
            }            
            localFirst = true;
        }

        if (directiveContent.length === 0) {
            directiveContent.push(createMissingNode(SyntaxKind.StringLiteral, /*reportAtCurrentPosition*/ true, Diagnostics.Expression_expected));
        }
                  
        return withJSDoc(finishNode(factory.createIncludeDirective(directiveContent, localFirst), pos), hasJSDoc);
    }
    
    function parseDefineDirective(): PreprocessorDirective {
        // The whole directive line is scanned with inDefineDirective set (its first body token is scanned while the
        // name or parameter list is consumed); the token after the line is scanned by the caller.
        const saved = inDefineDirective;
        inDefineDirective = true;
        try {
            return parseDefineDirectiveWorker();
        } finally {
            inDefineDirective = saved;
        }
    }

    function parseDefineDirectiveWorker(): PreprocessorDirective {
        const pos = getPositionState();
        const hasJSDoc = hasPrecedingJSDocComment();

        parseExpected(SyntaxKind.DefineDirective);
        
        const posIdentifier = getPositionState();
        const identifierStart = scanner.getTokenStart();        
        const identifierText = internIdentifier(scanner.getTokenValue());
        const macroTextFilename = scanner.getFileName().length > 0 ? scanner.getFileName() : fileName;

        let identifier: Identifier;
        let args: NodeArray<ParameterDeclaration> | undefined;
        // A macro's name and parameters belong to the preprocessor, which takes `in` as a word
        // like any other: they are not the driver's uses of `in` as a name.
        const saveInKeywordIdentifierCount = inKeywordIdentifiers?.length ?? 0;
        let contentStart = -1;
        let endPos = -1;

        // The body of a macro is kept as text and scanned where the macro is used, so the
        // line is only searched for its end. Most defines are a plain name and its text,
        // and for those not even the first token of the body is made. Text the fast scan
        // does not know (see scanRestOfDefineLine) is read as tokens instead.
        const nameEnd = scanner.getTokenEnd();
        if (token() === SyntaxKind.Identifier && !currentMacro && identifierStart + identifierText.length === nameEnd &&
            scanner.getText().charCodeAt(nameEnd) !== CharacterCodes.openParen) {
            identifierCount++;
            identifier = finishNode(factoryCreateIdentifier(identifierText), posIdentifier, nameEnd);
            const fastEnd = scanner.scanRestOfDefineLine();
            if (fastEnd >= 0) {
                // an empty body (`#define FOO`) expands to nothing
                contentStart = scanner.getDefineBodyStart();
                endPos = Math.max(contentStart, fastEnd);
                currentToken = scanner.getToken();
            }
            else {
                nextToken();
            }
        }
        else {
            identifier = token() === SyntaxKind.EndOfFileToken ? createMissingNode(SyntaxKind.Identifier, true, Diagnostics.Identifier_expected) as Identifier :
                token() === SyntaxKind.Identifier ? parseIdentifier() : 
                // To the preprocessor a keyword is a name like any other: `#define bytes string`.
                isKeyword(token()) ? createIdentifier(true, Diagnostics.Identifier_expected) : 
                createMissingNode(SyntaxKind.Identifier, true, Diagnostics.Identifier_expected) as Identifier

            if ((identifier as Node).kind === SyntaxKind.NewLineTrivia) {
                parseErrorAtPosition(posIdentifier.pos, posIdentifier.pos, pos.fileName, Diagnostics.Identifier_expected);
                identifier = createMissingNode(SyntaxKind.Identifier, false);
            }

            const identifierEnd = identifierStart + identifierText.length;
            if (identifierEnd === scanner.getTokenStart() && token() === SyntaxKind.OpenParenToken) {
                args = parseMacroParameters();
            }
        }

        if (inKeywordIdentifiers) inKeywordIdentifiers.length = saveInKeywordIdentifierCount;

        if (contentStart < 0) {
            contentStart = scanner.getTokenStart();
            // an empty body (`#define debug(x)`) expands to nothing
            endPos = contentStart;
            if (token() !== SyntaxKind.NewLineTrivia && token() !== SyntaxKind.EndOfFileToken) {
                const fastEnd = currentMacro ? -1 : scanner.scanRestOfDefineLine();
                if (fastEnd >= 0) {
                    endPos = fastEnd;
                    currentToken = scanner.getToken();
                }
                else {
                    while (token() !== SyntaxKind.NewLineTrivia && token() !== SyntaxKind.EndOfFileToken) {
                        endPos = scanner.getTokenEnd();
                        nextToken();                      
                    }
                }
            }
        }
        // the range is kept in a token object, so that every text range the parser hands out is a node
        const range: TextRange = new TokenConstructor(SyntaxKind.Unknown, contentStart, endPos);

        // Add to macro table here
        const macroNode = withJSDoc(finishNode(factory.createDefineDirective(identifier, args, range), pos), hasJSDoc);

        if (isIdentifierNode(identifier) && identifierText?.length > 0) {
            if (macroEnv.isDefined(identifierText)) {
                parseErrorAt(identifierStart, identifierStart + identifierText.length, pos.fileName, Diagnostics.Macro_already_defined_0, identifierText);
            } else {
                macroEnv.define(identifierText, createMacro(macroNode, macroTextFilename));
            }
        }

        return macroNode;        
    }    

    /**
     * The parameter list of a function-like `#define`, the scanner being on its `(`. Both drivers
     * read each parameter as a plain word (GETALPHA in LDMud's lex.c and FluffOS's lex.cc), so a
     * keyword is a parameter name like any other: `#define F(int, wis) ((int) + (wis))`. There are
     * no types, modifiers, `&`, `...` or defaults here, unlike a function's parameters.
     */
    function parseMacroParameters(): NodeArray<ParameterDeclaration> {
        parseExpected(SyntaxKind.OpenParenToken);
        const listPos = getPositionState();
        const parameters: ParameterDeclaration[] = [];
        const isAtLineEnd = () => token() === SyntaxKind.NewLineTrivia || token() === SyntaxKind.EndOfFileToken;
        if (token() !== SyntaxKind.CloseParenToken) {
            while (!isAtLineEnd()) {
                const pos = getPositionState();
                const name = token() === SyntaxKind.Identifier || isKeyword(token()) ? createIdentifier(/*isTokenIdentifier*/ true) :
                    createMissingNode<Identifier>(SyntaxKind.Identifier, /*reportAtCurrentPosition*/ true, Diagnostics.Identifier_expected);
                parameters.push(finishNode(factory.createParameterDeclaration(/*modifiers*/ undefined, /*dotDotDotToken*/ undefined, name), pos));
                if (token() === SyntaxKind.CloseParenToken || !parseExpected(SyntaxKind.CommaToken)) break;
            }
        }
        const list = createNodeArray(parameters, listPos);
        // After an error, the rest of the list is not part of the macro's body.
        while (token() !== SyntaxKind.CloseParenToken && !isAtLineEnd()) nextToken();
        parseExpected(SyntaxKind.CloseParenToken);
        return list;
    }

    function createMacroBase(name: string, macroSourceFilename: string, getMacroText: () => string, range: TextRange): Macro {
        const macro = new MacroConstructor(name, macroSourceFilename, getMacroText, range);
        Debug.attachMacroDebugInfo(macro);
        return macro;
    }

    function createBuiltInMacro(name: string, text: string): Macro {
        // although we only need a range, store the position in a fake node so that v8 doesn't deoptimize the Node object
        const tempNode = setTextRangePosEnd(factory.createBlock([], /*multiLine*/ false), 0, text?.length || 0);
        const macro = createMacroBase(name, "builtin", () => text, tempNode);        
        macro.isBuiltIn = true;
        return macro;
    }
       
    function createMacro(directive: DefineDirective, macroSourceFilename: string): Macro {        
        function getMacroText(): string {            
            Debug.assertIsDefined(directive.range, "Cannot expand macro for a define without content");
            // return (directive.originFilename == fileName) ? sourceText : includeFileCache[directive.originFilename] ?? "";            
            return includeFileCache.get(macroSourceFilename) ?? "";
        }   

        const macro = createMacroBase(directive.name.text, macroSourceFilename, getMacroText, directive.range);
        macro.directive = directive;
        macro.arguments = directive.arguments;
                        
        return macro;
    }    

    function parseUndefDirective(): UndefDirective {
        const pos = getPositionState();
        const hasJSDoc = hasPrecedingJSDocComment();

        parseExpected(SyntaxKind.UndefDirective);
        
        const identifier = parseIdentifierName();
        
        macroEnv.undef(identifier.text);
        return withJSDoc(finishNode(factory.createUndefDirective(identifier), pos), hasJSDoc);
    }

    function parseIfStatement(): IfStatement {
        const pos = getPositionState();
        const hasJSDoc = hasPrecedingJSDocComment();
        parseExpected(SyntaxKind.IfKeyword);
        const openParenPosition = scanner.getTokenStart();
        const openParenFilename = scanner.getFileName();
        const openParenParsed = parseExpected(SyntaxKind.OpenParenToken);
        const expression = allowInAnd(parseExpression);
        parseExpectedMatchingBrackets(SyntaxKind.OpenParenToken, SyntaxKind.CloseParenToken, openParenParsed, openParenPosition, openParenFilename);
        const thenStatement = parseStatement();
        const elseStatement = parseOptional(SyntaxKind.ElseKeyword) ? parseStatement() : undefined;
        return withJSDoc(finishNode(factoryCreateIfStatement(expression, thenStatement, elseStatement), pos), hasJSDoc);
    }
    
    function parseForEachStatement(): Statement {
        const pos = getPositionState();
        const hasJSDoc = hasPrecedingJSDocComment();
        parseExpected(SyntaxKind.ForEachKeyword);        
        parseExpected(SyntaxKind.OpenParenToken);
        
        let initializer!: VariableDeclarationList | Expression;
        if (isTypeName() || isBracketedTypeOfDeclaration() /*&& lookAhead(nextTokenIsIdentifierOrKeyword)*/) {
            // const type = parseType();
            initializer = parseVariableDeclarationList(/*inForStatementInitializer*/ true, undefined, ParsingContext.ForEachInitializers);
        } else {
            initializer = disallowInAnd(parseExpression);
        }

        // there must be a colon or an in keyword
        let isColon = false;
        if (!parseOptional(SyntaxKind.InKeyword)) {
            isColon=true;
            parseExpected(SyntaxKind.ColonToken);
        }
        
        // A by-reference iterated expression uses `&` (both drivers) or the `ref` keyword
        // (FluffOS only, per the scanner); isRefElement() already covers both.
        const expression = isRefElement() ? parseByRefElement() : parseMaybeRangeExpression(SyntaxKind.CloseParenToken);
        parseExpected(SyntaxKind.CloseParenToken);
        const body = parseStatement();

        const node = factory.createForEachStatement(initializer, expression, body);
        
        return withJSDoc(finishNode(node, pos), hasJSDoc);
    }

    function parseForStatement(): Statement {
        const pos = getPositionState();
        const hasJSDoc = hasPrecedingJSDocComment();
        parseExpected(SyntaxKind.ForKeyword);        
        parseExpected(SyntaxKind.OpenParenToken);

        let initializer!: VariableDeclarationList | Expression;
        if (token() !== SyntaxKind.SemicolonToken) {
            if (
                isTypeName() && lookAhead(nextTokenIsIdentifierOrKeyword)
            ) {
                const type = parseType();
                initializer = parseVariableDeclarationList(/*inForStatementInitializer*/ true, type);
            }
            else {
                initializer = disallowInAnd(parseExpression);
            }
        }

        let node: IterationStatement;
      
        parseExpected(SyntaxKind.SemicolonToken);
        const condition = token() !== SyntaxKind.SemicolonToken && token() !== SyntaxKind.CloseParenToken
            ? allowInAnd(parseExpression)
            : undefined;
        parseExpected(SyntaxKind.SemicolonToken);
        const incrementor = token() !== SyntaxKind.CloseParenToken
            ? allowInAnd(parseExpression)
            : undefined;
        parseExpected(SyntaxKind.CloseParenToken);
        node = factoryCreateForStatement(initializer, condition, incrementor, parseStatement());

        return withJSDoc(finishNode(node, pos) as ForStatement | ForEachStatement, hasJSDoc);
    }

    function parseBreakOrContinueStatement(kind: SyntaxKind): BreakOrContinueStatement {
        const pos = getPositionState();
        const hasJSDoc = hasPrecedingJSDocComment();

        parseExpected(kind === SyntaxKind.BreakStatement ? SyntaxKind.BreakKeyword : SyntaxKind.ContinueKeyword);
        const label = canParseSemicolon() ? undefined : parseIdentifier();

        parseSemicolon();
        const node = kind === SyntaxKind.BreakStatement
            ? factory.createBreakStatement(label)
            : factory.createContinueStatement(label);
        return withJSDoc(finishNode(node, pos), hasJSDoc);
    }

    function parseCatchExpression(): CatchExpression {
        const post = getPositionState();

        let expression: Expression | undefined;
        let catchModifiers: CatchModifier[] | undefined;
        let block: Block | undefined;

        parseExpected(SyntaxKind.CatchKeyword);

        if (parseOptional(SyntaxKind.OpenParenToken)) {        
            expression = doInsideOfContext(NodeFlags.CatchContext, parseExpression);
            
            if (parseOptional(SyntaxKind.SemicolonToken)) {
                catchModifiers = doInsideOfContext(NodeFlags.CatchContext, parseCatchModifiers);
            }

            parseExpected(SyntaxKind.CloseParenToken);
        } else if (token() === SyntaxKind.OpenBraceToken) {
            block = doInsideOfContext(NodeFlags.CatchContext, () => parseFunctionBlock(SignatureFlags.None));
        } else {
            // `catch;`, or `catch` at the end of a line or the file, has neither `(` nor a
            // block. Both drivers call that a syntax error (#457).
            parseExpected(SyntaxKind.OpenParenToken);
        }

        return finishNode(factory.createCatchExpression(expression, catchModifiers, block), post);
    }

    /**
     * LDMud's catch modifiers after the `;`: a comma-separated list of `nolog`, `publish`,
     * `reserve <expr>` and `limit <expr>` (prolang.y, opt_catch_mod_list). The checker
     * validates the names; FluffOS has none.
     */
    function parseCatchModifiers(): CatchModifier[] {
        const modifiers: CatchModifier[] = [];
        do {
            const pos = getPositionState();
            const name = parseIdentifier(Diagnostics.Catch_expression_modifier_expected);
            // a modifier's expression is an expr0: it stops at the `,` before the next one
            const expression = !nodeIsMissing(name) && token() !== SyntaxKind.CloseParenToken && token() !== SyntaxKind.CommaToken
                ? parseAssignmentExpressionOrHigher(/*allowReturnTypeInArrowFunction*/ false)
                : undefined;
            modifiers.push(finishNode(factory.createCatchModifier(name, expression), pos));
            if (nodeIsMissing(name)) break;
        } while (parseOptional(SyntaxKind.CommaToken));
        return modifiers;
    }

    /**
     * FluffOS grammar (issue #1319):
     *      acatch:        L_ACATCH acatch_context_start expr_or_block
     *      expr_or_block: block | '(' comma_expr ')'
     *
     * The async-aware `catch`: same body grammar as FluffOS's `catch`, minus the LDMud
     * `; modifier` clause. Legality (async body only, not nested in `catch`) is a checker
     * concern -- the keyword is always parsed so editors classify it consistently.
     */
    function parseACatchExpression(): ACatchExpression {
        const pos = getPositionState();

        let expression: Expression | undefined;
        let block: Block | undefined;

        parseExpected(SyntaxKind.ACatchKeyword);

        if (parseOptional(SyntaxKind.OpenParenToken)) {
            expression = parseExpression();
            parseExpected(SyntaxKind.CloseParenToken);
        } else {
            block = parseFunctionBlockOrSemicolon(SignatureFlags.None);
        }

        return finishNode(factory.createACatchExpression(expression, block), pos);
    }

    /**
     * FluffOS grammar (issue #1319):
     *      expr: L_AWAIT expr %prec '!'
     *
     * The operand is a simple-unary expression, which gives `await` the same precedence as
     * `!`/unary `-`: `await a + b` parses as `(await a) + b`, and `await p[0]` awaits the
     * element (postfix binds tighter).
     */
    function parseAwaitExpression(): AwaitExpression {
        const pos = getPositionState();

        parseExpected(SyntaxKind.AwaitKeyword);
        const expression = parseSimpleUnaryExpression();

        return finishNode(factory.createAwaitExpression(expression), pos);
    }

    /**
     * LDMud grammar (prolang.y, 3.6.5):
     *      coroutine_call: L_AWAIT '(' expr0 opt_expr ')'
     *                    | L_YIELD '(' expr0 ',' expr0 ')'
     *                    | L_YIELD '(' expr0 ')'
     *                    | L_YIELD '(' ')'
     *
     * An alternative of `function_call`, so it takes postfix operators like any call. The
     * arguments are parsed as a list whatever their number; the checker reports an arity
     * the grammar does not have.
     */
    function parseCoroutineCallExpression(): CoroutineCallExpression {
        const pos = getPositionState();
        const instruction = token() as CoroutineInstruction;
        nextToken();

        parseExpected(SyntaxKind.OpenParenToken);
        const argumentList = parseDelimitedList(ParsingContext.ArgumentExpressions, parseArgumentExpression);
        parseExpected(SyntaxKind.CloseParenToken);

        return finishNode(factory.createCoroutineCallExpression(instruction, argumentList), pos);
    }

    /**
     * An LDMud lpctype literal, `[<type>]` (prolang.y `'[' basic_type ']'`, LDMud 3.6.7). Only a
     * primary expression starts with `[`: an index follows an expression.
     */
    function parseLpcTypeLiteralExpression(): LpcTypeLiteralExpression {
        const pos = getPositionState();
        parseExpected(SyntaxKind.OpenBracketToken);
        // `[]` or `[name ...]` -- prose in a header read as code, say -- has no type to parse,
        // and a literal without one crashed the checker.
        const type = parseType() ?? createMissingNode<TypeNode>(SyntaxKind.MixedKeyword, /*reportAtCurrentPosition*/ true, Diagnostics.Type_expected);
        parseExpected(SyntaxKind.CloseBracketToken);
        return finishNode(factory.createLpcTypeLiteralExpression(type), pos);
    }

    /** LDMud `decltype(<expr>)` (prolang.y L_DECLTYPE, LDMud 3.6.7). */
    function parseDecltypeExpression(): DecltypeExpression {
        const pos = getPositionState();
        parseExpected(SyntaxKind.DecltypeKeyword);
        parseExpected(SyntaxKind.OpenParenToken);
        const expression = allowInAnd(parseExpression);
        parseExpected(SyntaxKind.CloseParenToken);
        return finishNode(factory.createDecltypeExpression(expression), pos);
    }

    function nextTokenIsFunctionKeyword() {
        return nextToken() === SyntaxKind.FunctionKeyword;
    }

    /**
     * FluffOS grammar:
     *      time_expression: L_TIME_EXPRESSION expr_or_block
     *      expr_or_block:   block | '(' comma_expr ')'
     *
     * i.e. the same body as `catch`, minus the LDMud `; modifier` clause (FluffOS-only
     * construct, so there is no LDMud form to support). Exactly one of expression/block
     * is present; the parenthesized form requires its parens.
     */
    function parseTimeExpression(): TimeExpression {
        const pos = getPositionState();

        let expression: Expression | undefined;
        let block: Block | undefined;

        parseExpected(SyntaxKind.TimeExpressionKeyword);

        if (parseOptional(SyntaxKind.OpenParenToken)) {
            expression = parseExpression();
            parseExpected(SyntaxKind.CloseParenToken);
        } else {
            // FluffOS rejects `time_expression { foo() }`: statements in the block need a
            // real terminating semicolon, so turn off insertion for the body.
            const saveSuppressSemicolonInsertion = suppressSemicolonInsertion;
            suppressSemicolonInsertion = true;
            block = parseFunctionBlockOrSemicolon(SignatureFlags.None);
            suppressSemicolonInsertion = saveSuppressSemicolonInsertion;
        }

        return finishNode(factory.createTimeExpression(expression, block), pos);
    }

    function parseCatchStatement(): CatchStatement {
        // fluff-style catch statements can look like an ld expression:
        //      catch(expr);
        // or have a blkock
        //      catch { ... }

        const pos = getPositionState();
        const hasJSDoc = hasPrecedingJSDocComment();
        
        parseExpected(SyntaxKind.CatchKeyword);

        let expression: Expression;
        let catchModifiers: CatchModifier[] | undefined;

        if (parseOptional(SyntaxKind.OpenParenToken)) {
            expression = doInsideOfContext(NodeFlags.CatchContext, parseExpression);

            if (parseOptional(SyntaxKind.SemicolonToken)) {
                catchModifiers = parseCatchModifiers();
            }

            parseExpected(SyntaxKind.CloseParenToken);
        }

        // Without `(` the only other form is a block; `catch;` is a syntax error (#457).
        let block: Block | undefined;
        if (expression || token() === SyntaxKind.OpenBraceToken) {
            block = doInsideOfContext(NodeFlags.CatchContext,() => parseFunctionBlockOrSemicolon(SignatureFlags.None));
        }
        else {
            parseExpected(SyntaxKind.OpenParenToken);
        }

        return withJSDoc(finishNode(factory.createCatchStatement(expression, block, catchModifiers), pos), hasJSDoc);
    }
    
    function parseCaseClause(): CaseClause {
        const pos = getPositionState();
        const hasJSDoc = hasPrecedingJSDocComment();
        parseExpected(SyntaxKind.CaseKeyword);
        
        const expression = parseMaybeRangeExpression(SyntaxKind.ColonToken);
        parseExpected(SyntaxKind.ColonToken);

        const statements = parseList(ParsingContext.SwitchClauseStatements, parseStatement);
        checkSwitchClauseDeclarations(statements);
        return withJSDoc(finishNode(factory.createCaseClause(expression, statements), pos), hasJSDoc);
    }

    function parseDefaultClause(): DefaultClause {
        const pos = getPositionState();
        parseExpected(SyntaxKind.DefaultKeyword);
        parseExpected(SyntaxKind.ColonToken);
        const statements = parseList(ParsingContext.SwitchClauseStatements, parseStatement);
        checkSwitchClauseDeclarations(statements);
        return finishNode(factory.createDefaultClause(statements), pos);
    }

    /**
     * FluffOS has no declarations after a case label: its `switch_block` interleaves labels
     * with `statement`, which does not include a local declaration (grammar.y). LDMud gives
     * each label a block of its own, so a declaration there is fine (see isCaseClauseScope).
     */
    function checkSwitchClauseDeclarations(statements: NodeArray<Statement>) {
        if (languageVariant !== LanguageVariant.FluffOS) {
            return;
        }
        for (const statement of statements) {
            if (statement.kind === SyntaxKind.VariableStatement) {
                parseErrorAtStatement(statement, Diagnostics.FluffOS_requires_a_switch_s_local_variables_to_be_declared_before_the_first_case_or_inside_a_block);
            }
        }
    }

    /**
     * What may come between a switch's `{` and its first label. LDMud allows nothing: the body
     * must start with a label (prolang.y: `'{' switch_block '}'`, where every `switch_block`
     * begins with `switch_label`). FluffOS allows local declarations and nothing else
     * (grammar.y: `switch_header '{' local_declarations case switch_block '}'`).
     */
    function checkSwitchPreBlock(preBlock: NodeArray<Statement>) {
        if (languageVariant === LanguageVariant.LDMud) {
            if (preBlock.length) {
                parseErrorAtStatement(preBlock[0], Diagnostics.case_or_default_expected);
            }
            return;
        }
        for (const statement of preBlock) {
            if (statement.kind !== SyntaxKind.VariableStatement) {
                parseErrorAtStatement(statement, Diagnostics.FluffOS_only_allows_local_variable_declarations_before_the_first_case);
            }
        }
    }

    /** Reports on a statement from its first token, not from the trivia in front of it. */
    function parseErrorAtStatement(statement: Statement, message: DiagnosticMessage) {
        const fileName = getNodeOriginFileName(statement);
        const text = includeFileCache.get(fileName) ?? scanner.getText();
        parseErrorAt(skipTrivia(text, statement.pos), statement.end, fileName, message);
    }

    function parseCaseOrDefaultClause(): CaseOrDefaultClause {
        return token() === SyntaxKind.CaseKeyword ? parseCaseClause() : parseDefaultClause();
    }

    function parseCaseBlock(): CaseBlock {
        const pos = getPositionState();
        
        const clauses = parseList(ParsingContext.SwitchClauses, parseCaseOrDefaultClause);
        
        return finishNode(factory.createCaseBlock(clauses), pos);
    }    

    function parseSwitchStatement(): SwitchStatement {
        const pos = getPositionState();
        const hasJSDoc = hasPrecedingJSDocComment();        
        
        parseExpected(SyntaxKind.SwitchKeyword);
        parseExpected(SyntaxKind.OpenParenToken);
        const expression = allowInAnd(parseExpression);
        parseExpected(SyntaxKind.CloseParenToken);

        parseExpected(SyntaxKind.OpenBraceToken);
        const preBlock = parseList(ParsingContext.SwitchPreBlock, parseStatement);
        checkSwitchPreBlock(preBlock);
        const caseBlock = parseCaseBlock();
        parseExpected(SyntaxKind.CloseBraceToken);

        return withJSDoc(finishNode(factory.createSwitchStatement(expression, preBlock, caseBlock), pos), hasJSDoc);
    }

    function parseDoStatement(): DoWhileStatement {
        const pos = getPositionState();
        const hasJSDoc = hasPrecedingJSDocComment();
        parseExpected(SyntaxKind.DoKeyword);
        const statement = parseStatement();
        parseExpected(SyntaxKind.WhileKeyword);
        const openParenPosition = scanner.getTokenStart();
        const openParenFilename = scanner.getFileName();
        const openParenParsed = parseExpected(SyntaxKind.OpenParenToken);
        const expression = allowInAnd(parseExpression);
        parseExpectedMatchingBrackets(SyntaxKind.OpenParenToken, SyntaxKind.CloseParenToken, openParenParsed, openParenPosition, openParenFilename);

        // From: https://mail.mozilla.org/pipermail/es-discuss/2011-August/016188.html
        // Both drivers end the statement with a semicolon (`L_DO statement L_WHILE '(' comma_expr ')' ';'`).
        // With directives preserved it stays optional: a macro that is not expanded may hold it.
        if (preserveDirectives !== undefined) {
            parseOptional(SyntaxKind.SemicolonToken);
        }
        else {
            parseSemicolon();
        }
        return withJSDoc(finishNode(factory.createDoWhileStatement(statement, expression), pos), hasJSDoc);
    }

    function parseWhileStatement(): WhileStatement {
        const pos = getPositionState();
        const hasJSDoc = hasPrecedingJSDocComment();
        parseExpected(SyntaxKind.WhileKeyword);
        const openParenPosition = scanner.getTokenStart();
        const openParenFilename = scanner.getFileName();
        const openParenParsed = parseExpected(SyntaxKind.OpenParenToken);
        const expression = allowInAnd(parseExpression);
        parseExpectedMatchingBrackets(SyntaxKind.OpenParenToken, SyntaxKind.CloseParenToken, openParenParsed, openParenPosition, openParenFilename);
        const statement = parseStatement();
        return withJSDoc(finishNode(factory.createWhileStatement(statement, expression), pos), hasJSDoc);
    }
    
    function getPosStateFilename(pos: PositionState) {
        return fileName;//pos.fileName?.length > 0 ? pos.fileName : fileName;
    }
  
    function getRootMacro(macro: MacroPositionSnapshot): MacroPositionSnapshot {
        let rootMacro = macro;
        while (rootMacro.pos?.macro) {
            rootMacro = rootMacro.pos?.macro;
        }
        return rootMacro;
    }

    function finishNode<T extends Node>(node: T, pos: number, end: number): T
    function finishNode<T extends Node>(node: T, pos: PositionState, end?: number): T 
    function finishNode<T extends Node>(node: T, pos: number | PositionState, end?: number): T {
        if (typeof pos !== "number") {
            const scannerState = scanner.getState(pos.stateId);            
            Debug.assertIsDefined(scannerState, "Scanner state must be defined");
            Debug.assert(scannerState.fileName == pos.fileName, "Scanner state filename does not match position state filename");

            const rootMacro = pos.macro ? getRootMacro(pos.macro) : undefined;            
            const macroState = rootMacro?.pos;

            // A node belongs to the file its first token is in; for a node from a macro, that
            // is where the outermost macro is used, as the node gets its position from there.
            const startState = macroState ?? pos;
            const origin = startState.fileName?.length > 0 ? startState.fileName : fileName;
            if (startState.include !== undefined) {
                (node as Mutable<T>).flags |= NodeFlags.IncludeContext;
            }
            if (origin !== structuralFileName || originTaintDepth >= 0) {
                recordNodeOrigin(node, origin);
            }
            lastFinishedNode = node;
            lastFinishedOrigin = origin;
            
            if (rootMacro) {
                // always store a link to the root macro
                setNodeFlags(node, node.flags | (NodeFlags.Synthesized | NodeFlags.MacroContext));
                nodeMacroMap.set(node, rootMacro.name);                
            }

            if (macroState) {
                // use the macro end pos, if we're in a macro
                const currentState = getPositionState();
                const endToUse = Math.max((currentState.fileName === fileName && !currentState.macro) ? currentState.pos : 0, rootMacro.end, end || 0);
                
                setTextRangePosEnd(node, macroState.pos, endToUse);//end ?? rootMacro.end);                                           
            } else {
                setTextRangePosEnd(node, pos.pos, end ?? scannerState.end);
            }                                 
        } else {
            setTextRangePosEnd(node, pos, end!);
            if (explicitIncludeContext ?? includeTop !== undefined) {
                (node as Mutable<T>).flags |= NodeFlags.IncludeContext;
            }
            if (includeTop !== undefined || structuralFileName !== fileName || originTaintDepth >= 0) {
                const origin = getCurrentFileName();
                if (explicitIncludeContext === undefined && (origin !== structuralFileName || originTaintDepth >= 0)) {
                    recordNodeOrigin(node, origin);
                }
            }
        }
                
        if (contextFlags) {
            (node as Mutable<T>).flags |= contextFlags;
        }

        // Keep track on the node if we encountered an error while parsing it.  If we did, then
        // we cannot reuse the node incrementally.  Once we've marked this node, clear out the
        // flag so that we don't mark any subsequent nodes.
        if (parseErrorBeforeNextFinishedNode) {
            parseErrorBeforeNextFinishedNode = false;
            (node as Mutable<T>).flags |= NodeFlags.ThisNodeHasError;
        }

        return node;
    }

    /** Records the file of a node that its place in the tree does not give (see `structuralFileName`). */
    function recordNodeOrigin(node: Node, origin: string): void {
        (nodeOrigins ??= new Map()).set(node, origin === fileName ? undefined : includeFramesByFile.get(origin)?.directive);
    }

    // Ignore strict mode flag because we will report an error in type checker instead.
    function isIdentifier(): boolean {
        if (token() === SyntaxKind.Identifier) {
            return true;
        }

        // If we have a 'yield' keyword, and we're in the [yield] context, then 'yield' is
        // considered a keyword and is not an identifier.
        // if (token() === SyntaxKind.YieldKeyword && inYieldContext()) {
        //     return false;
        // }

        // If we have a 'await' keyword, and we're in the [Await] context, then 'await' is
        // considered a keyword and is not an identifier.
        // if (token() === SyntaxKind.AwaitKeyword && inAwaitContext()) {
        //     return false;
        // }

        return token() > SyntaxKind.LastReservedWord;
    }

    /**
     * A few reserved words double as driver efuns and are declared as ordinary functions in
     * the efun definition headers (e.g. `int time_expression( mixed expr );` in
     * efuns/fluffos/internals.h). The scanner tokenizes those as keywords, so the
     * declaration-name paths allow them here; everywhere else they stay keywords (e.g.
     * `time_expression { ... }` still parses as a TimeExpression). Only keywords that ALSO
     * appear as efun declarations belong here -- `catch` is a keyword too but is never
     * declared as an efun, so it is intentionally excluded.
     */
    function isEfunNameKeyword(t: SyntaxKind): boolean {
        return t === SyntaxKind.TimeExpressionKeyword;
    }


    function parseExpected(kind: PunctuationOrKeywordSyntaxKind, diagnosticMessage?: DiagnosticMessage, shouldAdvance = true): boolean {
        if (token() === kind) {
            if (shouldAdvance) {
                nextToken();
            }
            return true;
        }

        // Report specific message if provided with one.  Otherwise, report generic fallback message.
        if (diagnosticMessage) {
            parseErrorAtCurrentToken(diagnosticMessage);
        }
        else {
            parseErrorAtCurrentToken(Diagnostics._0_expected, tokenToString(kind));
        }
        return false;
    }
    
    function parseTokenNode<T extends Node>(): T {
        const pos = getPositionState();
        const kind = token();        
        nextToken();        
        return finishNode(factoryCreateToken(kind), pos) as T;
    }

    function parseExpectedMatchingBrackets(openKind: PunctuationSyntaxKind, closeKind: PunctuationSyntaxKind, openParsed: boolean, openPosition: number, openParenFilename: string) {
        if (token() === closeKind) {
            nextToken();
            return;
        }
        const lastError = parseErrorAtCurrentToken(Diagnostics._0_expected, tokenToString(closeKind));
        if (!openParsed) {
            return;
        }
        if (lastError) {
            const fn = openParenFilename || scanner.getFileName() || fileName;
            const sourceForFn = includeFileCache.get(fn);

            addRelatedInfo(
                lastError,
                createDetachedDiagnostic(fn, sourceForFn, openPosition, 1, Diagnostics.The_parser_expected_to_find_a_1_to_match_the_0_token_here, tokenToString(openKind), tokenToString(closeKind)),
            );
        }
    }

    function parseExpectedMatchingBracketTokens(openKind: PunctuationSyntaxKind, closeKind: PunctuationSyntaxKind[], openParsed: boolean, openPosition: number, openFilename: string) {
        Debug.assert(closeKind.length > 0, "closeKind should have at least one element");

        let closePos = 0;
        let lastError: DiagnosticWithDetachedLocation;
        let errorKind: PunctuationSyntaxKind | undefined;
        const errorText = closeKind.map(tokenToString).join("");

        while (closePos < closeKind.length) {
            if (token() === closeKind[closePos++]) {
                nextToken();   
                continue;             
            }
            errorKind = closeKind[closePos-1];
            lastError = parseErrorAtCurrentToken(Diagnostics._0_expected, errorText);
            break;
        }
        
        if (!openParsed) {
            return;
        }
        if (lastError) {
            addRelatedInfo(
                lastError,
                createDetachedDiagnostic(openFilename, includeFileCache.get(openFilename) ?? scanner.getText(), openPosition, 1, Diagnostics.The_parser_expected_to_find_a_1_to_match_the_0_token_here, tokenToString(openKind), errorText),
            );
        }
    }
    
    function parseExpectedToken<TKind extends SyntaxKind>(t: TKind, diagnosticMessage?: DiagnosticMessage, arg0?: string): Token<TKind>;
    function parseExpectedToken(t: SyntaxKind, diagnosticMessage?: DiagnosticMessage, arg0?: string): Node {
        return parseOptionalToken(t) ||
            createMissingNode(t, /*reportAtCurrentPosition*/ false, diagnosticMessage || Diagnostics._0_expected, arg0 || tokenToString(t)!);
    }

    function parseExpectedTokenJSDoc<TKind extends JSDocSyntaxKind>(t: TKind): Token<TKind>;
    function parseExpectedTokenJSDoc(t: JSDocSyntaxKind): Node {
        const optional = parseOptionalTokenJSDoc(t);
        if (optional) return optional;
        Debug.assert(isKeywordOrPunctuation(t));
        return createMissingNode(t, /*reportAtCurrentPosition*/ false, Diagnostics._0_expected, tokenToString(t));
    }
    
    function parseOptionalTokenJSDoc<TKind extends JSDocSyntaxKind>(t: TKind): Token<TKind>;
    function parseOptionalTokenJSDoc(t: JSDocSyntaxKind): Node | undefined {
        if (token() === t) {
            return parseTokenNodeJSDoc();
        }
        return undefined;
    }

    function parseTokenNodeJSDoc<T extends Node>(): T {
        const pos = getPositionState();
        const kind = token();
        nextTokenJSDoc();
        return finishNode(factoryCreateToken(kind), pos) as T;
    }

    function parseOptional(t: SyntaxKind): boolean {
        if (token() === t) {
            nextToken();
            return true;
        }
        return false;
    }

    function parseOptionalToken<TKind extends SyntaxKind>(t: TKind): Token<TKind>;
    function parseOptionalToken(t: SyntaxKind): Node | undefined {
        if (token() === t) {
            return parseTokenNode();
        }
        return undefined;
    }

    function doOutsideOfContext<T>(context: NodeFlags, func: () => T): T {
        // contextFlagsToClear will contain only the context flags that are
        // currently set that we need to temporarily clear
        // We don't just blindly reset to the previous flags to ensure
        // that we do not mutate cached flags for the incremental
        // parser (ThisNodeHasError, ThisNodeOrAnySubNodesHasError, and
        // HasAggregatedChildData).
        const contextFlagsToClear = context & contextFlags;
        if (contextFlagsToClear) {
            // clear the requested context flags
            setContextFlag(/*val*/ false, contextFlagsToClear);
            const result = func();
            // restore the context flags we just cleared
            setContextFlag(/*val*/ true, contextFlagsToClear);
            return result;
        }

        // no need to do anything special as we are not in any of the requested contexts
        return func();
    }

    function doInsideOfContext<T>(context: NodeFlags, func: () => T): T {
        // contextFlagsToSet will contain only the context flags that
        // are not currently set that we need to temporarily enable.
        // We don't just blindly reset to the previous flags to ensure
        // that we do not mutate cached flags for the incremental
        // parser (ThisNodeHasError, ThisNodeOrAnySubNodesHasError, and
        // HasAggregatedChildData).
        const contextFlagsToSet = context & ~contextFlags;
        if (contextFlagsToSet) {
            // set the requested context flags
            setContextFlag(/*val*/ true, contextFlagsToSet);
            const result = func();
            // reset the context flags we just set
            setContextFlag(/*val*/ false, contextFlagsToSet);
            return result;
        }

        // no need to do anything special as we are already in all of the requested contexts
        return func();
    }

    function setContextFlag(val: boolean, flag: NodeFlags) {
        if (val) {
            contextFlags |= flag;
        }
        else {
            contextFlags &= ~flag;
        }
    }

    function setDisallowInContext(val: boolean) {
        setContextFlag(val, NodeFlags.DisallowInContext);
    }

    function allowInAnd<T>(func: () => T): T {
        return doOutsideOfContext(NodeFlags.DisallowInContext, func);
    }

    function allowConditionalTypesAnd<T>(func: () => T): T {
        return doOutsideOfContext(NodeFlags.DisallowConditionalTypesContext, func);
    }

    function allowCommaInAnd<T>(func: () => T): T {
        return doOutsideOfContext(NodeFlags.DisallowCommaContext | NodeFlags.DisallowInContext, func);
    }

    function disallowInAnd<T>(func: () => T): T {
        return doInsideOfContext(NodeFlags.DisallowInContext, func);
    }

    function disallowComma<T>(func: () => T): T {
        return doInsideOfContext(NodeFlags.DisallowCommaContext, func);
    }

    function disallowPipe<T>(func: () => T): T {
        return doInsideOfContext(NodeFlags.DisallowPipeContext, func);
    }

    /**
     * Parse `func` where a trailing `*` is the LPC array marker rather than a multiply
     * operator. Used for the path of a named object type (`object "/std/room"*`): the
     * path is parsed as an expression, and without this the expression parser swallows
     * the array marker as the start of a multiplication, which both loses the array and
     * reports a bogus "Expression expected" at the closing brace.
     */
    function disallowAsterisk<T>(func: () => T): T {
        return doInsideOfContext(NodeFlags.DisallowAsteriskContext, func);
    }

    function disallowMacroProcessing<T>(func: () => T): T {
        const savedProcessingMacro = allowMacroProcessing;
        allowMacroProcessing = false;

        const result = func();

        allowMacroProcessing = savedProcessingMacro;
        return result;
    }

    function inContext(flags: NodeFlags) {
        return (contextFlags & flags) !== 0;
    }
    
    function inDisallowInContext() {
        return inContext(NodeFlags.DisallowInContext);
    }

    function inDisallowBarContext() {
        return inContext(NodeFlags.DisallowPipeContext);
    }

    function inDisallowAsteriskContext() {
        return inContext(NodeFlags.DisallowAsteriskContext);
    }
    
    function canParseSemicolon() {
        // If there's a real semicolon, then we can always parse it out.
        if (token() === SyntaxKind.SemicolonToken) {
            return true;
        }

        // Inside a `time_expression` block the driver requires a real semicolon, so don't
        // let a following `}` / EOF / line break stand in for one.
        if (suppressSemicolonInsertion) {
            return false;
        }

        // We can parse out an optional semicolon in ASI cases in the following cases.
        return token() === SyntaxKind.CloseBraceToken || token() === SyntaxKind.EndOfFileToken || scanner.hasPrecedingLineBreak();
    }

    function speculationHelper<T>(callback: () => T, speculationKind: SpeculationKind): T {        
        // Keep track of the state we'll need to rollback to if lookahead fails (or if the
        // caller asked us to always reset our state).
        const saveIsSpeculating = isSpeculating;
        const saveToken = currentToken;
        const saveParseDiagnosticsLength = parseDiagnostics.length;
        const saveParseErrorBeforeNextFinishedNode = parseErrorBeforeNextFinishedNode;        
        const saveCurrentMaco = currentMacro;
        const savePendingMacroCallEnds = pendingMacroCallEnds;
        // The preprocessor runs as tokens are scanned, so looking ahead can read directives:
        // enter or leave an include, open or close a conditional.
        const saveIncludeTop = includeTop;
        const savePendingIncludes = pendingIncludes;
        const saveIncludeCount = includeDirectives.length;
        const saveGlobalIncludeIndex = globalIncludeIndex;
        const saveImportCandidateCount = importCandidates.length;
        const saveInKeywordIdentifierCount = inKeywordIdentifiers?.length ?? 0;
        const saveCondTop = condTop;
        const saveIsCodeExecutable = isCodeExecutable;
        const saveInactiveRangeCount = inactiveRanges.length;
        const saveLastInactiveRange = saveInactiveRangeCount > 0 ? inactiveRanges[saveInactiveRangeCount - 1] : undefined;
        const saveLastInactiveRangeEnd = saveLastInactiveRange !== undefined ? saveLastInactiveRange.end : 0;
        const saveOriginTaintDepth = originTaintDepth;
        const saveTokenLogLength = tokenLog !== undefined ? tokenLog.length : 0;

        // Note: it is not actually necessary to save/restore the context flags here.  That's
        // because the saving/restoring of these flags happens naturally through the recursive
        // descent nature of our parser.  However, we still store this here just so we can
        // assert that invariant holds.
        const saveContextFlags = contextFlags;

        isSpeculating = true;               
        
        // If we're only looking ahead, then tell the scanner to only lookahead as well.
        // Otherwise, if we're actually speculatively parsing, then tell the scanner to do the
        // same.
        const result = speculationKind !== SpeculationKind.TryParse
            ? scanner.lookAhead(callback)
            : scanner.tryScan(callback);

        Debug.assert(saveContextFlags === contextFlags);

        // If our callback returned something 'falsy' or we're just looking ahead,
        // then unconditionally restore us to where we were.
        if (!result || speculationKind !== SpeculationKind.TryParse) {
            currentToken = saveToken;
            if (speculationKind !== SpeculationKind.Reparse) {
                parseDiagnostics.length = saveParseDiagnosticsLength;
            }
            parseErrorBeforeNextFinishedNode = saveParseErrorBeforeNextFinishedNode;            
            currentMacro = saveCurrentMaco;
            pendingMacroCallEnds = savePendingMacroCallEnds;
            includeTop = saveIncludeTop;
            pendingIncludes = savePendingIncludes;
            includeDirectives.length = saveIncludeCount;
            globalIncludeIndex = saveGlobalIncludeIndex;
            importCandidates.length = saveImportCandidateCount;
            if (inKeywordIdentifiers) inKeywordIdentifiers.length = saveInKeywordIdentifierCount;
            condTop = saveCondTop;
            isCodeExecutable = saveIsCodeExecutable;
            inactiveRanges.length = saveInactiveRangeCount;
            if (saveLastInactiveRange !== undefined) saveLastInactiveRange.end = saveLastInactiveRangeEnd;
            originTaintDepth = saveOriginTaintDepth;
            if (tokenLog !== undefined) tokenLog.length = saveTokenLogLength;
        }

        isSpeculating = saveIsSpeculating;
        return result;
    }

    /** Invokes the provided callback then unconditionally restores the parser to the state it
     * was in immediately prior to invoking the callback.  The result of invoking the callback
     * is returned from this function.
     */
    function lookAhead<T>(callback: () => T): T {
        return speculationHelper(callback, SpeculationKind.Lookahead);
    }

    /** Invokes the provided callback.  If the callback returns something falsy, then it restores
     * the parser to the state it was in immediately prior to invoking the callback.  If the
     * callback returns something truthy, then the parser state is not rolled back.  The result
     * of invoking the callback is returned from this function.
     */
    function tryParse<T>(callback: () => T): T {
        return speculationHelper(callback, SpeculationKind.TryParse);
    }

    function tryParseSemicolon() {
        if (!canParseSemicolon()) {
            return false;
        }

        if (token() === SyntaxKind.SemicolonToken) {
            // consume the semicolon if it was explicitly provided.
            nextToken();
        }
        else {
            reportMissingSemicolon();
        }

        return true;
    }

    /**
     * A statement ended at a line break, a `}` or the end of the file with no semicolon. The
     * parser reads on as if one were there, which keeps the tree of code that is being typed,
     * but both drivers need it (prolang.y and grammar.y have no rule without it), so it is an
     * error, reported after the last token of the statement.
     *
     * A macro may stand for a whole statement, semicolon included. Where macros are expanded
     * that shows by itself. It does not in a file one of whose includes could not be read: a
     * name on a line of its own may be a macro of that include, so nothing is reported there.
     * Nor is it where directives are preserved and no macro is expanded.
     *
     * A statement that has an error already gets no second one for how it ends.
     */
    function reportMissingSemicolon(): void {
        if (preserveDirectives !== undefined || includeNotRead) {
            return;
        }
        // (the errors of a statement's first token are older than the statement, so the count of them does not tell)
        for (let i = parseDiagnostics.length - 1; i >= 0; i--) {
            const diagnostic = parseDiagnostics[i];
            if (diagnostic.start >= statementStart && diagnostic.fileName === statementFileName) {
                return;
            }
        }
        parseErrorAtPosition(scanner.getTokenFullStart(), 0, scanner.getFileName(), Diagnostics._0_expected, tokenToString(SyntaxKind.SemicolonToken));
    }

    function parseSemicolon(): boolean {
        return tryParseSemicolon() || parseExpected(SyntaxKind.SemicolonToken);
    }

    function parseExpressionOrLabeledStatement(): ExpressionStatement | LabeledStatement;
    function parseExpressionOrLabeledStatement(allowInlineClosureValue: true): ExpressionStatement | LabeledStatement | ReturnStatement;
    function parseExpressionOrLabeledStatement(allowInlineClosureValue = false): ExpressionStatement | LabeledStatement | ReturnStatement {
        // Avoiding having to do the lookahead for a labeled statement by just trying to parse
        // out an expression, seeing if it is identifier and then seeing if it is followed by
        // a colon.
        const pos = getPositionState();
        let hasJSDoc = hasPrecedingJSDocComment();
        let node: ExpressionStatement | LabeledStatement;
        const hasParen = token() === SyntaxKind.OpenParenToken;
        const expression = allowInAnd(parseExpression);
        // The last expression of an LDMud inline closure, with no ';' before the ':)', is the
        // closure's value: the driver compiles it as `return expression;`.
        if (allowInlineClosureValue && (token() === SyntaxKind.ColonToken || token() === SyntaxKind.ColonCloseParenToken)) {
            return withJSDoc(finishNode(factory.createReturnStatement(expression), pos, expression.end), hasJSDoc);
        }
        // if (isIdentifierNode(expression) && parseOptional(SyntaxKind.ColonToken)) {
        //     node = factory.createLabeledStatement(expression, parseStatement());
        // }
        // else {
        if (!tryParseSemicolon()) {
            parseErrorForMissingSemicolonAfter(expression);
        }
        node = factoryCreateExpressionStatement(expression);
        if (hasParen) {
            // do not parse the same jsdoc twice
            hasJSDoc = false;
        }
        // }
        return withJSDoc(finishNode(node, pos, expression.end), hasJSDoc);
    }

    function getSpaceSuggestion(expressionText: string) {
        for (const keyword of viableKeywordSuggestions) {
            if (expressionText.length > keyword.length + 2 && startsWith(expressionText, keyword)) {
                return `${keyword} ${expressionText.slice(keyword.length)}`;
            }
        }

        return undefined;
    }
    
    const viableKeywordSuggestions = Object.keys(textToKeywordObj).filter(keyword => keyword.length > 2);
    
    /**
     * Provides a better error message than the generic "';' expected" if possible for
     * known common variants of a missing semicolon, such as from a mispelled names.
     *
     * @param node Node preceding the expected semicolon location.
     */
    function parseErrorForMissingSemicolonAfter(node: Expression | PropertyName): void {        
        // Otherwise, if this isn't a well-known keyword-like identifier, give the generic fallback message.
        const expressionText = isIdentifierNode(node) ? idText(node) : undefined;
        if (!expressionText || !isIdentifierText(expressionText, languageVersion)) {            
            parseErrorAtCurrentToken(Diagnostics._0_expected, tokenToString(SyntaxKind.SemicolonToken));
            return;
        }

        const nodeFilename = getNodeOriginFileName(node) ?? fileName;
        const nodeSourceText = includeFileCache.get(nodeFilename);//scanner.getFileName()];
        const pos = skipTrivia(nodeSourceText, node.pos);

        // Some known keywords are likely signs of syntax being used improperly.
        switch (expressionText) {
            case "const":
            case "let":
            case "var":
                parseErrorAt(pos, node.end, nodeFilename, Diagnostics.Variable_declaration_not_allowed_at_this_location);
                return;

            case "declare":
                // If a declared node failed to parse, it would have emitted a diagnostic already.
                return;

            // case "interface":
            //     parseErrorForInvalidName(Diagnostics.Interface_name_cannot_be_0, Diagnostics.Interface_must_be_given_a_name, SyntaxKind.OpenBraceToken);
            //     return;

            // case "is":
            //     parseErrorAt(pos, scanner.getTokenStart(), Diagnostics.A_type_predicate_is_only_allowed_in_return_type_position_for_functions_and_methods);
            //     return;

            // case "module":
            // case "namespace":
            //     parseErrorForInvalidName(Diagnostics.Namespace_name_cannot_be_0, Diagnostics.Namespace_must_be_given_a_name, SyntaxKind.OpenBraceToken);
            //     return;

            // case "type":
            //     parseErrorForInvalidName(Diagnostics.Type_alias_name_cannot_be_0, Diagnostics.Type_alias_must_be_given_a_name, SyntaxKind.EqualsToken);
            //     return;
        }

        // The user alternatively might have misspelled or forgotten to add a space after a common keyword.
        const suggestion = getSpellingSuggestion(expressionText, viableKeywordSuggestions, identity) ?? getSpaceSuggestion(expressionText);
        if (suggestion) {
            parseErrorAt(pos, node.end, getNodeOriginFileName(node), Diagnostics.Unknown_keyword_or_identifier_Did_you_mean_0, suggestion);
            return;
        }

        // Unknown tokens are handled with their own errors in the scanner
        if (token() === SyntaxKind.Unknown) {
            return;
        }

        // Otherwise, we know this some kind of unknown word, not just a missing expected semicolon.
        parseErrorAt(pos, Math.max(pos, node.end), nodeFilename, Diagnostics.Unexpected_keyword_or_identifier);
    }

    function setDeprecated<T extends Node>(node: T, modifiers: NodeArray<Modifier> | undefined): T {
        if (modifiers) {
            for (const modifier of modifiers) {
                if (modifier.kind === SyntaxKind.DeprecatedKeyword) {
                    (node as Mutable<T>).flags |= NodeFlags.Deprecated;
                }
            }
        }

        return node;
    }
    
    let hasDeprecatedTag = false;
    function withJSDoc<T extends HasJSDoc>(node: T, hasJSDoc: boolean): T {
        if (!hasJSDoc) {
            return node;
        }

        Debug.assert(!node.jsDoc); // Should only be called once per node
        const saveSourceText = sourceText;
        const nodeFileName = getNodeOriginFileName(node);
        sourceText = includeFileCache.get(nodeFileName) ?? sourceText;
        let restoreScannerState: ()=>boolean | undefined;        
        if (scanner.getFileName() != nodeFileName) {            
            restoreScannerState = scanner.switchStream(nodeFileName, sourceText, node.pos, node.end);
        }
        // The comment's nodes belong to the owner's file, wherever the scanner is by now.
        const saveExplicitIncludeContext = explicitIncludeContext;
        const saveLastFinishedNode = lastFinishedNode;
        const saveLastFinishedOrigin = lastFinishedOrigin;
        explicitIncludeContext = (node.flags & NodeFlags.IncludeContext) !== 0;
        const jsDoc = mapDefined(getJSDocCommentRanges(node, sourceText), comment => JSDocParser.parseJSDocComment(node, comment.pos, comment.end - comment.pos));
        explicitIncludeContext = saveExplicitIncludeContext;
        lastFinishedNode = saveLastFinishedNode;
        lastFinishedOrigin = saveLastFinishedOrigin;
        if (jsDoc.length) node.jsDoc = jsDoc;
        if (hasDeprecatedTag) {
            hasDeprecatedTag = false;
            (node as Mutable<T>).flags |= NodeFlags.Deprecated;
        }
        sourceText = saveSourceText;
        if (restoreScannerState) {
            restoreScannerState();
        }
        return node;
    }


    // EXPRESSIONS
    function isStartOfLeftHandSideExpression(): boolean {
        switch (token()) {
            // case SyntaxKind.ThisKeyword:
            case SyntaxKind.SuperKeyword:
            case SyntaxKind.TrueKeyword:
            case SyntaxKind.FalseKeyword:
            case SyntaxKind.NumericLiteral:
            case SyntaxKind.IntLiteral:
            case SyntaxKind.CharLiteral:
            case SyntaxKind.FloatLiteral:
            case SyntaxKind.StringLiteral:
            case SyntaxKind.StringArrayLiteral:
            case SyntaxKind.BytesLiteral:
            case SyntaxKind.NoSubstitutionTemplateLiteral:
            case SyntaxKind.TemplateHead:
            case SyntaxKind.OpenParenToken:
            case SyntaxKind.OpenBracketToken:
            case SyntaxKind.OpenParenColonToken:
            case SyntaxKind.OpenBraceToken:
            case SyntaxKind.OpenParenBraceToken:
            case SyntaxKind.OpenParenBracketToken:                
            case SyntaxKind.OpenParenAsteriskToken:
            case SyntaxKind.FunctionKeyword:            
            case SyntaxKind.NewKeyword:
            case SyntaxKind.CatchKeyword:
            case SyntaxKind.ACatchKeyword:
            case SyntaxKind.YieldKeyword: // LDMud only, like the call-shaped `await(cr)`
            case SyntaxKind.DecltypeKeyword: // LDMud only
            case SyntaxKind.TimeExpressionKeyword:
            case SyntaxKind.SlashToken:
            case SyntaxKind.SlashEqualsToken:
            case SyntaxKind.Identifier:
            case SyntaxKind.LambdaToken:
            case SyntaxKind.QuoteToken:
                return true;
            // case SyntaxKind.ImportKeyword:
            //     return lookAhead(nextTokenIsOpenParenOrLessThanOrDot);
            case SyntaxKind.ClassKeyword:
                // The scanner only yields ClassKeyword in FluffOS (LDMud uses `struct`).
                return true;
            case SyntaxKind.AsyncKeyword:
                // LDMud's inline coroutine, `async function <type>() { ... }`
                return lookAhead(nextTokenIsFunctionKeyword);
            case SyntaxKind.NullKeyword:
                if (scriptKind === ScriptKind.JSON) {
                    return true;
                }
                // fall through
            default:
                return isIdentifier();
        }
    }
    
    function isStartOfExpression(): boolean {
        if (isStartOfLeftHandSideExpression()) {
            return true;
        }

        switch (token()) {            
            case SyntaxKind.PlusToken:
            case SyntaxKind.MinusToken:
            case SyntaxKind.TildeToken:
            case SyntaxKind.ExclamationToken:
            // case SyntaxKind.DeleteKeyword:
            // case SyntaxKind.TypeOfKeyword:
            case SyntaxKind.VoidKeyword:
            case SyntaxKind.PlusPlusToken:
            case SyntaxKind.MinusMinusToken:
            case SyntaxKind.LessThanToken:
            case SyntaxKind.StringizedIdentifier:
            case SyntaxKind.AwaitKeyword:
            // case SyntaxKind.YieldKeyword:
            // case SyntaxKind.PrivateIdentifier:
                // Yield/await always starts an expression.  Either it is an identifier (in which case
                // it is definitely an expression).  Or it's a keyword (either because we're in
                // a generator or async function, or in strict mode (or both)) and it started a yield or await expression.
                return true;
            case SyntaxKind.AtToken:
                return inContext(NodeFlags.JSDoc);
            default:
                // Error tolerance.  If we see the start of some binary operator, we consider
                // that the start of an expression.  That way we'll parse out a missing identifier,
                // give a good message about an identifier being missing, and then consume the
                // rest of the binary expression.
                if (isBinaryOperator()) {
                    return true;
                }

                return isIdentifier();
        }
    }

    function parseType(): TypeNode {
        // if (contextFlags & NodeFlags.TypeExcludesFlags) {
        //     return doOutsideOfContext(NodeFlags.TypeExcludesFlags, parseType);
        // }
        // if (isStartOfFunctionTypeOrConstructorType()) {
        //     return parseFunctionOrConstructorType();
        // }
        const pos = getPositionState();
        const type = parseUnionTypeOrHigher();
        // if (!inDisallowConditionalTypesContext() && !scanner.hasPrecedingLineBreak() && parseOptional(SyntaxKind.ExtendsKeyword)) {
        //     // The type following 'extends' is not permitted to be another conditional type
        //     const extendsType = disallowConditionalTypesAnd(parseType);
        //     parseExpected(SyntaxKind.QuestionToken);
        //     const trueType = allowConditionalTypesAnd(parseType);
        //     parseExpected(SyntaxKind.ColonToken);
        //     const falseType = allowConditionalTypesAnd(parseType);
        //     return finishNode(factory.createConditionalTypeNode(type, extendsType, trueType, falseType), pos);
        // }
        return type;
    }

    function parseUnionOrIntersectionType(
        operator: SyntaxKind.BarToken | SyntaxKind.AmpersandToken,
        parseConstituentType: () => TypeNode,
        createTypeNode: (types: NodeArray<TypeNode>) => UnionTypeNode | IntersectionTypeNode,
    ): TypeNode {
        const pos = getPositionState();

        // A bracketed union may itself be one member of a union: `< <int|string>* | symbol>*`.
        const isBracketed = token() === SyntaxKind.LessThanToken;
        const hasLeadingOperator = !isBracketed && parseOptional(operator);
        let type = isBracketed ? parseBracketedUnionOrIntersectionType(operator, parseConstituentType, createTypeNode) : parseConstituentType();
        if (token() === operator || hasLeadingOperator) {
            const types = [type];
            while (parseOptional(operator)) {                
                if (token() === SyntaxKind.LessThanToken)
                    types.push(parseUnionOrIntersectionType(operator, parseConstituentType, createTypeNode));
                else {
                    const t = parseConstituentType() ?? createMissingNode(SyntaxKind.MixedKeyword, true, Diagnostics.Type_expected);
                    Debug.assertIsDefined(t);
                    types.push(t);
                }
            }
            const endPos = !!pos.macro || inContext(NodeFlags.MacroContext) ? lastOrUndefined(types)?.end : undefined;
            type = finishNode(createTypeNode(createNodeArray(types, pos, endPos)), pos, endPos);
        }
        
        return type;
    }

    /** `<int|string>`, `<int|string>*` or `<object|lwobject>**`. */
    function parseBracketedUnionOrIntersectionType(
        operator: SyntaxKind.BarToken | SyntaxKind.AmpersandToken,
        parseConstituentType: () => TypeNode,
        createTypeNode: (types: NodeArray<TypeNode>) => UnionTypeNode | IntersectionTypeNode,
    ): TypeNode {
        const pos = getPositionState();
        parseExpected(SyntaxKind.LessThanToken);
        const type = parseUnionOrIntersectionType(operator, parseConstituentType, createTypeNode);
        parseExpected(SyntaxKind.GreaterThanToken);

        if (parseOptional(SyntaxKind.AsteriskToken)) {
            return finishNode(factory.createArrayTypeNode(type), pos);
        }
        if (parseOptional(SyntaxKind.AsteriskAsteriskToken)) {
            // `<object|lwobject>** unique_array(...)`: an array of arrays
            return finishNode(factory.createArrayTypeNode(finishNode(factory.createArrayTypeNode(type), pos)), pos);
        }

        return type;
    }

    function parseTypeOperatorOrHigher(): TypeNode {
        // const operator = token();
        // switch (operator) {
        //     case SyntaxKind.KeyOfKeyword:
        //     case SyntaxKind.UniqueKeyword:
        //     case SyntaxKind.ReadonlyKeyword:
        //         return parseTypeOperator(operator);
        //     case SyntaxKind.InferKeyword:
        //         return parseInferType();
        // }
        return allowConditionalTypesAnd(parsePostfixTypeOrHigher);
    }

    function parseIntersectionTypeOrHigher(): TypeNode {
        return parseUnionOrIntersectionType(SyntaxKind.AmpersandToken, parseTypeOperatorOrHigher, factory.createIntersectionTypeNode);
    }

    function parseUnionTypeOrHigher(): TypeNode {                
        // only parse intersections inside jsdoc context
        return parseUnionOrIntersectionType(SyntaxKind.BarToken, inContext(NodeFlags.JSDoc) ? parseIntersectionTypeOrHigher : parseTypeOperatorOrHigher, factory.createUnionTypeNode);
    }

    function parsePostfixTypeOrHigher(): TypeNode {
        const pos = getPositionState();
        let type = parseNonArrayType();
                
        while (token() != SyntaxKind.EndOfFileToken) {
            if (parseOptional(SyntaxKind.AsteriskToken)) {
                type = finishNode(factory.createArrayTypeNode(type), pos);
            } else if (parseOptional(SyntaxKind.AsteriskAsteriskToken)) {
                // instead of rescanning the star, just create a nested array node
                type = finishNode(factory.createArrayTypeNode(finishNode(factory.createArrayTypeNode(type), pos)), pos);
            } else {
                return type;
            }
        }                        
    }

    function isStartOfType(inStartOfParameter?: boolean): boolean {
        switch (token()) {
            case SyntaxKind.AnyKeyword:
            case SyntaxKind.UnknownKeyword:
            case SyntaxKind.StringKeyword:
            case SyntaxKind.BytesKeyword:
            case SyntaxKind.StatusKeyword:
            case SyntaxKind.LwObjectKeyword:
            case SyntaxKind.CoroutineKeyword:
            case SyntaxKind.LpcTypeKeyword:
            case SyntaxKind.ClosureKeyword:
            case SyntaxKind.SymbolKeyword:            
            case SyntaxKind.IntKeyword:
            case SyntaxKind.FloatKeyword:
            case SyntaxKind.MixedKeyword:
            case SyntaxKind.MappingKeyword:
            case SyntaxKind.ObjectKeyword:
            case SyntaxKind.VoidKeyword:
            case SyntaxKind.UndefinedKeyword:        
            case SyntaxKind.OpenBraceToken:
            case SyntaxKind.OpenBracketToken:
            case SyntaxKind.LessThanToken:
            case SyntaxKind.BarToken:
            case SyntaxKind.AmpersandToken:
            case SyntaxKind.NewKeyword:
            case SyntaxKind.StringLiteral:
            case SyntaxKind.StringArrayLiteral:
            case SyntaxKind.NumericLiteral:
            case SyntaxKind.IntLiteral:
            case SyntaxKind.CharLiteral:
            case SyntaxKind.FloatLiteral:
            case SyntaxKind.TrueKeyword:
            case SyntaxKind.FalseKeyword:            
            case SyntaxKind.AsteriskToken:
            case SyntaxKind.QuestionToken:
            case SyntaxKind.ExclamationToken:
            case SyntaxKind.DotDotDotToken:            
            case SyntaxKind.FunctionKeyword:    
                return true;
            // case SyntaxKind.FunctionKeyword:
            //     return !inStartOfParameter;
            case SyntaxKind.MinusToken:
                return !inStartOfParameter && lookAhead(nextTokenIsNumericOrBigIntLiteral);
            case SyntaxKind.OpenParenBracketToken:
                // A mapping type, `([ ... ])`, is a type only inside a doc comment -- the same gate
                // parseNonArrayType() applies. Without it a type list such as a mapping type's value
                // types could not START with one, so `([ string: ([ string: int ]) ])` failed at the
                // inner `([` while the same nesting in the key position, parsed by parseType() directly,
                // was fine.
                return inContext(NodeFlags.JSDoc);
            case SyntaxKind.OpenParenToken:
                // Likewise a parenthesized type, so a mapping value can be `(STD_ITEM | STD_NPC)*`.
                // Doc-only, since outside one `(` starts a cast or a call.
                return inContext(NodeFlags.JSDoc);
            // case SyntaxKind.OpenParenToken:
            //     // Only consider '(' the start of a type if followed by ')', '...', an identifier, a modifier,
            //     // or something that starts a type. We don't want to consider things like '(1)' a type.
            //     return !inStartOfParameter && lookAhead(isStartOfParenthesizedOrFunctionType);            
            case SyntaxKind.BufferKeyword:
            case SyntaxKind.PromiseKeyword:
                // The scanner only yields BufferKeyword/PromiseKeyword in FluffOS (LDMud
                // uses `bytes` and has no promises), so no per-variant gate is needed here.
                return true;
            case SyntaxKind.NullKeyword:
                // `null` is a type only as a JSON literal type. It is a reserved value
                // literal in both LPC drivers (never an identifier), so unlike
                // buffer/class/new it is not demoted in the scanner. The former
                // `|| languageVariant === FluffOS` here was vestigial: nothing parses a
                // bare `null` type in FluffOS, and the sibling checks (isTypeName /
                // parseNonArrayType) already gate `null`-as-type on JSON alone.
                return scriptKind === ScriptKind.JSON;
            default:
                return isIdentifier();
        }
    }

    function parseKeywordAndNoDot(): TypeNode | undefined {
        const node = parseTokenNode<TypeNode>();
        return token() === SyntaxKind.DotToken ? undefined : node;
    }

    function parseNonArrayType(): TypeNode {
        switch (token()) {
            case SyntaxKind.AnyKeyword:
            case SyntaxKind.UnknownKeyword:
            case SyntaxKind.StringKeyword:
            case SyntaxKind.BytesKeyword:
            case SyntaxKind.CoroutineKeyword:
            case SyntaxKind.LpcTypeKeyword:
            case SyntaxKind.ClosureKeyword:
            case SyntaxKind.IntKeyword:
            case SyntaxKind.FloatKeyword:
            case SyntaxKind.FunctionKeyword:
            case SyntaxKind.MixedKeyword:
            case SyntaxKind.MappingKeyword:
            // The scanner only produces these tokens in the driver where they are types
            // (`status`/`symbol` in LDMud, `buffer` in FluffOS); elsewhere they scan as
            // identifiers, so no per-variant gate is needed here.
            case SyntaxKind.StatusKeyword:
            case SyntaxKind.SymbolKeyword:
            case SyntaxKind.BufferKeyword:
                // If these are followed by a dot, then parse these out as a dotted type reference instead.
                return parseKeywordAndNoDot();
            case SyntaxKind.UndefinedKeyword:
                // An LPCDoc type (`@returns {undefined}`). Neither driver has the word: in code
                // it is a name like any other, as in `int undefined = 1;`.
                return inContext(NodeFlags.JSDoc) || scriptKind === ScriptKind.JSON ? parseKeywordAndNoDot() : undefined;
            case SyntaxKind.PromiseKeyword:
                return parsePromiseTypeNode();
            case SyntaxKind.ObjectKeyword:
            case SyntaxKind.LwObjectKeyword:
                // A "named object" type is `object "path"`, or LDMud's `lwobject "path"`
                // (prolang.y single_basic_non_void_type). Parse it dialect-agnostically in
                // every driver/context; the checker reports when it is used outside LDMud
                // source or a JSDoc annotation (see checkGrammarNamedObjectType).
                const pos = getPositionState();
                const objectType = parseKeywordAndNoDot();
                if (token() === SyntaxKind.StringLiteral) {
                    let objectName = disallowPipe(() => disallowAsterisk(parseExpression));
                    Debug.assert(isStringLiteral(objectName) || isParenthesizedExpression(objectName) || isBinaryExpression(objectName));
                    return addImportCandidate(finishNode(factory.createNamedObjectTypeNode(objectName, objectType), pos));
                }

                return objectType;
            case SyntaxKind.AsteriskEqualsToken:
                // If there is '*=', treat it as * followed by postfix =
                scanner.reScanAsteriskEqualsToken();
                // falls through
            // case SyntaxKind.AsteriskToken:
            //     console.warn("todo - parse asterisk type");
            //     // return parseJSDocAllType();
            // case SyntaxKind.QuestionQuestionToken:
            //     // If there is '??', treat it as prefix-'?' in JSDoc type.
            //     scanner.reScanQuestionToken();
            //     // falls through
            // case SyntaxKind.QuestionToken:
            //     return parseJSDocUnknownOrNullableType();
            // case SyntaxKind.FunctionKeyword:
            //     return parseJSDocFunctionType();
            // case SyntaxKind.ExclamationToken:
            //     return parseJSDocNonNullableType();            
            case SyntaxKind.StringLiteral:
            case SyntaxKind.StringArrayLiteral:
            case SyntaxKind.IntLiteral:
            case SyntaxKind.CharLiteral:
            case SyntaxKind.FloatLiteral:               
                return parseLiteralTypeNode();            
            // case SyntaxKind.MinusToken:
            //     return lookAhead(nextTokenIsNumericOrBigIntLiteral) ? parseLiteralTypeNode(/*negative*/ true) : parseTypeReference();
            case SyntaxKind.VoidKeyword:
                return parseTokenNode<TypeNode>();               
            case SyntaxKind.OpenBraceToken:                
                return parseTypeLiteral();            
            case SyntaxKind.OpenParenBracketToken: // mapping type node, i.e. ([ ... ])
                return (inContext(NodeFlags.JSDoc)) ? parseMappingTypeNode() : undefined;
            case SyntaxKind.OpenParenToken: {
                const pos = getPositionState();
                parseExpected(SyntaxKind.OpenParenToken);
                const type = parseType();
                parseExpected(SyntaxKind.CloseParenToken);
                return finishNode(factory.createParenthesizedType(type), pos);
            }            
            case SyntaxKind.StructKeyword:
                return parseStructTypeNode(token() as KeywordSyntaxKind);
            case SyntaxKind.ClassKeyword:
                // The scanner only yields ClassKeyword in FluffOS (LDMud uses `struct`).
                return parseStructTypeNode(token() as KeywordSyntaxKind);
            case SyntaxKind.TrueKeyword:
            case SyntaxKind.FalseKeyword:
            case SyntaxKind.NullKeyword:
                if (scriptKind === ScriptKind.JSON) {
                    return parseLiteralTypeNode();       
                }   
                // fall through                 
            default:
                // Type Refs can only exist inside jsdoc
                return inContext(NodeFlags.JSDoc) ? parseTypeReference() : undefined;
        }
    }

    function parseTypeReference(): TypeReferenceNode {
        const pos = getPositionState();
        return finishNode(
            factory.createTypeReferenceNode(
                parseEntityNameOfTypeReference(),
                parseTypeArgumentsOfTypeReference(),
            ),
            pos,
        );
    }

    function parseEntityNameOfTypeReference() {
        return parseEntityName(/*allowReservedWords*/ true, Diagnostics.Type_expected);
    }

    function parseTypeArgumentsOfTypeReference() {
        if (!scanner.hasPrecedingLineBreak() && reScanLessThanToken() === SyntaxKind.LessThanToken) {
            return parseBracketedList(ParsingContext.TypeArguments, parseType, SyntaxKind.LessThanToken, SyntaxKind.GreaterThanToken);
        }
    }
    
    function parseBracketedList<T extends Node>(kind: ParsingContext, parseElement: () => T, open: PunctuationSyntaxKind, close: PunctuationSyntaxKind): NodeArray<T> {
        if (parseExpected(open)) {
            const result = parseDelimitedList(kind, parseElement);
            parseExpected(close);
            return result;
        }

        return createMissingList<T>();
    }

    

    function parseTypeLiteral(): TypeLiteralNode {
        const pos = getPositionState();
        return finishNode(factory.createTypeLiteralNode(parseObjectTypeMembers()), pos);
    }

    function parseObjectTypeMembers(): NodeArray<TypeElement> {
        let members: NodeArray<TypeElement>;
        if (parseExpected(SyntaxKind.OpenBraceToken)) {
            const typeMembers = parseList(ParsingContext.TypeMembers, parseTypeMember);
            const memberNodeArray = typeMembers as unknown as NodeArray<any>;
            // need to restore the actual positions from the flattened node list
            members = createNodeArray(flatten(memberNodeArray), memberNodeArray?.pos, memberNodeArray?.end);
            
            parseExpected(SyntaxKind.CloseBraceToken);
        }
        else {
            members = createMissingList<TypeElement>();
        }

        return members;
    }
    
    function parseStructTypeNode(structOrClassToken: KeywordSyntaxKind, isStructKeywordExpected=true): StructTypeNode {
        const pos = getPositionState();
        let structTypeKeyword = (token() === SyntaxKind.StructKeyword || token() === SyntaxKind.ClassKeyword) ? token() : structOrClassToken;
        if (isStructKeywordExpected && !parseExpected(structOrClassToken)) {
            structTypeKeyword = SyntaxKind.StructKeyword;
            createMissingNode(structOrClassToken, /*reportAtCurrentPosition*/ true, Diagnostics._0_expected, "struct");
        }
        
        // LDMud `struct mixed`: a struct of any type (prolang.y `L_STRUCT L_MIXED`).
        const qualifier = parseStructNameQualifier();
        const name = languageVariant === LanguageVariant.LDMud && !qualifier && token() === SyntaxKind.MixedKeyword ? parseIdentifierName() : parseIdentifier();
        Debug.assert(structTypeKeyword === SyntaxKind.StructKeyword || structTypeKeyword === SyntaxKind.ClassKeyword);
        return finishNode(factory.createStructTypeNode(name, structTypeKeyword, qualifier), pos);
    }

    /**
     * LDMud's struct_name may be qualified: `::S` is the program's own struct, `sefun::S` the
     * simul-efun object's and `efun::S` the driver's. Any other qualifier is an error there.
     */
    function parseStructNameQualifier(): StructNameQualifier | undefined {
        if (languageVariant !== LanguageVariant.LDMud) return undefined;
        if (token() === SyntaxKind.ColonColonToken) {
            nextToken();
            return "lfun";
        }
        if (!isIdentifier() || !lookAhead(() => nextToken() === SyntaxKind.ColonColonToken)) return undefined;
        const text = scanner.getTokenValue();
        const qualifier = text === "efun" || text === "sefun" ? text : undefined;
        if (!qualifier) parseErrorAtCurrentToken(Diagnostics.Illegal_struct_name_qualifier_0, text);
        nextToken(); // the qualifier
        nextToken(); // ::
        return qualifier;
    }

    function parseLiteralTypeNode(negative?: boolean): LiteralTypeNode {
        const pos = getPositionState();
        if (negative) {
            nextToken();
        }
        let expression: ImpliedStringConcatExpression | LiteralExpression | PrefixUnaryExpression = parseLiteralLikeNode(token()) as LiteralExpression;
        if (negative) {
            expression = finishNode(factory.createPrefixUnaryExpression(SyntaxKind.MinusToken, expression), pos);
        } else if (canImplyStringConcat(expression)) {
            let tempBinaryExpression: ImpliedStringConcatExpression;
            while (token() === SyntaxKind.StringLiteral) {
                // create implied binary expression
                const tokenNode = finishNode(factoryCreateToken(SyntaxKind.PlusToken), getPositionState());
                tempBinaryExpression = makeBinaryExpression(tempBinaryExpression ?? expression, tokenNode, parsePrimaryExpression(), pos);
            }
            
            if (tempBinaryExpression) {
                // expression = finishNode(factoryCreateParenthesizedExpression(tempBinaryExpression), pos);
                expression = finishNode(tempBinaryExpression, pos);
            }            
        }
        return finishNode(factory.createLiteralTypeNode(expression), pos);
    }

    function parseReturnStatement(): ReturnStatement {
        const pos = getPositionState();
        const hasJSDoc = hasPrecedingJSDocComment();
        parseExpected(SyntaxKind.ReturnKeyword);
        
        const expression = token() === SyntaxKind.SemicolonToken ? undefined : allowInAnd(parseExpression);
        parseSemicolon();
        return withJSDoc(finishNode(factory.createReturnStatement(expression), pos), hasJSDoc);
    }

    function parseInheritStatement(): InheritDeclaration {       
        const pos = getPositionState();
        const hasJSDoc = hasPrecedingJSDocComment();
        const mods = parseModifiers(false, false, false);

        return addImportCandidate(parseInheritStatementWorker(pos, hasJSDoc, mods));        
    }

    function parseInheritStatementWorker(pos: PositionState, hasJSDoc: boolean, modifiersIn: NodeArray<ModifierLike> | undefined, ): InheritDeclaration {        
        Debug.assert(!isSpeculating, "Inherit statements should not be speculatively parsed.");
                        
        parseExpected(SyntaxKind.InheritKeyword);
        
        let expression: InheritClauseNodeType = allowInAnd(parseExpression);        
        parseSemicolon();
        
        const inheritNode = withJSDoc(finishNode(factory.createInheritDeclaration(expression, modifiersIn), pos), hasJSDoc);
        inherits.push(inheritNode);
        
        return inheritNode;
    }

    function parseLiteralLikeNode(kind: SyntaxKind): LiteralLikeNode {        
        const pos = getPositionState();

        if (kind === SyntaxKind.StringArrayLiteral) {
            // special handling for fluffos @@ string literals, which get translated into arrays
            const stringLit = factoryCreateStringLiteral(scanner.getTokenValue(), /*isSingleQuote*/ undefined, scanner.hasExtendedUnicodeEscape());
            if (scanner.isUnterminated()) {
                stringLit.isUnterminated = true;                
            }
            const arrNode = factory.createArrayLiteralExpression([stringLit], scanner.hasPrecedingLineBreak(), false);
            nextToken();
            return finishNode(arrNode, pos);
        }

        const node =
            // Note that theoretically the following condition would hold true literals like 009,
            // which is not octal. But because of how the scanner separates the tokens, we would
            // never get a token like this. Instead, we would get 00 and 9 as two separate tokens.
            // We also do not need to check for negatives because any prefix operator would be part of a
            // parent unary expression.
            (kind === SyntaxKind.IntLiteral || kind === SyntaxKind.NumericLiteral) ? factoryCreateIntLiteral(scanner.getTokenValue(), scanner.getNumericLiteralFlags()) :
            kind === SyntaxKind.FloatLiteral ? factoryCreateFloatLiteral(scanner.getTokenValue(), scanner.getNumericLiteralFlags()) :
            kind === SyntaxKind.CharLiteral ? factoryCreateIntLiteral(scanner.getTokenValue(), scanner.getNumericLiteralFlags()) :
            kind === SyntaxKind.StringLiteral ? factoryCreateStringLiteral(internStringIfNeeded(scanner.getTokenValue()), /*isSingleQuote*/ undefined, scanner.hasExtendedUnicodeEscape()) :            
            kind === SyntaxKind.BytesLiteral ? factoryCreateBytesLiteral(scanner.getTokenValue(), scanner.hasExtendedUnicodeEscape()) :
            isLiteralKind(kind) ? factoryCreateLiteralLikeNode(kind, scanner.getTokenValue()) :
            Debug.fail();

        if (scanner.hasExtendedUnicodeEscape()) {
            node.hasExtendedUnicodeEscape = true;
        }

        if (scanner.isUnterminated()) {
            node.isUnterminated = true;
        }

        nextToken();
        return finishNode(node, pos);
    }
    
    /*
     * There are situations in which a modifier like 'const' will appear unexpectedly, such as on a class member.
     * In those situations, if we are entirely sure that 'const' is not valid on its own (such as when ASI takes effect
     * and turns it into a standalone declaration), then it is better to parse it and report an error later.
     *
     * In such situations, 'permitConstAsModifier' should be set to true.
     */
    function parseModifiers(allowDecorators: false, permitConstAsModifier?: boolean, stopOnStartOfClassStaticBlock?: boolean): NodeArray<Modifier> | undefined;
    function parseModifiers(allowDecorators: true, permitConstAsModifier?: boolean, stopOnStartOfClassStaticBlock?: boolean): NodeArray<ModifierLike> | undefined;
    function parseModifiers(allowDecorators: boolean, permitConstAsModifier?: boolean, stopOnStartOfClassStaticBlock?: boolean): NodeArray<ModifierLike> | undefined {
        const pos = getPositionState();
        let list: ModifierLike[] | undefined;
        let decorator, modifier, hasSeenStaticModifier = false, hasLeadingModifier = false, hasTrailingDecorator = false;

        // Decorators should be contiguous in a list of modifiers but can potentially appear in two places (i.e., `[...leadingDecorators, ...leadingModifiers, ...trailingDecorators, ...trailingModifiers]`).
        // The leading modifiers *should* only contain `export` and `default` when trailingDecorators are present, but we'll handle errors for any other leading modifiers in the checker.
        // It is illegal to have both leadingDecorators and trailingDecorators, but we will report that as a grammar check in the checker.

        // parse leading modifiers
        while (modifier = tryParseModifier(hasSeenStaticModifier, permitConstAsModifier, stopOnStartOfClassStaticBlock)) {
            if (modifier.kind === SyntaxKind.StaticKeyword) hasSeenStaticModifier = true;
            list = append(list, modifier);
            hasLeadingModifier = true;
        }

        // parse trailing modifiers, but only if we parsed any trailing decorators
        if (hasTrailingDecorator) {
            while (modifier = tryParseModifier(hasSeenStaticModifier, permitConstAsModifier, stopOnStartOfClassStaticBlock)) {
                if (modifier.kind === SyntaxKind.StaticKeyword) hasSeenStaticModifier = true;
                list = append(list, modifier);
            }
        }

        return list && createNodeArray(list, pos);
    }

    

    function tryParseModifier(hasSeenStaticModifier: boolean, permitConstAsModifier?: boolean, stopOnStartOfClassStaticBlock?: boolean): Modifier | undefined {
        const pos = getPositionState();
        const kind = token();

        // if (token() === SyntaxKind.ConstKeyword && permitConstAsModifier) {
        //     // We need to ensure that any subsequent modifiers appear on the same line
        //     // so that when 'const' is a standalone declaration, we don't issue an error.
        //     if (!tryParse(nextTokenIsOnSameLineAndCanFollowModifier)) {
        //         return undefined;
        //     }
        // }
        // if (stopOnStartOfClassStaticBlock && token() === SyntaxKind.StaticKeyword && lookAhead(nextTokenIsOpenBrace)) {
        //     return undefined;
        // }
        // if (hasSeenStaticModifier && token() === SyntaxKind.StaticKeyword) {
        //     return undefined;
        // }
        
        if (!parseAnyContextualModifier()) {
            return undefined;
        }
    
        nextToken();

        return finishNode(factoryCreateToken(kind as Modifier["kind"]), pos);
    }

    function parseAnyContextualModifier(): boolean {
        return isModifierKind(token()) && lookAhead(nextTokenCanFollowModifier);
        // if (scriptKind === ScriptKind.JSON) {
        //     return isModifierKind(token()) && tryParse(nextTokenCanFollowModifier);
        // } else {
        //     return isModifierKind(token());// && tryParse(nextTokenCanFollowModifier);
        // }
    }
    
    function nextTokenCanFollowModifier() {
        switch (token()) {
            case SyntaxKind.FunctionsKeyword:
            case SyntaxKind.VariablesKeyword:
            case SyntaxKind.StructsKeyword:
                // an inheritance qualifier also ends LDMud's `default private functions;`
                nextToken();
                return token() === SyntaxKind.SemicolonToken || canFollowModifier();
            // case SyntaxKind.ConstKeyword:
            //     // 'const' is only a modifier if followed by 'enum'.
            //     return nextToken() === SyntaxKind.EnumKeyword;                        
            default:
                return nextTokenIsOnSameLineAndCanFollowModifier();
        }
    }

    function nextTokenIsOnSameLineAndCanFollowModifier() {
        nextToken();
        // LPC allows modifiers to be on separate lines
        // if (scanner.hasPrecedingLineBreak()) {
        //     return false;
        // }
        return canFollowModifier();
    }

    function canFollowModifier(): boolean {
        return token() === SyntaxKind.OpenBracketToken
            || token() === SyntaxKind.OpenBraceToken
            || token() === SyntaxKind.AsteriskToken
            || token() === SyntaxKind.DotDotDotToken            
            || token() === SyntaxKind.LessThanToken // union type
            || isTypeName()
            || isLiteralPropertyName();
    }

    function isRefElement(): boolean {
        switch (token()) {
            case SyntaxKind.AmpersandToken:
            case SyntaxKind.RefKeyword:
                return true;
            default:
                return false;
        }
    }

    function isTypeName(): boolean {
        switch (token()) {
            case SyntaxKind.BytesKeyword:            
            case SyntaxKind.LwObjectKeyword:
            case SyntaxKind.CoroutineKeyword:
            case SyntaxKind.LpcTypeKeyword:
            case SyntaxKind.ClosureKeyword:                        
            case SyntaxKind.TrueKeyword:
            case SyntaxKind.FalseKeyword:
            case SyntaxKind.IntKeyword:
            case SyntaxKind.FloatKeyword:
            case SyntaxKind.StringKeyword:
            case SyntaxKind.MixedKeyword:
            case SyntaxKind.MappingKeyword:
            case SyntaxKind.ObjectKeyword:
            case SyntaxKind.StructKeyword:
            case SyntaxKind.FunctionKeyword:
            case SyntaxKind.VoidKeyword:
            // The scanner only yields these tokens in the driver where they are types
            // (`status`/`symbol` in LDMud, `buffer`/`class` in FluffOS), so no gate is
            // needed here.
            case SyntaxKind.StatusKeyword:
            case SyntaxKind.SymbolKeyword:
            case SyntaxKind.BufferKeyword:
            case SyntaxKind.PromiseKeyword:
            case SyntaxKind.ClassKeyword:
                return true;
            // handle unionable types
            // case SyntaxKind.LessThanToken:
            //     return lookAhead(()=>{
            //         while(nextToken()==SyntaxKind.LessThanToken) {}
            //         return isTypeName();
            //     });
            case SyntaxKind.NullKeyword:
                return languageVersion === ScriptTarget.JSON;
        }        

        return false;
    }

    function isLiteralPropertyName(): boolean {
        return tokenIsIdentifierOrKeyword(token()) ||
            token() === SyntaxKind.StringLiteral ||
            token() === SyntaxKind.IntLiteral;            
    }

    function isStructOrClassKeyword(): boolean {
        // The scanner only yields ClassKeyword in FluffOS (LDMud uses `struct`).
        return token() === SyntaxKind.StructKeyword ||
            token() === SyntaxKind.ClassKeyword;
    }

    function isStartOfStructDeclaration() {
        if (isStructOrClassKeyword()) {
            return lookAhead(()=>{
                if (nextToken() == SyntaxKind.Identifier) {            
                    switch (nextToken()) {
                        case SyntaxKind.OpenBraceToken: // struct decl:    struct <identifier> {
                        case SyntaxKind.OpenParenToken: // struct inherit: struct <identifier> (<identifier> {
                            return true;
                    }
                }

                return false;
            });
        }

        return false;
    }

    function parseDeclaration(): Statement {
        // `parseListElement` attempted to get the reused node at this position,
        // but the ambient context flag was not yet set, so the node appeared
        // not reusable in that context.
        let pos = getPositionState();
        let hasJSDoc = hasPrecedingJSDocComment();
        if (languageVariant === LanguageVariant.LDMud && token() === SyntaxKind.DefaultKeyword) {
            return parseDefaultVisibilityStatement(pos, hasJSDoc);
        }
        let modifiers = parseModifiers(/*allowDecorators*/ true);

        // Modifiers that directive lines stand between and their declaration (see carriedModifiers).
        const carried = carriedModifiers;
        if (carried !== undefined) {
            carriedModifiers = undefined;
            if (carried.fileName === structuralFileName) {
                // the declaration starts where its first modifier does
                pos = carried.pos;
                hasJSDoc = carried.hasJSDoc;
            }
            else {
                // the declaration is in an include: its first modifiers are in the file that includes it
                forEach(carried.modifiers, modifier => recordNodeOrigin(modifier, carried.fileName));
            }
            modifiers = modifiers ? createNodeArray([...carried.modifiers, ...modifiers], carried.modifiers.pos, modifiers.end) : carried.modifiers;
        }
        if (modifiers && (pendingIncludes !== undefined || isDirective()) && isStatementListContext(currentParsingContext)) {
            carriedModifiers = { modifiers, pos, hasJSDoc, fileName: carried !== undefined ? carried.fileName : structuralFileName };
            return pendingIncludes !== undefined ? parseAdoptedInclude(currentParsingContext, parseStatement) : parseDirective();
        }
        
        if (token() == SyntaxKind.InheritKeyword) {
            // Register the import as parseInheritStatement does, so `private inherit` / `virtual inherit` resolve.
            return addImportCandidate(parseInheritStatementWorker(pos, hasJSDoc, modifiers));
        }
        // if (isStructOrClassKeyword() && isStartOfStructDeclaration()) {            
        //     return parseStructDeclaration(pos, hasJSDoc, modifiers);                
        //     // if we saw "struct <identifier> <identifier>" then we are parsing struct as a type in a var/fun decl
        // } 

        const type = parseType();           
        const declaration = parseDeclarationWorker(pos, hasJSDoc, modifiers, type);
        if (languageVariant === LanguageVariant.LDMud && topLevel) applyDefaultVisibility(declaration, modifiers);
        return declaration;
    }

    /**
     * LDMud's default visibility, `default private functions public variables;` (prolang.y
     * default_visibility). It sets the visibility of the declarations after it that have none
     * of their own.
     */
    function parseDefaultVisibilityStatement(pos: PositionState, hasJSDoc: boolean): Statement {
        nextToken(); // default
        const words: SyntaxKind[] = [];
        while (token() !== SyntaxKind.SemicolonToken && token() !== SyntaxKind.EndOfFileToken && (isModifierKind(token()) || token() === SyntaxKind.FunctionsKeyword || token() === SyntaxKind.VariablesKeyword || token() === SyntaxKind.StructsKeyword)) {
            words.push(token());
            nextToken();
        }
        defaultVisibility = getDefaultVisibility(words);
        parseExpected(SyntaxKind.SemicolonToken);
        return withJSDoc(finishNode(factory.createEmptyStatement(), pos), hasJSDoc);
    }

    /**
     * The visibilities a `default` statement sets. Each modifier list applies to the
     * `functions`, `variables` or `structs` after it, a kind with none repeats the list before
     * it, and a statement with no kind sets all three. A kind it doesn't name gets none.
     */
    function getDefaultVisibility(words: readonly SyntaxKind[]): typeof defaultVisibility {
        const result = { functions: 0, variables: 0, structs: 0 };
        let current = ModifierFlags.None;
        let last = ModifierFlags.None;
        let sawKind = false;
        for (const kind of words) {
            const target = kind === SyntaxKind.FunctionsKeyword ? "functions" : kind === SyntaxKind.VariablesKeyword ? "variables" : kind === SyntaxKind.StructsKeyword ? "structs" : undefined;
            if (target) {
                sawKind = true;
                result[target] = current || last;
                last = current || last;
                current = ModifierFlags.None;
            }
            else {
                current |= modifierToFlag(kind) & (ModifierFlags.Private | ModifierFlags.Protected | ModifierFlags.Public | ModifierFlags.Visible | ModifierFlags.Static);
            }
        }
        if (!sawKind) {
            result.functions = current;
            result.variables = result.structs = current & ~ModifierFlags.Static;
        }
        return result;
    }

    /** Gives a program-level declaration with no visibility of its own the `default` one. */
    function applyDefaultVisibility(declaration: Statement, modifiers: NodeArray<ModifierLike> | undefined) {
        const visibility = declaration.kind === SyntaxKind.FunctionDeclaration ? defaultVisibility.functions :
            declaration.kind === SyntaxKind.VariableStatement ? defaultVisibility.variables :
            declaration.kind === SyntaxKind.StructDeclaration ? defaultVisibility.structs :
            ModifierFlags.None;
        if (!visibility) return;
        const own = modifiersToFlags(modifiers?.filter(isModifier)) & (ModifierFlags.Private | ModifierFlags.Protected | ModifierFlags.Public | ModifierFlags.Visible
            | (declaration.kind === SyntaxKind.FunctionDeclaration ? ModifierFlags.Static : ModifierFlags.None));
        if (!own) (declaration as Mutable<Statement>).defaultVisibility = visibility;
    }
    
    function parseDeclarationWorker(pos: PositionState, hasJSDoc: boolean, modifiersIn: NodeArray<ModifierLike> | undefined, typeIn: TypeNode | undefined): Statement {
        
        // if there is a comma, equals, or semi after the first token, it must be a variable declaration
        if (isIdentifier() || isEfunNameKeyword(token())) {
            const peekNext = lookAhead(() => nextToken());
            if (peekNext === SyntaxKind.OpenParenToken) {            
                // function
                return parseFunctionDeclaration(pos, hasJSDoc, modifiersIn, typeIn);
            } else if (peekNext === SyntaxKind.OpenBraceToken) {
                // struct - but this shouldn't be possible
                return parseStructDeclaration(pos, hasJSDoc, modifiersIn, typeIn);
            } else {
                return parseVariableStatement(pos, hasJSDoc, modifiersIn, typeIn);                
            }
        } else if (typeIn && isStructTypeNode(typeIn)) {
            // struct
            return parseStructDeclaration(pos, hasJSDoc, modifiersIn, typeIn);
        }

        switch (token()) {                                  
            // case SyntaxKind.VarKeyword:
            // case SyntaxKind.LetKeyword:
            // case SyntaxKind.ConstKeyword:
            // case SyntaxKind.UsingKeyword:
            // case SyntaxKind.AwaitKeyword:
            //     return parseVariableStatement(pos, hasJSDoc, modifiersIn);
            // case SyntaxKind.FunctionKeyword:
            //     return parseFunctionDeclaration(pos, hasJSDoc, modifiersIn);
            // case SyntaxKind.ClassKeyword:
            //     return parseClassDeclaration(pos, hasJSDoc, modifiersIn);
            // case SyntaxKind.InterfaceKeyword:
            //     return parseInterfaceDeclaration(pos, hasJSDoc, modifiersIn);                                    
            // case SyntaxKind.ImportKeyword:
            //     return parseImportDeclarationOrImportEqualsDeclaration(pos, hasJSDoc, modifiersIn);
            // case SyntaxKind.ExportKeyword:
            //     nextToken();
            //     switch (token()) {
            //         case SyntaxKind.DefaultKeyword:
            //         case SyntaxKind.EqualsToken:
            //             return parseExportAssignment(pos, hasJSDoc, modifiersIn);
            //         case SyntaxKind.AsKeyword:
            //             return parseNamespaceExportDeclaration(pos, hasJSDoc, modifiersIn);
            //         default:
            //             return parseExportDeclaration(pos, hasJSDoc, modifiersIn);
            //     }
            default:
                if (modifiersIn || typeIn) {
                    // We reached this point because we encountered decorators and/or modifiers and assumed a declaration
                    // would follow. For recovery and error reporting purposes, return an incomplete declaration.
                    const missing = createMissingNode<MissingDeclaration>(SyntaxKind.MissingDeclaration, /*reportAtCurrentPosition*/ true, Diagnostics.Declaration_expected);
                    setTextRangePos(missing, pos.pos);
                    (missing as Mutable<MissingDeclaration>).modifiers = modifiersIn;
                    (missing as Mutable<MissingDeclaration>).type = typeIn;
                    return missing;
                }

                // this shouldn't happen -- something went wrong w/ parse modifier or type
                nextToken();
                return createMissingNode(SyntaxKind.MissingDeclaration, /*reportAtCurrentPosition*/ true, Diagnostics.Declaration_expected);
                // return undefined!; // TODO: GH#18217
        }
    }    

    function parseStructDeclaration(pos: PositionState, hasJSDoc: boolean, modifiers: NodeArray<ModifierLike> | undefined, typeIn: TypeNode | undefined): StructDeclaration {                
        // if a type was parsed, grab the name and use that.
        const name = typeIn && isStructTypeNode(typeIn) ? typeIn.typeName as Identifier : parseIdentifier();
        
        // struct inheritance:
        //     struct Foo (Bar) { ... }
        let heritageName: Identifier | undefined = undefined;
        if (parseOptional(SyntaxKind.OpenParenToken)) {
            heritageName = parseIdentifier();
            parseExpected(SyntaxKind.CloseParenToken);
        }

        // the struct members are parsed as a type
        const type = parseType();        
                    
        // LDMud ends a struct with a semicolon (struct_decl in prolang.y). FluffOS has none
        // after a class (type_decl in grammar.y), and takes one there as it does after any
        // definition (opt_semicolon).
        if (languageVariant === LanguageVariant.FluffOS) {
            parseOptional(SyntaxKind.SemicolonToken);
        }
        else {
            parseSemicolon();
        }

        const node = factory.createStructDeclarationNode(modifiers, name, heritageName, type)
        return withJSDoc(finishNode(node, pos), hasJSDoc);
    }

    function isTypeMemberStart(): boolean {
        // Return true if we have the start of a union member
        if (
            // token() === SyntaxKind.OpenParenToken ||
            token() === SyntaxKind.LessThanToken            
        ) {
            return true;
        }
        let idToken = false;
        // Eat up all modifiers, but hold on to the last one in case it is actually an identifier
        while (isModifierKind(token())) {
            idToken = true;
            nextToken();
        }
        // Index signatures and computed property names are type members
        if (token() === SyntaxKind.OpenBracketToken) {
            return true;
        }
        if (isTypeName()) {
            return true;
        }
        // Try to get the first property-like token following all modifiers
        if (isLiteralPropertyName()) {
            idToken = true;
            nextToken();
        }
        // If we were able to get any potential identifier, check that it is
        // the start of a member declaration
        if (idToken) {
            return token() == SyntaxKind.SemicolonToken;
        }
        return false;
    }

    function parseTypeMember(): NodeArray<TypeElement> {
        const pos = getPositionState();
        const hasJSDoc = hasPrecedingJSDocComment();
        const modifiers = parseModifiers(/*allowDecorators*/ false);
        // if (isIndexSignature()) {
        //     return parseIndexSignatureDeclaration(pos, hasJSDoc, modifiers);
        // }
        return parsePropertyOrMethodSignature(pos, hasJSDoc, modifiers);
    }
   
    function parsePropertyOrMethodSignature(pos: PositionState, hasJSDoc: boolean, modifiers: NodeArray<Modifier> | undefined): NodeArray<PropertySignature | MethodSignature> {
        const type = parseType();

        let node: PropertySignature | MethodSignature;

        // As in a variable declaration, a `*` belongs to the one name after it: in
        // `int *one, two;` only `one` is an array, and `int one, *two;` makes only `two` one.
        // parseType() has already taken the first name's stars into `type`, so every later
        // member starts from the element type and adds its own. LDMud takes any number of
        // them (prolang.y, `member_name_list ',' optional_stars L_IDENTIFIER`); two are one token.
        let baseType = type;
        while (isArrayTypeNode(baseType) && baseType.elementType) baseType = baseType.elementType;
        const memberTypes: TypeNode[] = [];
        const names = parseDelimitedList(ParsingContext.PropertySignatureNames, index => {
            const starPos = getPositionState();
            let memberType: TypeNode = index === 0 ? type : factory.cloneNode(baseType);
            if (index > 0) setNodeFlags(memberType, memberType.flags | NodeFlags.Synthesized);
            while (true) {
                if (parseOptional(SyntaxKind.AsteriskToken)) {
                    memberType = finishNode(factory.createArrayTypeNode(memberType), starPos);
                }
                else if (parseOptional(SyntaxKind.AsteriskAsteriskToken)) {
                    memberType = finishNode(factory.createArrayTypeNode(finishNode(factory.createArrayTypeNode(memberType), starPos)), starPos);
                }
                else {
                    break;
                }
            }
            memberTypes[index] = memberType;
            return parsePropertyName();
        });
        let gotSemi = false;
        const nodes = map(names, (name, i) => {
            const nodeType: TypeNode = memberTypes[i] ?? type;
            let nodeModifiers = modifiers;

            if (i > 0) {
                nodeModifiers = factory.createNodeArray(map(modifiers, m=> {
                    const clonedMod = factory.cloneNode(m);
                    setNodeFlags(clonedMod, clonedMod.flags | NodeFlags.Synthesized);
                    return clonedMod;
                }));
            }

            node = factory.createPropertySignature(nodeModifiers, name, nodeType);
            
            // Although type literal properties cannot not have initializers, we attempt
            // to parse an initializer so we can report in the checker that an interface
            // property or type literal property cannot have an initializer.
            if (token() === SyntaxKind.EqualsToken) (node as Mutable<PropertySignature>).initializer = parseInitializer();

            if (token()== SyntaxKind.SemicolonToken) {
                parseSemicolon();
                gotSemi = true;
            }
                        
            return withJSDoc(finishNode(node, pos), hasJSDoc);
        });

                
        return factory.createNodeArray(nodes);
    }

    function parsePropertyName(): PropertyName {
        return parsePropertyNameWorker(/*allowComputedPropertyNames*/ true);
    }

    function parsePropertyNameWorker(allowComputedPropertyNames: boolean): PropertyName {
        if (token() === SyntaxKind.StringLiteral || token() === SyntaxKind.NumericLiteral) {
            const node = parseLiteralNode() as StringLiteral;// | NumericLiteral;
            node.text = internIdentifier(node.text);
            return node;
        }
        // if (allowComputedPropertyNames && token() === SyntaxKind.OpenBracketToken) {
        //     return parseComputedPropertyName();
        // }
        // if (token() === SyntaxKind.PrivateIdentifier) {
        //     return parsePrivateIdentifier();
        // }
        return parseIdentifierName();
    }

    function parseFunctionDeclaration(pos: PositionState, hasJSDoc: boolean, modifiers: NodeArray<ModifierLike> | undefined, type: TypeNode | undefined): FunctionDeclaration {                
        const name = parseBindingIdentifier();
        const parameters = parseParameters();
        const body = languageVariant === LanguageVariant.LDMud
            ? withFunctionNameMacro(name, () => parseFunctionBlockOrSemicolon(SignatureFlags.None))
            : parseFunctionBlockOrSemicolon(SignatureFlags.None);

        const node = factory.createFunctionDeclaration(modifiers, name, parameters, type, body);
        return setDeprecated(withJSDoc(finishNode(node, pos, pos.macro ? body?.end : undefined), hasJSDoc), modifiers);
    }

    /**
     * LDMud's `__FUNCTION__` expands to the name of the function being compiled, also inside
     * a closure in its body (lex.c, get_current_function). It is defined only while the body
     * is parsed; outside a function the driver reports an error, and so does this.
     */
    const FunctionNameMacro = "__FUNCTION__";

    function withFunctionNameMacro<T>(name: Identifier, parseBody: () => T): T {
        const saved = macroEnv.lookup(FunctionNameMacro);
        // a user's own `#define __FUNCTION__` wins
        if (saved && !saved.isBuiltIn) return parseBody();
        macroEnv.define(FunctionNameMacro, createBuiltInMacro(FunctionNameMacro, `"${idText(name)}"`));
        try {
            return parseBody();
        }
        finally {
            const current = macroEnv.lookup(FunctionNameMacro);
            if (current?.isBuiltIn) {
                if (saved) macroEnv.define(FunctionNameMacro, saved);
                else macroEnv.undef(FunctionNameMacro);
            }
        }
    }

    function parseFunctionBlockOrSemicolon(flags: SignatureFlags, diagnosticMessage?: DiagnosticMessage): Block | undefined {
        if (token() !== SyntaxKind.OpenBraceToken) {            
            if (canParseSemicolon()) {
                parseSemicolon();
                return;
            }
        }
        return parseFunctionBlock(flags, diagnosticMessage);
    }

    function parseFunctionBlock(flags: SignatureFlags, diagnosticMessage?: DiagnosticMessage): Block {
        const savedTopLevel = topLevel;
        topLevel = false;

        const block = parseBlock(!!(flags & SignatureFlags.IgnoreMissingOpenBrace), diagnosticMessage);

        topLevel = savedTopLevel;
        
        return block;
    }

    function parseVariableStatement(pos: PositionState, hasJSDoc: boolean, modifiers: NodeArray<ModifierLike> | undefined, type: TypeNode | undefined): VariableStatement {
        const declarationList = parseVariableDeclarationList(/*inForStatementInitializer*/ false, type);

        if (modifiers && modifiers.some(modifier => modifier.kind === SyntaxKind.DeprecatedKeyword)) {
            for (const decl of declarationList.declarations) {
                (decl as Mutable<VariableDeclaration>).flags |= NodeFlags.Deprecated;
            }
        }

        parseSemicolon();
        const node = factoryCreateVariableStatement(modifiers, type, declarationList);
        return withJSDoc(finishNode(node, pos), hasJSDoc);
    }

    function parseParameters(): NodeArray<ParameterDeclaration> {        
        if (!parseExpected(SyntaxKind.OpenParenToken)) {
            return createMissingList<ParameterDeclaration>();
        }

        const parameters = parseParametersWorker(SignatureFlags.None, /*allowAmbiguity*/ true);
        parseExpected(SyntaxKind.CloseParenToken);
        return parameters;
    }

    function parseParametersWorker(flags: SignatureFlags, allowAmbiguity: true): NodeArray<ParameterDeclaration>;
    function parseParametersWorker(flags: SignatureFlags, allowAmbiguity: false): NodeArray<ParameterDeclaration> | undefined;
    function parseParametersWorker(flags: SignatureFlags, allowAmbiguity: boolean): NodeArray<ParameterDeclaration> | undefined {
        const parameters = flags & SignatureFlags.JSDoc ?
            parseDelimitedList(ParsingContext.JSDocParameters, parseJSDocParameter) :
            parseDelimitedList(ParsingContext.Parameters, () => allowAmbiguity ? parseParameter() : parseParameterForSpeculation());

        return parameters;
    }

    function parseParameter(): ParameterDeclaration {
        return parseParameterWorker();
    }

    function parseParameterForSpeculation(): ParameterDeclaration | undefined {
        return parseParameterWorker(/*allowAmbiguity*/ false);
    }

    function parseParameterWorker(): ParameterDeclaration;
    function parseParameterWorker(allowAmbiguity: false): ParameterDeclaration | undefined;
    function parseParameterWorker(allowAmbiguity = true): ParameterDeclaration | undefined {
        const pos = getPositionState();
        const hasJSDoc = hasPrecedingJSDocComment();

        const modifiers = parseModifiers(/*allowDecorators*/ false, /*permitConstAsModifier*/ false, /*stopOnStartOfClassStaticBlock*/ false);

        // FormalParameter [Yield,Await]:
        //      BindingElement[?Yield,?Await]

        const savedTopLevel = topLevel;
        topLevel = false;
        
        if (!allowAmbiguity && !isParameterNameStart()) {
            return undefined;
        }

        let paramType = parseType();
        // `&` marks a by-reference parameter in both drivers; the `ref` keyword only exists
        // in FluffOS (the scanner yields RefKeyword only there), so no variant gate needed.
        const ampToken: AmpersandToken | RefToken | undefined = parseOptionalToken(SyntaxKind.AmpersandToken) || parseOptionalToken(SyntaxKind.RefKeyword);
        const arrayType = parseOptionalToken(SyntaxKind.AsteriskToken);
        if (arrayType) {
            // we'll use the array type as the type of the parameter
            paramType = factory.createArrayTypeNode(paramType);
        }
        const name = isBindingIdentifier() ? parseNameOfParameter(modifiers) : undefined;
        const dotDotDotToken = parseOptionalToken(SyntaxKind.DotDotDotToken);                
        // LD uses '=' for default values, Fluff uses ':'
        const colonToken = token() === SyntaxKind.EqualsToken ? undefined : parseOptionalToken(SyntaxKind.ColonToken);
        const init = colonToken ? parseAssignmentExpressionOrHigher(/*allowReturnTypeInArrowFunction*/ true) : parseInitializer();

        const node = withJSDoc(finishNode(factory.createParameterDeclaration(
            modifiers,
            dotDotDotToken,
            name,
            ampToken,
            paramType,
            init,
            colonToken,
        ), pos), hasJSDoc);

        topLevel = savedTopLevel;
        return node;
    }

    function parseNameOfParameter(modifiers: NodeArray<ModifierLike> | undefined) {        
        // FormalParameter [Yield,Await]:
        //      BindingElement[?Yield,?Await]
        const name = parseIdentifierOrPattern();
        if (getFullWidth(name) === 0 && !some(modifiers) && isModifierKind(token())) {
            // in cases like
            // 'use strict'
            // function foo(static)
            // isParameter('static') === true, because of isModifier('static')
            // however 'static' is not a legal identifier in a strict mode.
            // so result of this function will be ParameterDeclaration (flags = 0, name = missing, type = undefined, initializer = undefined)
            // and current token will not change => parsing of the enclosing parameter list will last till the end of time (or OOM)
            // to avoid this we'll advance cursor to the next token.
            nextToken();
        }
        return name;
    }
    
    function isParameterNameStart() {
        // Be permissive about await and yield by calling isBindingIdentifier instead of isIdentifier; disallowing
        // them during a speculative parse leads to many more follow-on errors than allowing the function to parse then later
        // complaining about the use of the keywords.
        return isBindingIdentifier() || token() === SyntaxKind.OpenBracketToken || token() === SyntaxKind.OpenBraceToken;
    }

    function parseJSDocParameter(): ParameterDeclaration {
        const pos = getPositionState();
        let name: Identifier | undefined;
        // if (token() === SyntaxKind.ThisKeyword || token() === SyntaxKind.NewKeyword) {
        //     name = parseIdentifierName();
        //     parseExpected(SyntaxKind.ColonToken);
        // }
        return finishNode(
            factory.createParameterDeclaration(
                /*modifiers*/ undefined,
                /*dotDotDotToken*/ undefined,
                // TODO(rbuckton): JSDoc parameters don't have names (except `this`/`new`), should we manufacture an empty identifier?
                name!,
                /*ampToken*/ undefined,
                parseJSDocType(), 
                /*initializer*/ undefined,
            ),
            pos,
        );
    }

    function parseVariableDeclarationList(inForStatementInitializer: boolean, type: TypeNode | undefined, parsingContext: ParsingContext = 0): VariableDeclarationList {
        const pos = getPositionState();

        let flags: NodeFlags = NodeFlags.Variable;
                
        // The user may have written the following:
        //
        //    for (let of X) { }
        //
        // In this case, we want to parse an empty declaration list, and then parse 'of'
        // as a keyword. The reason this is not automatic is that 'of' is a valid identifier.
        // So we need to look ahead to determine if 'of' should be treated as a keyword in
        // this context.
        // The checker will then give an error that there is an empty declaration list.
        let declarations: readonly VariableDeclaration[];
        // if (token() === SyntaxKind.OfKeyword && lookAhead(canFollowContextualOfKeyword)) {
        //     declarations = createMissingList<VariableDeclaration>();
        // }
        // else {
            const savedDisallowIn = inDisallowInContext();
            setDisallowInContext(inForStatementInitializer);

            declarations = parseDelimitedList(
                parsingContext || ParsingContext.VariableDeclarations,
                (index) => parseVariableDeclaration(type, index),
            );

            setDisallowInContext(savedDisallowIn);
        // }

        return finishNode(factoryCreateVariableDeclarationList(declarations, flags), pos);
    }
    
    function isInOrOfKeyword(t: SyntaxKind) {
        return t === SyntaxKind.InKeyword || t === SyntaxKind.ColonToken;
    }
    
    function parseVariableDeclaration(type: TypeNode | undefined, index?: number): VariableDeclaration {
        const pos = getPositionState();
        const hasJSDoc = hasPrecedingJSDocComment();      
        
        // type shouldn't be here, but needs to be for foreach() statement.
        // we'll parse it out and report an error in the checker    
        // this will also grab array indicators inside a decl list, i.e.
        //    string *foo, *bar, *baz;
        let tempType = parseType();
                
        // The type the stars of a name are put on: that of the declaration, without its own stars
        // (`string **a, b, *c` declares a `string` and a `string*` after the first name).
        // A declaration can be without one (`*a, b;`, which FluffOS compiles).
        let baseType = type;
        while (baseType && isArrayTypeNode(baseType)) baseType = baseType.elementType;

        // The stars of this name are an array type without the type of its elements. LDMud takes
        // any number of them (prolang.y, `name_list ',' optional_stars L_IDENTIFIER`).
        let starType = tempType;
        while (starType && isArrayTypeNode(starType) && starType.elementType) starType = starType.elementType;
        if (starType && isArrayTypeNode(starType) && baseType) {
            // we can't use the original type node, as it's in the wrong place in our hierarchy.
            // so we'll clone it and reset the position to match this array indicator
            const elementType = finishNode(factory.cloneNode(baseType), pos);
            (starType as Mutable<ArrayTypeNode>).elementType = elementType;
        } else if (index && (!tempType || !isArrayTypeNode(tempType)) && baseType && isArrayTypeNode(type)) {
            // type-in was an array but the decl type wasn't
            tempType = finishNode(factory.cloneNode(baseType), pos);            
        }  

        // `int ref n` and `int & n` are the same declaration -- docs/lpc/constructs/ref.md
        // says `&` is accepted anywhere `ref` is, and the driver agrees. Only this spot
        // was left out, which made `foreach (int & n in a)` a parse error while the
        // parameter and call-site paths (both routed through isRefElement) took it.
        const refPos = getPositionState();
        let refToken: RefToken | AmpersandToken;
        if (isRefElement()) {
            const refKind = token() as SyntaxKind.RefKeyword | SyntaxKind.AmpersandToken;
            nextToken();
            refToken = finishNode(factoryCreateToken(refKind), refPos);
        }

        const name = parseIdentifierOrPattern();                
        const initializer = isInOrOfKeyword(token()) ? undefined : parseInitializer();
        const node = factoryCreateVariableDeclaration(name, refToken, tempType, initializer);
        return withJSDoc(finishNode(node, pos), hasJSDoc);
    }

    function parseInitializer(initToken: SyntaxKind.EqualsToken | SyntaxKind.ColonToken = SyntaxKind.EqualsToken): Expression | undefined {
        return parseOptional(initToken) ? parseAssignmentExpressionOrHigher(/*allowReturnTypeInArrowFunction*/ true) : undefined;
    }

    function parseIdentifierOrPattern(): Identifier | BindingPattern {
        // if (token() === SyntaxKind.OpenBracketToken) {
        //     return parseArrayBindingPattern();
        // }
        // if (token() === SyntaxKind.OpenBraceToken) {
        //     return parseObjectBindingPattern();
        // }
        return parseBindingIdentifier();
    }

    function parseBindingIdentifier() {
        return createIdentifier(isBindingIdentifier() || isEfunNameKeyword(token()), /*diagnosticMessage*/ undefined);
    }

    function isBindingIdentifier(): boolean {
        if (token() === SyntaxKind.Identifier) {
            return true;
        }

        // `let await`/`let yield` in [Yield] or [Await] are allowed here and disallowed in the binder.
        return token() > SyntaxKind.LastReservedWord;
    }

    // An identifier that starts with two underscores has an extra underscore character prepended to it to avoid issues
    // with magic property names like '__proto__'. The 'identifiers' object is used to share a single string instance for
    // each identifier in order to reduce memory consumption.
    function createIdentifier(isTokenIdentifier: boolean, diagnosticMessage?: DiagnosticMessage, privateIdentifierDiagnosticMessage?: DiagnosticMessage): Identifier {
        if (isTokenIdentifier) {
            identifierCount++;
            const pos = getPositionState();
            pos.pos = scanner.hasLeadingAsterisks() ? scanner.getTokenStart() : getNodePos();
            // Store original token kind if it is not just an Identifier so we can report appropriate error later in type checker
            const originalKeywordKind = token();
            const text = internIdentifier(scanner.getTokenValue());            
            const hasExtendedUnicodeEscape = scanner.hasExtendedUnicodeEscape();
            nextTokenWithoutCheck();
            const identifier = finishNode(factoryCreateIdentifier(text, originalKeywordKind, hasExtendedUnicodeEscape), pos);
            if (originalKeywordKind === SyntaxKind.InKeyword) (inKeywordIdentifiers ??= []).push(identifier);
            return identifier;
        }
        
        if (token() === SyntaxKind.Unknown && scanner.tryScan(() => scanner.reScanInvalidIdentifier() === SyntaxKind.Identifier)) {
            // Scanner has already recorded an 'Invalid character' error, so no need to add another from the parser.
            return createIdentifier(/*isIdentifier*/ true);
        }

        identifierCount++;
        // Only for end of file because the error gets reported incorrectly on embedded script tags.
        const reportAtCurrentPosition = token() === SyntaxKind.EndOfFileToken;

        const isReservedWord = scanner.isReservedWord();
        const msgArg = scanner.getTokenText();

        const defaultMessage = isReservedWord ?
            Diagnostics.Identifier_expected_0_is_a_reserved_word_that_cannot_be_used_here :
            Diagnostics.Identifier_expected;

        return createMissingNode<Identifier>(SyntaxKind.Identifier, reportAtCurrentPosition, diagnosticMessage || defaultMessage, msgArg);
    }

    function getExpectedCommaDiagnostic(kind: ParsingContext) {
        return undefined;// kind === ParsingContext.EnumMembers ? Diagnostics.An_enum_member_name_must_be_followed_by_a_or : undefined;
    }

    // Parses a comma-delimited list of elements
    function parseDelimitedList<T extends Node>(kind: ParsingContext, parseElement: (index: number) => T, considerSemicolonAsDelimiter?: boolean): NodeArray<T>;
    function parseDelimitedList<T extends Node | undefined>(kind: ParsingContext, parseElement: (index: number) => T, considerSemicolonAsDelimiter?: boolean): NodeArray<NonNullable<T>> | undefined;
    function parseDelimitedList<T extends Node | undefined>(kind: ParsingContext, parseElement: (index: number) => T, considerSemicolonAsDelimiter?: boolean): NodeArray<NonNullable<T>> | undefined {
        const saveParsingContext = parsingContext;
        parsingContext |= 1 << kind;
        const list: NonNullable<T>[] = [];
        const listPos = getPositionState();

        let commaStart = -1; // Meaning the previous token was not a comma
        while (true) {
            parseDirectivesInExpression();
            if (isListElement(kind, /*inErrorRecovery*/ false)) {
                const startPos = scanner.getTokenFullStart();
                const startStream = scanner.getStateId();
                const result = parseListElement(kind, () => parseElement(list.length));
                if (!result) {
                    parsingContext = saveParsingContext;
                    return undefined;
                }
                list.push(result);
                parseDirectivesInExpression();
                commaStart = scanner.getTokenStart();

                if (parseOptional(SyntaxKind.CommaToken)) {
                    // No need to check for a zero length node since we know we parsed a comma
                    continue;
                }

                commaStart = -1; // Back to the state where the last token was not a comma
                if (isListTerminator(kind)) {
                    break;
                }

                // We didn't get a comma, and the list wasn't terminated, explicitly parse
                // out a comma so we give a good error message.
                parseExpected(SyntaxKind.CommaToken, getExpectedCommaDiagnostic(kind));

                // If the token was a semicolon, and the caller allows that, then skip it and
                // continue.  This ensures we get back on track and don't result in tons of
                // parse errors.  For example, this can happen when people do things like use
                // a semicolon to delimit object literal members.   Note: we'll have already
                // reported an error when we called parseExpected above.
                if (considerSemicolonAsDelimiter && token() === SyntaxKind.SemicolonToken && !scanner.hasPrecedingLineBreak()) {
                    nextToken();
                }
                // The stream has to match as well -- see the note in parseList: equal offsets
                // in two different macro bodies are not the same position.
                if (startPos === scanner.getTokenFullStart() && startStream === scanner.getStateId()) {
                    // What we're parsing isn't actually remotely recognizable as a element and we've consumed no tokens whatsoever
                    // Consume a token to advance the parser in some way and avoid an infinite loop
                    // This can happen when we're speculatively parsing parenthesized expressions which we think may be arrow functions,
                    // or when a modifier keyword which is disallowed as a parameter name (ie, `static` in strict mode) is supplied
                    nextToken();
                }
                continue;
            }

            if (isListTerminator(kind)) {
                break;
            }

            if (abortParsingListOrMoveToNextToken(kind)) {
                break;
            }
        }

        parsingContext = saveParsingContext;
        // Recording the trailing comma is deliberately done after the previous
        // loop, and not just if we see a list terminator. This is because the list
        // may have ended incorrectly, but it is still important to know if there
        // was a trailing comma.
        // Check if the last token was a comma.
        // Always preserve a trailing comma by marking it on the NodeArray
        const endPos = !!listPos.macro || inContext(NodeFlags.MacroContext) ? lastOrUndefined(list)?.end : undefined;
        return createNodeArray(list, listPos, /*end*/ endPos, commaStart >= 0);
    }

    /**
     * Parses a list of elements delimited by the specified punctuation. Unlike `parseDelimitedList`, this function
     * Can use any punctuation as a delimiter, not just a comma.
     * @param kind 
     * @param parseElement 
     * @param delimiter 
     */
    function parseTokenDelimitedList<T extends Node>(kind: ParsingContext, parseElement: () => T, delimiter: PunctuationSyntaxKind): NodeArray<T>;
    function parseTokenDelimitedList<T extends Node | undefined>(kind: ParsingContext, parseElement: () => T, delimiter: PunctuationSyntaxKind): NodeArray<NonNullable<T>> | undefined;
    function parseTokenDelimitedList<T extends Node | undefined>(kind: ParsingContext, parseElement: () => T, delimiter: PunctuationSyntaxKind): NodeArray<NonNullable<T>> | undefined {
        const saveParsingContext = parsingContext;
        parsingContext |= 1 << kind;
        const list: NonNullable<T>[] = [];
        const listPos = getPositionState();

        let delimStart = -1; // Meaning the previous token was not a comma
        while (true) {
            if (isListElement(kind, /*inErrorRecovery*/ false)) {
                const startPos = scanner.getTokenFullStart();
                const startStream = scanner.getStateId();
                const result = parseListElement(kind, parseElement);
                if (!result) {
                    parsingContext = saveParsingContext;
                    return undefined;
                }
                list.push(result);
                delimStart = scanner.getTokenStart();

                if (parseOptional(delimiter)) {
                    // No need to check for a zero length node since we know we parsed a comma
                    continue;
                }

                delimStart = -1; // Back to the state where the last token was not a comma
                if (isListTerminator(kind)) {
                    break;
                }

                // We didn't get a comma, and the list wasn't terminated, explicitly parse
                // out a comma so we give a good error message.
                parseExpected(delimiter);
                
                // The stream has to match as well -- see the note in parseList: equal offsets
                // in two different macro bodies are not the same position.
                if (startPos === scanner.getTokenFullStart() && startStream === scanner.getStateId()) {
                    // What we're parsing isn't actually remotely recognizable as a element and we've consumed no tokens whatsoever
                    // Consume a token to advance the parser in some way and avoid an infinite loop
                    // This can happen when we're speculatively parsing parenthesized expressions which we think may be arrow functions,
                    // or when a modifier keyword which is disallowed as a parameter name (ie, `static` in strict mode) is supplied
                    nextToken();
                }
                continue;
            }

            if (isListTerminator(kind)) {
                break;
            }

            if (abortParsingListOrMoveToNextToken(kind)) {
                break;
            }
        }

        parsingContext = saveParsingContext;
        // Recording the trailing comma is deliberately done after the previous
        // loop, and not just if we see a list terminator. This is because the list
        // may have ended incorrectly, but it is still important to know if there
        // was a trailing comma.
        // Check if the last token was a comma.
        // Always preserve a trailing comma by marking it on the NodeArray
        const endPos = !!listPos.macro || inContext(NodeFlags.MacroContext) ? lastOrUndefined(list)?.end : undefined;
        return createNodeArray(list, listPos, /*end*/ endPos, delimStart >= 0);
    }
    
    function parseExpression(): Expression {
        // Expression[in]:
        //      AssignmentExpression[in]
        //      Expression[in] , AssignmentExpression[in]

        // clear the decorator context when parsing Expression, as it should be unambiguous when parsing a decorator
        
        const pos = getPositionState();
        let expr = parseAssignmentExpressionOrHigher(/*allowReturnTypeInArrowFunction*/ true);

        if (token() == SyntaxKind.EqualsToken) {
            // this syntax is allow in LPC but is ambiguous -- it should be parenethesized for better readability
            // TODO: offer a codefix?
            expr = finishNode(factoryCreateParenthesizedExpression(parseBinaryExpressionRest(OperatorPrecedence.Equality, expr, pos)), pos);            
        }
        
        
        let operatorToken: BinaryOperatorToken;
        while (!inContext(NodeFlags.DisallowCommaContext) && (operatorToken = parseOptionalToken(SyntaxKind.CommaToken))) {
            expr = makeBinaryExpression(expr, operatorToken, parseAssignmentExpressionOrHigher(/*allowReturnTypeInArrowFunction*/ true), pos);
        }
               
        return expr;
    }

    // STATEMENTS
    function parseBlock(ignoreMissingOpenBrace: boolean, diagnosticMessage?: DiagnosticMessage): Block {

        const pos = getPositionState();
        const hasJSDoc = hasPrecedingJSDocComment();
        const openBracePosition = scanner.getTokenStart();
        const openBraceFilename = scanner.getFileName();
        const openBraceParsed = (!ignoreMissingOpenBrace && parseExpected(SyntaxKind.OpenBraceToken, diagnosticMessage) || parseOptional(SyntaxKind.OpenBraceToken));
        if (openBraceParsed || ignoreMissingOpenBrace) {
            const multiLine = scanner.hasPrecedingLineBreak();
            const statements = parseList(ParsingContext.BlockStatements, parseStatement);
            if (openBraceParsed) parseExpectedMatchingBrackets(SyntaxKind.OpenBraceToken, SyntaxKind.CloseBraceToken, openBraceParsed, openBracePosition, openBraceFilename);
            const result = withJSDoc(finishNode(factoryCreateBlock(statements, multiLine), pos), hasJSDoc);
            if (token() === SyntaxKind.EqualsToken) {
                parseErrorAtCurrentToken(Diagnostics.Declaration_or_statement_expected_This_follows_a_block_of_statements_so_if_you_intended_to_write_a_destructuring_assignment_you_might_need_to_wrap_the_whole_assignment_in_parentheses);
                nextToken();
            }

            return result;
        }
        else {
            const statements = createMissingList<Statement>();
            return withJSDoc(finishNode(factoryCreateBlock(statements, /*multiLine*/ undefined), pos), hasJSDoc);
        }
    }

    function isBinaryOperator() {
        if (inDisallowInContext() && token() === SyntaxKind.InKeyword) {
            return false;
        }

        return getBinaryOperatorPrecedence(token()) > 0;
    }

    function parseAssignmentExpressionOrHigher(allowReturnTypeInArrowFunction: boolean): Expression {
        //  AssignmentExpression[in,yield]:
        //      1) ConditionalExpression[?in,?yield]
        //      2) LeftHandSideExpression = AssignmentExpression[?in,?yield]
        //      3) LeftHandSideExpression AssignmentOperator AssignmentExpression[?in,?yield]
        //      4) ArrowFunctionExpression[?in,?yield]
        //      5) AsyncArrowFunctionExpression[in,yield,await]
        //      6) [+Yield] YieldExpression[?In]
        //
        // Note: for ease of implementation we treat productions '2' and '3' as the same thing.
        // (i.e. they're both BinaryExpressions with an assignment operator in it).        

        // Then, check if we have an arrow function (production '4' and '5') that starts with a parenthesized
        // parameter list or is an async arrow function.
        // AsyncArrowFunctionExpression:
        //      1) async[no LineTerminator here]AsyncArrowBindingIdentifier[?Yield][no LineTerminator here]=>AsyncConciseBody[?In]
        //      2) CoverCallExpressionAndAsyncArrowHead[?Yield, ?Await][no LineTerminator here]=>AsyncConciseBody[?In]
        // Production (1) of AsyncArrowFunctionExpression is parsed in "tryParseAsyncSimpleArrowFunctionExpression".
        // And production (2) is parsed in "tryParseParenthesizedArrowFunctionExpression".
        //
        // If we do successfully parse arrow-function, we must *not* recurse for productions 1, 2 or 3. An ArrowFunction is
        // not a LeftHandSideExpression, nor does it start a ConditionalExpression.  So we are done
        // with AssignmentExpression if we see one.
        // const arrowExpression = tryParseParenthesizedArrowFunctionExpression(allowReturnTypeInArrowFunction) || tryParseAsyncSimpleArrowFunctionExpression(allowReturnTypeInArrowFunction);
        // if (arrowExpression) {
        //     return arrowExpression;
        // }

        // Now try to see if we're in production '1', '2' or '3'.  A conditional expression can
        // start with a LogicalOrExpression, while the assignment productions can only start with
        // LeftHandSideExpressions.
        //
        // So, first, we try to just parse out a BinaryExpression.  If we get something that is a
        // LeftHandSide or higher, then we can try to parse out the assignment expression part.
        // Otherwise, we try to parse out the conditional expression bit.  We want to allow any
        // binary expression here, so we pass in the 'lowest' precedence here so that it matches
        // and consumes anything.
        const pos = getPositionState();
        const hasJSDoc = hasPrecedingJSDocComment();
        const expr = parseBinaryExpressionOrHigher(OperatorPrecedence.Lowest);

        // To avoid a look-ahead, we did not handle the case of an arrow function with a single un-parenthesized
        // parameter ('x => ...') above. We handle it here by checking if the parsed expression was a single
        // identifier and the current token is an arrow.
        // if (expr.kind === SyntaxKind.Identifier && token() === SyntaxKind.EqualsGreaterThanToken) {
        //     return parseSimpleArrowFunctionExpression(pos, expr as Identifier, allowReturnTypeInArrowFunction, hasJSDoc, /*asyncModifier*/ undefined);
        // }
    
        // Now see if we might be in cases '2' or '3'.
        // If the expression was a LHS expression, and we have an assignment operator, then
        // we're in '2' or '3'. Consume the assignment and return.
        //
        // Note: we call reScanGreaterToken so that we get an appropriately merged token
        // for cases like `> > =` becoming `>>=`
        if (isLeftHandSideExpression(expr) && isAssignmentOperator(reScanGreaterToken())) {
            return makeBinaryExpression(expr, parseTokenNode(), parseAssignmentExpressionOrHigher(allowReturnTypeInArrowFunction), pos);
        }

        // It wasn't an assignment or a lambda.  This is a conditional expression:
        return parseConditionalExpressionRest(expr, pos, allowReturnTypeInArrowFunction);
    }

    function makeBinaryExpression(left: Expression, operatorToken: BinaryOperatorToken, right: Expression, pos: PositionState): BinaryExpression {
        return finishNode(factory.createBinaryExpression(left, operatorToken, right), pos);
    }

    function parseBinaryExpressionOrHigher(precedence: OperatorPrecedence): Expression {
        const pos = getPositionState();
        const leftOperand = parseUnaryExpressionOrHigher();
        return parseBinaryExpressionRest(precedence, leftOperand, pos);
    }

    function parseConditionalExpressionRest(leftOperand: Expression, pos: PositionState, allowReturnTypeInArrowFunction: boolean): Expression {
        // Note: we are passed in an expression which was produced from parseBinaryExpressionOrHigher.
        const questionToken = parseOptionalToken(SyntaxKind.QuestionToken);
        if (!questionToken) {
            return leftOperand;
        }

        // Note: we explicitly 'allowIn' in the whenTrue part of the condition expression, and
        // we do not that for the 'whenFalse' part.
        let colonToken;
        return finishNode(
            factory.createConditionalExpression(
                leftOperand,
                questionToken,
                doOutsideOfContext(disallowInAndDecoratorContext, () => parseAssignmentExpressionOrHigher(/*allowReturnTypeInArrowFunction*/ false)),
                colonToken = parseExpectedToken(SyntaxKind.ColonToken),
                nodeIsPresent(colonToken)
                    ? parseAssignmentExpressionOrHigher(allowReturnTypeInArrowFunction)
                    : createMissingNode(SyntaxKind.Identifier, /*reportAtCurrentPosition*/ false, Diagnostics._0_expected, tokenToString(SyntaxKind.ColonToken)),
            ),
            pos,
        );
    }

    function parseBinaryExpressionRest(precedence: OperatorPrecedence, leftOperand: Expression, pos: PositionState): Expression {
        while (true) {
            // We either have a binary operator here, or we're finished.  We call
            // reScanGreaterToken so that we merge token sequences like > and = into >=

            reScanGreaterToken(); 
            const impliedStringConcat = canImplyStringConcat(leftOperand) && (token() == SyntaxKind.StringLiteral || token() === SyntaxKind.NoSubstitutionTemplateLiteral || token() === SyntaxKind.TemplateHead);
            const newPrecedence = getBinaryOperatorPrecedence(impliedStringConcat ? SyntaxKind.PlusToken : token());

            // Check the precedence to see if we should "take" this operator
            // - For left associative operator (all operator but **), consume the operator,
            //   recursively call the function below, and parse binaryExpression as a rightOperand
            //   of the caller if the new precedence of the operator is greater then or equal to the current precedence.
            //   For example:
            //      a - b - c;
            //            ^token; leftOperand = b. Return b to the caller as a rightOperand
            //      a * b - c
            //            ^token; leftOperand = b. Return b to the caller as a rightOperand
            //      a - b * c;
            //            ^token; leftOperand = b. Return b * c to the caller as a rightOperand
            // - For right associative operator (**), consume the operator, recursively call the function
            //   and parse binaryExpression as a rightOperand of the caller if the new precedence of
            //   the operator is strictly grater than the current precedence
            //   For example:
            //      a ** b ** c;
            //             ^^token; leftOperand = b. Return b ** c to the caller as a rightOperand
            //      a - b ** c;
            //            ^^token; leftOperand = b. Return b ** c to the caller as a rightOperand
            //      a ** b - c
            //             ^token; leftOperand = b. Return b to the caller as a rightOperand
            const consumeCurrentOperator = token() === SyntaxKind.AsteriskAsteriskToken ?
                newPrecedence >= precedence :
                newPrecedence > precedence;

            if (!consumeCurrentOperator) {
                break;
            }

            if (token() === SyntaxKind.InKeyword && inDisallowInContext()) {
                break;
            }
            if ((token() === SyntaxKind.BarToken || token() === SyntaxKind.AmpersandToken) && inDisallowBarContext()) {
                break;
            }
            if ((token() === SyntaxKind.AsteriskToken || token() === SyntaxKind.AsteriskAsteriskToken) && inDisallowAsteriskContext()) {
                break;
            }
            
            const tokenNode = impliedStringConcat ? finishNode(factoryCreateToken(SyntaxKind.PlusToken), getPositionState()) : parseTokenNode<BinaryOperatorToken>();
            const rightPos = getPositionState();
            let rightOperand = parseBinaryExpressionOrHigher(newPrecedence);
            // Both drivers take an assignment as the right operand of any binary operator. Their grammars have
            // `expr0: lvalue L_ASSIGN expr0` (LDMud prolang.y, FluffOS grammar.y), and bison reduces an lvalue
            // followed by an assignment operator to that rule whatever operator comes before it. The
            // assignment's right side is a whole expr0, so:
            //      a && b += c         a && (b += c)
            //      a + b = c           a + (b = c)
            //      a || b = 1 || c     a || (b = (1 || c))
            // reScanGreaterToken merges `> > =` into `>>=`, as in parseAssignmentExpressionOrHigher.
            if (isLeftHandSideExpression(rightOperand) && isAssignmentOperator(reScanGreaterToken())) {
                rightOperand = makeBinaryExpression(rightOperand, parseTokenNode<BinaryOperatorToken>(), parseAssignmentExpressionOrHigher(/*allowReturnTypeInArrowFunction*/ false), rightPos);
            }
            leftOperand = makeBinaryExpression(leftOperand, tokenNode, rightOperand, pos);
        }

        return leftOperand;
    }

    /**
     * Parse ES7 exponential expression and await expression
     *
     * ES7 ExponentiationExpression:
     *      1) UnaryExpression[?Yield]
     *      2) UpdateExpression[?Yield] ** ExponentiationExpression[?Yield]
     */
    function parseUnaryExpressionOrHigher(): UnaryExpression | BinaryExpression {
        /**
         * ES7 UpdateExpression:
         *      1) LeftHandSideExpression[?Yield]
         *      2) LeftHandSideExpression[?Yield][no LineTerminator here]++
         *      3) LeftHandSideExpression[?Yield][no LineTerminator here]--
         *      4) ++UnaryExpression[?Yield]
         *      5) --UnaryExpression[?Yield]
         */
        if (isUpdateExpression()) {
            const pos = getPositionState();;
            const updateExpression = parseUpdateExpression();
            return token() === SyntaxKind.AsteriskAsteriskToken ? //|| token() === SyntaxKind.EqualsToken ?
                parseBinaryExpressionRest(getBinaryOperatorPrecedence(token()), updateExpression, pos) as BinaryExpression :
                // token() === SyntaxKind.EqualsToken ? parseAssignmentExpressionOrHigher(/*allowReturnTypeInArrowFunction*/ true) :
                updateExpression;
        }

        /**
         * ES7 UnaryExpression:
         *      1) UpdateExpression[?yield]
         *      2) delete UpdateExpression[?yield]
         *      3) void UpdateExpression[?yield]
         *      4) typeof UpdateExpression[?yield]
         *      5) + UpdateExpression[?yield]
         *      6) - UpdateExpression[?yield]
         *      7) ~ UpdateExpression[?yield]
         *      8) ! UpdateExpression[?yield]
         *      9) (cast) UpdateExpression[?yield]
         */
        const unaryOperator = token();
        const simpleUnaryExpression = parseSimpleUnaryExpression();
        if (token() === SyntaxKind.AsteriskAsteriskToken) {
            const pos = skipTrivia(sourceText, simpleUnaryExpression.pos);
            const { end } = simpleUnaryExpression;
            
            Debug.assert(isKeywordOrPunctuation(unaryOperator));
            parseErrorAt(pos, end, getNodeOriginFileName(simpleUnaryExpression), Diagnostics.An_unary_expression_with_the_0_operator_is_not_allowed_in_the_left_hand_side_of_an_exponentiation_expression_Consider_enclosing_the_expression_in_parentheses, tokenToString(unaryOperator));            
        }
        return simpleUnaryExpression;
    }    

    /**
     * Parse ES7 simple-unary expression or higher:
     *
     * ES7 UnaryExpression:
     *      1) UpdateExpression[?yield]
     *      2) delete UnaryExpression[?yield]
     *      3) void UnaryExpression[?yield]
     *      4) typeof UnaryExpression[?yield]
     *      5) + UnaryExpression[?yield]
     *      6) - UnaryExpression[?yield]
     *      7) ~ UnaryExpression[?yield]
     *      8) ! UnaryExpression[?yield]
     *      9) [+Await] await UnaryExpression[?yield]
     */
    function parseSimpleUnaryExpression(): UnaryExpression {
        switch (token()) {
            case SyntaxKind.LessThanToken:
                // a variable declared in an expression, as in `foreach (key, <int|string> val : m)`
                if (isBracketedTypeOfDeclaration()) {
                    return parseVariableDeclaration(/*type*/ undefined) as Node as UnaryExpression;
                }
                // falls through
            case SyntaxKind.PlusToken:
            case SyntaxKind.MinusToken:
            case SyntaxKind.TildeToken:
            case SyntaxKind.ExclamationToken:
                return parsePrefixUnaryExpression();
            // case SyntaxKind.VoidKeyword:
            //     return parseVoidExpression();
            case SyntaxKind.AwaitKeyword:
                // FluffOS: `L_AWAIT expr %prec '!'` -- unary-prefix precedence, so
                // `await a + b` is `(await a) + b`. LDMud's `await(cr)` is call-shaped and
                // parses as a primary expression (parseCoroutineCallExpression).
                if (languageVariant !== LanguageVariant.LDMud) {
                    return parseAwaitExpression();
                }
                return parseUpdateExpression();
            case SyntaxKind.AmpersandToken:
                // LDMud 3.6: a reference is an expression of its own, not only a call argument
                // (prolang.y, lvalue_reference under expr0). FluffOS has `&` only on an argument.
                if (languageVariant === LanguageVariant.LDMud) {
                    return parseLvalueReference();
                }
                return parseUpdateExpression();
            case SyntaxKind.TimeExpressionKeyword:
                // FluffOS lists `time_expression` under `expr`, not `primary_expr`, so it
                // parses here rather than in parsePrimaryExpression (where `catch` lives)
                // and therefore takes no postfix.
                return parseTimeExpression();
            case SyntaxKind.OpenParenToken:
            case SyntaxKind.OpenParenBraceToken:                
                // try parsing this as a type assertion. 
                // if it can't be then fall through so that we can 
                // parse it as a primary (parenthesized) expression
                const assertExpr = parseMaybeTypeAssertion();
                if (assertExpr) {
                    return assertExpr;
                }                
                // fall through            
            default:
                return parseUpdateExpression();
        }
    }

    /**
     * Whether the `<` at hand starts the type of a variable that is declared here: LDMud's
     * `<int|string>* x` (prolang.y, `local_name_lvalue: basic_type L_IDENTIFIER`), in the head of a
     * `foreach` or in an expression. Anywhere else a `<` that starts an operand counts from the
     * end of an array (`a[<1]`), and what follows that is no type.
     */
    function isBracketedTypeOfDeclaration(): boolean {
        if (token() !== SyntaxKind.LessThanToken || languageVariant !== LanguageVariant.LDMud) {
            return false;
        }
        return lookAhead(() => {
            nextToken();
            if (!isTypeName() && token() !== SyntaxKind.LessThanToken) return false;
            // the rest of the type is read as such; what it reports is undone with the lookahead
            const errorCount = parseDiagnostics.length;
            while (token() !== SyntaxKind.GreaterThanToken) {
                if (!parseUnionTypeOrHigher() || parseDiagnostics.length !== errorCount) return false;
            }
            nextToken();
            while (token() === SyntaxKind.AsteriskToken || token() === SyntaxKind.AsteriskAsteriskToken) nextToken();
            return isRefElement() ? nextTokenIsIdentifierOrKeyword() : isBindingIdentifier();
        });
    }

    function parseNewStructExpression(): NewStructExpression {
        const pos = getPositionState();
        parseExpected(SyntaxKind.OpenParenToken);
        parseExpected(SyntaxKind.LessThanToken);
        
        const type = parseStructTypeNode(SyntaxKind.StructKeyword, false);
        Debug.assert(type.kind === SyntaxKind.StructType, "Expected a struct type node");
        
        parseExpected(SyntaxKind.GreaterThanToken);        

        // structs can be empty, have arguments separated by commas, or have named arguments (but not a combo of both)
        //   (<foo>)
        //   (<foo> 1, 2, 3)
        //   (<foo> bar: 1, baz: 2)
        // a member's name may be a non-reserved keyword, as in `(<compile_string_options> functions: ...)`
        const hasNamedArgs = lookAhead(() => isIdentifier() && nextToken() === SyntaxKind.ColonToken);
        let args: NodeArray<Expression|ObjectLiteralElementLike>;
        if (hasNamedArgs) {
            args = parseDelimitedList(ParsingContext.ArgumentExpressions, parseNamedArgumentExpression);
        } else {
            args = parseDelimitedList(ParsingContext.ArgumentExpressions, parseArgumentExpression);
        }
        
        parseExpected(SyntaxKind.CloseParenToken);

        return finishNode(factory.createNewStructExpression(type, args), pos);
    }

    function parseMaybeTypeAssertion(): TypeAssertion | undefined {
        const pos = getPositionState();

        if (lookAhead(()=> {            
            const hasBrace = parseOptional(SyntaxKind.OpenParenBraceToken);
            if (!hasBrace) parseExpected(SyntaxKind.OpenParenToken);
            
            let isStruct = false;
            if (token() === SyntaxKind.LessThanToken) {
                const peekNext = lookAhead(() => nextToken());
             
                // if the next token is an identifier, this is a struct declaration
                // otherwise, it's a type assertion with a union type
                if (peekNext===SyntaxKind.Identifier) {
                    isStruct = parseOptional(SyntaxKind.LessThanToken);
                }
            }  
            
            if (token() !== SyntaxKind.LessThanToken && !isTypeName()) return false; 
            const type = parseType();
                                    
            if (isStruct) {            
                parseExpected(SyntaxKind.GreaterThanToken);
            }
            
            if (hasBrace) {
                // `({ type })` is a type assertion only when the `})` is really there. An array
                // literal can start with a type name too: `({ function int() { ... }, ... })`.
                if (!parseOptional(SyntaxKind.CloseBraceToken) || !parseOptional(SyntaxKind.CloseParenToken)) {
                    return false;
                }
            } else if (!parseOptional(SyntaxKind.CloseParenToken)) {
                // not a type assertion
                return false;
            } 

            return true;
        })) {                    
            const hasBrace = parseOptional(SyntaxKind.OpenParenBraceToken);
            if (!hasBrace) parseExpected(SyntaxKind.OpenParenToken);
            
            let isStruct = false;
            if (token() === SyntaxKind.LessThanToken) {
                const peekNext = lookAhead(() => nextToken());
             
                // if the next token is an identifier, this is a struct declaration
                // otherwise, it's a type assertion with a union type
                if (peekNext===SyntaxKind.Identifier) {
                    isStruct = parseOptional(SyntaxKind.LessThanToken);
                }
            }            
            
            if (token() !== SyntaxKind.LessThanToken && !isTypeName()) return undefined; 
            const type = parseType();
                                    
            if (isStruct) {            
                parseExpected(SyntaxKind.GreaterThanToken);
            }
            
            if (hasBrace) {                        
                // definitely a type assertion
                parseExpected(SyntaxKind.CloseBraceToken);            
                parseExpected(SyntaxKind.CloseParenToken);
            } else if (!parseOptional(SyntaxKind.CloseParenToken)) {
                // not a type assertion
                return undefined;
            }       
                        
            const operandPos = getPositionState();
            let expression = parseSimpleUnaryExpression();
            // The target of an assignment cannot be cast: `(int)x = y` casts the assignment. Both
            // grammars have `cast expr0` next to `lvalue L_ASSIGN expr0`, and with an assignment
            // operator ahead the operand can only be that lvalue. The assignment's right side is a
            // whole expression. As for `!x = y` (see parsePrefixUnaryExpression), the assignment is
            // put in a parenthesized expression, for parentheses that are not written.
            if (isLeftHandSideExpression(expression) && isAssignmentOperator(reScanGreaterToken())) {
                const assignment = makeBinaryExpression(expression, parseTokenNode<BinaryOperatorToken>(), parseAssignmentExpressionOrHigher(/*allowReturnTypeInArrowFunction*/ false), operandPos);
                expression = finishNode(factoryCreateParenthesizedExpression(assignment), operandPos);
            }
            return finishNode(factory.createTypeAssertion(type, expression), pos);            
        }

        return undefined;
        // return expr;
    }    
    
    function parsePrefixUnaryExpression() {
        const pos = getPositionState();                                
        const operator = token() as PrefixUnaryOperator;
        nextToken();
        const operandPos = getPositionState();
        let expr = disallowComma(parseSimpleUnaryExpression);
        // An assignment can follow a unary operator's operand: `!i = fn()` is `!(i = fn())`. As for a binary
        // operator's right operand (see parseBinaryExpressionRest), both drivers' grammars reduce the lvalue
        // operand of `!`, `~` and `-` to `lvalue L_ASSIGN expr0`, so the assignment's right side is a whole
        // expression: `!i = a || b` is `!(i = (a || b))`.
        // this syntax is allow in LPC but is ambiguous -- it should be parenethesized for better readability
        // TODO: offer a codefix?
        if (isLeftHandSideExpression(expr) && isAssignmentOperator(reScanGreaterToken())) {
            const assignment = makeBinaryExpression(expr, parseTokenNode<BinaryOperatorToken>(), parseAssignmentExpressionOrHigher(/*allowReturnTypeInArrowFunction*/ false), operandPos);
            expr = finishNode(factoryCreateParenthesizedExpression(assignment), operandPos);
        }
        return finishNode(factory.createPrefixUnaryExpression(operator, expr), pos);
    }

    /**
     * LDMud's `lvalue_reference`: `&name`, `&(lvalue)` or `&(function_call)`, as in
     * `mixed r = &x;`, `return &a;` or `&(arr[2..<4])`. `&x = expr` assigns through the
     * reference (`lvalue_reference L_ASSIGN expr0`); it is kept as `&(x = expr)`, whose type is
     * the assignment's.
     */
    function parseLvalueReference(): UnaryExpression {
        const pos = getPositionState();
        const ampToken = parseExpectedToken(SyntaxKind.AmpersandToken);
        const operandPos = getPositionState();
        let expr: Expression = parseLeftHandSideExpressionOrHigher();
        if (isLeftHandSideExpression(expr) && isAssignmentOperator(reScanGreaterToken())) {
            expr = makeBinaryExpression(expr, parseTokenNode<BinaryOperatorToken>(), parseAssignmentExpressionOrHigher(/*allowReturnTypeInArrowFunction*/ false), operandPos);
        }
        return finishNode(factory.createByRefElement(ampToken, expr), pos) as Expression as UnaryExpression;
    }

    /**
     * Check if the current token can possibly be an ES7 increment expression.
     *
     * ES7 UpdateExpression:
     *      LeftHandSideExpression[?Yield]
     *      LeftHandSideExpression[?Yield][no LineTerminator here]++
     *      LeftHandSideExpression[?Yield][no LineTerminator here]--
     *      ++LeftHandSideExpression[?Yield]
     *      --LeftHandSideExpression[?Yield]
     */
    function isUpdateExpression(): boolean {
        // This function is called inside parseUnaryExpression to decide
        // whether to call parseSimpleUnaryExpression or call parseUpdateExpression directly
        switch (token()) {
            case SyntaxKind.PlusToken:
            case SyntaxKind.MinusToken:
            case SyntaxKind.TildeToken:
            case SyntaxKind.ExclamationToken:            
            case SyntaxKind.VoidKeyword:            
            case SyntaxKind.LessThanToken:
            case SyntaxKind.OpenParenBraceToken: // ambiguous, so let simple unary try first
            case SyntaxKind.TimeExpressionKeyword: // a UnaryExpression, not an LHS expression
                return false;
            case SyntaxKind.AmpersandToken:
                // an LDMud reference, `&x`, is a unary expression (see parseLvalueReference)
                return languageVariant !== LanguageVariant.LDMud;
            case SyntaxKind.AwaitKeyword:
                // a UnaryExpression in FluffOS; LDMud's call-shaped `await(cr)` is a primary
                return languageVariant === LanguageVariant.LDMud;
            case SyntaxKind.OpenParenToken:
                return lookAhead(()=>(nextToken() === SyntaxKind.LessThanToken));
            default:
                return true;
        }
    }

    /**
     * Parse ES7 UpdateExpression. UpdateExpression is used instead of ES6's PostFixExpression.
     *
     * ES7 UpdateExpression[yield]:
     *      1) LeftHandSideExpression[?yield]
     *      2) LeftHandSideExpression[?yield] [[no LineTerminator here]]++
     *      3) LeftHandSideExpression[?yield] [[no LineTerminator here]]--
     *      4) ++LeftHandSideExpression[?yield]
     *      5) --LeftHandSideExpression[?yield]
     * In TypeScript (2), (3) are parsed as PostfixUnaryExpression. (4), (5) are parsed as PrefixUnaryExpression
     */
    function parseUpdateExpression(): UpdateExpression {
        if (token() === SyntaxKind.PlusPlusToken || token() === SyntaxKind.MinusMinusToken) {
            const pos = getPositionState();;
            return finishNode(factory.createPrefixUnaryExpression(token() as PrefixUnaryOperator, nextTokenAnd(parseLeftHandSideExpressionOrHigher)), pos);
        }        

        const exprPos = getPositionState();
        const expression = parseLeftHandSideExpressionOrHigher();

        // Debug.assert(isLeftHandSideExpression(expression), "expression is not left hand type");
        if ((token() === SyntaxKind.PlusPlusToken || token() === SyntaxKind.MinusMinusToken) && !scanner.hasPrecedingLineBreak()) {
            const operator = token() as PostfixUnaryOperator;
            nextToken();
            // Debug.assert(exprPos.pos == expression.pos, "expression and expression position should be the same");
            return finishNode(factory.createPostfixUnaryExpression(expression, operator), exprPos);
        }

        return expression;
    }

    function parseLeftHandSideExpressionOrHigher(): LeftHandSideExpression {
        // Original Ecma:
        // LeftHandSideExpression: See 11.2
        //      NewExpression
        //      CallExpression
        //
        // Our simplification:
        //
        // LeftHandSideExpression: See 11.2
        //      MemberExpression
        //      CallExpression
        //
        // See comment in parseMemberExpressionOrHigher on how we replaced NewExpression with
        // MemberExpression to make our lives easier.
        //
        // to best understand the below code, it's important to see how CallExpression expands
        // out into its own productions:
        //
        // CallExpression:
        //      MemberExpression Arguments
        //      CallExpression Arguments
        //      CallExpression[Expression]
        //      CallExpression.IdentifierName
        //      import (AssignmentExpression)
        //      super Arguments
        //      super.IdentifierName
        //
        // Because of the recursion in these calls, we need to bottom out first. There are three
        // bottom out states we can run into: 1) We see 'super' which must start either of
        // the last two CallExpression productions. 2) We see 'import' which must start import call.
        // 3)we have a MemberExpression which either completes the LeftHandSideExpression,
        // or starts the beginning of the first four CallExpression productions.        
        const pos = getPositionState();
        let expression: MemberExpression;
        // if (token() === SyntaxKind.ImportKeyword) {
            // if (lookAhead(nextTokenIsOpenParenOrLessThan)) {
            //     // We don't want to eagerly consume all import keyword as import call expression so we look ahead to find "("
            //     // For example:
            //     //      var foo3 = require("subfolder
            //     //      import * as foo1 from "module-from-node
            //     // We want this import to be a statement rather than import call expression
            //     sourceFlags |= NodeFlags.PossiblyContainsDynamicImport;
            //     expression = parseTokenNode<PrimaryExpression>();
            // }
            // else if (lookAhead(nextTokenIsDot)) {
            //     // This is an 'import.*' metaproperty (i.e. 'import.meta')
            //     nextToken(); // advance past the 'import'
            //     nextToken(); // advance past the dot
            //     expression = finishNode(factory.createMetaProperty(SyntaxKind.ImportKeyword, parseIdentifierName()), pos);
            //     sourceFlags |= NodeFlags.PossiblyContainsImportMeta;
            // }
            // else {
                // expression = parseMemberExpressionOrHigher();
            // }
        // }
        // else {
            // }
        
        // potentially parse super w/o a prefix (i.e. ::fn() )
        expression = (token() == SyntaxKind.ColonColonToken)  ? parseSuperExpression(pos) : parseMemberExpressionOrHigher();//token() === SyntaxKind.SuperKeyword ? parseSuperExpression() : parseMemberExpressionOrHigher();
        
        // Now, we *may* be complete.  However, we might have consumed the start of a
        // CallExpression or OptionalExpression.  As such, we need to consume the rest
        // of it here to be complete.
        return parseCallExpressionRest(pos, expression);
    }

    function parseCallExpressionRest(pos: PositionState, expression: LeftHandSideExpression): LeftHandSideExpression {
        while (true) {
            expression = parseMemberExpressionRest(pos, expression, /*allowOptionalChain*/ true);                                    
            if (token() === SyntaxKind.OpenParenToken) {
                // Absorb type arguments into CallExpression when preceding expression is ExpressionWithTypeArguments                
                const argumentList = parseArgumentList();                

                const ceName = isIdentifierNode(expression) ? expression.text : undefined;
                if (ceName==="clone_object") {                
                    const cloneExpr = factory.createCloneObjectExpression(expression, argumentList);
                    expression = addImportCandidate(finishNode(cloneExpr, pos));
                    continue;
                } else {
                    const callExpr = factoryCreateCallExpression(expression, argumentList);
                    expression = finishNode(callExpr, pos);

                    if (ceName==="base_name") {
                        addImportCandidate(expression as CallExpression);  
                    }

                    continue;
                }
            }
            break;
        }
        return expression;
    }

    function addImportCandidate<T extends ImportCandidateNode>(node: T): T {
        importCandidates.push(node);
        return node;
    }

    function parseArgumentList() {
        parseExpected(SyntaxKind.OpenParenToken);        
        const result = parseDelimitedList(ParsingContext.ArgumentExpressions, parseArgumentExpression);
        const isComplete = parseExpected(SyntaxKind.CloseParenToken);
        return markNodeAsComplete(result, isComplete);
    }
    
    function markNodeAsComplete<T extends Node>(node: NodeArray<T>, isComplete: boolean | undefined): NodeArray<T> {
        (node as MutableNodeArray<T>).isComplete = isComplete;        
        return node;
    }

    function parseArgumentExpression(): Expression {
        return doOutsideOfContext(disallowInAndDecoratorContext, parseArgumentOrArrayLiteralElement);
    }

    function parseNamedArgumentExpression(): ObjectLiteralElementLike {
        return doOutsideOfContext(disallowInAndDecoratorContext, parseNamedArgumentElement);
    }

    function parseNamedArgumentElement(): ObjectLiteralElementLike {
        const pos = getPositionState();
        const hasJSDoc = hasPrecedingJSDocComment();

        const name = parsePropertyName();
        parseExpected(SyntaxKind.ColonToken);
        const initializer = allowInAnd(()=>parseAssignmentExpressionOrHigher(/*allowReturnTypeInArrowFunction*/ true));
        const node = factory.createPropertyAssignment(name, initializer);
        return withJSDoc(finishNode(node, pos), hasJSDoc);
    }

    function parseSuperExpression(pos: PositionState, left?: Expression): MemberExpression {
        const hasJSDoc = hasPrecedingJSDocComment();

        parseExpectedToken(SyntaxKind.ColonColonToken);
        
        const name = isIdentifier() ? parseIdentifier() : createMissingNode<Identifier>(SyntaxKind.Identifier, true, Diagnostics.Identifier_expected);

        if (left && !(isIdentifierNode(left) || isStringLiteral(left))) {
            parseErrorAtRange(left, getNodeOriginFileName(left), Diagnostics.Identifier_or_string_expected);
        }

        const node = factory.createSuperAccessExpression(name, left as Identifier);
        
        return withJSDoc(finishNode(node, pos), hasJSDoc);
    }

    function parseMemberExpressionOrHigher(): MemberExpression {
        // Note: to make our lives simpler, we decompose the NewExpression productions and
        // place ObjectCreationExpression and FunctionExpression into PrimaryExpression.
        // like so:
        //
        //   PrimaryExpression : See 11.1
        //      this
        //      Identifier
        //      Literal
        //      ArrayLiteral
        //      ObjectLiteral
        //      (Expression)
        //      FunctionExpression
        //      new MemberExpression Arguments?
        //
        //   MemberExpression : See 11.2
        //      PrimaryExpression
        //      MemberExpression[Expression]
        //      MemberExpression.IdentifierName
        //
        //   CallExpression : See 11.2
        //      MemberExpression
        //      CallExpression Arguments
        //      CallExpression[Expression]
        //      CallExpression.IdentifierName
        //
        // Technically this is ambiguous.  i.e. CallExpression defines:
        //
        //   CallExpression:
        //      CallExpression Arguments
        //
        // If you see: "new Foo()"
        //
        // Then that could be treated as a single ObjectCreationExpression, or it could be
        // treated as the invocation of "new Foo".  We disambiguate that in code (to match
        // the original grammar) by making sure that if we see an ObjectCreationExpression
        // we always consume arguments if they are there. So we treat "new Foo()" as an
        // object creation only, and not at all as an invocation.  Another way to think
        // about this is that for every "new" that we see, we will consume an argument list if
        // it is there as part of the *associated* object creation node.  Any additional
        // argument lists we see, will become invocation expressions.
        //
        // Because there are no other places in the grammar now that refer to FunctionExpression
        // or ObjectCreationExpression, it is safe to push down into the PrimaryExpression
        // production.
        //
        // Because CallExpression and MemberExpression are left recursive, we need to bottom out
        // of the recursion immediately.  So we parse out a primary expression to start with.
        const pos = getPositionState();
        const expression = parsePrimaryExpression();
        return parseMemberExpressionRest(pos, expression, /*allowOptionalChain*/ true);
    }

    function isArrowPropertyAccess() {
        return token() === SyntaxKind.MinusGreaterThanToken;
    }

    function parseMemberExpressionRest(pos: PositionState, expression: LeftHandSideExpression, allowOptionalChain: boolean): MemberExpression {
        while (true) {
            let isPropertyAccess = false;
            let propertyAccessToken: Token<SyntaxKind.DotToken | SyntaxKind.MinusGreaterThanToken> | undefined;

            if (token() == SyntaxKind.ColonColonToken) {
                expression = parseSuperExpression(pos, expression)
            }

            // FluffOS optional chaining: expr?.name (optional member) and expr?.[idx]
            // (optional index), both lexed with a leading QuestionDotToken.
            if (allowOptionalChain && token() === SyntaxKind.QuestionDotToken) {
                const questionDotToken = parseTokenNode<QuestionDotToken>();
                if (parseOptional(SyntaxKind.OpenBracketToken)) {
                    expression = parseElementAccessExpressionRest(pos, expression, /*optionalChain*/ true);
                }
                else {
                    expression = parsePropertyAccessExpressionRest(pos, expression, questionDotToken, /*optionalChain*/ true);
                }
                continue;
            }

            if (token() == SyntaxKind.DotToken || token() == SyntaxKind.MinusGreaterThanToken) {
                isPropertyAccess = true;
                propertyAccessToken = parseTokenNode();
            }

            if (isPropertyAccess) {
                expression = parsePropertyAccessExpressionRest(pos, expression, propertyAccessToken);
                continue;
            }

            // handle implied string concatenation - consume all string literal nodes to the right
            expression = tryParseImpliedStringConcatExpression(expression, pos);

            if (parseOptional(SyntaxKind.OpenBracketToken)) {
                expression = parseElementAccessExpressionRest(pos, expression);
                continue;
            }

            return expression as MemberExpression;
        }
    }

    function tryParseImpliedStringConcatExpression(expression: LeftHandSideExpression, pos: PositionState): LeftHandSideExpression {
        let tempBinaryExpression: Expression | undefined;
        // LDMud joins adjacent bytes literals as it does strings (lex.c): `b"\x00" b"\x01"`.
        const isBytes = expression.kind === SyntaxKind.BytesLiteral;
        while (isBytes ? token() === SyntaxKind.BytesLiteral : canImplyStringConcat(expression) && isStartOfImpliedStringConcat()) {
            const tokenNode = finishNode(factoryCreateToken(SyntaxKind.PlusToken), getPositionState());
            tempBinaryExpression = makeBinaryExpression(tempBinaryExpression ?? expression, tokenNode, parsePrimaryExpression(), pos);
        }
        if (tempBinaryExpression) {
            return finishNode(factoryCreateParenthesizedExpression(tempBinaryExpression), pos);
        }

        return expression;
    }

    function canImplyStringConcat(expression: Node): boolean {
        return isStringLiteral(expression) || isBinaryExpression(expression) || isTemplateExpression(expression);
    }

    // FluffOS allows a template literal to sit adjacent to a string or another template
    // literal and implicitly concatenate (unlike JavaScript). These are the tokens that
    // begin such an adjacent operand.
    function isStartOfImpliedStringConcat(): boolean {
        return token() === SyntaxKind.StringLiteral
            || token() === SyntaxKind.StringizedIdentifier
            || token() === SyntaxKind.NoSubstitutionTemplateLiteral
            || token() === SyntaxKind.TemplateHead;
    }

    // LDMud '[>n]', '[>a..>b]': '>' (count from the start, negatives allowed) prefixes a whole index bound, as '<'
    // does (count from the end). Parsed as a prefix unary over the bound.
    function parseIndexBound(parseBound: () => Expression): Expression {
        if (languageVariant !== LanguageVariant.LDMud || token() !== SyntaxKind.GreaterThanToken) return parseBound();
        const pos = getPositionState();
        nextToken();
        return finishNode(factory.createPrefixUnaryExpression(SyntaxKind.GreaterThanToken as PrefixUnaryOperator, parseBound()), pos);
    }

    /**
     * LDMud: each index of a multi-value mapping element, `m[key, i]`, may carry its own `>`
     * bound, as in `m["b", >-3]` (t-lvalues.c).
     */
    function parseIndexBoundList(): Expression {
        return allowCommaInAnd(() => {
            const pos = getPositionState();
            let expr = parseIndexBound(() => parseAssignmentExpressionOrHigher(/*allowReturnTypeInArrowFunction*/ true));
            let operatorToken: BinaryOperatorToken | undefined;
            while ((operatorToken = parseOptionalToken(SyntaxKind.CommaToken))) {
                expr = makeBinaryExpression(expr, operatorToken, parseIndexBound(() => parseAssignmentExpressionOrHigher(/*allowReturnTypeInArrowFunction*/ true)), pos);
            }
            return expr;
        });
    }

    function parseMaybeRangeExpression(rangeTerminatorToken:PunctuationSyntaxKind): RangeExpression | Expression {        
        const pos = getPositionState();
        let left: Expression, right: Expression;
        // A `..` makes this a range even when one side is omitted -- `x..` and `..x` are both
        // ranges. Keying off `right` alone dropped the range node for an open end, leaving the
        // left operand behind as if it had been a plain index.
        let sawDotDot = false;
        if (parseOptional(SyntaxKind.DotDotToken)) {
            sawDotDot = true;
            right = allowInAnd(parseExpression);
        } else {
            left = allowInAnd(parseExpression);
            if (parseOptional(SyntaxKind.DotDotToken)) {
                sawDotDot = true;
                if (token() !== rangeTerminatorToken) {
                    right = allowInAnd(parseExpression);
                }
            }
        }
        const expression = sawDotDot ? finishNode(factory.createRangeExpression(left, right), pos) : left;
        return expression;
    }

    function parseElementAccessExpressionRest(pos: PositionState, expression: LeftHandSideExpression, optionalChain?: boolean) {
        let argumentExpression: Expression;
        if (token() === SyntaxKind.CloseBracketToken) {
            argumentExpression = createMissingNode(SyntaxKind.Identifier, /*reportAtCurrentPosition*/ true, Diagnostics.An_element_access_expression_should_take_an_argument);
        } else {

            // element access ranges allow < tokens, i.e.
            //  foo[<bar] or foo[<1..<2] or foo[..<2]
            let left: Expression, right: Expression;
            // A `..` makes this a range even when one side is omitted, so `arr[2..]` and
            // `arr[<40..]` are slices just as `arr[..2]` is. Keying off `right` alone dropped
            // the range node for an open end and left the start operand behind as a plain
            // index, so the access was typed as an element rather than a slice.
            let sawDotDot = false;
            // let leftOp: Token<SyntaxKind.LessThanToken> | undefined, rightOp: Token<SyntaxKind.LessThanToken> | undefined;
            if (parseOptional(SyntaxKind.DotDotToken)) {
                sawDotDot = true;
                // rightOp = parseOptionalToken(SyntaxKind.LessThanToken);
                right = parseIndexBound(() => allowCommaInAnd(parseExpression));
            } else {
                // leftOp = parseOptionalToken(SyntaxKind.LessThanToken);
                left = languageVariant === LanguageVariant.LDMud ? parseIndexBoundList() : parseIndexBound(() => allowCommaInAnd(parseExpression));
                if (parseOptional(SyntaxKind.DotDotToken)) {
                    sawDotDot = true;
                    if (token() !== SyntaxKind.CloseBracketToken) {
                        // leftOp = parseOptionalToken(SyntaxKind.LessThanToken);
                        right = parseIndexBound(() => allowCommaInAnd(parseExpression));
                    }
                }
            }

            const argument = sawDotDot ? finishNode(factory.createRangeExpression(left, right), pos) : left;
            if (isStringOrNumericLiteralLike(argument)) {
                argument.text = internIdentifier(argument.text);
            }

            argumentExpression = argument;
        }

        parseExpected(SyntaxKind.CloseBracketToken);

        const indexedAccess = factoryCreateElementAccessExpression(expression, argumentExpression);
        if (optionalChain) {
            // FluffOS optional element access (m?.[idx]); routes the checker to the
            // mapping-optional chain path.
            setNodeFlags(indexedAccess, indexedAccess.flags | NodeFlags.OptionalChain);
        }
        return finishNode(indexedAccess, pos);
    }

    function parsePropertyAccessExpressionRest(pos: PositionState, expression: LeftHandSideExpression, propertyAccessToken: PropertyAccessToken, optionalChain?: boolean) {
        let name: Expression | Identifier;

        if (token() === SyntaxKind.OpenParenToken) {
            name = parseParenthesizedExpression();
        } else if (languageVariant === LanguageVariant.LDMud && token() === SyntaxKind.StringLiteral) {
            // LDMud's call_other_name and struct_member_name take a string too: `ob->"fn"()`,
            // `s."b"` and `s->"b"` name the member as `ob->fn()` and `s.b` do. It is read as
            // that name, so it resolves like one.
            const namePos = getPositionState();
            const text = internIdentifier(scanner.getTokenValue());
            identifierCount++;
            nextToken();
            name = finishNode(factoryCreateIdentifier(text), namePos);
        } else {
            name = parseRightSideOfDot(/*allowIdentifierNames*/ true, /*allowPrivateIdentifiers*/ true, /*allowUnicodeEscapeSequenceInIdentifierName*/ true);
        }

        const propertyAccess = factoryCreatePropertyAccessExpression(expression, name, propertyAccessToken);
        if (optionalChain) {
            // FluffOS optional member access (m?.key); routes the checker to the
            // mapping-optional chain path.
            setNodeFlags(propertyAccess, propertyAccess.flags | NodeFlags.OptionalChain);
        }

        return addImportCandidate(finishNode(propertyAccess, pos));
    }

    function parseRightSideOfDot(allowIdentifierNames: boolean, allowPrivateIdentifiers: boolean, allowUnicodeEscapeSequenceInIdentifierName: boolean): Identifier  {
        // Technically a keyword is valid here as all identifiers and keywords are identifier names.
        // However, often we'll encounter this in error situations when the identifier or keyword
        // is actually starting another valid construct.
        //
        // So, we check for the following specific case:
        //
        //      name.
        //      identifierOrKeyword identifierNameOrKeyword
        //
        // Note: the newlines are important here.  For example, if that above code
        // were rewritten into:
        //
        //      name.identifierOrKeyword
        //      identifierNameOrKeyword
        //
        // Then we would consider it valid.  That's because ASI would take effect and
        // the code would be implicitly: "name.identifierOrKeyword; identifierNameOrKeyword".
        // In the first case though, ASI will not take effect because there is not a
        // line terminator after the identifier or keyword.
        if (scanner.hasPrecedingLineBreak() && tokenIsIdentifierOrKeyword(token())) {
            const matchesPattern = lookAhead(nextTokenIsIdentifierOrKeywordOnSameLine);

            if (matchesPattern) {
                // Report that we need an identifier.  However, report it right after the dot,
                // and not on the next token.  This is because the next token might actually
                // be an identifier and the error would be quite confusing.
                return createMissingNode<Identifier>(SyntaxKind.Identifier, /*reportAtCurrentPosition*/ true, Diagnostics.Identifier_expected);
            }
        }
        
        if (allowIdentifierNames) {
            return allowUnicodeEscapeSequenceInIdentifierName ? parseIdentifierName() : parseIdentifierNameErrorOnUnicodeEscapeSequence();
        }

        return parseIdentifier();
    }

    function parseLambdaExpression(): LambdaExpression {
        const pos = getPositionState();
        // The scanner returns the same token for `#'` and for the quote(s) of a symbol, `'foo`.
        // Its text is read here rather than from the source later, so a token that came from
        // a macro body is told apart too.
        const isQuotedSymbol = scanner.getTokenText().charCodeAt(0) === CharacterCodes.singleQuote;
        parseExpected(SyntaxKind.LambdaToken);
        
        let node: LambdaExpression;        
        if (token()==SyntaxKind.Identifier) {
            const idPos = getPositionState();
            let name: Expression = parseIdentifier();
            
            if (token() == SyntaxKind.ColonColonToken) {
                name = parseSuperExpression(idPos, name);
            }

            node = factory.createLambdaIdentifierExpression(name, isQuotedSymbol);
        } else if (token() == SyntaxKind.ColonColonToken) {
            // `#'::foo`, the inherited `foo`
            node = factory.createLambdaIdentifierExpression(parseSuperExpression(getPositionState()));
        } else {
            // An operator closure, `#'+=`, `#'?!`, `#'[..<]`, `#'({`, ... (lex.c's
            // symbol_operator()), or a keyword closure such as `#'if` or `#'return`.
            currentToken = scanner.reScanClosureOperatorToken();
            if (currentToken !== SyntaxKind.ClosureOperatorToken && !tokenIsIdentifierOrKeyword(currentToken)) {
                parseErrorAtCurrentToken(Diagnostics.Missing_function_name_after_Hash_Quote);
                const missing = createMissingNode<LambdaOperatorToken>(SyntaxKind.ClosureOperatorToken, /*reportAtCurrentPosition*/ false);
                node = factory.createLambdaOperatorExpression(missing);
            }
            else {
                // The driver reads the operator directly after the quote: `#' +` is an error.
                if (scanner.getTokenFullStart() !== scanner.getTokenStart()) {
                    parseErrorAtCurrentToken(Diagnostics.Missing_function_name_after_Hash_Quote);
                }
                node = factory.createLambdaOperatorExpression(parseTokenNode<LambdaOperatorToken>());
            }
        }

        return finishNode(node, pos);
    }

    /** LDMud's quoted array, `'({ ... })` (prolang.y's L_QUOTED_AGGREGATE). */
    function parseQuotedArrayExpression(): QuotedArrayExpression {
        const pos = getPositionState();
        const quotes = scanner.getTokenEnd() - scanner.getTokenStart();
        parseExpected(SyntaxKind.QuoteToken);
        const expression = parseArrayLiteralExpression();
        return finishNode(factory.createQuotedArrayExpression(quotes, expression), pos);
    }

    /**
     * Stringized identifiers are identifiers that are used inside macros and should be parsed 
     * as a string literal of the identifier. 
     */
    function parseStringizedIdentifier(): StringLiteral {
        const pos = getPositionState();
        
        if (!currentMacro) {
            nextToken();
            return createMissingNode<StringLiteral>(SyntaxKind.StringLiteral, true, Diagnostics.Stringized_literal_only_valid_in_macro);            
        }
        
        // get text and trim the starting '#' char
        const macroParam = scanner.getTokenValue().slice(1);
        // an object-like macro has no arguments at all
        const macroParamVal = currentMacro.argsIn?.[macroParam]?.text;
        
        nextToken();

        if (macroParamVal) {
            const lit = factoryCreateStringLiteral(internIdentifier(macroParamVal), /*isSingleQuote*/ undefined, scanner.hasExtendedUnicodeEscape())            
            return finishNode(lit, pos);
        } 
        
        parseErrorAtPosition(pos.pos, macroParam.length+1, pos.fileName, Diagnostics.Macro_parameter_0_not_found, macroParam);        
        return createMissingNode<StringLiteral>(SyntaxKind.StringLiteral, false)
    }

    function parseIdentifier(diagnosticMessage?: DiagnosticMessage, privateIdentifierDiagnosticMessage?: DiagnosticMessage): Identifier {
        return createIdentifier(isIdentifier(), diagnosticMessage, privateIdentifierDiagnosticMessage);
    }

    function parseIdentifierName(diagnosticMessage?: DiagnosticMessage): Identifier {
        return createIdentifier(tokenIsIdentifierOrKeyword(token()), diagnosticMessage);
    }

    function parseIdentifierNameErrorOnUnicodeEscapeSequence(): Identifier {
        if (scanner.hasUnicodeEscape() || scanner.hasExtendedUnicodeEscape()) {
            parseErrorAtCurrentToken(Diagnostics.Unicode_escape_sequence_cannot_appear_here);
        }
        return createIdentifier(tokenIsIdentifierOrKeyword(token()));
    }

    function parseParenthesizedExpression(expectOpenParen = true): ParenthesizedExpression {
        const pos = getPositionState();
        const hasJSDoc = hasPrecedingJSDocComment();
        if (expectOpenParen) parseExpected(SyntaxKind.OpenParenToken);
        const expression = allowInAnd(parseExpression);
        parseExpected(SyntaxKind.CloseParenToken);
        return withJSDoc(finishNode(factoryCreateParenthesizedExpression(expression), pos), hasJSDoc);
    }

    function parseMappingLiteralExpression(): MappingLiteralExpression {
        const pos = getPositionState();
        const openBracketPosition = scanner.getTokenStart();
        const openBracketFilename = scanner.getFileName();
        const openBracketParsed = parseExpected(SyntaxKind.OpenParenBracketToken);        
        let initializer: Expression | undefined;
        let elements: NodeArray<Expression> | undefined;

        if (parseOptional(SyntaxKind.ColonToken)) {
            // this is a mapping with a width initializer, "([ :size() ])"
            initializer = parseAssignmentExpressionOrHigher(false);
        } else {
            elements = parseDelimitedList(ParsingContext.MappingLiteralMembers, parseMappingLiteralElement);
        }

        parseExpectedMatchingBracketTokens(SyntaxKind.OpenParenBracketToken, [SyntaxKind.CloseBracketToken,SyntaxKind.CloseParenToken], openBracketParsed, openBracketPosition, openBracketFilename);
        const multiLine = scanner.hasPrecedingLineBreak();
        return finishNode(factory.createMappingLiteralExpression(initializer, elements, multiLine), pos);
    }

    /**
     * FluffOS grammar (issue #1319):
     *      atomic_type: L_PROMISE | L_PROMISE '<' basic_type optional_star L_ORDER
     *
     * Bare `promise` is `promise<mixed>`. The payload is a basic type with optional `*`,
     * so `promise<int *>` is a promise of an array while `promise<int> *` is an array of
     * promises -- the `*` binds where it is written. A promise of a promise is not
     * spellable, matching the runtime's adoption of a promise resolved with a promise.
     *
     * The driver's closing `>` arrives as its shared comparison token; here the scanner
     * hands back GreaterThanToken directly. Nesting can't arise, so there is no `>>` to
     * split apart.
     */
    function parsePromiseTypeNode(): PromiseTypeNode {
        const pos = getPositionState();

        parseExpected(SyntaxKind.PromiseKeyword);

        let typeArgument: TypeNode | undefined;
        if (parseOptional(SyntaxKind.LessThanToken)) {
            typeArgument = parseType();
            parseExpected(SyntaxKind.GreaterThanToken);
        }

        return finishNode(factory.createPromiseTypeNode(typeArgument), pos);
    }

    function parseMappingTypeNode(): MappingTypeNode {
        const pos = getPositionState();
        const openBracketPosition = scanner.getTokenStart();
        const openBracketFilename = scanner.getFileName();
        const openBracketParsed = parseExpected(SyntaxKind.OpenParenBracketToken);

        // A comma separates ENTRIES, not value columns: `([ "a": int, "b": string ])` is two
        // keys. A value that may be one of several types is a union -- `([ string: int | float ])`
        // -- which is what the spec already uses, and mapping LITERALS separate their value
        // columns with `;`, so a comma meaning "column" here contradicted the literal syntax.
        const entries = parseDelimitedList(ParsingContext.TypeArguments, parseMappingTypeEntry);

        parseExpectedMatchingBracketTokens(SyntaxKind.OpenParenBracketToken, [SyntaxKind.CloseBracketToken, SyntaxKind.CloseParenToken], openBracketParsed, openBracketPosition, openBracketFilename);
        
        return finishNode(factory.createMappingTypeNode(entries), pos);
    }

    function parseMappingTypeEntry(): MappingTypeEntryNode {
        const pos = getPositionState();
        const keyType = parseType();
        let valueTypes: NodeArray<TypeNode> | undefined;

        if (parseOptional(SyntaxKind.ColonToken)) {
            // Several value types here are LDMud's multi-value mapping, whose columns the
            // literal syntax writes with `;`.
            valueTypes = parseTokenDelimitedList(ParsingContext.MappingTypeValues, parseType, SyntaxKind.SemicolonToken);
            if (valueTypes?.length === 0) {
                createMissingNode(SyntaxKind.MixedKeyword, false);                
            }
        }

        return finishNode(factory.createMappingTypeEntryNode(keyType, valueTypes ?? emptyArray), pos);
    }

    function parseMappingLiteralElement(): MappingEntryExpression {
        const pos = getPositionState();
        const key = parseAssignmentExpressionOrHigher(false);
        let elements: NodeArray<Expression> | undefined;

        if (parseOptional(SyntaxKind.ColonToken)) {
            elements = parseTokenDelimitedList(ParsingContext.MappingEntryMembers, parseMappingEntryElement, SyntaxKind.SemicolonToken);
            // if there is a colon there MUST be at least one element
            if (elements?.length === 0) {
                createMissingNode(SyntaxKind.ExpressionStatement, true, Diagnostics.Expression_expected);
            }
        }

        return finishNode(factory.createMappingEntryExpression(key, elements), pos, elements?.end);
    }

    function parseMappingEntryElement(): Expression {
        return token() === SyntaxKind.SemicolonToken ? finishNode(factory.createOmittedExpression(), getPositionState()) :
            parseAssignmentExpressionOrHigher(/*allowReturnTypeInArrowFunction*/ true);
    }

    function parseInlineClosureExpression(allowReturnTypeInArrowFunction: boolean): InlineClosureExpression {
        const pos = getPositionState();
        const hasJSDoc = hasPrecedingJSDocComment();                

        const savedContext = parsingContext;
        parsingContext |= ParsingContext.InlineClosure;        

        const openParsed = parseExpected(SyntaxKind.OpenParenToken) && parseExpected(SyntaxKind.ColonToken);
        // parseExpected(SyntaxKind.OpenParenColonToken);
        const expression = parseInlineClosureExpressionBody(allowReturnTypeInArrowFunction);
        //parseExpected(SyntaxKind.ColonCloseParenToken);
        parseExpectedMatchingBracketTokens(SyntaxKind.OpenParenColonToken, [SyntaxKind.ColonToken, SyntaxKind.CloseParenToken], openParsed, pos.pos, pos.fileName);
        parsingContext = savedContext;

        // TODO - if expression is a node array, return a different node than an inline closure - its more of a call expression

        return withJSDoc(finishNode(factory.createInlineClosure(expression), pos), hasJSDoc);
    }

    /** LDMud's empty inline closure, `(::)`, which returns 0 (t-efuns.c's `input_to((::), ...)`). */
    function parseEmptyInlineClosureExpression(): InlineClosureExpression {
        const pos = getPositionState();
        nextToken(); // (
        // The body is an empty expression list, as in `(: :)`.
        const body = createNodeArray<Expression>([], getPositionState());
        nextToken(); // ::
        parseExpected(SyntaxKind.CloseParenToken);
        return finishNode(factory.createInlineClosure(body), pos);
    }

    function isStartOfExpressionStatement(): boolean {
        // As per the grammar, none of '{' or 'function' or 'class' can start an expression statement.
        return token() !== SyntaxKind.OpenBraceToken &&
            // token() !== SyntaxKind.FunctionKeyword &&
            token() !== SyntaxKind.ClassKeyword &&
            token() !== SyntaxKind.AtToken &&
            isStartOfExpression();
    }

    /**
     * An LDMud inline closure body with statements: prolang.y's `statements inline_comma_expr`.
     * The statements end with ';' as anywhere else, and a last expression with no ';' before
     * the ':)' is the closure's value (#451). Only the body's own statements can end that way;
     * a nested one (`(: if (x) y :)`) still needs its ';'.
     */
    function parseInlineClosureStatements(): NodeArray<Statement> {
        return parseList(ParsingContext.BlockStatements, parseInlineClosureStatement);
    }

    function parseInlineClosureStatement(): Statement {
        if (isStartOfExpressionStatement() && !isStartOfDeclaration() && !isDirective()) {
            const saveStatementStart = statementStart;
            const saveStatementFileName = statementFileName;
            statementStart = scanner.getTokenStart();
            statementFileName = scanner.getFileName();
            const statement = parseExpressionOrLabeledStatement(/*allowInlineClosureValue*/ true);
            statementStart = saveStatementStart;
            statementFileName = saveStatementFileName;
            return statement;
        }
        return parseStatement();
    }

    function parseInlineClosureBlock(): Block {
        const pos = getPositionState();
        const savedTopLevel = topLevel;
        topLevel = false;
        const statements = parseInlineClosureStatements();
        topLevel = savedTopLevel;
        return finishNode(factoryCreateBlock(statements, /*multiLine*/ true), pos);
    }

    function parseInlineClosureExpressionBody(allowReturnTypeInArrowFunction: boolean): Block | Expression | NodeArray<Expression> {
        if (token() === SyntaxKind.OpenBraceToken) {
            // LDMud: a block is one of the body's statements (`(: { ... } 1 :)`).
            return languageVariant === LanguageVariant.LDMud ? parseInlineClosureBlock() : parseFunctionBlock(SignatureFlags.None);
        }

        if (
            token() !== SyntaxKind.SemicolonToken &&
            token() !== SyntaxKind.FunctionKeyword &&
            token() !== SyntaxKind.ClassKeyword &&
            isStartOfStatement() &&
            !isStartOfExpressionStatement()
        ) {
            // Check if we got a plain statement (i.e. no expression-statements, no function/class expressions/declarations)
            //
            // Here we try to recover from a potential error situation in the case where the
            // user meant to supply a block. For example, if the user wrote:
            //
            //  a =>
            //      let v = 0;
            //  }
            //
            // they may be missing an open brace.  Check to see if that's the case so we can
            // try to recover better.  If we don't do this, then the next close curly we see may end
            // up preemptively closing the containing construct.
            //
            // Note: even when 'IgnoreMissingOpenBrace' is passed, parseBody will still error.
            if (languageVariant === LanguageVariant.LDMud) {
                return parseInlineClosureBlock();
            }
            const funcBlock = parseFunctionBlock(SignatureFlags.IgnoreMissingOpenBrace | SignatureFlags.None);
            return funcBlock;
        }

        // An LDMud inline closure is a statement block; one that starts with a declaration ('(: int i = $1; ...')
        // is parsed as a block.
        if (languageVariant === LanguageVariant.LDMud && isStartOfDeclaration()) {
            return parseInlineClosureBlock();
        }

        const savedTopLevel = topLevel;
        topLevel = false;
        
        // in this situation, we may have a single expression - or a comma separated list of expressions.
        // the second form being a call_other shortcut

        const listPos = getPositionState();
        // LDMud: where each expression starts, for the expression statements made from them below.
        const expressionPositions = languageVariant === LanguageVariant.LDMud ? new Map<Expression, PositionState>() : undefined;
        const parseElement = !expressionPositions ? parseArgumentExpression : () => {
            const elementPos = getPositionState();
            const expression = parseArgumentExpression();
            expressionPositions.set(expression, elementPos);
            return expression;
        };
        let node = parseDelimitedList(ParsingContext.InlineClosure, parseElement);

        // LDMud `(: expr; expr :)`: ';' separates expressions like ',' (evaluated in order, the value is the last
        // one's). A ';' just before ':)' is allowed. A statement after a ';' (`(: f(); return 0; :)`) turns the body
        // into a block: the expressions so far become expression statements.
        if (expressionPositions && token() === SyntaxKind.SemicolonToken) {
            const expressions: Expression[] = [...node];
            let block: Block | undefined;
            while (parseOptional(SyntaxKind.SemicolonToken)) {
                if (token() === SyntaxKind.ColonToken || token() === SyntaxKind.ColonCloseParenToken) break;
                if (isStartOfDeclaration() || (isStartOfStatement() && !isStartOfExpressionStatement())) {
                    // Each statement starts where its own expression does. Starting them all at their `;` group
                    // made `(: a, b; return 0 :)` give two statements where the second's range covered the first.
                    const statements: Statement[] = expressions.map(e => finishNode(factory.createExpressionStatement(e), expressionPositions.get(e)!, e.end));
                    statements.push(...parseInlineClosureStatements());
                    block = finishNode(factoryCreateBlock(createNodeArray(statements, listPos), /*multiLine*/ true), listPos);
                    break;
                }
                expressions.push(...parseDelimitedList(ParsingContext.InlineClosure, parseElement));
            }
            if (block) {
                topLevel = savedTopLevel;
                return block;
            }
            node = createNodeArray(expressions, listPos);
        }

        // const node = isAsync
        //     ? doInAwaitContext(() => parseAssignmentExpressionOrHigher(allowReturnTypeInArrowFunction))
        //     : doOutsideOfAwaitContext(() => parseAssignmentExpressionOrHigher(allowReturnTypeInArrowFunction));
        

        // const node = parseExpression();
        topLevel = savedTopLevel;
        return node.length==1 ? node[0] : node;
    }

    function parseJsonArrayLiteralExpression(): ArrayLiteralExpression {
        const pos = getPositionState();
        const openBracketFilename = scanner.getFileName();
        const openBracketPosition = scanner.getTokenStart();
        const openBracketParsed = parseExpected(SyntaxKind.OpenBracketToken);
        const multiLine = scanner.hasPrecedingLineBreak();
        const elements = parseDelimitedList(ParsingContext.JsonArrayLiteralMembers, parseArgumentOrArrayLiteralElement);
        parseExpectedMatchingBrackets(SyntaxKind.OpenBracketToken, SyntaxKind.CloseBracketToken, openBracketParsed, openBracketPosition, openBracketFilename);
        return finishNode(factoryCreateArrayLiteralExpression(elements, multiLine), pos);
    }

    function parseArrayLiteralExpression(): ArrayLiteralExpression {
        const pos = getPositionState();
        const openBracketPosition = scanner.getTokenStart();
        const openBraceFilename = scanner.getFileName();
        const openBracketParsed = parseExpected(SyntaxKind.OpenParenBraceToken);
        const multiLine = scanner.hasPrecedingLineBreak();
        const elements = parseDelimitedList(ParsingContext.ArrayLiteralMembers, parseArgumentOrArrayLiteralElement);
        parseExpectedMatchingBracketTokens(SyntaxKind.OpenParenBraceToken, [SyntaxKind.CloseBraceToken, SyntaxKind.CloseParenToken], openBracketParsed, openBracketPosition, openBraceFilename);
        return finishNode(factoryCreateArrayLiteralExpression(elements, multiLine), pos);
    }

    function parseSpreadElement(): Expression {
        const pos = getPositionState();
        parseExpected(SyntaxKind.DotDotDotToken);
        const expression = parseAssignmentExpressionOrHigher(/*allowReturnTypeInArrowFunction*/ true);
        
        return finishNode(factory.createSpreadElement(expression), pos);
    }

    function parseByRefElement(): Expression {
        const pos = getPositionState();
        // Reached only when the current token is `&` or `ref` (see the caller). `&` works in
        // both drivers; the `ref` keyword only exists in FluffOS, so consume whichever is
        // present rather than dispatching on the driver.
        const ampToken = parseOptionalToken(SyntaxKind.AmpersandToken) || parseExpectedToken(SyntaxKind.RefKeyword);
        const expression = parseAssignmentExpressionOrHigher(/*allowReturnTypeInArrowFunction*/ true);

        return finishNode(factory.createByRefElement(ampToken, expression), pos);
    }

    function parseArgumentOrArrayLiteralElement(): Expression {
        const pos = getPositionState();
        
        let expression = token() === SyntaxKind.DotDotDotToken ? parseSpreadElement() :
            token() === SyntaxKind.AmpersandToken || token() === SyntaxKind.RefKeyword ? parseByRefElement() :
            token() === SyntaxKind.CommaToken ? finishNode(factory.createOmittedExpression(), getPositionState()) :
            parseAssignmentExpressionOrHigher(/*allowReturnTypeInArrowFunction*/ true);
        
        if (token() === SyntaxKind.DotDotDotToken) {            
            parseExpected(SyntaxKind.DotDotDotToken);
            expression = finishNode(factory.createSpreadElement(expression), pos);
        }

        return expression;
    }
    
    // Builds a StringLiteral node out of the current template literal token
    // (NoSubstitutionTemplateLiteral / TemplateHead / TemplateMiddle / TemplateTail)
    // and advances the scanner. The literal chunks of a template are represented as
    // plain StringLiteral nodes.
    function parseTemplateLiteralLikeString(): StringLiteral {
        const pos = getPositionState();
        const node = factoryCreateStringLiteral(internStringIfNeeded(scanner.getTokenValue()), /*isSingleQuote*/ undefined, scanner.hasExtendedUnicodeEscape());
        if (scanner.isUnterminated()) {
            node.isUnterminated = true;
        }
        nextToken();
        return finishNode(node, pos);
    }

    function parseTemplateExpression(isTaggedTemplate: boolean): TemplateExpression {
        const pos = getPositionState();
        const head = parseTemplateLiteralLikeString(); // consumes the TemplateHead token
        const templateSpans: TemplateSpan[] = [];
        let isTail = false;
        do {
            const span = parseTemplateSpan(isTaggedTemplate);
            templateSpans.push(span.node);
            isTail = span.isTail;
        } while (!isTail);
        return finishNode(factory.createTemplateExpression(head, templateSpans), pos);
    }

    function parseTemplateSpan(isTaggedTemplate: boolean): { node: TemplateSpan; isTail: boolean } {
        const pos = getPositionState();
        const expression = allowInAnd(parseExpression);
        let literal: StringLiteral;
        let isTail: boolean;
        if (token() === SyntaxKind.CloseBraceToken) {
            // Re-scan the '}' as the continuation of the template (TemplateMiddle or TemplateTail).
            currentToken = scanner.reScanTemplateToken(isTaggedTemplate);
            isTail = token() === SyntaxKind.TemplateTail;
            literal = parseTemplateLiteralLikeString();
        } else {
            parseExpected(SyntaxKind.CloseBraceToken);
            isTail = true;
            literal = createMissingNode<StringLiteral>(SyntaxKind.StringLiteral, /*reportAtCurrentPosition*/ false);
        }
        const node = finishNode(factory.createTemplateSpan(expression, literal), pos);
        return { node, isTail };
    }

    function parsePrimaryExpression(): PrimaryExpression {
        parseDirectivesInExpression();
        switch (token()) {
            case SyntaxKind.NoSubstitutionTemplateLiteral:
                return parseTemplateLiteralLikeString();
            case SyntaxKind.NumericLiteral:
            case SyntaxKind.IntLiteral:
            case SyntaxKind.CharLiteral:
            case SyntaxKind.FloatLiteral:
            case SyntaxKind.StringLiteral:
            case SyntaxKind.StringArrayLiteral:
            case SyntaxKind.BytesLiteral:            
                return parseLiteralNode();                
            case SyntaxKind.StringizedIdentifier:
                return parseStringizedIdentifier();
            case SyntaxKind.SuperKeyword:        
            case SyntaxKind.TrueKeyword:
            case SyntaxKind.FalseKeyword:
                return parseTokenNode<PrimaryExpression>();
            case SyntaxKind.OpenParenToken:
                const peekNext = lookAhead(()=>nextToken());
                if (peekNext === SyntaxKind.ColonToken) {
                    return parseInlineClosureExpression(true);
                } else if (peekNext === SyntaxKind.ColonColonToken && languageVariant === LanguageVariant.LDMud && lookAhead(() => (nextToken(), nextToken() === SyntaxKind.CloseParenToken))) {
                    return parseEmptyInlineClosureExpression();
                } else if (peekNext === SyntaxKind.LessThanToken) {                
                    return parseNewStructExpression();
                }                

                return parseParenthesizedExpression();
            case SyntaxKind.OpenParenBraceToken:
                return parseArrayLiteralExpression();
            case SyntaxKind.OpenParenColonToken:                              
                return parseInlineClosureExpression(true);
            case SyntaxKind.OpenParenBracketToken:
                return parseMappingLiteralExpression();
            case SyntaxKind.OpenParenAsteriskToken:
                return parseEvaluateExpression();            
            // case SyntaxKind.AsyncKeyword:
            //     // Async arrow functions are parsed earlier in parseAssignmentExpressionOrHigher.
            //     // If we encounter `async [no LineTerminator here] function` then this is an async
            //     // function; otherwise, its an identifier.
            //     if (!lookAhead(nextTokenIsFunctionKeywordOnSameLine)) {
            //         break;
            //     }

            //     return parseFunctionExpression();            
            // case SyntaxKind.ClassKeyword:
            //     return parseClassExpression();
            case SyntaxKind.FunctionKeyword:
                return parseFunctionExpression();
            case SyntaxKind.AsyncKeyword:
                // `async function <type>() { ... }` -- an LDMud inline coroutine. The modifier
                // is parsed as part of the function expression; anything else after `async`
                // is not an expression.
                if (lookAhead(nextTokenIsFunctionKeyword)) {
                    return parseFunctionExpression();
                }
                break;
            case SyntaxKind.AwaitKeyword:
            case SyntaxKind.YieldKeyword:
                // Only LDMud reaches here: FluffOS's unary `await` is parsed in
                // parseSimpleUnaryExpression, and `yield` is not a FluffOS keyword.
                return parseCoroutineCallExpression();
            case SyntaxKind.DecltypeKeyword:
                return parseDecltypeExpression();
            case SyntaxKind.CatchKeyword:
                return parseCatchExpression();
            case SyntaxKind.ACatchKeyword:
                return parseACatchExpression();
            case SyntaxKind.TemplateHead:
                return parseTemplateExpression(/*isTaggedTemplate*/ false);
            case SyntaxKind.LambdaToken:
                return parseLambdaExpression();                      
            case SyntaxKind.QuoteToken:
                return parseQuotedArrayExpression();
            case SyntaxKind.OpenBracketToken:
                if (scriptKind === ScriptKind.JSON) {
                    return parseJsonArrayLiteralExpression();
                }
                if (languageVariant === LanguageVariant.LDMud) {
                    return parseLpcTypeLiteralExpression();
                } else {
                    // fall through and report error
                    break;
                }
            case SyntaxKind.OpenBraceToken:
                if (scriptKind === ScriptKind.JSON) {
                    return parseJsonObjectLiteralExpression();
                } else {
                    // fall through and report error
                    break;
                }
        }

        if (token() === SyntaxKind.NullKeyword && scriptKind === ScriptKind.JSON) {
            return parseTokenNode<PrimaryExpression>();
        }

        if (token() === SyntaxKind.NewKeyword) {
            // The scanner only yields NewKeyword in FluffOS (LDMud uses `clone_object()`).
            return parseNewExpression();
        }

        // parse a variable declaration as an exression
        if (isTypeName() && lookAhead(() => nextToken() !== SyntaxKind.ColonColonToken)) {
            // (the declaration reads its own type, so that it starts with it and has it as a child)
            return parseVariableDeclaration(/*type*/ undefined);
        }

        return parseIdentifier(Diagnostics.Expression_expected);
    }

    function parseEvaluateExpression(): EvaluateExpression {
        const pos = getPositionState();
        
        parseExpected(SyntaxKind.OpenParenAsteriskToken);                 
        const expression = parseAssignmentExpressionOrHigher(/*allowReturnTypeInArrowFunction*/ true);        
        parseExpected(SyntaxKind.CloseParenToken);
        
        const argumentList = parseArgumentList();

        return finishNode(factory.createEvaluateExpression(expression, argumentList), pos);
    }

    function parseNewExpression(): NewExpression {
        const pos = getPositionState();
        parseExpected(SyntaxKind.NewKeyword);
                
        let expression: Expression | TypeNode | undefined;
        let argumentList: NodeArray<NewExpressionArgument> | undefined;
      
        parseExpected(SyntaxKind.OpenParenToken);
        
        if (token() == SyntaxKind.ClassKeyword || token() == SyntaxKind.StructKeyword) {
            // fluff-style new class constructor
            // class Foo = new(class Foo);
            // class Foo = new(class Foo, name: "Bob", age: 42);
            // `struct` is the same keyword in FluffOS -- lexer_utils.cc maps both
            // "class" and "struct" to L_CLASS -- and `new` is FluffOS-only, so
            // accepting either spelling here needs no driver gate.
            expression = parseType();

            if (parseOptional(SyntaxKind.CommaToken)) {
                if (token() == SyntaxKind.Identifier && lookAhead(()=>nextToken()==SyntaxKind.ColonToken)) {
                    argumentList = parseDelimitedList(ParsingContext.ArgumentExpressions, parseNamedArgumentExpression);
                } else {
                    argumentList = parseDelimitedList(ParsingContext.ArgumentExpressions, parseArgumentExpression);
                }
            }
        } else {
            argumentList = parseDelimitedList(ParsingContext.ArgumentExpressions, parseArgumentExpression);
        }

        parseExpected(SyntaxKind.CloseParenToken);

        return addImportCandidate(finishNode(factoryCreateNewExpression(expression, undefined, argumentList), pos) as NewExpression);
    }

    function parseFunctionExpression(): FunctionExpression {
        // GeneratorExpression:
        //      function* BindingIdentifier [Yield][opt](FormalParameters[Yield]){ GeneratorBody }
        //
        // FunctionExpression:
        //      function BindingIdentifier[opt](FormalParameters){ FunctionBody }
        const pos = getPositionState();
        const hasJSDoc = hasPrecedingJSDocComment();
        const modifiers = parseModifiers(/*allowDecorators*/ false);
        parseExpected(SyntaxKind.FunctionKeyword);
        // An anonymous function expression puts its parameter list directly
        // after the `function` keyword (e.g. `function(string s) { ... }`), with
        // no return type. Only parse a return type when one is actually present,
        // otherwise `parseType()` would try to read the `(` param list as a type.
        // Parse this permissively for every driver so the AST stays well-formed;
        // the checker reports the FluffOS-only grammar restriction (see below).
        //
        // LDMud inline closures (doc/LPC/inline-closures) are
        //      function [<type>] [(<arguments>)] [: <context>] { <code> }
        // where the type, the parameters and the context are all optional.
        const isLDMud = languageVariant === LanguageVariant.LDMud;
        const type = token() === SyntaxKind.OpenParenToken || isLDMud && (token() === SyntaxKind.OpenBraceToken || token() === SyntaxKind.ColonToken)
            ? undefined
            : parseType();
        const name = !isLDMud && isIdentifier() ? parseIdentifier() : undefined;

        // const typeParameters = parseTypeParameters();
        const parameters = isLDMud && token() !== SyntaxKind.OpenParenToken ? createNodeArray<ParameterDeclaration>([], getPositionState()) : parseParameters();
        // const type = parseReturnType(SyntaxKind.ColonToken, /*isType*/ false);
        const context = isLDMud && parseOptional(SyntaxKind.ColonToken) ? parseInlineClosureContext() : undefined;
        const body = parseFunctionBlock(SignatureFlags.None);
        if (context?.length && body) {
            // Context variables are declared at the start of the body, so they get the body's scope
            // and their declared types, as in the driver.
            (body as Mutable<Block>).statements = createNodeArray([...context, ...body.statements], context[0].pos, body.statements.end);
            // The body then starts at the context, so the declarations lie inside it. A node outside its
            // parent's range is invisible to position lookups: hover, find-references and rename on a context
            // variable's declaration found nothing.
            setTextRangePos(body, context[0].pos);
        }
        
        const node = factory.createFunctionExpression(modifiers, name, parameters, type, body);
        return withJSDoc(finishNode(node, pos), hasJSDoc);
    }

    var inInlineClosureContext = false;

    /**
     * An LDMud inline closure context: groups of `<type> name [= expr], name [= expr]`
     * separated by `;` and ended by the body's `{`.
     */
    function parseInlineClosureContext(): VariableStatement[] {
        const statements: VariableStatement[] = [];
        const savedInContext = inInlineClosureContext;
        inInlineClosureContext = true;
        try {
            while (token() !== SyntaxKind.OpenBraceToken && token() !== SyntaxKind.EndOfFileToken) {
                const pos = getPositionState();
                const type = parseType();
                const declarationList = parseVariableDeclarationList(/*inForStatementInitializer*/ false, type);
                const statement = finishNode(factoryCreateVariableStatement(/*modifiers*/ undefined, type, declarationList), pos);
                // its initializers run in the enclosing function (see resolveNameHelper)
                (statement as Mutable<VariableStatement>).flags |= NodeFlags.InlineClosureContext;
                statements.push(statement);
                if (!parseOptional(SyntaxKind.SemicolonToken)) break;
            }
        }
        finally {
            inInlineClosureContext = savedInContext;
        }
        return statements;
    }

    function parseLiteralNode(): LiteralExpression {
        return parseLiteralLikeNode(token()) as LiteralExpression;
    }

    // dprint-ignore
    const enum ParsingContext {
        SourceElements,            // Elements in source file
        BlockStatements,           // Statements in block
        SwitchPreBlock,            // Statements in switch statement before the first case block
        SwitchClauses,             // Clauses in switch statement
        SwitchClauseStatements,    // Statements in switch clause
        TypeMembers,               // Members in interface or type literal
        ClassMembers,              // Members in class declaration
        EnumMembers,               // Members in enum declaration
        PropertySignatureNames,    // Property signatures in type literals
        ElementAccess,             // Expressions in an element access
        HeritageClauseElement,     // Elements in a heritage clause
        VariableDeclarations,      // Variable declarations in variable statement
        ObjectBindingElements,     // Binding elements in object binding list
        ArrayBindingElements,      // Binding elements in array binding list
        ArgumentExpressions,       // Expressions in argument list
        ObjectLiteralMembers,      // Members in object literal        
        ArrayLiteralMembers,       // Members in array literal
        JsonArrayLiteralMembers,   // Members in a JSON array literal
        MappingLiteralMembers,     // Members in mapping literal
        MappingEntryMembers,       // Members in mapping literal entry
        Parameters,                // Parameters in parameter list
        JSDocParameters,           // JSDoc parameters in parameter list of JSDoc function type
        RestProperties,            // Property names in a rest type list
        TypeParameters,            // Type parameters in type parameter list
        TypeArguments,             // Type arguments in type argument list
        TupleElementTypes,         // Element types in tuple element type list
        HeritageClauses,           // Heritage clauses for a class or interface declaration.
        ImportOrExportSpecifiers,  // Named import clause's import specifier list,
        ImportAttributes,          // Import attributes
        JSDocComment,              // Parsing via JSDocParser
        MappingTypeValues,         // Value types of one mapping type entry, `;`-delimited
        Count,                     // Number of parsing contexts
        InlineClosure,             // Closure expression
        StructMembers,             // Members in struct declaration
        ForEachInitializers,         // Variable declarations in for statement
        PragmaArguments            // Arguments in #pragma
    }

    function internIdentifier(text: string): string {
        let identifier = identifiers.get(text);
        if (identifier === undefined) {
            identifiers.set(text, identifier = text);
        }
        return identifier;
    }

    function internStringIfNeeded(text: string): string {
        if (text && text.length <= MAX_STRING_INTERN_LEN) {
            let identifier = identifiers.get(text);
            if (identifier === undefined) {
                identifiers.set(text, identifier = text);
            }
            return identifier;
        }
        return text;
    }

    function parseExpectedJSDoc(kind: JSDocSyntaxKind) {
        if (token() === kind) {
            nextTokenJSDoc();
            return true;
        }
        Debug.assert(isKeywordOrPunctuation(kind));
        parseErrorAtCurrentToken(Diagnostics._0_expected, tokenToString(kind));
        return false;
    }

    function nextTokenJSDoc(): JSDocSyntaxKind {
        return currentToken = scanner.scanJsDocToken();
    }

    function nextJSDocCommentTextToken(inBackticks: boolean): JSDocSyntaxKind | SyntaxKind.JSDocCommentTextToken {
        return currentToken = scanner.scanJSDocCommentTextToken(inBackticks);
    }

    function parseTypePredicatePrefix() {
        const id = parseIdentifier();
        if (token() === SyntaxKind.IsKeyword && !scanner.hasPrecedingLineBreak()) {
            nextToken();
            return id;
        }
    }

    function parseTypeOrTypePredicate(): TypeNode {
        const pos = getPositionState();
        const typePredicateVariable = (isIdentifier() && lookAhead(() => nextToken() === SyntaxKind.IsKeyword)) ? parseTypePredicatePrefix() : undefined;
        const type = parseType();
        if (typePredicateVariable) {
            return finishNode(factory.createTypePredicateNode(/*assertsModifier*/ undefined, typePredicateVariable, type), pos);
        } else {
            return type;
        }
    }

    function parseJSDocType(): TypeNode {
        scanner.setSkipJsDocLeadingAsterisks(true);
        const pos = getPositionState();
        
        // jsdoc variadic comes before
        let hasDotDotDot = parseOptional(SyntaxKind.DotDotDotToken);
        let type = parseTypeOrTypePredicate();

        // support JS style array indicators (`arr[]`).. we are in jsdoc after all
        if (parseOptional(SyntaxKind.OpenBracketToken) && parseExpectedJSDoc(SyntaxKind.CloseBracketToken)) {
            // convert type to an array
            type = finishNode(factory.createArrayTypeNode(type), pos);
        }

        scanner.setSkipJsDocLeadingAsterisks(false);

        // lpcdoc variadic comes after
        hasDotDotDot ||= parseOptional(SyntaxKind.DotDotDotToken);

        if (hasDotDotDot) {            
            type = finishNode(factory.createJSDocVariadicType(type), pos);
        }
        if (token() === SyntaxKind.EqualsToken) {            
            nextToken();
            return finishNode(factory.createJSDocOptionalType(type), pos);
        }
        return type;
    }

    export function fixupParentReferences(rootNode: Node) {
        // normally parent references are set during binding. However, for clients that only need
        // a syntax tree, and no semantic features, then the binding process is an unnecessary
        // overhead.  This functions allows us to set all the parents, without all the expense of
        // binding.
        setParentRecursive(rootNode, /*incremental*/ true);
    }

    function parseEntityName(allowReservedWords: boolean, diagnosticMessage?: DiagnosticMessage): EntityName {
        const pos = getPositionState();
        let entity: EntityName = allowReservedWords ? parseIdentifierName(diagnosticMessage) : parseIdentifier(diagnosticMessage);
        while (parseOptional(SyntaxKind.DotToken)) {
            if (token() === SyntaxKind.LessThanToken) {
                // The entity is part of a JSDoc-style generic. We will use the gap between `typeName` and
                // `typeArguments` to report it as a grammar error in the checker.
                break;
            }
            entity = finishNode(
                factory.createQualifiedName(
                    entity,
                    parseRightSideOfDot(allowReservedWords, /*allowPrivateIdentifiers*/ false, /*allowUnicodeEscapeSequenceInIdentifierName*/ true) as Identifier,
                ),
                pos,
            );
        }
        return entity;
    }

    function createQualifiedName(entity: EntityName, name: Identifier, entityPos: PositionState): QualifiedName {
        return finishNode(factory.createQualifiedName(entity, name), entityPos);
    }

    /**
     * Gets the fileName that a node came from
     * @param node 
     * @returns 
     */
    function getNodeOriginFileName(node: Node) {
        if (node === lastFinishedNode) {
            return lastFinishedOrigin!;
        }
        if (nodeOrigins !== undefined && nodeOrigins.has(node)) {
            return nodeOrigins.get(node)?.fileName ?? fileName;
        }
        return structuralFileName;
    }

    /**
     * Returns the filename of the current include directive (no matter what level deep) or the source file
     * if we are not inside an include directive
     */
    function getCurrentFileName() {
        return includeTop !== undefined ? includeTop.fileName : fileName;
    }
    
    export namespace JSDocParser {
        export function parseJSDocComment(parent: HasJSDoc, start: number, length: number): JSDoc | undefined {
            const saveToken = currentToken;
            const saveParseDiagnosticsLength = parseDiagnostics.length;
            const saveParseErrorBeforeNextFinishedNode = parseErrorBeforeNextFinishedNode;
            
            const comment = doInsideOfContext(NodeFlags.JSDoc, () => parseJSDocCommentWorker(start, length));
            setParent(comment, parent);

            // if (contextFlags & NodeFlags.JavaScriptFile) {
                if (!jsDocDiagnostics) {
                    jsDocDiagnostics = [];
                }
                addRange(jsDocDiagnostics, parseDiagnostics, saveParseDiagnosticsLength);
            // }
            currentToken = saveToken;
            parseDiagnostics.length = saveParseDiagnosticsLength;
            parseErrorBeforeNextFinishedNode = saveParseErrorBeforeNextFinishedNode;
            return comment;
        }

        const enum JSDocState {
            BeginningOfLine,
            SawAsterisk,
            SavingComments,
            SavingBackticks, // NOTE: Only used when parsing tag comments
        }

        // export function parseJSDocTypeExpressionForTests(content: string, start: number | undefined, length: number | undefined): { jsDocTypeExpression: JSDocTypeExpression; diagnostics: Diagnostic[]; } | undefined {
        //     initializeState("file.js", content, ScriptTarget.Latest, /*syntaxCursor*/ undefined, ScriptKind.JS, JSDocParsingMode.ParseAll);
        //     scanner.setText(content, start, length);
        //     currentToken = scanner.scan();
        //     const jsDocTypeExpression = parseJSDocTypeExpression();

        //     const sourceFile = createSourceFile("file.js", ScriptTarget.Latest, ScriptKind.JS, /*isDeclarationFile*/ false, [], factoryCreateToken(SyntaxKind.EndOfFileToken), NodeFlags.None, noop);
        //     const diagnostics = attachFileToDiagnostics(parseDiagnostics, sourceFile);
        //     if (jsDocDiagnostics) {
        //         sourceFile.jsDocDiagnostics = attachFileToDiagnostics(jsDocDiagnostics, sourceFile);
        //     }

        //     clearState();

        //     return jsDocTypeExpression ? { jsDocTypeExpression, diagnostics } : undefined;
        // }

        // Parses out a JSDoc type expression.
        export function parseJSDocTypeExpression(mayOmitBraces?: boolean): JSDocTypeExpression {
            const pos = getPositionState();;
            const hasBrace = (mayOmitBraces ? parseOptional : parseExpected)(SyntaxKind.OpenBraceToken);
            const type = doInsideOfContext(NodeFlags.JSDoc, parseJSDocType);
            if (!mayOmitBraces || hasBrace) {
                parseExpectedJSDoc(SyntaxKind.CloseBraceToken);
            }

            const result = factory.createJSDocTypeExpression(type);
            fixupParentReferences(result);
            return finishNode(result, pos);
        }

        
        export function parseJSDocNameReference(): JSDocNameReference {
            const pos = getPositionState();;
            const hasBrace = parseOptional(SyntaxKind.OpenBraceToken);
            const p2 = getNodePos();
            let entityName: EntityName | JSDocMemberName = parseEntityName(/*allowReservedWords*/ false);
            // while (token() === SyntaxKind.PrivateIdentifier) {
            //     reScanHashToken(); // rescan #id as # id
            //     nextTokenJSDoc(); // then skip the #
            //     entityName = finishNode(factory.createJSDocMemberName(entityName, parseIdentifier()), p2);
            // }
            if (hasBrace) {
                parseExpectedJSDoc(SyntaxKind.CloseBraceToken);
            }

            const result = factory.createJSDocNameReference(entityName);
            fixupParentReferences(result);
            return finishNode(result, pos);
        }

        export function parseIsolatedJSDocComment(content: string, start: number | undefined, length: number | undefined): { jsDoc: JSDoc; diagnostics: Diagnostic[]; } | undefined {
            initState("", content, emptyArray, emptyMap, ScriptTarget.Latest, /*syntaxCursor*/ undefined, ScriptKind.LPC, undefined, JSDocParsingMode.ParseAll, LanguageVariant.Standard);
            const jsDoc = doInsideOfContext(NodeFlags.JSDoc, () => parseJSDocCommentWorker(start, length));

            const sourceFile = { languageVariant: LanguageVariant.Standard, text: content } as SourceFile;
            const diagnostics = attachFileToDiagnostics(parseDiagnostics, sourceFile);
            clearState();

            return jsDoc ? { jsDoc, diagnostics } : undefined;
        }

        

        const enum PropertyLikeParse {
            Property = 1 << 0,
            Parameter = 1 << 1,
            CallbackParameter = 1 << 2,
            Variable = 1 << 3,
        }

        
        
        function parseJSDocCommentWorker(start = 0, length: number | undefined): JSDoc | undefined {
            const content = sourceText;
            const end = length === undefined ? content.length : start + length;
            length = end - start;

            Debug.assert(start >= 0);
            Debug.assert(start <= end);
            Debug.assert(end <= content.length);

            // Check for /** (JSDoc opening part)
            if (!isJSDocLikeText(content, start)) {
                return undefined;
            }

            let tags: JSDocTag[];
            let tagsPos: number;
            let tagsEnd: number;
            let linkEnd: number;
            let commentsPos: number | undefined;
            let comments: string[] = [];
            const parts: JSDocComment[] = [];

            const saveParsingContext = parsingContext;
            parsingContext |= 1 << ParsingContext.JSDocComment;

            // + 3 for leading /**, - 5 in total for /** */
            // (what is read here is part of a comment, not a token of the file)
            const saveTokenLog = tokenLog;
            tokenLog = undefined;
            const result = scanner.scanRange(start + 3, length - 5, doJSDocScan);
            tokenLog = saveTokenLog;
            parsingContext = saveParsingContext;
            return result;

            function doJSDocScan() {
                // Initially we can parse out a tag.  We also have seen a starting asterisk.
                // This is so that /** * @type */ doesn't parse.
                let state = JSDocState.SawAsterisk;
                let margin: number | undefined;
                // + 4 for leading '/** '
                // + 1 because the last index of \n is always one index before the first character in the line and coincidentally, if there is no \n before start, it is -1, which is also one index before the first character
                let indent = start - (content.lastIndexOf("\n", start) + 1) + 4;
                function pushComment(text: string) {
                    if (!margin) {
                        margin = indent;
                    }
                    comments.push(text);
                    indent += text.length;
                }

                nextTokenJSDoc();
                while (parseOptionalJsdoc(SyntaxKind.WhitespaceTrivia));
                if (parseOptionalJsdoc(SyntaxKind.NewLineTrivia)) {
                    state = JSDocState.BeginningOfLine;
                    indent = 0;
                }
                loop:
                while (true) {
                    switch (token()) {
                        case SyntaxKind.AtToken:
                            removeTrailingWhitespace(comments);
                            if (!commentsPos) commentsPos = getNodePos();
                            addTag(parseTag(indent));
                            // NOTE: According to usejsdoc.org, a tag goes to end of line, except the last tag.
                            // Real-world comments may break this rule, so "BeginningOfLine" will not be a real line beginning
                            // for malformed examples like `/** @param {string} x @returns {number} the length */`
                            state = JSDocState.BeginningOfLine;
                            margin = undefined;
                            break;
                        case SyntaxKind.NewLineTrivia:
                            comments.push(scanner.getTokenText());
                            state = JSDocState.BeginningOfLine;
                            indent = 0;
                            break;
                        case SyntaxKind.AsteriskToken:
                            const asterisk = scanner.getTokenText();
                            if (state === JSDocState.SawAsterisk) {
                                // If we've already seen an asterisk, then we can no longer parse a tag on this line
                                state = JSDocState.SavingComments;
                                pushComment(asterisk);
                            }
                            else {
                                Debug.assert(state === JSDocState.BeginningOfLine);
                                // Ignore the first asterisk on a line
                                state = JSDocState.SawAsterisk;
                                indent += asterisk.length;
                            }
                            break;
                        case SyntaxKind.WhitespaceTrivia:
                            Debug.assert(state !== JSDocState.SavingComments, "whitespace shouldn't come from the scanner while saving top-level comment text");
                            // only collect whitespace if we're already saving comments or have just crossed the comment indent margin
                            const whitespace = scanner.getTokenText();
                            if (margin !== undefined && indent + whitespace.length > margin) {
                                comments.push(whitespace.slice(margin - indent));
                            }
                            indent += whitespace.length;
                            break;
                        case SyntaxKind.EndOfFileToken:
                            break loop;
                        case SyntaxKind.JSDocCommentTextToken:
                            state = JSDocState.SavingComments;
                            pushComment(scanner.getTokenValue());
                            break;
                        case SyntaxKind.OpenBraceToken:
                            state = JSDocState.SavingComments;
                            const commentEnd = scanner.getTokenFullStart();
                            const linkStart = scanner.getTokenEnd() - 1;
                            const link = parseJSDocLink(linkStart);
                            if (link) {
                                if (!linkEnd) {
                                    removeLeadingNewlines(comments);
                                }
                                parts.push(finishNode(factory.createJSDocText(comments.join("")), linkEnd ?? start, commentEnd));
                                parts.push(link);
                                comments = [];
                                linkEnd = scanner.getTokenEnd();
                                break;
                            }
                            // fallthrough if it's not a {@link sequence
                        default:
                            // Anything else is doc comment text. We just save it. Because it
                            // wasn't a tag, we can no longer parse a tag on this line until we hit the next
                            // line break.
                            state = JSDocState.SavingComments;
                            pushComment(scanner.getTokenText());
                            break;
                    }
                    if (state === JSDocState.SavingComments) {
                        nextJSDocCommentTextToken(/*inBackticks*/ false);
                    }
                    else {
                        nextTokenJSDoc();
                    }
                }
                const trimmedComments = comments.join("").trimEnd();
                if (parts.length && trimmedComments.length) {
                    parts.push(finishNode(factory.createJSDocText(trimmedComments), linkEnd ?? start, commentsPos));
                }
                if (parts.length && tags) Debug.assertIsDefined(commentsPos, "having parsed tags implies that the end of the comment span should be set");
                const tagsArray = tags && createNodeArray(tags, tagsPos, tagsEnd);
                return finishNode(factory.createJSDocComment(parts.length ? createNodeArray(parts, start, commentsPos) : trimmedComments.length ? trimmedComments : undefined, tagsArray), start, end);
            }

            function removeLeadingNewlines(comments: string[]) {
                while (comments.length && (comments[0] === "\n" || comments[0] === "\r")) {
                    comments.shift();
                }
            }

            function removeTrailingWhitespace(comments: string[]) {
                while (comments.length) {
                    const trimmed = comments[comments.length - 1].trimEnd();
                    if (trimmed === "") {
                        comments.pop();
                    }
                    else if (trimmed.length < comments[comments.length - 1].length) {
                        comments[comments.length - 1] = trimmed;
                        break;
                    }
                    else {
                        break;
                    }
                }
            }

            function isNextNonwhitespaceTokenEndOfFile(): boolean {
                // We must use infinite lookahead, as there could be any number of newlines :(
                while (true) {
                    nextTokenJSDoc();
                    if (token() === SyntaxKind.EndOfFileToken) {
                        return true;
                    }
                    if (!(token() === SyntaxKind.WhitespaceTrivia || token() === SyntaxKind.NewLineTrivia)) {
                        return false;
                    }
                }
            }

            function skipWhitespace(): void {
                if (token() === SyntaxKind.WhitespaceTrivia || token() === SyntaxKind.NewLineTrivia) {
                    if (lookAhead(isNextNonwhitespaceTokenEndOfFile)) {
                        return; // Don't skip whitespace prior to EoF (or end of comment) - that shouldn't be included in any node's range
                    }
                }
                while (token() === SyntaxKind.WhitespaceTrivia || token() === SyntaxKind.NewLineTrivia) {
                    nextTokenJSDoc();
                }
            }

            function skipWhitespaceOrAsterisk(): string {
                if (token() === SyntaxKind.WhitespaceTrivia || token() === SyntaxKind.NewLineTrivia) {
                    if (lookAhead(isNextNonwhitespaceTokenEndOfFile)) {
                        return ""; // Don't skip whitespace prior to EoF (or end of comment) - that shouldn't be included in any node's range
                    }
                }

                let precedingLineBreak = scanner.hasPrecedingLineBreak();
                let seenLineBreak = false;
                let indentText = "";
                while ((precedingLineBreak && token() === SyntaxKind.AsteriskToken) || token() === SyntaxKind.WhitespaceTrivia || token() === SyntaxKind.NewLineTrivia) {
                    indentText += scanner.getTokenText();
                    if (token() === SyntaxKind.NewLineTrivia) {
                        precedingLineBreak = true;
                        seenLineBreak = true;
                        indentText = "";
                    }
                    else if (token() === SyntaxKind.AsteriskToken) {
                        precedingLineBreak = false;
                    }
                    nextTokenJSDoc();
                }
                return seenLineBreak ? indentText : "";
            }

            function parseTag(margin: number) {
                Debug.assert(token() === SyntaxKind.AtToken);
                const start = scanner.getTokenStart();
                const startState = getPositionState();
                nextTokenJSDoc();

                const tagName = parseJSDocIdentifierName(/*message*/ undefined);
                const indentText = skipWhitespaceOrAsterisk();

                let tag: JSDocTag | undefined;
                switch (tagName.text) {
                    case "author":
                        tag = parseAuthorTag(startState, tagName, margin, indentText);
                        break;
                    case "implements":
                        tag = parseImplementsTag(startState, tagName, margin, indentText);
                        break;
                    case "augments":
                    case "extends":
                        tag = parseAugmentsTag(startState, tagName, margin, indentText);
                        break;
                    case "class":
                    case "constructor":
                        tag = parseSimpleTag(startState, factory.createJSDocClassTag, tagName, margin, indentText);
                        break;
                    case "public":
                        tag = parseSimpleTag(startState, factory.createJSDocPublicTag, tagName, margin, indentText);
                        break;
                    case "private":
                        tag = parseSimpleTag(startState, factory.createJSDocPrivateTag, tagName, margin, indentText);
                        break;
                    case "protected":
                        tag = parseSimpleTag(startState, factory.createJSDocProtectedTag, tagName, margin, indentText);
                        break;
                    // case "readonly":
                    //     tag = parseSimpleTag(startState, factory.createJSDocReadonlyTag, tagName, margin, indentText);
                    //     break;
                    case "override":
                        tag = parseSimpleTag(startState, factory.createJSDocOverrideTag, tagName, margin, indentText);
                        break;
                    case "deprecated":
                        hasDeprecatedTag = true;
                        tag = parseSimpleTag(startState, factory.createJSDocDeprecatedTag, tagName, margin, indentText);
                        break;
                    case "this":
                        tag = parseThisTag(startState, tagName, margin, indentText);
                        break;
                    case "arg":
                    case "argument":
                    case "param":                    
                        return parseParameterOrPropertyTag(startState, tagName, PropertyLikeParse.Parameter, margin);
                    case "var":
                        return parseParameterOrPropertyTag(startState, tagName, PropertyLikeParse.Variable, margin);
                    case "return":
                    case "returns":
                        tag = parseReturnTag(startState, tagName, margin, indentText);
                        break;
                    case "template":
                        tag = parseTemplateTag(startState, tagName, margin, indentText);
                        break;
                    case "type":
                        tag = parseTypeTag(startState, tagName, margin, indentText);
                        break;
                    case "typedef":
                        tag = parseTypedefTag(startState, tagName, margin, indentText);
                        break;
                    case "callback":
                        tag = parseCallbackTag(startState, tagName, margin, indentText);
                        break;
                    case "overload":
                        tag = parseOverloadTag(startState, tagName, margin, indentText);
                        break;
                    case "satisfies":
                        tag = parseSatisfiesTag(startState, tagName, margin, indentText);
                        break;
                    case "see":
                        tag = parseSeeTag(startState, tagName, margin, indentText);
                        break;
                    case "exception":
                    case "throws":
                        tag = parseThrowsTag(startState, tagName, margin, indentText);
                        break;                    
                    default:
                        tag = parseUnknownTag(startState, tagName, margin, indentText);
                        break;
                }
                return tag;
            }

            function parseTrailingTagComments(pos: PositionState, end: number, margin: number, indentText: string) {
                // some tags, like typedef and callback, have already parsed their comments earlier
                if (!indentText) {
                    margin += end - pos.pos;
                }
                return parseTagComments(margin, indentText.slice(margin));
            }

            function parseTagComments(indent: number, initialMargin?: string): string | NodeArray<JSDocComment> | undefined {
                const commentsPos = getNodePos();
                let comments: string[] = [];
                const parts: JSDocComment[] = [];
                let linkEnd;
                let state = JSDocState.BeginningOfLine;
                let margin: number | undefined;
                function pushComment(text: string) {
                    if (!margin) {
                        margin = indent;
                    }
                    comments.push(text);
                    indent += text.length;
                }
                function tokenIsFirstOnLine(): boolean {
                    const text = scanner.getText();
                    for (let i = scanner.getTokenStart() - 1; i >= 0; i--) {
                        const ch = text.charCodeAt(i);
                        if (ch === CharacterCodes.lineFeed || ch === CharacterCodes.carriageReturn) {
                            return true;
                        }
                        if (ch !== CharacterCodes.space && ch !== CharacterCodes.tab) {
                            return false;
                        }
                    }
                    return false;
                }
                if (initialMargin !== undefined) {
                    // jump straight to saving comments if there is some initial indentation
                    if (initialMargin !== "") {
                        pushComment(initialMargin);
                    }
                    state = JSDocState.SawAsterisk;
                }
                let tok = token() as JSDocSyntaxKind | SyntaxKind.JSDocCommentTextToken;
                loop:
                while (true) {
                    switch (tok) {
                        case SyntaxKind.NewLineTrivia:
                            state = JSDocState.BeginningOfLine;
                            // don't use pushComment here because we want to keep the margin unchanged
                            comments.push(scanner.getTokenText());
                            indent = 0;
                            break;
                        case SyntaxKind.AtToken:
                            scanner.resetTokenState(scanner.getTokenEnd() - 1);
                            break loop;
                        case SyntaxKind.EndOfFileToken:
                            // Done
                            break loop;
                        case SyntaxKind.WhitespaceTrivia:
                            Debug.assert(state !== JSDocState.SavingComments && state !== JSDocState.SavingBackticks, "whitespace shouldn't come from the scanner while saving comment text");
                            const whitespace = scanner.getTokenText();
                            // if the whitespace crosses the margin, take only the whitespace that passes the margin
                            if (margin !== undefined && indent + whitespace.length > margin) {
                                comments.push(whitespace.slice(margin - indent));
                                state = JSDocState.SavingComments;
                            }
                            indent += whitespace.length;
                            break;
                        case SyntaxKind.OpenBraceToken:
                            state = JSDocState.SavingComments;
                            const commentEnd = scanner.getTokenFullStart();
                            const linkStart = scanner.getTokenEnd() - 1;
                            const link = parseJSDocLink(linkStart);
                            if (link) {
                                parts.push(finishNode(factory.createJSDocText(comments.join("")), linkEnd ?? commentsPos, commentEnd));
                                parts.push(link);
                                comments = [];
                                linkEnd = scanner.getTokenEnd();
                            }
                            else {
                                pushComment(scanner.getTokenText());
                            }
                            break;
                        case SyntaxKind.BacktickToken:
                            if (state === JSDocState.SavingBackticks) {
                                state = JSDocState.SavingComments;
                            }
                            else {
                                state = JSDocState.SavingBackticks;
                            }
                            pushComment(scanner.getTokenText());
                            break;
                        case SyntaxKind.JSDocCommentTextToken:
                            if (state !== JSDocState.SavingBackticks) {
                                state = JSDocState.SavingComments; // leading identifiers start recording as well
                            }
                            pushComment(scanner.getTokenValue());
                            break;
                        case SyntaxKind.AsteriskToken:
                            if (state === JSDocState.BeginningOfLine || (comments.length === 0 && parts.length === 0 && tokenIsFirstOnLine())) {
                                // Leading asterisks start recording on the *next* (non-whitespace)
                                // token. The second test catches a stale entry token: a tag body
                                // parsed with the regular (trivia-skipping) scanner, e.g. a @see
                                // name reference, consumes the newline after it, so the next
                                // line's margin asterisk arrives here without a preceding
                                // NewLineTrivia. Its line position identifies it as margin, not
                                // comment text.
                                state = JSDocState.SawAsterisk;
                                indent += 1;
                                break;
                            }
                            // record the * as a comment
                            // falls through
                        default:
                            if (state !== JSDocState.SavingBackticks) {
                                state = JSDocState.SavingComments; // leading identifiers start recording as well
                            }
                            pushComment(scanner.getTokenText());
                            break;
                    }
                    if (state === JSDocState.SavingComments || state === JSDocState.SavingBackticks) {
                        tok = nextJSDocCommentTextToken(state === JSDocState.SavingBackticks);
                    }
                    else {
                        tok = nextTokenJSDoc();
                    }
                }

                removeLeadingNewlines(comments);
                const trimmedComments = comments.join("").trimEnd();
                if (parts.length) {
                    if (trimmedComments.length) {
                        parts.push(finishNode(factory.createJSDocText(trimmedComments), linkEnd ?? commentsPos));
                    }
                    return createNodeArray(parts, commentsPos, scanner.getTokenEnd());
                }
                else if (trimmedComments.length) {
                    return trimmedComments;
                }
            }

            function parseJSDocLink(start: number) {
                const linkType = tryParse(parseJSDocLinkPrefix);
                if (!linkType) {
                    return undefined;
                }
                nextTokenJSDoc(); // start at token after link, then skip any whitespace
                skipWhitespace();
                const name = parseJSDocLinkName();
                const text = [];
                while (token() !== SyntaxKind.CloseBraceToken && token() !== SyntaxKind.NewLineTrivia && token() !== SyntaxKind.EndOfFileToken) {
                    text.push(scanner.getTokenText());
                    nextTokenJSDoc();
                }
                const create = linkType === "link" ? factory.createJSDocLink
                    : linkType === "linkcode" ? factory.createJSDocLinkCode
                    : factory.createJSDocLinkPlain;
                return finishNode(create(name, text.join("")), start, scanner.getTokenEnd());
            }
           
            function parseJSDocLinkName() {
                if (tokenIsIdentifierOrKeyword(token())) {
                    const pos = getPositionState();;

                    let name: EntityName | JSDocMemberName = parseIdentifierName();
                    while (parseOptional(SyntaxKind.DotToken)) {
                        name = finishNode(factory.createQualifiedName(name, parseIdentifierName()), pos);
                    }                    
                    return name;
                }
                return undefined;
            }

            function parseJSDocLinkPrefix() {
                skipWhitespaceOrAsterisk();
                if (
                    token() === SyntaxKind.OpenBraceToken
                    && nextTokenJSDoc() === SyntaxKind.AtToken
                    && tokenIsIdentifierOrKeyword(nextTokenJSDoc())
                ) {
                    const kind = scanner.getTokenValue();
                    if (isJSDocLinkTag(kind)) return kind;
                }
            }

            function isJSDocLinkTag(kind: string) {
                return kind === "link" || kind === "linkcode" || kind === "linkplain";
            }

            function parseUnknownTag(start: PositionState, tagName: Identifier, indent: number, indentText: string) {
                return finishNode(factory.createJSDocUnknownTag(tagName, parseTrailingTagComments(start, getNodePos(), indent, indentText)), start);
            }

            function addTag(tag: JSDocTag | undefined): void {
                if (!tag) {
                    return;
                }
                if (!tags) {
                    tags = [tag];
                    tagsPos = tag.pos;
                }
                else {
                    tags.push(tag);
                }
                tagsEnd = tag.end;
            }

            function tryParseTypeExpression(): JSDocTypeExpression | undefined {
                skipWhitespaceOrAsterisk();
                return token() === SyntaxKind.OpenBraceToken ? parseJSDocTypeExpression() : undefined;
            }

            /**
             * 
             * @param [foo=1] somethig
             * @returns 
             */
            function parseBracketNameInPropertyAndParamTag(foo: number=1): { name: EntityName; isBracketed: boolean; isRef: boolean; expr: Expression | undefined } {
                // Looking for something like '[foo]', 'foo', '[foo.bar]' or 'foo.bar'
                const isBracketed = parseOptionalJsdoc(SyntaxKind.OpenBracketToken);
                if (isBracketed) {
                    skipWhitespace();
                }
                // a markdown-quoted name: `arg` is not legal jsdoc, but occurs in the wild
                const isBackquoted = parseOptionalJsdoc(SyntaxKind.BacktickToken);
                // allow &name for pass-by-reference params (LPC ref keyword)
                const isRef = !!parseOptionalJsdoc(SyntaxKind.AmpersandToken);
                if (isRef) {
                    // permit whitespace between '&' and the name, mirroring FluffOS `int & value`
                    skipWhitespace();
                }
                const name = parseJSDocEntityName();
                let expr: Expression = undefined;

                if (isBackquoted) {
                    parseExpectedTokenJSDoc(SyntaxKind.BacktickToken);
                }
                if (isBracketed) {
                    skipWhitespace();
                    // May have an optional default, e.g. '[foo = 42]'
                    if (parseOptionalToken(SyntaxKind.EqualsToken)) {
                        expr = parseExpression();
                    }

                    // Scan past the `]` in JSDoc mode. The ordinary scanner skips the newline after it,
                    // so when `[name]` ends the comment it runs off the end of the comment's text, and
                    // the stream switch there released the speculation that @overload/@callback wrap
                    // each parameter in ("Debug Failure. False expression.", #418).
                    parseExpectedTokenJSDoc(SyntaxKind.CloseBracketToken);
                }

                return { name, isBracketed, isRef, expr };
            }

            function isObjectOrObjectArrayTypeReference(node: TypeNode): boolean {
                switch (node.kind) {
                    case SyntaxKind.ObjectKeyword:
                        return true;
                    // `@typedef {mapping} Person` + `@property` names a mapping's shape, the way
                    // `{Object}` does in JS. Without this the property tags are parsed and then
                    // dropped, and the typedef resolves to a bare `mapping`.
                    case SyntaxKind.MappingKeyword:
                        return true;
                    case SyntaxKind.ArrayType:
                        return isObjectOrObjectArrayTypeReference((node as ArrayTypeNode).elementType);
                    default:
                        return isTypeReferenceNode(node) && isIdentifierNode(node.typeName) && node.typeName.text === "Object" && !node.typeArguments;
                }
            }

            function parseParameterOrPropertyTag(start: PositionState, tagName: Identifier, target: PropertyLikeParse, indent: number): JSDocParameterTag | JSDocPropertyTag | JSDocVariableTag {
                let typeExpression = tryParseTypeExpression();
                let isNameFirst = !typeExpression;
                skipWhitespaceOrAsterisk();

                // An @var with no name is the checker's to report, with a message that says what is
                // missing (LPCDoc_var_tag_should_provide_a_variable_name). Raising the generic
                // "Identifier expected" here as well reported one mistake twice.
                const varNameMissing = target === PropertyLikeParse.Variable && !tokenIsIdentifierOrKeyword(token())
                    && token() !== SyntaxKind.OpenBracketToken && token() !== SyntaxKind.BacktickToken && token() !== SyntaxKind.AmpersandToken;
                const { name, isBracketed, isRef, expr } = varNameMissing
                    ? { name: createMissingNode<Identifier>(SyntaxKind.Identifier, /*reportAtCurrentPosition*/ false), isBracketed: false, isRef: false, expr: undefined }
                    : parseBracketNameInPropertyAndParamTag();
                const indentText = skipWhitespaceOrAsterisk();

                if (isNameFirst && !lookAhead(parseJSDocLinkPrefix)) {
                    typeExpression = tryParseTypeExpression();
                }

                const comment = parseTrailingTagComments(start, getNodePos(), indent, indentText);

                const nestedTypeLiteral = parseNestedTypeLiteral(typeExpression, name, target, indent);
                if (nestedTypeLiteral) {
                    typeExpression = nestedTypeLiteral;
                    isNameFirst = true;
                }
                const result = target === PropertyLikeParse.Property ? factory.createJSDocPropertyTag(tagName, name, isBracketed, typeExpression, isNameFirst, comment) :
                    target === PropertyLikeParse.Variable ? factory.createJSDocVariableTag(tagName, name, isBracketed, typeExpression, isNameFirst, comment) :
                    factory.createJSDocParameterTag(tagName, name, expr, isBracketed, typeExpression, isNameFirst, comment, isRef);
                return addImportCandidate(finishNode(result, start));
            }

            function parseNestedTypeLiteral(typeExpression: JSDocTypeExpression | undefined, name: EntityName, target: PropertyLikeParse, indent: number) {
                if (typeExpression?.type && isObjectOrObjectArrayTypeReference(typeExpression.type)) {
                    const pos = getPositionState();;
                    let child: JSDocPropertyLikeTag | JSDocTypeTag | JSDocTemplateTag | JSDocThisTag | false;
                    let children: JSDocPropertyLikeTag[] | undefined;
                    while (child = tryParse(() => parseChildParameterOrPropertyTag(target, indent, name))) {
                        if (child.kind === SyntaxKind.JSDocParameterTag || child.kind === SyntaxKind.JSDocPropertyTag) {
                            children = append(children, child);
                        }
                        else if (child.kind === SyntaxKind.JSDocTemplateTag) {
                            parseErrorAtRange(child.tagName, getCurrentFileName(), Diagnostics.A_JSDoc_template_tag_may_not_follow_a_typedef_callback_or_overload_tag);
                        }
                    }
                    if (children) {
                        const literal = finishNode(factory.createJSDocTypeLiteral(children, typeExpression.type.kind === SyntaxKind.ArrayType), pos);
                        return finishNode(factory.createJSDocTypeExpression(literal), pos);
                    }
                }
            }

            function parseReturnTag(start: PositionState, tagName: Identifier, indent: number, indentText: string): JSDocReturnTag {
                if (some(tags, isJSDocReturnTag)) {
                    parseErrorAt(tagName.pos, scanner.getTokenStart(), scanner.getFileName(), Diagnostics._0_tag_already_specified, (tagName.text));
                }

                const typeExpression = tryParseTypeExpression();
                return addImportCandidate(finishNode(factory.createJSDocReturnTag(tagName, typeExpression, parseTrailingTagComments(start, getNodePos(), indent, indentText)), start));
            }

            function parseTypeTag(start: PositionState, tagName: Identifier, indent?: number, indentText?: string): JSDocTypeTag {
                if (some(tags, isJSDocTypeTag)) {
                    parseErrorAt(tagName.pos, scanner.getTokenStart(), scanner.getFileName(), Diagnostics._0_tag_already_specified, (tagName.text));
                }

                const typeExpression = parseJSDocTypeExpression(/*mayOmitBraces*/ true);
                const comments = indent !== undefined && indentText !== undefined ? parseTrailingTagComments(start, getNodePos(), indent, indentText) : undefined;
                return addImportCandidate(finishNode(factory.createJSDocTypeTag(tagName, typeExpression, comments), start));
            }

            function parseSeeTag(start: PositionState, tagName: Identifier, indent?: number, indentText?: string): JSDocSeeTag {
                const isMarkdownOrJSDocLink = token() === SyntaxKind.OpenBracketToken
                    || lookAhead(() => nextTokenJSDoc() === SyntaxKind.AtToken && tokenIsIdentifierOrKeyword(nextTokenJSDoc()) && isJSDocLinkTag(scanner.getTokenValue()));
                const nameExpression = isMarkdownOrJSDocLink ? undefined : parseJSDocNameReference();
                const comments = indent !== undefined && indentText !== undefined ? parseTrailingTagComments(start, getNodePos(), indent, indentText) : undefined;
                return finishNode(factory.createJSDocSeeTag(tagName, nameExpression, comments), start);
            }

            function parseThrowsTag(start: PositionState, tagName: Identifier, indent: number, indentText: string): JSDocThrowsTag {
                const typeExpression = tryParseTypeExpression();
                const comment = parseTrailingTagComments(start, getNodePos(), indent, indentText);
                return finishNode(factory.createJSDocThrowsTag(tagName, typeExpression, comment), start);
            }

            function parseAuthorTag(start: PositionState, tagName: Identifier, indent: number, indentText: string): JSDocAuthorTag {
                const commentStart = getPositionState();
                const textOnly = parseAuthorNameAndEmail();
                let commentEnd = scanner.getTokenFullStart();
                const comments = parseTrailingTagComments(start, commentEnd, indent, indentText);
                if (!comments) {
                    commentEnd = scanner.getTokenFullStart();
                }
                const allParts = typeof comments !== "string"
                    ? createNodeArray(concatenate([finishNode(textOnly, commentStart.pos, commentEnd)], comments) as JSDocComment[], commentStart) // cast away readonly
                    : textOnly.text + comments;
                return finishNode(factory.createJSDocAuthorTag(tagName, allParts), start);
            }

            function parseAuthorNameAndEmail(): JSDocText {
                const comments: string[] = [];
                let inEmail = false;
                let token = scanner.getToken();
                while (token !== SyntaxKind.EndOfFileToken && token !== SyntaxKind.NewLineTrivia) {
                    if (token === SyntaxKind.LessThanToken) {
                        inEmail = true;
                    }
                    else if (token === SyntaxKind.AtToken && !inEmail) {
                        break;
                    }
                    else if (token === SyntaxKind.GreaterThanToken && inEmail) {
                        comments.push(scanner.getTokenText());
                        scanner.resetTokenState(scanner.getTokenEnd());
                        break;
                    }
                    comments.push(scanner.getTokenText());
                    token = nextTokenJSDoc();
                }

                return factory.createJSDocText(comments.join(""));
            }

            function parseImplementsTag(start: PositionState, tagName: Identifier, margin: number, indentText: string): JSDocImplementsTag {
                const className = parseExpressionWithTypeArgumentsForAugments();
                return finishNode(factory.createJSDocImplementsTag(tagName, className, parseTrailingTagComments(start, getNodePos(), margin, indentText)), start);
            }

            function parseAugmentsTag(start: PositionState, tagName: Identifier, margin: number, indentText: string): JSDocAugmentsTag {
                const className = parseExpressionWithTypeArgumentsForAugments();
                return finishNode(factory.createJSDocAugmentsTag(tagName, className, parseTrailingTagComments(start, getNodePos(), margin, indentText)), start);
            }

            function parseSatisfiesTag(start: PositionState, tagName: Identifier, margin: number, indentText: string): JSDocSatisfiesTag {
                const typeExpression = parseJSDocTypeExpression(/*mayOmitBraces*/ false);
                const comments = margin !== undefined && indentText !== undefined ? parseTrailingTagComments(start, getNodePos(), margin, indentText) : undefined;
                return finishNode(factory.createJSDocSatisfiesTag(tagName, typeExpression, comments), start);
            }            

            function parseExpressionWithTypeArgumentsForAugments(): ExpressionWithTypeArguments & { expression: Identifier | PropertyAccessEntityNameExpression; } {
                const usedBrace = parseOptional(SyntaxKind.OpenBraceToken);
                const pos = getPositionState();;
                const expression = parsePropertyAccessEntityNameExpression();
                scanner.setSkipJsDocLeadingAsterisks(true);
                const typeArguments = undefined;// tryParseTypeArguments();
                scanner.setSkipJsDocLeadingAsterisks(false);
                const node = factory.createExpressionWithTypeArguments(expression, typeArguments) as ExpressionWithTypeArguments & { expression: Identifier | PropertyAccessEntityNameExpression; };
                const res = finishNode(node, pos);
                if (usedBrace) {
                    parseExpected(SyntaxKind.CloseBraceToken);
                }
                return res;
            }

            function parsePropertyAccessEntityNameExpression() {
                const pos = getPositionState();;
                let node: Identifier | PropertyAccessEntityNameExpression = parseJSDocIdentifierName();
                while (parseOptional(SyntaxKind.DotToken)) {
                    const name = parseJSDocIdentifierName();
                    node = finishNode(factoryCreatePropertyAccessExpression(node, name), pos) as PropertyAccessEntityNameExpression;
                }
                return node;
            }

            function parseSimpleTag(start: PositionState, createTag: (tagName: Identifier | undefined, comment?: string | NodeArray<JSDocComment>) => JSDocTag, tagName: Identifier, margin: number, indentText: string): JSDocTag {
                return finishNode(createTag(tagName, parseTrailingTagComments(start, getNodePos(), margin, indentText)), start);
            }

            function parseThisTag(start: PositionState, tagName: Identifier, margin: number, indentText: string): JSDocThisTag {
                const typeExpression = parseJSDocTypeExpression(/*mayOmitBraces*/ true);
                skipWhitespace();
                return finishNode(factory.createJSDocThisTag(tagName, typeExpression, parseTrailingTagComments(start, getNodePos(), margin, indentText)), start);
            }
           
            function parseTypedefTag(start: PositionState, tagName: Identifier, indent: number, indentText: string): JSDocTypedefTag {
                let typeExpression: JSDocTypeExpression | JSDocTypeLiteral | undefined = tryParseTypeExpression();
                skipWhitespaceOrAsterisk();

                const fullName = parseJSDocTypeNameWithNamespace();
                skipWhitespace();
                let comment = parseTagComments(indent);

                let end: number | undefined;
                if (!typeExpression || (typeExpression.type && isObjectOrObjectArrayTypeReference(typeExpression.type))) {
                    let child: JSDocTypeTag | JSDocPropertyTag | JSDocTemplateTag | false;
                    let childTypeTag: JSDocTypeTag | undefined;
                    let jsDocPropertyTags: JSDocPropertyTag[] | undefined;
                    let hasChildren = false;
                    while (child = tryParse(() => parseChildPropertyTag(indent))) {
                        if (child.kind === SyntaxKind.JSDocTemplateTag) {
                            break;
                        }
                        hasChildren = true;
                        if (child.kind === SyntaxKind.JSDocTypeTag) {
                            if (childTypeTag) {
                                const lastError = parseErrorAtCurrentToken(Diagnostics.A_JSDoc_typedef_comment_may_not_contain_multiple_type_tags);
                                if (lastError) {
                                    addRelatedInfo(lastError, createDetachedDiagnostic(fileName, sourceText, 0, 0, Diagnostics.The_tag_was_first_specified_here));
                                }
                                break;
                            }
                            else {
                                childTypeTag = child;
                            }
                        }
                        else {
                            jsDocPropertyTags = append(jsDocPropertyTags, child);
                        }
                    }
                    if (hasChildren) {
                        const isArrayType = typeExpression && typeExpression.type.kind === SyntaxKind.ArrayType;
                        // Remember that `{mapping}` was written: the literal replaces the type
                        // expression below, and the checker needs to know these properties
                        // describe a mapping's keys rather than an object's members.
                        const isMappingType = !!typeExpression && typeExpression.type?.kind === SyntaxKind.MappingKeyword;
                        const jsdocTypeLiteral = factory.createJSDocTypeLiteral(jsDocPropertyTags, isArrayType, isMappingType);
                        typeExpression = childTypeTag && childTypeTag.typeExpression && !isObjectOrObjectArrayTypeReference(childTypeTag.typeExpression.type) ?
                            childTypeTag.typeExpression :
                            finishNode(jsdocTypeLiteral, start);
                        end = typeExpression.end;
                    }
                }

                // Only include the characters between the name end and the next token if a comment was actually parsed out - otherwise it's just whitespace
                end = end || comment !== undefined ?
                    getNodePos() :
                    (fullName ?? typeExpression ?? tagName).end;

                if (!comment) {
                    comment = parseTrailingTagComments(start, end, indent, indentText);
                }

                const typedefTag = factory.createJSDocTypedefTag(tagName, typeExpression, fullName, comment);                
                return addImportCandidate(finishNode(typedefTag, start.pos, end));
            }           

            function parseCallbackTagParameters(indent: number) {
                const pos = getPositionState();;
                let child: JSDocParameterTag | JSDocTemplateTag | false;
                let parameters: JSDocParameterTag[] | undefined;
                while (child = tryParse(() => parseChildParameterOrPropertyTag(PropertyLikeParse.CallbackParameter, indent) as JSDocParameterTag | JSDocTemplateTag)) {
                    if (child.kind === SyntaxKind.JSDocTemplateTag) {                        
                        parseErrorAtRange(child.tagName, getCurrentFileName(), Diagnostics.A_JSDoc_template_tag_may_not_follow_a_typedef_callback_or_overload_tag);
                        break;
                    }
                    parameters = append(parameters, child);
                }
                return createNodeArray(parameters || [], pos);
            }

            function parseJSDocSignature(start: PositionState, indent: number): JSDocSignature {
                const parameters = parseCallbackTagParameters(indent);
                const returnTag = tryParse(() => {
                    if (parseOptionalJsdoc(SyntaxKind.AtToken)) {
                        const tag = parseTag(indent);
                        if (tag && tag.kind === SyntaxKind.JSDocReturnTag) {
                            return tag as JSDocReturnTag;
                        }
                    }
                });
                return finishNode(factory.createJSDocSignature(/*typeParameters*/ undefined, parameters, returnTag), start);
            }

            function parseJSDocTypeNameWithNamespace(nested?: boolean) {
                const start = scanner.getTokenStart();
                if (!tokenIsIdentifierOrKeyword(token())) {
                    return undefined;
                }
                const typeNameOrNamespaceName = parseJSDocIdentifierName();
                // if (parseOptional(SyntaxKind.DotToken)) {
                //     const body = parseJSDocTypeNameWithNamespace(/*nested*/ true);
                //     const jsDocNamespaceNode = factory.createModuleDeclaration(
                //         /*modifiers*/ undefined,
                //         typeNameOrNamespaceName,
                //         body,
                //         nested ? NodeFlags.NestedNamespace : undefined,
                //     ) as JSDocNamespaceDeclaration;
                //     return finishNode(jsDocNamespaceNode, start);
                // }

                if (nested) {
                    (typeNameOrNamespaceName as Mutable<Identifier>).flags |= NodeFlags.IdentifierIsInJSDocNamespace;
                }
                return typeNameOrNamespaceName;
            }

            function parseCallbackTag(start: PositionState, tagName: Identifier, indent: number, indentText: string): JSDocCallbackTag {
                const fullName = parseJSDocTypeNameWithNamespace();
                skipWhitespace();
                let comment = parseTagComments(indent);
                const typeExpression = parseJSDocSignature(start, indent);
                if (!comment) {
                    comment = parseTrailingTagComments(start, getNodePos(), indent, indentText);
                }
                // const end = comment !== undefined ? getNodePos() : Math.max(typeExpression.end, getNodePos());
                return finishNode(factory.createJSDocCallbackTag(tagName, typeExpression, fullName, comment), start);
            }

            function parseOverloadTag(start: PositionState, tagName: Identifier, indent: number, indentText: string): JSDocOverloadTag {
                skipWhitespace();
                let comment = parseTagComments(indent);
                const typeExpression = parseJSDocSignature(start, indent);
                if (!comment) {
                    comment = parseTrailingTagComments(start, getNodePos(), indent, indentText);
                }
                const end = comment !== undefined ? getNodePos() : typeExpression.end;
                return finishNode(factory.createJSDocOverloadTag(tagName, typeExpression, comment), start.pos, end);
            }

            function escapedTextsEqual(a: EntityName, b: EntityName): boolean {
                while (!isIdentifierNode(a) || !isIdentifierNode(b)) {
                    if (!isIdentifierNode(a) && !isIdentifierNode(b) && a.right.text === b.right.text) {
                        a = a.left;
                        b = b.left;
                    }
                    else {
                        return false;
                    }
                }
                return a.text === b.text;
            }

            function parseChildPropertyTag(indent: number) {
                return parseChildParameterOrPropertyTag(PropertyLikeParse.Property, indent) as JSDocTypeTag | JSDocPropertyTag | JSDocTemplateTag | false;
            }

            function parseChildParameterOrPropertyTag(target: PropertyLikeParse, indent: number, name?: EntityName): JSDocTypeTag | JSDocPropertyTag | JSDocVariableTag | JSDocParameterTag | JSDocTemplateTag | JSDocThisTag | false {
                let canParseTag = true;
                let seenAsterisk = false;
                while (true) {
                    switch (nextTokenJSDoc()) {
                        case SyntaxKind.AtToken:
                            if (canParseTag) {
                                const child = tryParseChildTag(target, indent);
                                if (
                                    child && (child.kind === SyntaxKind.JSDocParameterTag || child.kind === SyntaxKind.JSDocPropertyTag) &&
                                    name && (isIdentifierNode(child.name) || !escapedTextsEqual(name, child.name.left))
                                ) {
                                    return false;
                                }
                                return child;
                            }
                            seenAsterisk = false;
                            break;
                        case SyntaxKind.NewLineTrivia:
                            canParseTag = true;
                            seenAsterisk = false;
                            break;
                        case SyntaxKind.AsteriskToken:
                            if (seenAsterisk) {
                                canParseTag = false;
                            }
                            seenAsterisk = true;
                            break;
                        case SyntaxKind.Identifier:
                            canParseTag = false;
                            break;
                        case SyntaxKind.EndOfFileToken:
                            return false;
                    }
                }
            }

            function tryParseChildTag(target: PropertyLikeParse, indent: number): JSDocTypeTag | JSDocPropertyTag | JSDocVariableTag | JSDocParameterTag | JSDocTemplateTag | JSDocThisTag | false {
                Debug.assert(token() === SyntaxKind.AtToken);
                const start = getPositionState();
                nextTokenJSDoc();

                const tagName = parseJSDocIdentifierName();
                const indentText = skipWhitespaceOrAsterisk();
                let t: PropertyLikeParse;
                switch (tagName.text) {
                    case "type":
                        return target === PropertyLikeParse.Property && parseTypeTag(start, tagName);
                    case "prop":
                    case "property":
                        t = PropertyLikeParse.Property;
                        break;
                    case "arg":
                    case "argument":
                    case "param":
                        t = PropertyLikeParse.Parameter | PropertyLikeParse.CallbackParameter;
                        break;
                    case "template":
                        return parseTemplateTag(start, tagName, indent, indentText);
                    case "this":
                        return parseThisTag(start, tagName, indent, indentText);
                    default:
                        return false;
                }
                if (!(target & t)) {
                    return false;
                }
                return parseParameterOrPropertyTag(start, tagName, target, indent);
            }

            function parseTemplateTagTypeParameter() {
                const typeParameterPos = getPositionState();
                const isBracketed = parseOptionalJsdoc(SyntaxKind.OpenBracketToken);
                if (isBracketed) {
                    skipWhitespace();
                }

                const modifiers = parseModifiers(/*allowDecorators*/ false, /*permitConstAsModifier*/ true);
                const name = parseJSDocIdentifierName(Diagnostics.Unexpected_token_A_type_parameter_name_was_expected_without_curly_braces);
                let defaultType: TypeNode | undefined;
                if (isBracketed) {
                    skipWhitespace();
                    parseExpected(SyntaxKind.EqualsToken);
                    defaultType = doInsideOfContext(NodeFlags.JSDoc, parseJSDocType);
                    parseExpected(SyntaxKind.CloseBracketToken);
                }

                if (nodeIsMissing(name)) {
                    return undefined;
                }
                return finishNode(factory.createTypeParameterDeclaration(modifiers, name, /*constraint*/ undefined, defaultType), typeParameterPos);
            }

            function parseTemplateTagTypeParameters() {
                const pos = getPositionState();;
                const typeParameters = [];
                do {
                    skipWhitespace();
                    const node = parseTemplateTagTypeParameter();
                    if (node !== undefined) {
                        typeParameters.push(node);
                    }
                    skipWhitespaceOrAsterisk();
                }
                while (parseOptionalJsdoc(SyntaxKind.CommaToken));
                return createNodeArray(typeParameters, pos);
            }

            function parseTemplateTag(start: PositionState, tagName: Identifier, indent: number, indentText: string): JSDocTemplateTag {
                // The template tag looks like one of the following:
                //   @template T,U,V
                //   @template {Constraint} T
                //
                // According to the [closure docs](https://github.com/google/closure-compiler/wiki/Generic-Types#multiple-bounded-template-types):
                //   > Multiple bounded generics cannot be declared on the same line. For the sake of clarity, if multiple templates share the same
                //   > type bound they must be declared on separate lines.
                //
                // TODO: Determine whether we should enforce this in the checker.
                // TODO: Consider moving the `constraint` to the first type parameter as we could then remove `getEffectiveConstraintOfTypeParameter`.
                // TODO: Consider only parsing a single type parameter if there is a constraint.
                const constraint = token() === SyntaxKind.OpenBraceToken ? parseJSDocTypeExpression() : undefined;
                const typeParameters = parseTemplateTagTypeParameters();
                return finishNode(factory.createJSDocTemplateTag(tagName, constraint, typeParameters, parseTrailingTagComments(start, getNodePos(), indent, indentText)), start);
            }

            function parseOptionalJsdoc(t: JSDocSyntaxKind): boolean {
                if (token() === t) {
                    nextTokenJSDoc();
                    return true;
                }
                return false;
            }

            function parseJSDocEntityName(): EntityName {
                const entityPos = getPositionState();
                let entity: EntityName = parseJSDocIdentifierName();
                if (parseOptional(SyntaxKind.OpenBracketToken)) {
                    parseExpected(SyntaxKind.CloseBracketToken);
                    // Note that y[] is accepted as an entity name, but the postfix brackets are not saved for checking.
                    // Technically usejsdoc.org requires them for specifying a property of a type equivalent to Array<{ x: ...}>
                    // but it's not worth it to enforce that restriction.
                }
                while (parseOptional(SyntaxKind.DotToken)) {
                    const name = parseJSDocIdentifierName();
                    if (parseOptional(SyntaxKind.OpenBracketToken)) {
                        parseExpected(SyntaxKind.CloseBracketToken);
                    }
                    entity = createQualifiedName(entity, name, entityPos);
                }
                return entity;
            }

            function parseJSDocIdentifierName(message?: DiagnosticMessage): Identifier {
                if (!tokenIsIdentifierOrKeyword(token())) {
                    return createMissingNode<Identifier>(SyntaxKind.Identifier, /*reportAtCurrentPosition*/ !message, message || Diagnostics.Identifier_expected);
                }

                identifierCount++;
                const start = scanner.getTokenStart();
                const end = scanner.getTokenEnd();
                const originalKeywordKind = token();
                const text = internIdentifier(scanner.getTokenValue());
                const result = finishNode(factoryCreateIdentifier(text, originalKeywordKind), start, end);
                nextTokenJSDoc();
                return result;
            }
        }
    }
}


let NodeConstructor: new (kind: SyntaxKind, pos: number, end: number) => Node;
let TokenConstructor: new (kind: SyntaxKind, pos: number, end: number) => Node;
let IdentifierConstructor: new (kind: SyntaxKind.Identifier, pos: number, end: number) => Node;
let SourceFileConstructor: new (kind: SyntaxKind.SourceFile, pos: number, end: number) => Node;


/**
 * NOTE: You should not use this, it is only exported to support `createNode` in `~/src/deprecatedCompat/deprecations.ts`.
 *
 * @internal
 */
export const parseBaseNodeFactory: BaseNodeFactory = {
    createBaseSourceFileNode: kind => new (SourceFileConstructor || (SourceFileConstructor = objectAllocator.getSourceFileConstructor()))(kind, -1, -1),
    createBaseIdentifierNode: kind => new (IdentifierConstructor || (IdentifierConstructor = objectAllocator.getIdentifierConstructor()))(kind, -1, -1),
    createBaseTokenNode: kind => new (TokenConstructor || (TokenConstructor = objectAllocator.getTokenConstructor()))(kind, -1, -1),
    createBaseNode: kind => new (NodeConstructor || (NodeConstructor = objectAllocator.getNodeConstructor()))(kind, -1, -1),
};

/** @internal */
export const parseNodeFactory: NodeFactory = createNodeFactory(NodeFactoryFlags.NoParenthesizerRules, parseBaseNodeFactory);

function visitNode<T>(cbNode: (node: Node) => T, node: Node | undefined): T | undefined {
    return node && cbNode(node);
}

function visitNodes<T>(cbNode: (node: Node) => T, cbNodes: ((node: NodeArray<Node>) => T | undefined) | undefined, nodes: NodeArray<Node> | undefined): T | undefined {
    if (nodes) {
        if (cbNodes) {
            return cbNodes(nodes);
        }
        for (const node of nodes) {
            const result = cbNode(node);
            if (result) {
                return result;
            }
        }
    }
}

type ForEachChildFunction<TNode> = <T>(node: TNode, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined) => T | undefined;
type ForEachChildTable = Partial<{ [TNode in ForEachChildNodes as TNode["kind"]]: ForEachChildFunction<TNode>; }>;
// ^ that type really shouldn't be partial, but I've set it that way until this is filled out.
const forEachChildTable: ForEachChildTable = {
    [SyntaxKind.SourceFile]: function forEachChildInSourceFile<T>(node: SourceFile, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {        
        return visitNodes(cbNode, cbNodes, node.statements)
            || visitNode(cbNode, node.endOfFileToken);
    },
    [SyntaxKind.CatchStatement]: function forEachChildInCatchStatement<T>(node: CatchStatement, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {        
        return visitNode(cbNode, node.expression) ||
            visitNodes(cbNode, cbNodes, node.catchModifiers) ||
            visitNode(cbNode, node.block);
    },
    [SyntaxKind.Parameter]: function forEachChildInParameter<T>(node: ParameterDeclaration, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNodes(cbNode, cbNodes, node.modifiers) ||
            visitNode(cbNode, node.type) ||
            visitNode(cbNode, node.name) ||
            visitNode(cbNode, node.ampToken) ||
            visitNode(cbNode, node.dotDotDotToken) ||
            visitNode(cbNode, node.colonToken) ||
            visitNode(cbNode, node.initializer);
    },
    [SyntaxKind.PropertyDeclaration]: function forEachChildInPropertyDeclaration<T>(node: PropertyDeclaration, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNodes(cbNode, cbNodes, node.modifiers) ||
            visitNode(cbNode, node.name) ||
            // visitNode(cbNode, node.questionToken) ||
            // visitNode(cbNode, node.exclamationToken) ||
            visitNode(cbNode, node.type) ||
            visitNode(cbNode, node.initializer);
    },
    [SyntaxKind.PropertyAssignment]: function forEachChildInPropertyAssignment<T>(node: PropertyAssignment, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNodes(cbNode, cbNodes, node.modifiers) ||
            visitNode(cbNode, node.name) ||            
            visitNode(cbNode, node.initializer);
    },   
    [SyntaxKind.PropertySignature]: function forEachChildInPropertySignature<T>(node: PropertySignature, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNodes(cbNode, cbNodes, node.modifiers) ||
            visitNode(cbNode, node.name) ||
            // visitNode(cbNode, node.questionToken) ||
            visitNode(cbNode, node.type) ||
            visitNode(cbNode, node.initializer);
    }, 
    [SyntaxKind.MissingDeclaration]: function forEachChildInMissingDeclaration<T>(node: MissingDeclaration, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNodes(cbNode, cbNodes, node.modifiers);
    },
    [SyntaxKind.CommaListExpression]: function forEachChildInCommaListExpression<T>(node: CommaListExpression, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNodes(cbNode, cbNodes, node.elements);
    },
    [SyntaxKind.EvaluateExpression]: function forEachChildInEvaluateExpression<T>(node: EvaluateExpression, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.expression) ||
            visitNodes(cbNode, cbNodes, node.arguments);
    },    
    [SyntaxKind.NewExpression]: forEachChildInCallOrNewExpression,
    [SyntaxKind.NewStructExpression]: function forEachChildInNewStructExpression<T>(node: NewStructExpression, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.type) ||
            visitNodes(cbNode, cbNodes, node.arguments);
    },
    [SyntaxKind.StructDeclaration]: function forEachChildInStructDeclaration<T>(node: StructDeclaration, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNodes(cbNode, cbNodes, node.modifiers) ||
            visitNode(cbNode, node.name) ||
            visitNode(cbNode, node.heritageName) ||
            visitNode(cbNode, node.type);
            //visitNodes(cbNode, cbNodes, node.members);
    },
    [SyntaxKind.LiteralType]: function forEachChildInLiteralType<T>(node: LiteralTypeNode, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.literal);
    },
    [SyntaxKind.InferType]: function forEachChildInInferType<T>(node: InferTypeNode, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.typeParameter);
    },
    [SyntaxKind.TypeLiteral]: function forEachChildInTypeLiteral<T>(node: TypeLiteralNode, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNodes(cbNode, cbNodes, node.members);
    },
    [SyntaxKind.TypeParameter]: function forEachChildInTypeParameter<T>(node: TypeParameterDeclaration, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNodes(cbNode, cbNodes, node.modifiers) ||
            visitNode(cbNode, node.name) ||
            visitNode(cbNode, node.constraint) ||
            visitNode(cbNode, node.default) ||
            visitNode(cbNode, node.expression);
    },
    [SyntaxKind.TypeReference]: function forEachChildInTypeReference<T>(node: TypeReferenceNode, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.typeName) ||
            visitNodes(cbNode, cbNodes, node.typeArguments);
    },
    [SyntaxKind.TypePredicate]: function forEachChildInTypePredicate<T>(node: TypePredicateNode, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        // return visitNode(cbNode, node.assertsModifier) ||
        return visitNode(cbNode, node.parameterName) ||
            visitNode(cbNode, node.type);
    },
    [SyntaxKind.FunctionDeclaration]: function forEachChildInFunctionDeclaration<T>(node: FunctionDeclaration, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNodes(cbNode, cbNodes, node.modifiers) ||
            visitNode(cbNode, node.type) ||
            visitNode(cbNode, node.asteriskToken) ||
            visitNode(cbNode, node.name) ||            
            visitNodes(cbNode, cbNodes, node.parameters) ||            
            visitNode(cbNode, node.body);
    },
    [SyntaxKind.FunctionExpression]: function forEachChildInFunctionExpression<T>(node: FunctionExpression, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNodes(cbNode, cbNodes, node.modifiers) ||
            // visitNode(cbNode, node.asteriskToken) ||
            visitNode(cbNode, node.type) ||
            visitNode(cbNode, node.name) ||            
            visitNodes(cbNode, cbNodes, node.parameters) ||            
            visitNode(cbNode, node.body);
    },
    [SyntaxKind.IncludeDirective]: function forEachChildInIncludeDirective<T>(node: IncludeDirective, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNodes(cbNode, cbNodes, node.content) ||
            visitNodes(cbNode, cbNodes, node.statements) ||
            visitNode(cbNode, node.endOfFileToken);
    },
    [SyntaxKind.DefineDirective]: function forEachChildInDefineDirective<T>(node: DefineDirective, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.name) ||
            visitNodes(cbNode, cbNodes, node.arguments);
    },
    [SyntaxKind.InlineClosureExpression]: function forEachChildInInlineClosureExpression<T>(node: InlineClosureExpression, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNodes(cbNode, cbNodes, node.parameters) ||
            // TODO - remove this hack            
            isArray(node.body as any) ? visitNodes(cbNode, cbNodes, node.body as any) : visitNode(cbNode, node.body);
    },
    [SyntaxKind.InheritDeclaration]: function forEachChildInInheritDeclaration<T>(node: InheritDeclaration, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.inheritClause);
    },
    [SyntaxKind.UnionType]: function forEachChildInUnionOrIntersectionType<T>(node: UnionTypeNode, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNodes(cbNode, cbNodes, node.types);
    },
    [SyntaxKind.IntersectionType]: function forEachChildInUnionOrIntersectionType<T>(node: IntersectionTypeNode, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNodes(cbNode, cbNodes, node.types);
    },
    [SyntaxKind.StructType]: function forEachChildInStructType<T>(node: StructTypeNode, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.typeName);
    },
    [SyntaxKind.CloneObjectExpression]: forEachChildInCallOrNewExpression,
    [SyntaxKind.ElementAccessExpression]: function forEachChildInElementAccessExpression<T>(node: ElementAccessExpression, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.expression) ||            
            visitNode(cbNode, node.argumentExpression);
    },
    [SyntaxKind.RangeExpression]: function forEachChildInRangeExpression<T>(node: RangeExpression, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.left) ||            
            visitNode(cbNode, node.right);
    },
    [SyntaxKind.CallExpression]: forEachChildInCallOrNewExpression,
    [SyntaxKind.PropertyAccessExpression]: function forEachChildInPropertyAccessExpression<T>(node: PropertyAccessExpression, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.expression) ||            
            visitNode(cbNode, node.name);
    },
    [SyntaxKind.SuperAccessExpression]: function forEachChildInSuperAccessExpression<T>(node: SuperAccessExpression, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.namespace) ||
            visitNode(cbNode, node.name);
    },
    [SyntaxKind.PostfixUnaryExpression]: function forEachChildInPostfixUnaryExpression<T>(node: PostfixUnaryExpression, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.operand);
    },
    [SyntaxKind.TypeAssertionExpression]: function forEachChildInTypeAssertionExpression<T>(node: TypeAssertion, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.type) ||
            visitNode(cbNode, node.expression);
    },
    [SyntaxKind.ParenthesizedExpression]: function forEachChildInParenthesizedExpression<T>(node: ParenthesizedExpression, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.expression);
    },
    [SyntaxKind.PrefixUnaryExpression]: function forEachChildInPrefixUnaryExpression<T>(node: PrefixUnaryExpression, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.operand);        
    },
    [SyntaxKind.ByRefElement]: function forEachChildInByRefElement<T>(node: ByRefElement, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.refToken) || 
            visitNode(cbNode, node.expression);
    },
    [SyntaxKind.BinaryExpression]: function forEachChildInBinaryExpression<T>(node: BinaryExpression, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.left) ||
            visitNode(cbNode, node.operatorToken) ||
            visitNode(cbNode, node.right);
    },
    [SyntaxKind.TemplateExpression]: function forEachChildInTemplateExpression<T>(node: TemplateExpression, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.head) ||
            visitNodes(cbNode, cbNodes, node.templateSpans);
    },
    [SyntaxKind.TemplateSpan]: function forEachChildInTemplateSpan<T>(node: TemplateSpan, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.expression) ||
            visitNode(cbNode, node.literal);
    },
    [SyntaxKind.CatchExpression]: function forEachChildInCatchExpression<T>(node: CatchExpression, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.expression) ||
            visitNodes(cbNode, cbNodes, node.catchModifiers) ||
            visitNode(cbNode, node.block);
    },
    [SyntaxKind.CatchModifier]: function forEachChildInCatchModifier<T>(node: CatchModifier, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.name) ||
            visitNode(cbNode, node.expression);
    },
    [SyntaxKind.PromiseType]: function forEachChildInPromiseTypeNode<T>(node: PromiseTypeNode, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.typeArgument);
    },
    [SyntaxKind.ACatchExpression]: function forEachChildInACatchExpression<T>(node: ACatchExpression, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.expression) ||
            visitNode(cbNode, node.block);
    },
    [SyntaxKind.AwaitExpression]: function forEachChildInAwaitExpression<T>(node: AwaitExpression, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.expression);
    },
    [SyntaxKind.CoroutineCallExpression]: function forEachChildInCoroutineCallExpression<T>(node: CoroutineCallExpression, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNodes(cbNode, cbNodes, node.arguments);
    },
    [SyntaxKind.LpcTypeLiteralExpression]: function forEachChildInLpcTypeLiteralExpression<T>(node: LpcTypeLiteralExpression, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.type);
    },
    [SyntaxKind.DecltypeExpression]: function forEachChildInDecltypeExpression<T>(node: DecltypeExpression, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.expression);
    },
    [SyntaxKind.TimeExpression]: function forEachChildInTimeExpression<T>(node: TimeExpression, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.expression) ||
            visitNode(cbNode, node.block);
    },
    [SyntaxKind.SpreadElement]: function forEachChildInSpreadElement<T>(node: SpreadElement, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.expression);
    },
    [SyntaxKind.ConditionalExpression]: function forEachChildInConditionalExpression<T>(node: ConditionalExpression, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.condition) ||
            visitNode(cbNode, node.questionToken) ||
            visitNode(cbNode, node.whenTrue) ||
            visitNode(cbNode, node.colonToken) ||
            visitNode(cbNode, node.whenFalse);
    },
    [SyntaxKind.Block]: forEachChildInBlock,
    [SyntaxKind.VariableStatement]: function forEachChildInVariableStatement<T>(node: VariableStatement, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNodes(cbNode, cbNodes, node.modifiers) ||
            visitNode(cbNode, node.type) ||
            visitNode(cbNode, node.declarationList);
    },
    [SyntaxKind.VariableDeclarationList]: function forEachChildInVariableDeclarationList<T>(node: VariableDeclarationList, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNodes(cbNode, cbNodes, node.declarations)
            
    },
    [SyntaxKind.VariableDeclaration]: function forEachChildInVariableDeclaration<T>(node: VariableDeclaration, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.type) ||
            visitNode(cbNode, node.refToken) ||
            visitNode(cbNode, node.name) ||                         
            visitNode(cbNode, node.initializer);
    },
    [SyntaxKind.ExpressionStatement]: function forEachChildInExpressionStatement<T>(node: ExpressionStatement, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.expression);
    },
    [SyntaxKind.IfStatement]: function forEachChildInIfStatement<T>(node: IfStatement, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.expression) ||
            visitNode(cbNode, node.thenStatement) ||
            visitNode(cbNode, node.elseStatement);
    },
    [SyntaxKind.DoWhileStatement]: function forEachChildInDoStatement<T>(node: DoWhileStatement, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.statement) ||
            visitNode(cbNode, node.expression);
    },
    [SyntaxKind.WhileStatement]: function forEachChildInWhileStatement<T>(node: WhileStatement, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.expression) ||
            visitNode(cbNode, node.statement);
    },
    [SyntaxKind.ForStatement]: function forEachChildInForStatement<T>(node: ForStatement, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.initializer) ||
            visitNode(cbNode, node.condition) ||
            visitNode(cbNode, node.incrementor) ||
            visitNode(cbNode, node.statement);
    },
    [SyntaxKind.ForEachStatement]: function forEachChildInForInStatement<T>(node: ForEachStatement, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.initializer) ||
            visitNode(cbNode, node.expression) ||
            visitNode(cbNode, node.statement);
    },    
    [SyntaxKind.ContinueStatement]: forEachChildInContinueOrBreakStatement,
    [SyntaxKind.BreakStatement]: forEachChildInContinueOrBreakStatement,
    [SyntaxKind.ReturnStatement]: function forEachChildInReturnStatement<T>(node: ReturnStatement, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.expression);
    },    
    [SyntaxKind.SwitchStatement]: function forEachChildInSwitchStatement<T>(node: SwitchStatement, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.expression) ||
            visitNodes(cbNode, cbNodes, node.preBlock) ||
            visitNode(cbNode, node.caseBlock);
    },
    [SyntaxKind.CaseBlock]: function forEachChildInCaseBlock<T>(node: CaseBlock, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNodes(cbNode, cbNodes, node.clauses);
    },
    [SyntaxKind.CaseClause]: function forEachChildInCaseClause<T>(node: CaseClause, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.expression) ||
            visitNodes(cbNode, cbNodes, node.statements);
    },
    [SyntaxKind.DefaultClause]: function forEachChildInDefaultClause<T>(node: DefaultClause, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNodes(cbNode, cbNodes, node.statements);
    },
    [SyntaxKind.CastExpression]: function forEachChildInCastExpression<T>(node: CastExpression, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.type) ||
            visitNode(cbNode, node.expression);
    },
    [SyntaxKind.ArrayLiteralExpression]: function forEachChildInArrayLiteralExpression<T>(node: ArrayLiteralExpression, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNodes(cbNode, cbNodes, node.elements);
    },
    [SyntaxKind.LambdaIdentifierExpression]: function forEachChildInLambdaIdentifierExpression<T>(node: LambdaIdentifierExpression, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.name);
    },
    [SyntaxKind.LambdaOperatorExpression]: function forEachChildInLambdaOperatorExpression<T>(node: LambdaOperatorExpression, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.operator);
    },
    [SyntaxKind.QuotedArrayExpression]: function forEachChildInQuotedArrayExpression<T>(node: QuotedArrayExpression, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.expression);
    },
    [SyntaxKind.ArrayType]: function forEachChildInArrayType<T>(node: ArrayTypeNode, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.elementType);
    },
    [SyntaxKind.MappingType]: function forEachChildInMappingType<T>(node: MappingTypeNode, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNodes(cbNode, cbNodes, node.entries);
    },
    [SyntaxKind.MappingTypeEntry]: function forEachChildInMappingTypeEntry<T>(node: MappingTypeEntryNode, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.keyType) || visitNodes(cbNode, cbNodes, node.elements);
    },
    [SyntaxKind.ParenthesizedType]: function forEachChildInParenthesizedType<T>(node: ParenthesizedTypeNode, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.type);
    },
    [SyntaxKind.NamedObjectType]: function forEachChildInNamedObjectType<T>(node: NamedObjectTypeNode, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.objectKeyword) ||
            visitNode(cbNode, node.name);
    },
    [SyntaxKind.MappingLiteralExpression]: function forEachChildInMappingLiteralExpression<T>(node: MappingLiteralExpression, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.initializer) ||
            visitNodes(cbNode, cbNodes, node.elements);
    },
    [SyntaxKind.MappingEntryExpression]: function forEachChildInMappingEntryExpression<T>(node: MappingEntryExpression, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.name) ||
            visitNodes(cbNode, cbNodes, node.elements);
    },
    [SyntaxKind.JSDocTypeExpression]: forEachChildInOptionalRestOrJSDocParameterModifier,
    [SyntaxKind.JSDoc]: function forEachChildInJSDoc<T>(node: JSDoc, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return (typeof node.comment === "string" ? undefined : visitNodes(cbNode, cbNodes, node.comment))
            || visitNodes(cbNode, cbNodes, node.tags);
    },
    [SyntaxKind.JSDocSeeTag]: function forEachChildInJSDocSeeTag<T>(node: JSDocSeeTag, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.tagName) ||
            visitNode(cbNode, node.name) ||
            (typeof node.comment === "string" ? undefined : visitNodes(cbNode, cbNodes, node.comment));
    },
    [SyntaxKind.JSDocNameReference]: function forEachChildInJSDocNameReference<T>(node: JSDocNameReference, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.name);
    },
    [SyntaxKind.JSDocMemberName]: function forEachChildInJSDocMemberName<T>(node: JSDocMemberName, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.left) ||
            visitNode(cbNode, node.right);
    },
    [SyntaxKind.JSDocParameterTag]: forEachChildInJSDocParameterOrPropertyTag,
    [SyntaxKind.JSDocVariableTag]: forEachChildInJSDocParameterOrPropertyTag,
    [SyntaxKind.JSDocPropertyTag]: forEachChildInJSDocParameterOrPropertyTag,
    [SyntaxKind.JSDocAuthorTag]: function forEachChildInJSDocAuthorTag<T>(node: JSDocAuthorTag, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.tagName) ||
            (typeof node.comment === "string" ? undefined : visitNodes(cbNode, cbNodes, node.comment));
    },
    [SyntaxKind.JSDocImplementsTag]: function forEachChildInJSDocImplementsTag<T>(node: JSDocImplementsTag, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.tagName) ||
            visitNode(cbNode, node.class) ||
            (typeof node.comment === "string" ? undefined : visitNodes(cbNode, cbNodes, node.comment));
    },
    [SyntaxKind.JSDocAugmentsTag]: function forEachChildInJSDocAugmentsTag<T>(node: JSDocAugmentsTag, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.tagName) ||
            visitNode(cbNode, node.class) ||
            (typeof node.comment === "string" ? undefined : visitNodes(cbNode, cbNodes, node.comment));
    },
    [SyntaxKind.JSDocTemplateTag]: function forEachChildInJSDocTemplateTag<T>(node: JSDocTemplateTag, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.tagName) ||
            visitNode(cbNode, node.constraint) ||
            visitNodes(cbNode, cbNodes, node.typeParameters) ||
            (typeof node.comment === "string" ? undefined : visitNodes(cbNode, cbNodes, node.comment));
    },
    [SyntaxKind.JSDocTypedefTag]: function forEachChildInJSDocTypedefTag<T>(node: JSDocTypedefTag, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.tagName) ||
            (node.typeExpression &&
                    node.typeExpression.kind === SyntaxKind.JSDocTypeExpression
                ? visitNode(cbNode, node.typeExpression) ||
                    visitNode(cbNode, node.fullName) ||
                    (typeof node.comment === "string" ? undefined : visitNodes(cbNode, cbNodes, node.comment))
                : visitNode(cbNode, node.fullName) ||
                    visitNode(cbNode, node.typeExpression) ||
                    (typeof node.comment === "string" ? undefined : visitNodes(cbNode, cbNodes, node.comment)));
    },
    [SyntaxKind.JSDocCallbackTag]: function forEachChildInJSDocCallbackTag<T>(node: JSDocCallbackTag, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return visitNode(cbNode, node.tagName) ||
            visitNode(cbNode, node.fullName) ||
            visitNode(cbNode, node.typeExpression) ||
            (typeof node.comment === "string" ? undefined : visitNodes(cbNode, cbNodes, node.comment));
    },
    [SyntaxKind.JSDocReturnTag]: forEachChildInJSDocTypeLikeTag,
    [SyntaxKind.JSDocTypeTag]: forEachChildInJSDocTypeLikeTag,
    [SyntaxKind.JSDocThisTag]: forEachChildInJSDocTypeLikeTag,    
    [SyntaxKind.JSDocSatisfiesTag]: forEachChildInJSDocTypeLikeTag,
    [SyntaxKind.JSDocThrowsTag]: forEachChildInJSDocTypeLikeTag,
    [SyntaxKind.JSDocOverloadTag]: forEachChildInJSDocTypeLikeTag,
    [SyntaxKind.JSDocVariadicType]: forEachChildInOptionalRestOrJSDocParameterModifier,
    [SyntaxKind.JSDocSignature]: function forEachChildInJSDocSignature<T>(node: JSDocSignature, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        // return forEach(node.typeParameters, cbNode) ||
        return forEach(node.parameters, cbNode) ||
            visitNode(cbNode, node.type);
    },
    [SyntaxKind.JSDocLink]: forEachChildInJSDocLinkCodeOrPlain,
    [SyntaxKind.JSDocLinkCode]: forEachChildInJSDocLinkCodeOrPlain,
    [SyntaxKind.JSDocLinkPlain]: forEachChildInJSDocLinkCodeOrPlain,
    [SyntaxKind.JSDocTypeLiteral]: function forEachChildInJSDocTypeLiteral<T>(node: JSDocTypeLiteral, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
        return forEach(node.jsDocPropertyTags, cbNode);
    },
    [SyntaxKind.JSDocTag]: forEachChildInJSDocTag,
    [SyntaxKind.JSDocClassTag]: forEachChildInJSDocTag,
    [SyntaxKind.JSDocPublicTag]: forEachChildInJSDocTag,
    [SyntaxKind.JSDocPrivateTag]: forEachChildInJSDocTag,
    [SyntaxKind.JSDocProtectedTag]: forEachChildInJSDocTag,    
    [SyntaxKind.JSDocDeprecatedTag]: forEachChildInJSDocTag,
    [SyntaxKind.JSDocOverrideTag]: forEachChildInJSDocTag,    
};

function forEachChildInContinueOrBreakStatement<T>(node: ContinueStatement | BreakStatement, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
    return visitNode(cbNode, node.label);
}

function forEachChildInBlock<T>(node: Block, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
    return visitNodes(cbNode, cbNodes, node.statements);
}

function forEachChildInCallOrNewExpression<T>(node: CallExpression | NewExpression | CloneObjectExpression, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {    
    return visitNode(cbNode, node.expression) ||        
        visitNodes(cbNode, cbNodes, node.arguments);
}


/**
 * Invokes a callback for each child of the given node. The 'cbNode' callback is invoked for all child nodes
 * stored in properties. If a 'cbNodes' callback is specified, it is invoked for embedded arrays; otherwise,
 * embedded arrays are flattened and the 'cbNode' callback is invoked for each element. If a callback returns
 * a truthy value, iteration stops and that value is returned. Otherwise, undefined is returned.
 *
 * @param node a given node to visit its children
 * @param cbNode a callback to be invoked for all child nodes
 * @param cbNodes a callback to be invoked for embedded array
 *
 * @remarks `forEachChild` must visit the children of a node in the order
 * that they appear in the source code. The language service depends on this property to locate nodes by position.
 */
export function forEachChild<T>(node: Node, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
    if (node === undefined || node.kind <= SyntaxKind.LastToken) {
        return;
    }   
    const fn = (forEachChildTable as Record<SyntaxKind, ForEachChildFunction<any>>)[node.kind];
    return fn === undefined ? undefined : fn(node, cbNode, cbNodes);
}


/**
 * Invokes a callback for each child of the given node. The 'cbNode' callback is invoked for all child nodes
 * stored in properties. If a 'cbNodes' callback is specified, it is invoked for embedded arrays; additionally,
 * unlike `forEachChild`, embedded arrays are flattened and the 'cbNode' callback is invoked for each element.
 *  If a callback returns a truthy value, iteration stops and that value is returned. Otherwise, undefined is returned.
 *
 * @param node a given node to visit its children
 * @param cbNode a callback to be invoked for all child nodes
 * @param cbNodes a callback to be invoked for embedded array
 *
 * @remarks Unlike `forEachChild`, `forEachChildRecursively` handles recursively invoking the traversal on each child node found,
 * and while doing so, handles traversing the structure without relying on the callstack to encode the tree structure.
 *
 * @internal
 */
export function forEachChildRecursively<T>(rootNode: Node, cbNode: (node: Node, parent: Node) => T | "skip" | undefined, cbNodes?: (nodes: NodeArray<Node>, parent: Node) => T | "skip" | undefined): T | undefined {
    const queue: (Node | NodeArray<Node>)[] = gatherPossibleChildren(rootNode);
    const parents: Node[] = []; // tracks parent references for elements in queue
    while (parents.length < queue.length) {
        parents.push(rootNode);
    }
    while (queue.length !== 0) {
        const current = queue.pop()!;
        const parent = parents.pop()!;
        if (isArray(current)) {
            if (cbNodes) {
                const res = cbNodes(current, parent);
                if (res) {
                    if (res === "skip") continue;
                    return res;
                }
            }
            for (let i = current.length - 1; i >= 0; --i) {
                queue.push(current[i]);
                parents.push(parent);
            }
        }
        else {
            const res = cbNode(current, parent);
            if (res) {
                if (res === "skip") continue;
                return res;
            }
            if (current && current.kind >= SyntaxKind.FirstNode) {
                // add children in reverse order to the queue, so popping gives the first child
                for (const child of gatherPossibleChildren(current)) {
                    queue.push(child);
                    parents.push(current);
                }
            }
        }
    }
}

function gatherPossibleChildren(node: Node) {
    const children: (Node | NodeArray<Node>)[] = [];
    forEachChild(node, addWorkItem, addWorkItem); // By using a stack above and `unshift` here, we emulate a depth-first preorder traversal
    return children;

    function addWorkItem(n: Node | NodeArray<Node>) {
        children.unshift(n);
    }
}


function setExternalModuleIndicator(sourceFile: SourceFile) {
    sourceFile.externalModuleIndicator = true;
}

export function createSourceFile(fileName: string, sourceText: string, languageVersionOrOptions: ScriptTarget | CreateSourceFileOptions, setParentNodes = false, scriptKind?: ScriptKind, languageVariant?: LanguageVariant): SourceFile {
    tracing?.push(tracing.Phase.Parse, "createSourceFile", { path: fileName }, /*separateBeginAndEnd*/ true);
    performance.mark("beforeParse");
    let result: SourceFile;
    
    const {
        languageVersion,
        setExternalModuleIndicator: overrideSetExternalModuleIndicator,
        impliedNodeFormat: format,
        jsDocParsingMode,
        globalIncludes,
        configDefines,
        fileHandler,
        reportParsedDefines: reportParsedDefineds,
        preserveDirectives
    } = typeof languageVersionOrOptions === "object" ? languageVersionOrOptions : ({ languageVersion: languageVersionOrOptions } as CreateSourceFileOptions);

    const setIndicator = (file: SourceFile) => {
        setExternalModuleIndicator(file);
    };
    
    result = LpcParser.parseSourceFile(fileName, sourceText, globalIncludes, configDefines, fileHandler, ScriptTarget.LPC, undefined, setParentNodes, undefined, setIndicator, jsDocParsingMode, languageVariant, reportParsedDefineds, preserveDirectives);

    performance.mark("afterParse");
    performance.measure("Parse", "beforeParse", "afterParse");
    tracing?.pop();
    return result;
}

export interface CreateSourceFileOptions {
    languageVersion: ScriptTarget;
    /**
     * Controls the format the file is detected as - this can be derived from only the path
     * and files on disk, but needs to be done with a module resolution cache in scope to be performant.
     * This is usually `undefined` for compilations that do not have `moduleResolution` values of `node16` or `nodenext`.
     */
    impliedNodeFormat?: ResolutionMode;
    /**
     * Controls how module-y-ness is set for the given file. Usually the result of calling
     * `getSetExternalModuleIndicator` on a valid `CompilerOptions` object. If not present, the default
     * check specified by `isFileProbablyExternalModule` will be used to set the field.
     */
    setExternalModuleIndicator?: (file: SourceFile) => void;
    /** @internal */ packageJsonLocations?: readonly string[];
    ///** @internal */ packageJsonScope?: PackageJsonInfo;
    jsDocParsingMode?: JSDocParsingMode;    
    reportParsedDefines?: boolean;
    globalIncludes?: string[];
    /** set of defines provided from lpc-config */
    configDefines?: ReadonlyMap<string, string>;
    /** Resolves and reads included files. Not used, and may be left out, when directives are preserved. */
    fileHandler?: LpcFileHandler;
    /**
     * Keeps the directives of the file instead of acting on them: see {@link PreserveDirectivesOptions}.
     * The directives are in `SourceFile.preservedDirectives` and the tokens in `SourceFile.preservedTokens`.
     */
    preserveDirectives?: PreserveDirectivesOptions;
}

/** @internal */
export function isDeclarationFileName(fileName: string): boolean {
    return getDeclarationFileExtension(fileName) !== undefined;
}


/** @internal */
export function getDeclarationFileExtension(fileName: string): string | undefined {
    const standardExtension = getAnyExtensionFromPath(fileName, supportedDeclarationExtensions, /*ignoreCase*/ false);
    if (standardExtension) {
        return standardExtension;
    }
    if (fileExtensionIs(fileName, Extension.C)) {
        const index = getBaseFileName(fileName).lastIndexOf(".d.");
        if (index >= 0) {
            return fileName.substring(index);
        }
    }
    return undefined;
}


// Produces a new SourceFile for the 'newText' provided. The 'textChangeRange' parameter
// indicates what changed between the 'text' that this SourceFile has and the 'newText'.
// The SourceFile will be created with the compiler attempting to reuse as many nodes from
// this file as possible.
//
// Note: this function mutates nodes from this SourceFile. That means any existing nodes
// from this SourceFile that are being held onto may change as a result (including
// becoming detached from any SourceFile).  It is recommended that this SourceFile not
// be used once 'update' is called on it.
export function updateSourceFile(sourceFile: SourceFile, newText: string, globalIncludes: string[], configDefines: ReadonlyMap<string,string>, fileHandler: LpcFileHandler, textChangeRange: TextChangeRange, aggressiveChecks = false, languageVariant: LanguageVariant): SourceFile {    
    // console.warn("implement me- updateSourceFile");
    return LpcParser.parseSourceFile(sourceFile.fileName, newText, globalIncludes, configDefines, fileHandler, ScriptTarget.LPC, undefined, true, undefined, undefined, undefined, languageVariant);
    // const newSourceFile = IncrementalParser.updateSourceFile(sourceFile, newText, textChangeRange, aggressiveChecks);
    // // Because new source file node is created, it may not have the flag PossiblyContainDynamicImport. This is the case if there is no new edit to add dynamic import.
    // // We will manually port the flag to the new source file.
    // (newSourceFile as Mutable<SourceFile>).flags |= sourceFile.flags & NodeFlags.PermanentlySetIncrementalFlags;
    // return newSourceFile;    
}

// See also `isExternalOrCommonJsModule` in utilities.ts
export function isExternalModule(file: SourceFile): boolean {
    return file.externalModuleIndicator !== undefined;
}

namespace IncrementalParser {
    // Allows finding nodes in the source file at a certain position in an efficient manner.
    // The implementation takes advantage of the calling pattern it knows the parser will
    // make in order to optimize finding nodes as quickly as possible.
    export interface SyntaxCursor {
        currentNode(position: number): Node;
    }
}

/** @internal */
export function isJSDocLikeText(text: string, start: number) {
    return text.charCodeAt(start + 1) === CharacterCodes.asterisk &&
        text.charCodeAt(start + 2) === CharacterCodes.asterisk &&
        text.charCodeAt(start + 3) !== CharacterCodes.slash;
}

const intersectingChangeSet = new WeakSet<Node | NodeArray<Node>>();

function intersectsIncrementalChange(node: Node | NodeArray<Node>): boolean {
    return intersectingChangeSet.has(node);
}


function forEachChildInOptionalRestOrJSDocParameterModifier<T>(node: JSDocTypeExpression | JSDocVariadicType, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
    return visitNode(cbNode, node.type);
}

function forEachChildInJSDocParameterOrPropertyTag<T>(node: JSDocParameterTag | JSDocPropertyTag | JSDocVariableTag, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
    return visitNode(cbNode, node.tagName) ||
        (node.isNameFirst
            ? visitNode(cbNode, node.name) || visitNode(cbNode, node.defaultExpression) || visitNode(cbNode, node.typeExpression)
            : visitNode(cbNode, node.typeExpression) || visitNode(cbNode, node.name) || visitNode(cbNode, node.defaultExpression)) || 
        (typeof node.comment === "string" ? undefined : visitNodes(cbNode, cbNodes, node.comment));
}

function forEachChildInJSDocTypeLikeTag<T>(node: JSDocReturnTag | JSDocTypeTag | JSDocThisTag |  JSDocThrowsTag | JSDocOverloadTag | JSDocSatisfiesTag, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
    return visitNode(cbNode, node.tagName) ||
        visitNode(cbNode, node.typeExpression) ||
        (typeof node.comment === "string" ? undefined : visitNodes(cbNode, cbNodes, node.comment));
}

function forEachChildInJSDocLinkCodeOrPlain<T>(node: JSDocLink | JSDocLinkCode | JSDocLinkPlain, cbNode: (node: Node) => T | undefined, _cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
    return visitNode(cbNode, node.name);
}

function forEachChildInJSDocTag<T>(node: JSDocUnknownTag | JSDocClassTag | JSDocPublicTag | JSDocPrivateTag | JSDocProtectedTag |  JSDocDeprecatedTag | JSDocOverrideTag, cbNode: (node: Node) => T | undefined, cbNodes?: (nodes: NodeArray<Node>) => T | undefined): T | undefined {
    return visitNode(cbNode, node.tagName)
        || (typeof node.comment === "string" ? undefined : visitNodes(cbNode, cbNodes, node.comment));
}

/**
 * Parse json text into SyntaxTree and return node and parse errors if any
 * @param fileName
 * @param sourceText
 */
export function parseJsonText(fileName: string, sourceText: string): JsonSourceFile {
    return LpcParser.parseJsonText(fileName, sourceText);
}


const namedArgRegExCache = new Map<string, RegExp>();
function getNamedArgRegEx(name: string): RegExp {
    if (namedArgRegExCache.has(name)) {
        return namedArgRegExCache.get(name)!;
    }
    const result = new RegExp(`(\\s${name}\\s*=\\s*)(?:(?:'([^']*)')|(?:"([^"]*)"))`, "im");
    namedArgRegExCache.set(name, result);
    return result;
}

const tripleSlashXMLCommentStartRegEx = /^\/\/\/\s*<(\S+)\s.*?\/>/im;
const singleLinePragmaRegEx = /^\/\/\/?\s*@([^\s:]+)(.*)\s*$/im;
function extractPragmas(pragmas: PragmaPseudoMapEntry[], range: CommentRange, text: string) {
    const tripleSlash = range.kind === SyntaxKind.SingleLineCommentTrivia && tripleSlashXMLCommentStartRegEx.exec(text);
    if (tripleSlash) {
        const name = tripleSlash[1].toLowerCase() as keyof PragmaPseudoMap; // Technically unsafe cast, but we do it so the below check to make it safe typechecks
        const pragma = commentPragmas[name] as PragmaDefinition;
        if (!pragma || !(pragma.kind! & PragmaKindFlags.TripleSlashXML)) {
            return;
        }
        if (pragma.args) {
            const argument: { [index: string]: string | { value: string; pos: number; end: number; }; } = {};
            for (const arg of pragma.args) {
                const matcher = getNamedArgRegEx(arg.name);
                const matchResult = matcher.exec(text);
                if (!matchResult && !arg.optional) {
                    return; // Missing required argument, don't parse
                }
                else if (matchResult) {
                    const value = matchResult[2] || matchResult[3];
                    if (arg.captureSpan) {
                        const startPos = range.pos + matchResult.index + matchResult[1].length + 1;
                        argument[arg.name] = {
                            value,
                            pos: startPos,
                            end: startPos + value.length,
                        };
                    }
                    else {
                        argument[arg.name] = value;
                    }
                }
            }
            pragmas.push({ name, args: { arguments: argument, range } } as PragmaPseudoMapEntry);
        }
        else {
            pragmas.push({ name, args: { arguments: {}, range } } as PragmaPseudoMapEntry);
        }
        return;
    }

    const singleLine = range.kind === SyntaxKind.SingleLineCommentTrivia && singleLinePragmaRegEx.exec(text);
    if (singleLine) {
        return addPragmaForMatch(pragmas, range, PragmaKindFlags.SingleLine, singleLine);
    }

    if (range.kind === SyntaxKind.MultiLineCommentTrivia) {
        const multiLinePragmaRegEx = /@(\S+)(\s+.*)?$/gim; // Defined inline since it uses the "g" flag, which keeps a persistent index (for iterating)
        let multiLineMatch: RegExpExecArray | null; // eslint-disable-line no-restricted-syntax
        while (multiLineMatch = multiLinePragmaRegEx.exec(text)) {
            addPragmaForMatch(pragmas, range, PragmaKindFlags.MultiLine, multiLineMatch);
        }
    }
}

function addPragmaForMatch(pragmas: PragmaPseudoMapEntry[], range: CommentRange, kind: PragmaKindFlags, match: RegExpExecArray) {
    if (!match) return;
    const name = match[1].toLowerCase() as keyof PragmaPseudoMap; // Technically unsafe cast, but we do it so they below check to make it safe typechecks
    const pragma = commentPragmas[name] as PragmaDefinition;
    if (!pragma || !(pragma.kind! & kind)) {
        return;
    }
    const args = match[2]; // Split on spaces and match up positionally with definition
    const argument = getNamedPragmaArguments(pragma, args);
    if (argument === "fail") return; // Missing required argument, fail to parse it
    pragmas.push({ name, args: { arguments: argument, range } } as PragmaPseudoMapEntry);
    return;
}

function getNamedPragmaArguments(pragma: PragmaDefinition, text: string | undefined): { [index: string]: string; } | "fail" {
    if (!text) return {};
    if (!pragma.args) return {};
    const args = text.trim().split(/\s+/);
    const argMap: { [index: string]: string; } = {};
    for (let i = 0; i < pragma.args.length; i++) {
        const argument = pragma.args[i];
        if (!args[i] && !argument.optional) {
            return "fail";
        }
        if (argument.captureSpan) {
            return Debug.fail("Capture spans not yet implemented for non-xml pragmas");
        }
        argMap[argument.name] = args[i];
    }
    return argMap;
}

/** @internal */
export function processCommentPragmas(context: PragmaContext, sourceText: string): void {
    const pragmas: PragmaPseudoMapEntry[] = [];

    for (const range of getLeadingCommentRanges(sourceText, 0) || emptyArray) {
        const comment = sourceText.substring(range.pos, range.end);
        extractPragmas(pragmas, range, comment);
    }

    context.pragmas = new Map() as PragmaMap;
    for (const pragma of pragmas) {
        if (context.pragmas.has(pragma.name)) {
            const currentValue = context.pragmas.get(pragma.name);
            if (currentValue instanceof Array) {
                currentValue.push(pragma.args);
            }
            else {
                context.pragmas.set(pragma.name, [currentValue, pragma.args]);
            }
            continue;
        }
        context.pragmas.set(pragma.name, pragma.args);
    }
}

/** @internal */
export type PragmaDiagnosticReporter = (pos: number, length: number, message: DiagnosticMessage) => void;

/** @internal */
export function processPragmasIntoFields(context: PragmaContext, reportDiagnostic: PragmaDiagnosticReporter): void {
    context.checkLpcDirective = undefined;
    context.referencedFiles = [];
    context.typeReferenceDirectives = [];
    context.libReferenceDirectives = [];    
    context.hasNoDefaultLib = false;
    context.pragmas!.forEach((entryOrList, key) => { // TODO: GH#18217
        // TODO: The below should be strongly type-guarded and not need casts/explicit annotations, since entryOrList is related to
        // key and key is constrained to a union; but it's not (see GH#21483 for at least partial fix) :(
        switch (key) {
            case "reference": {
                const referencedFiles = context.referencedFiles;
                const typeReferenceDirectives = context.typeReferenceDirectives;
                const libReferenceDirectives = context.libReferenceDirectives;
                forEach(toArray(entryOrList) as PragmaPseudoMap["reference"][], arg => {
                    const { types, lib, path, ["resolution-mode"]: res, preserve: _preserve } = arg.arguments;
                    const preserve = _preserve === "true" ? true : undefined;
                    if (arg.arguments["no-default-lib"] === "true") {
                        context.hasNoDefaultLib = true;
                    }
                    else if (types) {
                        // const parsed = parseResolutionMode(res, types.pos, types.end, reportDiagnostic);
                        // typeReferenceDirectives.push({ pos: types.pos, end: types.end, fileName: types.value, ...(parsed ? { resolutionMode: parsed } : {}), ...(preserve ? { preserve } : {}) });
                    }
                    else if (lib) {
                        libReferenceDirectives.push({ pos: lib.pos, end: lib.end, fileName: lib.value, ...(preserve ? { preserve } : {}) });
                    }
                    else if (path) {
                        referencedFiles.push({ pos: path.pos, end: path.end, fileName: path.value, ...(preserve ? { preserve } : {}) });
                    }
                    else {
                        // reportDiagnostic(arg.range.pos, arg.range.end - arg.range.pos, Diagnostics.Invalid_reference_directive_syntax);
                    }
                });
                break;
            }
            // case "amd-dependency": {
            //     context.amdDependencies = map(
            //         toArray(entryOrList) as PragmaPseudoMap["amd-dependency"][],
            //         x => ({ name: x.arguments.name, path: x.arguments.path }),
            //     );
            //     break;
            // }
            // case "amd-module": {
            //     if (entryOrList instanceof Array) {
            //         for (const entry of entryOrList) {
            //             if (context.moduleName) {
            //                 // TODO: It's probably fine to issue this diagnostic on all instances of the pragma
            //                 reportDiagnostic(entry.range.pos, entry.range.end - entry.range.pos, Diagnostics.An_AMD_module_cannot_have_multiple_name_assignments);
            //             }
            //             context.moduleName = (entry as PragmaPseudoMap["amd-module"]).arguments.name;
            //         }
            //     }
            //     else {
            //         context.moduleName = (entryOrList as PragmaPseudoMap["amd-module"]).arguments.name;
            //     }
            //     break;
            // }
            case "lpc-nocheck":
            case "lpc-check": {
                // _last_ of either nocheck or check in a file is the "winner"
                forEach(toArray(entryOrList), entry => {
                    if (!context.checkLpcDirective || entry.range.pos > context.checkLpcDirective.pos) {
                        context.checkLpcDirective = {
                            enabled: key === "lpc-check",
                            end: entry.range.end,
                            pos: entry.range.pos,
                        };
                    }
                });
                break;
            }
            case "this-object":
            case "this_object":
                return; // Accessed directly            
            // case "jsx":
            // case "jsxfrag":
            // case "jsximportsource":
            // case "jsxruntime":
            //     return; // Accessed directly
            default:
                Debug.fail("Unhandled pragma kind"); // Can this be made into an assertNever in the future?
        }
    });
}
