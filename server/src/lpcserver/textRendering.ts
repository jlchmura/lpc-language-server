import { URI } from "vscode-uri";
import { JSDocLinkDisplayPart, SymbolDisplayPart } from "../server/_namespaces/lpc.js";
import { protocol } from "../server/_namespaces/lpc.server.js";
import * as Proto from "../server/_namespaces/lpc.server.protocol.js";
import { MarkdownString } from "./MarkdownString.js";

export interface IFilePathToResourceConverter {
    /**
     * Convert a typescript filepath to a VS Code resource.
     */
    toResource(filepath: string): URI;
}

function getTagDocumentation(
    tag: Proto.JSDocTagInfo,
    filePathConverter: IFilePathToResourceConverter	
): string | undefined {
    switch (tag.name) {
        case 'augments':
        case 'extends':
        case 'param':
        case 'template': {
            const body = getTagBody(tag, filePathConverter);
            if (body?.length === 4) {
                const type = body[1];
                const param = body[2];
                const doc = body[3];
                const label = `*@${tag.name}* ${type ? `${codeSpan(type)} ` : ''}${codeSpan(param)}`;
                if (!doc) {
                    return label;
                }
                // return label + (doc.match(/\r\n|\n/g) ? '  \n' + processInlineTags(doc) : ` \u2014 ${processInlineTags(doc)}`);
				return `${label} \u2014 ${processInlineTags(doc)}`;
            }
            break;
        }

        case 'return':
        case 'returns':
        case 'throws': {
            // For return(s), we require a non-empty body
            if (!tag.text?.length) {
                return undefined;
            }

            // Render a leading LPCDoc type (`{mixed|undefined} comment`) as a code
            // span so the authored type is surfaced: `*@returns* `{...}` \u2014 comment`.
            const text = getTagBodyText(tag, filePathConverter);
            const typed = text?.match(/^(\{[^{}]*\})[ \t]*/);
            if (text && typed) {
                const rest = text.slice(typed[0].length).replace(separatorPattern, '');
                const label = `*@${tag.name}* \`${typed[1]}\``;
                if (!rest) {
                    return label;
                }
                return label + (rest.match(/\r\n|\n/g) ? '  \n' + rest : ` \u2014 ${rest}`);
            }

            break;
        }
    }


    // Generic tag
    const label = `*@${tag.name}*`;
    const text = getTagBodyText(tag, filePathConverter);
    if (!text) {
        return label;
    }
    return label + (text.match(/\r\n|\n/g) ? '  \n' + text : ` \u2014 ${text}`);
}


/**
 * Text as a markdown code span. Text holding a backtick of its own, such as a default of
 * "`x`", needs a longer fence than the runs inside it.
 */
function codeSpan(text: string): string {
    const longestRun = Math.max(0, ...(text.match(/`+/g) ?? []).map(run => run.length));
    if (!longestRun) {
        return `\`${text}\``;
    }
    const fence = "`".repeat(longestRun + 1);
    return `${fence} ${text} ${fence}`;
}

function getTagBody(tag: Proto.JSDocTagInfo, filePathConverter: IFilePathToResourceConverter): Array<string> | undefined {
    if (tag.name === 'template') {
        const parts = tag.text;
        if (parts && typeof (parts) !== 'string') {
            const params = parts.filter(p => p.kind === 'typeParameterName').map(p => p.text).join(', ');
            const docs = parts.filter(p => p.kind === 'text').map(p => convertLinkTags(p.text.replace(/^\s*/, '').replace(separatorPattern, ''), filePathConverter)).join(' ');
            return params ? ['', undefined!, params, docs] : undefined;
        }
    }
    // Optional leading `{type}` (as emitted for property-like tags), then the name.
    const text = convertLinkTags(tag.text, filePathConverter);
    const typed = text.match(/^(\{[^{}]*\})[ \t]+/);
    const afterType = typed ? text.slice(typed[0].length) : text;
    const name = bracketedNameLength(afterType) || afterType.match(/^\S+/)?.[0].length;
    if (!name) {
        return undefined;
    }
    return ['', typed?.[1]!, afterType.slice(0, name), afterType.slice(name).replace(/^\s*(?:-(?:\s+|$))?/, '')];
}

/**
 * The length of the character literal at `start`, `']'` or `'\\n'`, or 0 when there is none.
 * A lone quote is not one: LDMud writes a symbol as `'name` and a closure as `#'name`.
 */
function characterLiteralLength(text: string, start: number): number {
    return text[start] === "'" ? /^'(?:\\.[0-9a-fA-F]*|[^'\\\r\n])'/.exec(text.slice(start, start + 12))?.[0].length ?? 0 : 0;
}

