/**
 * @orgsdk/plugins — public authoring contract + SDK for OrgSDK plugins.
 *
 * Re-exports everything a plugin author needs:
 *   - Types: SafeFunction, PluginModule, PluginFactory, PluginContext, …
 *   - Stores: CredentialStore, ConfigStore, PluginLogger (structural)
 *   - Manifest: canonical Zod schema, inferred type, parse helpers
 *   - Schema generation: JSON Schema (Draft 2020-12) + drift check
 *   - Zod instance (`z`) for config schemas
 *
 * Importing types from this package is always safe (erased at compile time).
 * Runtime imports (`z`, `parsePluginManifest`) require `zod` as a peer
 * dependency — your plugin's `package.json` should list `zod` as a runtime
 * dependency so the daemon resolves a single Zod instance.
 *
 * @example
 * ```ts
 * import type { PluginFactory, SafeFunction } from "@orgsdk/plugins";
 *
 * // An action can call this function to greet someone by name.
 * const greet: SafeFunction = {
 *   name: "greet",
 *   description: "Return a greeting for one person.",
 *   parameters: [{ name: "name", type: "string" }],
 *   returnType: "string",
 *   handler: ({ name }: { name: string }) => "Hello, " + name + "!",
 * };
 *
 * // Make the greeting available when OrgSDK loads this plugin.
 * const createPlugin: PluginFactory = () => ({ safeFunctions: [greet] });
 *
 * export default createPlugin;
 * ```
 */

// Zod instance — re-exported so authors can import from one place.
export { z } from "zod";
export type {
	AuthorManifest,
	PluginManifest,
	PluginManifestSchema,
	SafeParseResult,
} from "./manifest";

// Canonical manifest schema + parse helpers + reserved-field registry.
export {
	authorManifestSchema,
	MANIFEST_SCHEMA_URL,
	parseAuthorManifest,
	parsePluginManifest,
	pluginManifestSchema,
	RESERVED_RUNTIME_FIELDS,
	safeParseAuthorManifest,
	safeParsePluginManifest,
} from "./manifest";
export type { DriftResult } from "./schema-gen";
// JSON Schema generation + drift guard (release build / tests).
export {
	checkSchemaDrift,
	generateManifestJsonSchema,
	serializeManifestJsonSchema,
	writeManifestJsonSchema,
} from "./schema-gen";
export type {
	OAuthSetupGuide,
	OAuthSetupGuideLink,
	OAuthSetupGuidePermission,
	OAuthSetupGuideStep,
} from "./setup-guide-schema";
// OAuth setup-guide schema + inferred types (Google BYO OAuth etc.).
export {
	setupGuideLinkSchema,
	setupGuidePermissionSchema,
	setupGuideSchema,
	setupGuideStepSchema,
} from "./setup-guide-schema";
export type {
	ConfigStore,
	CredentialMetadata,
	CredentialSecretBundle,
	CredentialStore,
	PluginLogger,
	TenantConfigEntry,
} from "./stores";
// All structural types (compile-time only).
export type {
	AnyZodLikeSchema,
	AuthMeta,
	AuthProvider,
	HttpEndpoint,
	McpHttpConfig,
	McpRemoteBaseConfig,
	McpRemoteServerConfig,
	McpSseConfig,
	McpTransportKind,
	PluginConfigDefinition,
	PluginContext,
	PluginFactory,
	PluginModule,
	PluginTableSchema,
	SafeFunction,
	SafeFunctionCategory,
	SafeFunctionDocs,
	SafeFunctionMetadata,
	SafeFunctionTag,
} from "./types";
// Package version — single source of truth.
export { VERSION } from "./version";
