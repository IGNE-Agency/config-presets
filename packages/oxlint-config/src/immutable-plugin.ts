// The `immutable` lint plugin, loaded by the `web` and `native` presets via `jsPlugins`.

import type { ESTree, Plugin, Rule } from "@oxlint/plugins";

const isReadonlyWrapper = (node: ESTree.TSTypeReference) =>
	node.typeName.type === "Identifier" && node.typeName.name === "Readonly";

const hasMutableProperty = (node: ESTree.TSTypeLiteral) =>
	node.members.some(
		member => member.type === "TSPropertySignature" && !member.readonly,
	);

/**
 * Collects the object types within a declared type that hold at least one
 * mutable property, walking what a type is composed of: unions, intersections,
 * parentheses, array elements and the type arguments of a reference.
 *
 * `covered` tracks an enclosing `Readonly<…>`. It applies to that type's own
 * properties and no deeper, because `Readonly` is shallow: the inner literal of
 * `Readonly<{ a: { b: string } }>` stays mutable and is still reported.
 */
const collectMutableLiterals = (
	node: ESTree.TSType | undefined,
	found: ESTree.TSTypeLiteral[],
	covered: boolean,
) => {
	// Every other kind of type holds no object literal to report.
	// oxlint-disable-next-line typescript/switch-exhaustiveness-check
	switch (node?.type) {
		case "TSTypeLiteral":
			if (!covered && hasMutableProperty(node)) {
				found.push(node);
			}
			for (const member of node.members) {
				if (member.type === "TSPropertySignature") {
					collectMutableLiterals(
						member.typeAnnotation?.typeAnnotation,
						found,
						false,
					);
				}
			}
			break;
		case "TSUnionType":
		case "TSIntersectionType":
			for (const part of node.types) {
				collectMutableLiterals(part, found, covered);
			}
			break;
		case "TSParenthesizedType":
			collectMutableLiterals(node.typeAnnotation, found, covered);
			break;
		case "TSArrayType":
			collectMutableLiterals(node.elementType, found, false);
			break;
		case "TSTypeReference":
			for (const argument of node.typeArguments?.params ?? []) {
				collectMutableLiterals(argument, found, isReadonlyWrapper(node));
			}
			break;
		default:
			break;
	}
};

const requireReadonly = {
	meta: {
		type: "problem",
		fixable: "code",
		docs: {
			description:
				"Require a declared object type to be immutable by wrapping it in `Readonly<…>`. Opt out per line with `// oxlint-disable-next-line immutable/require-readonly`.",
		},
	},
	create(context) {
		return {
			TSTypeAliasDeclaration(node) {
				const literals: ESTree.TSTypeLiteral[] = [];
				collectMutableLiterals(node.typeAnnotation, literals, false);
				for (const literal of literals) {
					context.report({
						node: literal,
						message: "Object type is mutable. Wrap it in `Readonly<…>`.",
						fix: fixer => [
							fixer.insertTextBefore(literal, "Readonly<"),
							fixer.insertTextAfter(literal, ">"),
						],
					});
				}
			},
		};
	},
} satisfies Rule;

export default {
	meta: { name: "immutable" },
	rules: { "require-readonly": requireReadonly },
} satisfies Plugin;