/**
 * The index just past the string, or FluffOS template string, that opens at `start`. A
 * template's `${...}` holds code, which may hold literals and braces of its own.
 */
function endOfQuoted(text: string, start: number): number {
    const quote = text[start];
    let i = start + 1;
    while (i < text.length) {
        const ch = text[i];
        if (ch === '\\') {
            i += 2;
        }
        else if (ch === quote) {
            return i + 1;
        }
        else if (quote === '`' && ch === '$' && text[i + 1] === '{') {
            let braces = 0;
            for (i += 2; i < text.length;) {
                const inner = text[i];
                if (inner === '"' || inner === '`') {
                    i = endOfQuoted(text, i);
                    continue;
                }
                const character = characterLiteralLength(text, i);
                if (character) {
                    i += character;
                    continue;
                }
                i++;
                if (inner === '}' && braces-- === 0) break;
                if (inner === '{') braces++;
            }
        }
        else {
            i++;
        }
    }
    return text.length;
}

/**
 * The length of a leading `[name]` or `[name=default]`, or 0 when the text does not start
 * with one. The default is an expression, so it may hold spaces and brackets of its own:
 * `[opts=([ "depth": 1 ])]`.
 */
function bracketedNameLength(text: string): number {
    if (text[0] !== '[') {
        return 0;
    }
    let depth = 0;
    for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (ch === '"' || ch === '`') {
            i = endOfQuoted(text, i) - 1;
        }
        else if (characterLiteralLength(text, i)) {
            i += characterLiteralLength(text, i) - 1;
        }
        else if (ch === '[') {
            depth++;
        }
        else if (ch === ']' && --depth === 0) {
            return i + 1;
        }
        else if (ch === '\n') {
            break;
        }
    }
    return 0;
}

/**
 * The `-` an author puts between a tag's name (or type) and its text. Only a hyphen
 * followed by whitespace (or nothing) is a separator, so text that starts with a
 * negative number such as `-1` keeps its sign.
 */
const separatorPattern = /^-(?:\s+|$)/;

/**
 * Convert `@link` inline tags to markdown links
 */
function convertLinkTags(
	parts: readonly SymbolDisplayPart[] | string | undefined,
	filePathConverter: IFilePathToResourceConverter,
): string {
	if (!parts) {
		return '';
	}

	if (typeof parts === 'string') {
		return parts;
	}

	const out: string[] = [];

	let currentLink: { name?: string; target?: Proto.FileSpan; text?: string; readonly linkcode: boolean } | undefined;
	for (const part of parts) {
		switch (part.kind) {
			case 'link':
				if (currentLink) {
					if (currentLink.target) {                        
						const link = filePathConverter.toResource(currentLink.target.file)
                            .with({
                                fragment: `L${currentLink.target.start.line},${currentLink.target.start.offset}`,
                            });

                        const linkText = currentLink.text ? currentLink.text : escapeMarkdownSyntaxTokensForCode(currentLink.name ?? '');
                        out.push(`[${currentLink.linkcode ? '`' + linkText + '`' : linkText}](${link.toString()})`);
					} else {
						const text = currentLink.text ?? currentLink.name;
						if (text) {
							if (/^https?:/.test(text)) {
								const parts = text.split(' ');
								if (parts.length === 1) {
									out.push(`<${parts[0]}>`);
								} else if (parts.length > 1) {
									const linkText = parts.slice(1).join(' ');
									out.push(`[${currentLink.linkcode ? '`' + escapeMarkdownSyntaxTokensForCode(linkText) + '`' : linkText}](${parts[0]})`);
								}
							} else {
								out.push(escapeMarkdownSyntaxTokensForCode(text));
							}
						}
					}
					currentLink = undefined;
				} else {
					currentLink = {
						linkcode: part.text === '{@linkcode '
					};
				}
				break;

			case 'linkName':
				if (currentLink) {
					currentLink.name = part.text;                    
					currentLink.target = (part as JSDocLinkDisplayPart).target as any;
				}
				break;

			case 'linkText':
				if (currentLink) {
					currentLink.text = part.text;
				}
				break;

			default:
				out.push(part.text);
				break;
		}
	}
	return processInlineTags(out.join(''));
}

function processInlineTags(text: string): string {
	return replaceLinks(text);
}

function escapeMarkdownSyntaxTokensForCode(text: string): string {
	return text.replace(/`/g, '\\$&'); // CodeQL [SM02383] This is only meant to escape backticks. The Markdown is fully sanitized after being rendered.
}

function replaceLinks(text: string): string {
	return text
		// Http(s) links
		.replace(/\{@(link|linkplain|linkcode) (https?:\/\/[^ |}]+?)(?:[| ]([^{}\n]+?))?\}/gi, (_, tag: string, link: string, text?: string) => {
			switch (tag) {
				case 'linkcode':
					return `[\`${text ? text.trim() : link}\`](${link})`;

				default:
					return `[${text ? text.trim() : link}](${link})`;
			}
		});
}

function getTagBodyText(
	tag: Proto.JSDocTagInfo,
	filePathConverter: IFilePathToResourceConverter,
): string | undefined {
	if (!tag.text) {
		return undefined;
	}

	// Convert to markdown code block if it does not already contain one
	function makeCodeblock(text: string): string {
		if (/^\s*[~`]{3}/m.test(text)) {
			return text;
		}
		return '```\n' + text + '\n```';
	}

	let text = convertLinkTags(tag.text, filePathConverter);
	switch (tag.name) {
		case 'example': {
			// Example text does not support `{@link}` as it is considered code.
			// TODO: should we support it if it appears outside of an explicit code block?
			text = asPlainText(tag.text);

			// check for caption tags, fix for #79704
			const captionTagMatches = text.match(/<caption>(.*?)<\/caption>\s*(\r\n|\n)/);
			if (captionTagMatches && captionTagMatches.index === 0) {
				return captionTagMatches[1] + '\n' + makeCodeblock(text.substr(captionTagMatches[0].length));
			} else {
				return makeCodeblock(text);
			}
		}
		case 'author': {
			// fix obsucated email address, #80898
			const emailMatch = text.match(/(.+)\s<([-.\w]+@[-.\w]+)>/);

			if (emailMatch === null) {
				return text;
			} else {
				return `${emailMatch[1]} ${emailMatch[2]}`;
			}
		}
		case 'default':
			return makeCodeblock(text);
		case 'history':
			// One entry per line. A single newline is a soft break in markdown and
			// would run the entries together, so make each one a hard break.
			return processInlineTags(text).replace(/[ \t]*\r?\n/g, '  \n');
	}

	return processInlineTags(text);
}

function asPlainText(parts: readonly SymbolDisplayPart[] | string): string {
	if (typeof parts === 'string') {
		return parts;
	}
	return parts.map(part => part.text).join('');
}

export function tagsToMarkdown(
	tags: readonly Proto.JSDocTagInfo[],
	filePathConverter: IFilePathToResourceConverter,
): string {
	return tags.map(tag => getTagDocumentation(tag, filePathConverter)).join('  \n\n');
}

export function asPlainTextWithLinks(
	parts: readonly SymbolDisplayPart[] | string,
	filePathConverter: IFilePathToResourceConverter,
): string {
	return processInlineTags(convertLinkTags(parts, filePathConverter));
}

export function appendDocumentationAsMarkdown(
	documentation: readonly SymbolDisplayPart[] | string | undefined,
	tags: readonly Proto.JSDocTagInfo[] | undefined,
	converter: IFilePathToResourceConverter,
): string {
	let s = "";
	if (documentation) {
		s += asPlainTextWithLinks(documentation, converter);
	}

	if (tags) {
		const tagsPreview = tagsToMarkdown(tags, converter);
		if (tagsPreview) {
			s += ('\n\n' + tagsPreview);
		}
	}

	return s;
}

export function documentationToMarkdown(
	documentation: readonly SymbolDisplayPart[] | string,
	tags: readonly Proto.JSDocTagInfo[],
	filePathConverter: IFilePathToResourceConverter,
	baseUri: URI | undefined,
): string {	
	return appendDocumentationAsMarkdown(documentation, tags, filePathConverter);	
}

export function addMarkdownDocumentation(
    out: MarkdownString,
    documentation: string | SymbolDisplayPart[] | undefined,
    tags: protocol.JSDocTagInfo[] | undefined,
    converter: IFilePathToResourceConverter,
): MarkdownString {
    if (documentation) {
        out.appendMarkdown(asPlainTextWithLinks(documentation, converter));
    }
    if (tags) {
        const tagsPreview = tagsToMarkdown(tags, converter);
        if (tagsPreview) {
            out.appendMarkdown('\n\n' + tagsPreview);
        }
    }
    return out;
}
