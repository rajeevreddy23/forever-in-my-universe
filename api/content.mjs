import { createRequire } from "node:module";
import { createHash } from "node:crypto";

// \0rolldown/runtime.js
var __create$1 = Object.create;
var __defProp$1 = Object.defineProperty;
var __getOwnPropDesc$1 = Object.getOwnPropertyDescriptor;
var __getOwnPropNames$1 = Object.getOwnPropertyNames;
var __getProtoOf$1 = Object.getPrototypeOf;
var __hasOwnProp$1 = Object.prototype.hasOwnProperty;
var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod, mod.exports), cb = null), mod.exports);
var __copyProps$1 = (to, from, except, desc) => {
	if (from && typeof from === "object" || typeof from === "function") {
		for (let key of __getOwnPropNames$1(from)) {
			if (!__hasOwnProp$1.call(to, key) && key !== except) {
				desc = __getOwnPropDesc$1(from, key);
				__defProp$1(to, key, {
					get: desc && desc.get && !desc.configurable ? desc.get : () => from[key],
					enumerable: !desc || desc.enumerable
				});
			}
		}
	}
	return to;
};
var __toESM$1 = (mod, isNodeMode, target) => (target = mod != null ? __create$1(__getProtoOf$1(mod)) : {}, __copyProps$1(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp$1.call(mod, "default") ? __defProp$1(target, "default", {
	value: mod,
	enumerable: true
}) : target, mod));
var __require = /* #__PURE__ */ (() => createRequire(import.meta.url))();

// node_modules/@vercel/oidc/dist/until-aborted.js
var require_until_aborted = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var until_aborted_exports = {};
	__export(until_aborted_exports, { untilAborted: () => untilAborted });
	module.exports = __toCommonJS(until_aborted_exports);
	function untilAborted(promise, signal) {
		return new Promise((resolve, reject) => {
			const onAbort = () => reject(signal.reason);
			if (signal.aborted) {
				onAbort();
				return;
			}
			signal.addEventListener("abort", onAbort, { once: true });
			promise.then((value) => {
				signal.removeEventListener("abort", onAbort);
				resolve(value);
			}, (error) => {
				signal.removeEventListener("abort", onAbort);
				reject(error);
			});
		});
	}
	0 && (module.exports = { untilAborted });
}));

// node_modules/@vercel/oidc/dist/version.js
var require_version = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var version_exports = {};
	__export(version_exports, { version: () => version });
	module.exports = __toCommonJS(version_exports);
	const version = "6.0.8";
	0 && (module.exports = { version });
}));

// node_modules/@vercel/oidc/dist/exchange-vercel-oidc-token.js
var require_exchange_vercel_oidc_token = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var exchange_vercel_oidc_token_exports = {};
	__export(exchange_vercel_oidc_token_exports, {
		exchangePlatformVercelOidcToken: () => exchangePlatformVercelOidcToken,
		exchangeVercelOidcToken: () => exchangeVercelOidcToken
	});
	module.exports = __toCommonJS(exchange_vercel_oidc_token_exports);
	var import_until_aborted = require_until_aborted();
	var import_version = require_version();
	var TokenCache = class {
		constructor(maxEntries) {
			this.maxEntries = maxEntries;
			this.entries = /* @__PURE__ */ new Map();
		}
		/**
		* Returns the entry for the key when present and unexpired, refreshing its
		* recency for LRU eviction. Expired entries are removed on access.
		*/
		get(key) {
			const entry = this.entries.get(key);
			if (entry === void 0) return;
			if (entry.expiresAt <= Date.now()) {
				this.entries.delete(key);
				return;
			}
			this.entries.delete(key);
			this.entries.set(key, entry);
			return entry;
		}
		/**
		* Stores an entry under the key and evicts the least-recently-used entries
		* once the cache exceeds its size limit.
		*/
		set(key, entry) {
			this.entries.delete(key);
			this.entries.set(key, entry);
			while (this.entries.size > this.maxEntries) {
				const oldest = this.entries.keys().next().value;
				if (oldest === void 0) break;
				this.entries.delete(oldest);
			}
		}
	};
	const tokenCache = new TokenCache(1e3);
	async function getCacheKey(source, options) {
		const input = JSON.stringify([
			source,
			options.audience,
			options.jti
		]);
		const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
		return Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, "0")).join("");
	}
	const REFRESH_MARGIN_MS = 36e5;
	const REFRESH_JITTER_MS = 3e5;
	const MIN_REMAINING_MS = 3e5;
	const RATE_LIMIT_RETRIES = 3;
	const RETRY_DELAY_MS = 3500;
	const RETRY_JITTER_MS = 1500;
	const REFRESH_RETRY_DELAY_MS = 5e3;
	const MAX_REFRESH_RETRY_DELAY_MS = 3e4;
	const inFlight = /* @__PURE__ */ new Map();
	async function exchangeVercelOidcToken(options) {
		return exchange(options, void 0, 0);
	}
	async function exchangePlatformVercelOidcToken(options) {
		return exchange(options, readPlatformToken(options.token), Math.max(MIN_REMAINING_MS, options.expirationBufferMs ?? 0));
	}
	function readPlatformToken(token) {
		try {
			const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
			const { iat, nbf, exp, ...claims } = JSON.parse(atob(payload));
			if (typeof exp === "number") return {
				claims: JSON.stringify(claims),
				expiresAt: exp * 1e3
			};
		} catch (_error) {}
	}
	async function exchange(options, platform, minRemainingMs) {
		if (options.signal?.aborted) throw options.signal.reason;
		const cacheKey = await getCacheKey(platform === void 0 ? `token:${options.token}` : `claims:${platform.claims}`, options);
		const cached = options.skipCache ? void 0 : tokenCache.get(cacheKey);
		if (cached !== void 0) {
			if (platform === void 0 || cached.expiresAt >= platform.expiresAt) return cached.token;
			const now = Date.now();
			if (cached.expiresAt - now >= minRemainingMs) {
				if (now >= cached.refreshAt) exchangeShared(cacheKey, options);
				return cached.token;
			}
		}
		const request = exchangeShared(cacheKey, options);
		return options.signal ? (0, import_until_aborted.untilAborted)(request, options.signal) : request;
	}
	function exchangeShared(cacheKey, options) {
		let request = inFlight.get(cacheKey);
		if (request === void 0) {
			request = requestExchange(options).then(({ token, expiry }) => {
				const expiresAt = (expiry ?? 0) * 1e3;
				if (expiresAt > Date.now()) {
					const refreshAt = expiresAt - REFRESH_MARGIN_MS - Math.random() * REFRESH_JITTER_MS;
					tokenCache.set(cacheKey, {
						token,
						expiresAt,
						refreshAt,
						failures: 0
					});
				}
				return token;
			}, (error) => {
				const cached = tokenCache.get(cacheKey);
				if (cached !== void 0) {
					cached.failures += 1;
					cached.refreshAt = Date.now() + getRefreshRetryDelayMs(cached.failures);
				}
				throw error;
			}).finally(() => {
				inFlight.delete(cacheKey);
			});
			request.catch(() => {});
			inFlight.set(cacheKey, request);
		}
		return request;
	}
	function getRefreshRetryDelayMs(failures) {
		return Math.min(REFRESH_RETRY_DELAY_MS * 2 ** (failures - 1), MAX_REFRESH_RETRY_DELAY_MS) * (.5 + Math.random());
	}
	async function requestExchange(options) {
		for (let attempt = 0;; attempt++) {
			const response = await fetch("https://oidc.vercel.com/~token", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Accept: "application/json",
					"User-Agent": `@vercel/oidc@${import_version.version}`
				},
				body: JSON.stringify({
					token: options.token,
					aud: options.audience,
					...options.jti ? { jti: options.jti } : void 0
				})
			});
			if (response.status === 429 && attempt < RATE_LIMIT_RETRIES) {
				await response.body?.cancel().catch(() => {});
				const delay = RETRY_DELAY_MS + Math.random() * RETRY_JITTER_MS;
				await new Promise((resolve) => setTimeout(resolve, delay));
				continue;
			}
			if (!response.ok) throw new Error(`Failed to exchange token: ${await readErrorMessage(response)}`);
			let data;
			try {
				data = await response.json();
			} catch (_error) {
				throw new Error("Failed to exchange token: response was not valid JSON");
			}
			if (!data || typeof data !== "object" || !("token" in data) || typeof data.token !== "string") throw new Error("Failed to exchange token: response did not contain a token");
			const expiry = "expiry" in data && typeof data.expiry === "number" ? data.expiry : void 0;
			return {
				token: data.token,
				expiry
			};
		}
	}
	async function readErrorMessage(response) {
		try {
			const data = await response.json();
			if (data && typeof data === "object" && "error" in data && typeof data.error === "string") return data.error;
		} catch (_error) {}
		return response.statusText || `HTTP ${response.status}`;
	}
	0 && (module.exports = {
		exchangePlatformVercelOidcToken,
		exchangeVercelOidcToken
	});
}));

// node_modules/@vercel/oidc/dist/get-context.js
var require_get_context = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var get_context_exports = {};
	__export(get_context_exports, {
		SYMBOL_FOR_REQ_CONTEXT: () => SYMBOL_FOR_REQ_CONTEXT,
		getContext: () => getContext
	});
	module.exports = __toCommonJS(get_context_exports);
	const SYMBOL_FOR_REQ_CONTEXT = Symbol.for("@vercel/request-context");
	function getContext() {
		return globalThis[SYMBOL_FOR_REQ_CONTEXT]?.get?.() ?? {};
	}
	0 && (module.exports = {
		SYMBOL_FOR_REQ_CONTEXT,
		getContext
	});
}));

// node_modules/@vercel/oidc/dist/get-vercel-oidc-token-sync.js
var require_get_vercel_oidc_token_sync = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var get_vercel_oidc_token_sync_exports = {};
	__export(get_vercel_oidc_token_sync_exports, { getVercelOidcTokenSync: () => getVercelOidcTokenSync });
	module.exports = __toCommonJS(get_vercel_oidc_token_sync_exports);
	var import_get_context = require_get_context();
	function getVercelOidcTokenSync() {
		const token = (0, import_get_context.getContext)().headers?.["x-vercel-oidc-token"] ?? process.env.VERCEL_OIDC_TOKEN;
		if (!token) throw new Error(`The 'x-vercel-oidc-token' header is missing from the request.`);
		return token;
	}
	0 && (module.exports = { getVercelOidcTokenSync });
}));

// node_modules/@vercel/oidc/dist/token-error.js
var require_token_error = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var token_error_exports = {};
	__export(token_error_exports, { VercelOidcTokenError: () => VercelOidcTokenError });
	module.exports = __toCommonJS(token_error_exports);
	var VercelOidcTokenError = class extends Error {
		constructor(message, cause) {
			super(message);
			this.name = "VercelOidcTokenError";
			this.cause = cause;
		}
		toString() {
			if (this.cause) return `${this.name}: ${this.message}: ${this.cause}`;
			return `${this.name}: ${this.message}`;
		}
	};
	0 && (module.exports = { VercelOidcTokenError });
}));

// node_modules/@vercel/cli-exec/dist/errors.js
var require_errors = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var errors_exports = {};
	__export(errors_exports, {
		VercelCliError: () => VercelCliError,
		assertValidCwd: () => assertValidCwd,
		getCliNotFoundMessage: () => getCliNotFoundMessage,
		toVercelCliError: () => toVercelCliError
	});
	module.exports = __toCommonJS(errors_exports);
	var import_promises = __require("node:fs/promises");
	var VercelCliError = class extends Error {
		constructor(options) {
			super(options.message);
			this.name = "VercelCliError";
			this.code = options.code;
			this.invocation = options.invocation;
			this.stdout = options.stdout;
			this.stderr = options.stderr;
			this.exitCode = options.exitCode;
			if (options.cause !== void 0) this.cause = options.cause;
		}
	};
	function getCliNotFoundMessage(diagnostics) {
		const details = [];
		const { localBinSearch } = diagnostics;
		if (localBinSearch.stopReason === "project-root-marker") details.push(`Local bin lookup stopped at ${JSON.stringify(localBinSearch.stoppedAt)} (${JSON.stringify(localBinSearch.markerPath)}).`);
		else if (localBinSearch.stopReason === "filesystem-root") details.push(`No project root marker was found from ${JSON.stringify(localBinSearch.searchRoot)}; local bin lookup reached the filesystem root.`);
		for (const skippedNodeModules of localBinSearch.skippedNodeModules) details.push(`Skipped ${JSON.stringify(skippedNodeModules.directory)}: ${skippedNodeModules.reason}.`);
		for (const skippedLocalBin of diagnostics.skippedLocalBins) details.push(`Skipped ${JSON.stringify(skippedLocalBin.candidate)}: ${skippedLocalBin.reason}.`);
		if (details.length === 0) return "Unable to find a usable Vercel CLI installation.";
		return ["Unable to find a usable Vercel CLI installation.", ...details].join("\n");
	}
	async function assertValidCwd(cwd) {
		try {
			if (!(await (0, import_promises.stat)(cwd)).isDirectory()) throw new Error("not a directory");
		} catch {
			throw new VercelCliError({
				code: "VERCEL_CLI_INVALID_CWD",
				message: `Working directory ${JSON.stringify(cwd)} does not exist or is not a directory.`
			});
		}
	}
	function toVercelCliError(invocation, error) {
		if (typeof error === "object" && error !== null) {
			const execaError = error;
			if (execaError.code === "ENOENT") return new VercelCliError({
				code: "VERCEL_CLI_NOT_FOUND",
				message: `Unable to find Vercel CLI command ${JSON.stringify(invocation.command)}.`,
				invocation,
				cause: error
			});
			if (execaError.code === "EACCES" || execaError.code === "EPERM") return new VercelCliError({
				code: "VERCEL_CLI_PERMISSION_DENIED",
				message: `Permission denied while executing Vercel CLI command ${JSON.stringify(invocation.command)}.`,
				invocation,
				cause: error
			});
			if (execaError.timedOut) return new VercelCliError({
				code: "VERCEL_CLI_TIMED_OUT",
				message: `Timed out while executing Vercel CLI command ${JSON.stringify(invocation.command)}.`,
				invocation,
				stdout: execaError.stdout,
				stderr: execaError.stderr,
				cause: error
			});
			if (execaError.isCanceled) return new VercelCliError({
				code: "VERCEL_CLI_CANCELED",
				message: `Canceled while executing Vercel CLI command ${JSON.stringify(invocation.command)}.`,
				invocation,
				stdout: execaError.stdout,
				stderr: execaError.stderr,
				cause: error
			});
			if (execaError.signal) return new VercelCliError({
				code: "VERCEL_CLI_SIGNALED",
				message: `Vercel CLI command ${JSON.stringify(invocation.command)} exited due to signal ${execaError.signal}.`,
				invocation,
				stdout: execaError.stdout,
				stderr: execaError.stderr,
				cause: error
			});
			if (typeof execaError.exitCode === "number") return new VercelCliError({
				code: "VERCEL_CLI_ERRORED",
				message: execaError.shortMessage ?? execaError.message ?? `Vercel CLI command ${JSON.stringify(invocation.command)} exited with code ${execaError.exitCode}.`,
				invocation,
				stdout: execaError.stdout,
				stderr: execaError.stderr,
				exitCode: execaError.exitCode,
				cause: error
			});
		}
		return new VercelCliError({
			code: "VERCEL_CLI_EXEC_FAILED",
			message: `Could not execute Vercel CLI command ${JSON.stringify(invocation.command)}.`,
			invocation,
			cause: error
		});
	}
	0 && (module.exports = {
		VercelCliError,
		assertValidCwd,
		getCliNotFoundMessage,
		toVercelCliError
	});
}));

// node_modules/isexe/windows.js
var require_windows = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = isexe;
	isexe.sync = sync;
	var fs = __require("fs");
	function checkPathExt(path, options) {
		var pathext = options.pathExt !== void 0 ? options.pathExt : process.env.PATHEXT;
		if (!pathext) return true;
		pathext = pathext.split(";");
		if (pathext.indexOf("") !== -1) return true;
		for (var i = 0; i < pathext.length; i++) {
			var p = pathext[i].toLowerCase();
			if (p && path.substr(-p.length).toLowerCase() === p) return true;
		}
		return false;
	}
	function checkStat(stat, path, options) {
		if (!stat.isSymbolicLink() && !stat.isFile()) return false;
		return checkPathExt(path, options);
	}
	function isexe(path, options, cb) {
		fs.stat(path, function(er, stat) {
			cb(er, er ? false : checkStat(stat, path, options));
		});
	}
	function sync(path, options) {
		return checkStat(fs.statSync(path), path, options);
	}
}));

// node_modules/isexe/mode.js
var require_mode = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = isexe;
	isexe.sync = sync;
	var fs = __require("fs");
	function isexe(path, options, cb) {
		fs.stat(path, function(er, stat) {
			cb(er, er ? false : checkStat(stat, options));
		});
	}
	function sync(path, options) {
		return checkStat(fs.statSync(path), options);
	}
	function checkStat(stat, options) {
		return stat.isFile() && checkMode(stat, options);
	}
	function checkMode(stat, options) {
		var mod = stat.mode;
		var uid = stat.uid;
		var gid = stat.gid;
		var myUid = options.uid !== void 0 ? options.uid : process.getuid && process.getuid();
		var myGid = options.gid !== void 0 ? options.gid : process.getgid && process.getgid();
		var u = parseInt("100", 8);
		var g = parseInt("010", 8);
		return mod & parseInt("001", 8) || mod & g && gid === myGid || mod & u && uid === myUid || mod & 72 && myUid === 0;
	}
}));

// node_modules/isexe/index.js
var require_isexe = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	__require("fs");
	var core;
	if (process.platform === "win32" || global.TESTING_WINDOWS) core = require_windows();
	else core = require_mode();
	module.exports = isexe;
	isexe.sync = sync;
	function isexe(path, options, cb) {
		if (typeof options === "function") {
			cb = options;
			options = {};
		}
		if (!cb) {
			if (typeof Promise !== "function") throw new TypeError("callback not provided");
			return new Promise(function(resolve, reject) {
				isexe(path, options || {}, function(er, is) {
					if (er) reject(er);
					else resolve(is);
				});
			});
		}
		core(path, options || {}, function(er, is) {
			if (er) {
				if (er.code === "EACCES" || options && options.ignoreErrors) {
					er = null;
					is = false;
				}
			}
			cb(er, is);
		});
	}
	function sync(path, options) {
		try {
			return core.sync(path, options || {});
		} catch (er) {
			if (options && options.ignoreErrors || er.code === "EACCES") return false;
			else throw er;
		}
	}
}));

// node_modules/which/which.js
var require_which = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const isWindows = process.platform === "win32" || process.env.OSTYPE === "cygwin" || process.env.OSTYPE === "msys";
	const path = __require("path");
	const COLON = isWindows ? ";" : ":";
	const isexe = require_isexe();
	const getNotFoundError = (cmd) => Object.assign(/* @__PURE__ */ new Error(`not found: ${cmd}`), { code: "ENOENT" });
	const getPathInfo = (cmd, opt) => {
		const colon = opt.colon || COLON;
		const pathEnv = cmd.match(/\//) || isWindows && cmd.match(/\\/) ? [""] : [...isWindows ? [process.cwd()] : [], ...(opt.path || process.env.PATH || 
		/* istanbul ignore next: very unusual */ "").split(colon)];
		const pathExtExe = isWindows ? opt.pathExt || process.env.PATHEXT || ".EXE;.CMD;.BAT;.COM" : "";
		const pathExt = isWindows ? pathExtExe.split(colon) : [""];
		if (isWindows) {
			if (cmd.indexOf(".") !== -1 && pathExt[0] !== "") pathExt.unshift("");
		}
		return {
			pathEnv,
			pathExt,
			pathExtExe
		};
	};
	const which = (cmd, opt, cb) => {
		if (typeof opt === "function") {
			cb = opt;
			opt = {};
		}
		if (!opt) opt = {};
		const { pathEnv, pathExt, pathExtExe } = getPathInfo(cmd, opt);
		const found = [];
		const step = (i) => new Promise((resolve, reject) => {
			if (i === pathEnv.length) return opt.all && found.length ? resolve(found) : reject(getNotFoundError(cmd));
			const ppRaw = pathEnv[i];
			const pathPart = /^".*"$/.test(ppRaw) ? ppRaw.slice(1, -1) : ppRaw;
			const pCmd = path.join(pathPart, cmd);
			const p = !pathPart && /^\.[\\\/]/.test(cmd) ? cmd.slice(0, 2) + pCmd : pCmd;
			resolve(subStep(p, i, 0));
		});
		const subStep = (p, i, ii) => new Promise((resolve, reject) => {
			if (ii === pathExt.length) return resolve(step(i + 1));
			const ext = pathExt[ii];
			isexe(p + ext, { pathExt: pathExtExe }, (er, is) => {
				if (!er && is) {
					if (opt.all) found.push(p + ext);
					else return resolve(p + ext);
				}
				return resolve(subStep(p, i, ii + 1));
			});
		});
		return cb ? step(0).then((res) => cb(null, res), cb) : step(0);
	};
	const whichSync = (cmd, opt) => {
		opt = opt || {};
		const { pathEnv, pathExt, pathExtExe } = getPathInfo(cmd, opt);
		const found = [];
		for (let i = 0; i < pathEnv.length; i++) {
			const ppRaw = pathEnv[i];
			const pathPart = /^".*"$/.test(ppRaw) ? ppRaw.slice(1, -1) : ppRaw;
			const pCmd = path.join(pathPart, cmd);
			const p = !pathPart && /^\.[\\\/]/.test(cmd) ? cmd.slice(0, 2) + pCmd : pCmd;
			for (let j = 0; j < pathExt.length; j++) {
				const cur = p + pathExt[j];
				try {
					if (isexe.sync(cur, { pathExt: pathExtExe })) {
						if (opt.all) found.push(cur);
						else return cur;
					}
				} catch (ex) {}
			}
		}
		if (opt.all && found.length) return found;
		if (opt.nothrow) return null;
		throw getNotFoundError(cmd);
	};
	module.exports = which;
	which.sync = whichSync;
}));

// node_modules/path-key/index.js
var require_path_key = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const pathKey = (options = {}) => {
		const environment = options.env || process.env;
		if ((options.platform || process.platform) !== "win32") return "PATH";
		return Object.keys(environment).reverse().find((key) => key.toUpperCase() === "PATH") || "Path";
	};
	module.exports = pathKey;
	module.exports.default = pathKey;
}));

// node_modules/cross-spawn/lib/util/resolveCommand.js
var require_resolveCommand = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const path = __require("path");
	const which = require_which();
	const getPathKey = require_path_key();
	function getPathExt(env) {
		const key = Object.keys(env).find((name) => name.toUpperCase() === "PATHEXT");
		return key ? env[key] : void 0;
	}
	function resolveCommandAttempt(parsed, withoutPathExt) {
		const env = parsed.options.env || process.env;
		const cwd = process.cwd();
		const hasCustomCwd = parsed.options.cwd != null;
		const shouldSwitchCwd = hasCustomCwd && process.chdir !== void 0 && !process.chdir.disabled;
		if (shouldSwitchCwd) try {
			process.chdir(parsed.options.cwd);
		} catch (err) {}
		let resolved;
		try {
			resolved = which.sync(parsed.command, {
				path: env[getPathKey({ env })],
				pathExt: withoutPathExt ? path.delimiter : getPathExt(env)
			});
		} catch (e) {} finally {
			if (shouldSwitchCwd) process.chdir(cwd);
		}
		if (resolved) resolved = path.resolve(hasCustomCwd ? parsed.options.cwd : "", resolved);
		return resolved;
	}
	function resolveCommand(parsed) {
		return resolveCommandAttempt(parsed) || resolveCommandAttempt(parsed, true);
	}
	module.exports = resolveCommand;
}));

// node_modules/cross-spawn/lib/util/escape.js
var require_escape = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const metaCharsRegExp = /([()\][!^"`<>&|;, *?])/g;
	const lineBreakRegExp = /[\r\n]/;
	function assertNoLineBreaks(arg) {
		if (lineBreakRegExp.test(arg)) throw new TypeError("The command and its arguments cannot contain line breaks when executed through cmd.exe");
	}
	function escapePercent(arg) {
		return arg.replace(/%/g, "%%cd:~,%");
	}
	function quoteArgument(arg, escapedQuote) {
		let quoted = "\"";
		let backslashes = 0;
		for (const char of arg) {
			if (char === "\\") {
				backslashes += 1;
				continue;
			}
			if (char === "\"") quoted += "\\".repeat(backslashes * 2) + escapedQuote;
			else quoted += "\\".repeat(backslashes) + char;
			backslashes = 0;
		}
		return `${quoted}${"\\".repeat(backslashes * 2)}"`;
	}
	function escapeCommand(arg) {
		assertNoLineBreaks(arg);
		return `"${escapePercent(arg)}"`;
	}
	function escapeArgument(arg) {
		arg = `${arg}`;
		assertNoLineBreaks(arg);
		arg = quoteArgument(arg, "\\\"");
		arg = escapePercent(arg.replace(metaCharsRegExp, "^$1"));
		return arg;
	}
	function escapeBatchCommand(arg) {
		assertNoLineBreaks(arg);
		return `"${escapePercent(arg)}"`;
	}
	function escapeBatchArgument(arg) {
		arg = `${arg}`;
		assertNoLineBreaks(arg);
		return escapePercent(quoteArgument(arg, "\"\""));
	}
	module.exports.command = escapeCommand;
	module.exports.argument = escapeArgument;
	module.exports.batchCommand = escapeBatchCommand;
	module.exports.batchArgument = escapeBatchArgument;
}));

// node_modules/shebang-regex/index.js
var require_shebang_regex = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = /^#!(.*)/;
}));

// node_modules/shebang-command/index.js
var require_shebang_command = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const shebangRegex = require_shebang_regex();
	module.exports = (string = "") => {
		const match = string.match(shebangRegex);
		if (!match) return null;
		const [path, argument] = match[0].replace(/#! ?/, "").split(" ");
		const binary = path.split("/").pop();
		if (binary === "env") return argument;
		return argument ? `${binary} ${argument}` : binary;
	};
}));

// node_modules/cross-spawn/lib/util/readShebang.js
var require_readShebang = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const fs = __require("fs");
	const shebangCommand = require_shebang_command();
	function readShebang(command) {
		const size = 150;
		const buffer = Buffer.alloc(size);
		let fd;
		try {
			fd = fs.openSync(command, "r");
			fs.readSync(fd, buffer, 0, size, 0);
		} catch (e) {} finally {
			if (fd !== void 0) try {
				fs.closeSync(fd);
			} catch (e) {}
		}
		return shebangCommand(buffer.toString());
	}
	module.exports = readShebang;
}));

// node_modules/cross-spawn/lib/parse.js
var require_parse = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const path = __require("path");
	const resolveCommand = require_resolveCommand();
	const escape = require_escape();
	const readShebang = require_readShebang();
	const isWin = process.platform === "win32";
	const isExecutableRegExp = /\.(?:com|exe)$/i;
	const isBatchFileRegExp = /\.(?:bat|cmd)$/i;
	const trailingDotsAndSpacesRegExp = /[.\s]+$/;
	function detectShebang(parsed) {
		parsed.file = resolveCommand(parsed);
		const shebang = parsed.file && readShebang(parsed.file);
		if (shebang) {
			parsed.args.unshift(parsed.file);
			parsed.command = shebang;
			return resolveCommand(parsed);
		}
		return parsed.file;
	}
	function isBatchFile(parsed, commandFile) {
		if (commandFile) return isBatchFileRegExp.test(commandFile.replace(trailingDotsAndSpacesRegExp, ""));
		const command = parsed.command.replace(trailingDotsAndSpacesRegExp, "");
		const file = command !== parsed.command ? resolveCommand(Object.assign({}, parsed, { command })) : null;
		return isBatchFileRegExp.test(file || command);
	}
	function parseNonShell(parsed) {
		if (!isWin) return parsed;
		parsed.command = parsed.command.replace(/"/g, "");
		const commandFile = detectShebang(parsed);
		const needsShell = !isExecutableRegExp.test(commandFile);
		if (parsed.options.forceShell || needsShell) {
			parsed.command = path.normalize(parsed.command);
			if (isBatchFile(parsed, commandFile)) {
				parsed.command = escape.batchCommand(commandFile ? path.normalize(commandFile) : parsed.command);
				parsed.args = parsed.args.map((arg) => escape.batchArgument(arg));
			} else {
				parsed.command = escape.command(parsed.command);
				parsed.args = parsed.args.map((arg) => escape.argument(arg));
			}
			parsed.args = [
				"/d",
				"/e:on",
				"/v:off",
				"/s",
				"/c",
				`"${[parsed.command].concat(parsed.args).join(" ")}"`
			];
			parsed.command = process.env.comspec || "cmd.exe";
			parsed.options.windowsVerbatimArguments = true;
		}
		return parsed;
	}
	function parse(command, args, options) {
		if (args && !Array.isArray(args)) {
			options = args;
			args = null;
		}
		args = args ? args.slice(0) : [];
		options = Object.assign({}, options);
		const parsed = {
			command,
			args,
			options,
			file: void 0,
			original: {
				command,
				args
			}
		};
		return options.shell ? parsed : parseNonShell(parsed);
	}
	module.exports = parse;
}));

// node_modules/cross-spawn/lib/enoent.js
var require_enoent = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const isWin = process.platform === "win32";
	function notFoundError(original, syscall) {
		return Object.assign(/* @__PURE__ */ new Error(`${syscall} ${original.command} ENOENT`), {
			code: "ENOENT",
			errno: "ENOENT",
			syscall: `${syscall} ${original.command}`,
			path: original.command,
			spawnargs: original.args
		});
	}
	function hookChildProcess(cp, parsed) {
		if (!isWin) return;
		const originalEmit = cp.emit;
		cp.emit = function(name, arg1) {
			if (name === "exit") {
				const err = verifyENOENT(arg1, parsed);
				if (err) return originalEmit.call(cp, "error", err);
			}
			return originalEmit.apply(cp, arguments);
		};
	}
	function verifyENOENT(status, parsed) {
		if (isWin && status === 1 && !parsed.file) return notFoundError(parsed.original, "spawn");
		return null;
	}
	function verifyENOENTSync(status, parsed) {
		if (isWin && status === 1 && !parsed.file) return notFoundError(parsed.original, "spawnSync");
		return null;
	}
	module.exports = {
		hookChildProcess,
		verifyENOENT,
		verifyENOENTSync,
		notFoundError
	};
}));

// node_modules/cross-spawn/index.js
var require_cross_spawn = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const cp = __require("child_process");
	const parse = require_parse();
	const enoent = require_enoent();
	function spawn(command, args, options) {
		const parsed = parse(command, args, options);
		const spawned = cp.spawn(parsed.command, parsed.args, parsed.options);
		enoent.hookChildProcess(spawned, parsed);
		return spawned;
	}
	function spawnSync(command, args, options) {
		const parsed = parse(command, args, options);
		const result = cp.spawnSync(parsed.command, parsed.args, parsed.options);
		result.error = result.error || enoent.verifyENOENTSync(result.status, parsed);
		return result;
	}
	module.exports = spawn;
	module.exports.spawn = spawn;
	module.exports.sync = spawnSync;
	module.exports._parse = parse;
	module.exports._enoent = enoent;
}));

// node_modules/strip-final-newline/index.js
var require_strip_final_newline = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = (input) => {
		const LF = typeof input === "string" ? "\n" : "\n".charCodeAt();
		const CR = typeof input === "string" ? "\r" : "\r".charCodeAt();
		if (input[input.length - 1] === LF) input = input.slice(0, input.length - 1);
		if (input[input.length - 1] === CR) input = input.slice(0, input.length - 1);
		return input;
	};
}));

// node_modules/npm-run-path/index.js
var require_npm_run_path = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const path = __require("path");
	const pathKey = require_path_key();
	const npmRunPath = (options) => {
		options = {
			cwd: process.cwd(),
			path: process.env[pathKey()],
			execPath: process.execPath,
			...options
		};
		let previous;
		let cwdPath = path.resolve(options.cwd);
		const result = [];
		while (previous !== cwdPath) {
			result.push(path.join(cwdPath, "node_modules/.bin"));
			previous = cwdPath;
			cwdPath = path.resolve(cwdPath, "..");
		}
		const execPathDir = path.resolve(options.cwd, options.execPath, "..");
		result.push(execPathDir);
		return result.concat(options.path).join(path.delimiter);
	};
	module.exports = npmRunPath;
	module.exports.default = npmRunPath;
	module.exports.env = (options) => {
		options = {
			env: process.env,
			...options
		};
		const env = { ...options.env };
		const path = pathKey({ env });
		options.path = env[path];
		env[path] = module.exports(options);
		return env;
	};
}));

// node_modules/mimic-fn/index.js
var require_mimic_fn = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const mimicFn = (to, from) => {
		for (const prop of Reflect.ownKeys(from)) Object.defineProperty(to, prop, Object.getOwnPropertyDescriptor(from, prop));
		return to;
	};
	module.exports = mimicFn;
	module.exports.default = mimicFn;
}));

// node_modules/onetime/index.js
var require_onetime = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const mimicFn = require_mimic_fn();
	const calledFunctions = /* @__PURE__ */ new WeakMap();
	const onetime = (function_, options = {}) => {
		if (typeof function_ !== "function") throw new TypeError("Expected a function");
		let returnValue;
		let callCount = 0;
		const functionName = function_.displayName || function_.name || "<anonymous>";
		const onetime = function(...arguments_) {
			calledFunctions.set(onetime, ++callCount);
			if (callCount === 1) {
				returnValue = function_.apply(this, arguments_);
				function_ = null;
			} else if (options.throw === true) throw new Error(`Function \`${functionName}\` can only be called once`);
			return returnValue;
		};
		mimicFn(onetime, function_);
		calledFunctions.set(onetime, callCount);
		return onetime;
	};
	module.exports = onetime;
	module.exports.default = onetime;
	module.exports.callCount = (function_) => {
		if (!calledFunctions.has(function_)) throw new Error(`The given function \`${function_.name}\` is not wrapped by the \`onetime\` package`);
		return calledFunctions.get(function_);
	};
}));

// node_modules/human-signals/build/src/core.js
var require_core = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.SIGNALS = void 0;
	const SIGNALS = [
		{
			name: "SIGHUP",
			number: 1,
			action: "terminate",
			description: "Terminal closed",
			standard: "posix"
		},
		{
			name: "SIGINT",
			number: 2,
			action: "terminate",
			description: "User interruption with CTRL-C",
			standard: "ansi"
		},
		{
			name: "SIGQUIT",
			number: 3,
			action: "core",
			description: "User interruption with CTRL-\\",
			standard: "posix"
		},
		{
			name: "SIGILL",
			number: 4,
			action: "core",
			description: "Invalid machine instruction",
			standard: "ansi"
		},
		{
			name: "SIGTRAP",
			number: 5,
			action: "core",
			description: "Debugger breakpoint",
			standard: "posix"
		},
		{
			name: "SIGABRT",
			number: 6,
			action: "core",
			description: "Aborted",
			standard: "ansi"
		},
		{
			name: "SIGIOT",
			number: 6,
			action: "core",
			description: "Aborted",
			standard: "bsd"
		},
		{
			name: "SIGBUS",
			number: 7,
			action: "core",
			description: "Bus error due to misaligned, non-existing address or paging error",
			standard: "bsd"
		},
		{
			name: "SIGEMT",
			number: 7,
			action: "terminate",
			description: "Command should be emulated but is not implemented",
			standard: "other"
		},
		{
			name: "SIGFPE",
			number: 8,
			action: "core",
			description: "Floating point arithmetic error",
			standard: "ansi"
		},
		{
			name: "SIGKILL",
			number: 9,
			action: "terminate",
			description: "Forced termination",
			standard: "posix",
			forced: true
		},
		{
			name: "SIGUSR1",
			number: 10,
			action: "terminate",
			description: "Application-specific signal",
			standard: "posix"
		},
		{
			name: "SIGSEGV",
			number: 11,
			action: "core",
			description: "Segmentation fault",
			standard: "ansi"
		},
		{
			name: "SIGUSR2",
			number: 12,
			action: "terminate",
			description: "Application-specific signal",
			standard: "posix"
		},
		{
			name: "SIGPIPE",
			number: 13,
			action: "terminate",
			description: "Broken pipe or socket",
			standard: "posix"
		},
		{
			name: "SIGALRM",
			number: 14,
			action: "terminate",
			description: "Timeout or timer",
			standard: "posix"
		},
		{
			name: "SIGTERM",
			number: 15,
			action: "terminate",
			description: "Termination",
			standard: "ansi"
		},
		{
			name: "SIGSTKFLT",
			number: 16,
			action: "terminate",
			description: "Stack is empty or overflowed",
			standard: "other"
		},
		{
			name: "SIGCHLD",
			number: 17,
			action: "ignore",
			description: "Child process terminated, paused or unpaused",
			standard: "posix"
		},
		{
			name: "SIGCLD",
			number: 17,
			action: "ignore",
			description: "Child process terminated, paused or unpaused",
			standard: "other"
		},
		{
			name: "SIGCONT",
			number: 18,
			action: "unpause",
			description: "Unpaused",
			standard: "posix",
			forced: true
		},
		{
			name: "SIGSTOP",
			number: 19,
			action: "pause",
			description: "Paused",
			standard: "posix",
			forced: true
		},
		{
			name: "SIGTSTP",
			number: 20,
			action: "pause",
			description: "Paused using CTRL-Z or \"suspend\"",
			standard: "posix"
		},
		{
			name: "SIGTTIN",
			number: 21,
			action: "pause",
			description: "Background process cannot read terminal input",
			standard: "posix"
		},
		{
			name: "SIGBREAK",
			number: 21,
			action: "terminate",
			description: "User interruption with CTRL-BREAK",
			standard: "other"
		},
		{
			name: "SIGTTOU",
			number: 22,
			action: "pause",
			description: "Background process cannot write to terminal output",
			standard: "posix"
		},
		{
			name: "SIGURG",
			number: 23,
			action: "ignore",
			description: "Socket received out-of-band data",
			standard: "bsd"
		},
		{
			name: "SIGXCPU",
			number: 24,
			action: "core",
			description: "Process timed out",
			standard: "bsd"
		},
		{
			name: "SIGXFSZ",
			number: 25,
			action: "core",
			description: "File too big",
			standard: "bsd"
		},
		{
			name: "SIGVTALRM",
			number: 26,
			action: "terminate",
			description: "Timeout or timer",
			standard: "bsd"
		},
		{
			name: "SIGPROF",
			number: 27,
			action: "terminate",
			description: "Timeout or timer",
			standard: "bsd"
		},
		{
			name: "SIGWINCH",
			number: 28,
			action: "ignore",
			description: "Terminal window size changed",
			standard: "bsd"
		},
		{
			name: "SIGIO",
			number: 29,
			action: "terminate",
			description: "I/O is available",
			standard: "other"
		},
		{
			name: "SIGPOLL",
			number: 29,
			action: "terminate",
			description: "Watched event",
			standard: "other"
		},
		{
			name: "SIGINFO",
			number: 29,
			action: "ignore",
			description: "Request for process information",
			standard: "other"
		},
		{
			name: "SIGPWR",
			number: 30,
			action: "terminate",
			description: "Device running out of power",
			standard: "systemv"
		},
		{
			name: "SIGSYS",
			number: 31,
			action: "core",
			description: "Invalid system call",
			standard: "other"
		},
		{
			name: "SIGUNUSED",
			number: 31,
			action: "terminate",
			description: "Invalid system call",
			standard: "other"
		}
	];
	exports.SIGNALS = SIGNALS;
}));

// node_modules/human-signals/build/src/realtime.js
var require_realtime = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.SIGRTMAX = exports.getRealtimeSignals = void 0;
	const getRealtimeSignals = function() {
		const length = SIGRTMAX - SIGRTMIN + 1;
		return Array.from({ length }, getRealtimeSignal);
	};
	exports.getRealtimeSignals = getRealtimeSignals;
	const getRealtimeSignal = function(value, index) {
		return {
			name: `SIGRT${index + 1}`,
			number: SIGRTMIN + index,
			action: "terminate",
			description: "Application-specific signal (realtime)",
			standard: "posix"
		};
	};
	const SIGRTMIN = 34;
	const SIGRTMAX = 64;
	exports.SIGRTMAX = SIGRTMAX;
}));

// node_modules/human-signals/build/src/signals.js
var require_signals$1 = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.getSignals = void 0;
	var _os = __require("os");
	var _core = require_core();
	var _realtime = require_realtime();
	const getSignals = function() {
		const realtimeSignals = (0, _realtime.getRealtimeSignals)();
		return [..._core.SIGNALS, ...realtimeSignals].map(normalizeSignal);
	};
	exports.getSignals = getSignals;
	const normalizeSignal = function({ name, number: defaultNumber, description, action, forced = false, standard }) {
		const { signals: { [name]: constantSignal } } = _os.constants;
		const supported = constantSignal !== void 0;
		return {
			name,
			number: supported ? constantSignal : defaultNumber,
			description,
			supported,
			action,
			forced,
			standard
		};
	};
}));

// node_modules/human-signals/build/src/main.js
var require_main = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.signalsByNumber = exports.signalsByName = void 0;
	var _os = __require("os");
	var _signals = require_signals$1();
	var _realtime = require_realtime();
	const getSignalsByName = function() {
		return (0, _signals.getSignals)().reduce(getSignalByName, {});
	};
	const getSignalByName = function(signalByNameMemo, { name, number, description, supported, action, forced, standard }) {
		return {
			...signalByNameMemo,
			[name]: {
				name,
				number,
				description,
				supported,
				action,
				forced,
				standard
			}
		};
	};
	const signalsByName = getSignalsByName();
	exports.signalsByName = signalsByName;
	const getSignalsByNumber = function() {
		const signals = (0, _signals.getSignals)();
		const length = _realtime.SIGRTMAX + 1;
		const signalsA = Array.from({ length }, (value, number) => getSignalByNumber(number, signals));
		return Object.assign({}, ...signalsA);
	};
	const getSignalByNumber = function(number, signals) {
		const signal = findSignalByNumber(number, signals);
		if (signal === void 0) return {};
		const { name, description, supported, action, forced, standard } = signal;
		return { [number]: {
			name,
			number,
			description,
			supported,
			action,
			forced,
			standard
		} };
	};
	const findSignalByNumber = function(number, signals) {
		const signal = signals.find(({ name }) => _os.constants.signals[name] === number);
		if (signal !== void 0) return signal;
		return signals.find((signalA) => signalA.number === number);
	};
	const signalsByNumber = getSignalsByNumber();
	exports.signalsByNumber = signalsByNumber;
}));

// node_modules/execa/lib/error.js
var require_error = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const { signalsByName } = require_main();
	const getErrorPrefix = ({ timedOut, timeout, errorCode, signal, signalDescription, exitCode, isCanceled }) => {
		if (timedOut) return `timed out after ${timeout} milliseconds`;
		if (isCanceled) return "was canceled";
		if (errorCode !== void 0) return `failed with ${errorCode}`;
		if (signal !== void 0) return `was killed with ${signal} (${signalDescription})`;
		if (exitCode !== void 0) return `failed with exit code ${exitCode}`;
		return "failed";
	};
	const makeError = ({ stdout, stderr, all, error, signal, exitCode, command, escapedCommand, timedOut, isCanceled, killed, parsed: { options: { timeout } } }) => {
		exitCode = exitCode === null ? void 0 : exitCode;
		signal = signal === null ? void 0 : signal;
		const signalDescription = signal === void 0 ? void 0 : signalsByName[signal].description;
		const errorCode = error && error.code;
		const execaMessage = `Command ${getErrorPrefix({
			timedOut,
			timeout,
			errorCode,
			signal,
			signalDescription,
			exitCode,
			isCanceled
		})}: ${command}`;
		const isError = Object.prototype.toString.call(error) === "[object Error]";
		const shortMessage = isError ? `${execaMessage}\n${error.message}` : execaMessage;
		const message = [
			shortMessage,
			stderr,
			stdout
		].filter(Boolean).join("\n");
		if (isError) {
			error.originalMessage = error.message;
			error.message = message;
		} else error = new Error(message);
		error.shortMessage = shortMessage;
		error.command = command;
		error.escapedCommand = escapedCommand;
		error.exitCode = exitCode;
		error.signal = signal;
		error.signalDescription = signalDescription;
		error.stdout = stdout;
		error.stderr = stderr;
		if (all !== void 0) error.all = all;
		if ("bufferedData" in error) delete error.bufferedData;
		error.failed = true;
		error.timedOut = Boolean(timedOut);
		error.isCanceled = isCanceled;
		error.killed = killed && !timedOut;
		return error;
	};
	module.exports = makeError;
}));

// node_modules/execa/lib/stdio.js
var require_stdio = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const aliases = [
		"stdin",
		"stdout",
		"stderr"
	];
	const hasAlias = (options) => aliases.some((alias) => options[alias] !== void 0);
	const normalizeStdio = (options) => {
		if (!options) return;
		const { stdio } = options;
		if (stdio === void 0) return aliases.map((alias) => options[alias]);
		if (hasAlias(options)) throw new Error(`It's not possible to provide \`stdio\` in combination with one of ${aliases.map((alias) => `\`${alias}\``).join(", ")}`);
		if (typeof stdio === "string") return stdio;
		if (!Array.isArray(stdio)) throw new TypeError(`Expected \`stdio\` to be of type \`string\` or \`Array\`, got \`${typeof stdio}\``);
		const length = Math.max(stdio.length, aliases.length);
		return Array.from({ length }, (value, index) => stdio[index]);
	};
	module.exports = normalizeStdio;
	module.exports.node = (options) => {
		const stdio = normalizeStdio(options);
		if (stdio === "ipc") return "ipc";
		if (stdio === void 0 || typeof stdio === "string") return [
			stdio,
			stdio,
			stdio,
			"ipc"
		];
		if (stdio.includes("ipc")) return stdio;
		return [...stdio, "ipc"];
	};
}));

// node_modules/signal-exit/signals.js
var require_signals = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = [
		"SIGABRT",
		"SIGALRM",
		"SIGHUP",
		"SIGINT",
		"SIGTERM"
	];
	if (process.platform !== "win32") module.exports.push("SIGVTALRM", "SIGXCPU", "SIGXFSZ", "SIGUSR2", "SIGTRAP", "SIGSYS", "SIGQUIT", "SIGIOT");
	if (process.platform === "linux") module.exports.push("SIGIO", "SIGPOLL", "SIGPWR", "SIGSTKFLT", "SIGUNUSED");
}));

// node_modules/signal-exit/index.js
var require_signal_exit = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var process = global.process;
	const processOk = function(process) {
		return process && typeof process === "object" && typeof process.removeListener === "function" && typeof process.emit === "function" && typeof process.reallyExit === "function" && typeof process.listeners === "function" && typeof process.kill === "function" && typeof process.pid === "number" && typeof process.on === "function";
	};
	/* istanbul ignore if */
	if (!processOk(process)) module.exports = function() {
		return function() {};
	};
	else {
		var assert = __require("assert");
		var signals = require_signals();
		var isWin = /^win/i.test(process.platform);
		var EE = __require("events");
		/* istanbul ignore if */
		if (typeof EE !== "function") EE = EE.EventEmitter;
		var emitter;
		if (process.__signal_exit_emitter__) emitter = process.__signal_exit_emitter__;
		else {
			emitter = process.__signal_exit_emitter__ = new EE();
			emitter.count = 0;
			emitter.emitted = {};
		}
		if (!emitter.infinite) {
			emitter.setMaxListeners(1e400);
			emitter.infinite = true;
		}
		module.exports = function(cb, opts) {
			/* istanbul ignore if */
			if (!processOk(global.process)) return function() {};
			assert.equal(typeof cb, "function", "a callback must be provided for exit handler");
			if (loaded === false) load();
			var ev = "exit";
			if (opts && opts.alwaysLast) ev = "afterexit";
			var remove = function() {
				emitter.removeListener(ev, cb);
				if (emitter.listeners("exit").length === 0 && emitter.listeners("afterexit").length === 0) unload();
			};
			emitter.on(ev, cb);
			return remove;
		};
		var unload = function unload() {
			if (!loaded || !processOk(global.process)) return;
			loaded = false;
			signals.forEach(function(sig) {
				try {
					process.removeListener(sig, sigListeners[sig]);
				} catch (er) {}
			});
			process.emit = originalProcessEmit;
			process.reallyExit = originalProcessReallyExit;
			emitter.count -= 1;
		};
		module.exports.unload = unload;
		var emit = function emit(event, code, signal) {
			/* istanbul ignore if */
			if (emitter.emitted[event]) return;
			emitter.emitted[event] = true;
			emitter.emit(event, code, signal);
		};
		var sigListeners = {};
		signals.forEach(function(sig) {
			sigListeners[sig] = function listener() {
				/* istanbul ignore if */
				if (!processOk(global.process)) return;
				if (process.listeners(sig).length === emitter.count) {
					unload();
					emit("exit", null, sig);
					/* istanbul ignore next */
					emit("afterexit", null, sig);
					/* istanbul ignore next */
					if (isWin && sig === "SIGHUP") sig = "SIGINT";
					/* istanbul ignore next */
					process.kill(process.pid, sig);
				}
			};
		});
		module.exports.signals = function() {
			return signals;
		};
		var loaded = false;
		var load = function load() {
			if (loaded || !processOk(global.process)) return;
			loaded = true;
			emitter.count += 1;
			signals = signals.filter(function(sig) {
				try {
					process.on(sig, sigListeners[sig]);
					return true;
				} catch (er) {
					return false;
				}
			});
			process.emit = processEmit;
			process.reallyExit = processReallyExit;
		};
		module.exports.load = load;
		var originalProcessReallyExit = process.reallyExit;
		var processReallyExit = function processReallyExit(code) {
			/* istanbul ignore if */
			if (!processOk(global.process)) return;
			process.exitCode = code || /* istanbul ignore next */ 0;
			emit("exit", process.exitCode, null);
			/* istanbul ignore next */
			emit("afterexit", process.exitCode, null);
			/* istanbul ignore next */
			originalProcessReallyExit.call(process, process.exitCode);
		};
		var originalProcessEmit = process.emit;
		var processEmit = function processEmit(ev, arg) {
			if (ev === "exit" && processOk(global.process)) {
				/* istanbul ignore else */
				if (arg !== void 0) process.exitCode = arg;
				var ret = originalProcessEmit.apply(this, arguments);
				/* istanbul ignore next */
				emit("exit", process.exitCode, null);
				/* istanbul ignore next */
				emit("afterexit", process.exitCode, null);
				/* istanbul ignore next */
				return ret;
			} else return originalProcessEmit.apply(this, arguments);
		};
	}
}));

// node_modules/execa/lib/kill.js
var require_kill = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const os = __require("os");
	const onExit = require_signal_exit();
	const DEFAULT_FORCE_KILL_TIMEOUT = 5e3;
	const spawnedKill = (kill, signal = "SIGTERM", options = {}) => {
		const killResult = kill(signal);
		setKillTimeout(kill, signal, options, killResult);
		return killResult;
	};
	const setKillTimeout = (kill, signal, options, killResult) => {
		if (!shouldForceKill(signal, options, killResult)) return;
		const timeout = getForceKillAfterTimeout(options);
		const t = setTimeout(() => {
			kill("SIGKILL");
		}, timeout);
		// istanbul ignore else
		if (t.unref) t.unref();
	};
	const shouldForceKill = (signal, { forceKillAfterTimeout }, killResult) => {
		return isSigterm(signal) && forceKillAfterTimeout !== false && killResult;
	};
	const isSigterm = (signal) => {
		return signal === os.constants.signals.SIGTERM || typeof signal === "string" && signal.toUpperCase() === "SIGTERM";
	};
	const getForceKillAfterTimeout = ({ forceKillAfterTimeout = true }) => {
		if (forceKillAfterTimeout === true) return DEFAULT_FORCE_KILL_TIMEOUT;
		if (!Number.isFinite(forceKillAfterTimeout) || forceKillAfterTimeout < 0) throw new TypeError(`Expected the \`forceKillAfterTimeout\` option to be a non-negative integer, got \`${forceKillAfterTimeout}\` (${typeof forceKillAfterTimeout})`);
		return forceKillAfterTimeout;
	};
	const spawnedCancel = (spawned, context) => {
		if (spawned.kill()) context.isCanceled = true;
	};
	const timeoutKill = (spawned, signal, reject) => {
		spawned.kill(signal);
		reject(Object.assign(/* @__PURE__ */ new Error("Timed out"), {
			timedOut: true,
			signal
		}));
	};
	const setupTimeout = (spawned, { timeout, killSignal = "SIGTERM" }, spawnedPromise) => {
		if (timeout === 0 || timeout === void 0) return spawnedPromise;
		let timeoutId;
		const timeoutPromise = new Promise((resolve, reject) => {
			timeoutId = setTimeout(() => {
				timeoutKill(spawned, killSignal, reject);
			}, timeout);
		});
		const safeSpawnedPromise = spawnedPromise.finally(() => {
			clearTimeout(timeoutId);
		});
		return Promise.race([timeoutPromise, safeSpawnedPromise]);
	};
	const validateTimeout = ({ timeout }) => {
		if (timeout !== void 0 && (!Number.isFinite(timeout) || timeout < 0)) throw new TypeError(`Expected the \`timeout\` option to be a non-negative integer, got \`${timeout}\` (${typeof timeout})`);
	};
	const setExitHandler = async (spawned, { cleanup, detached }, timedPromise) => {
		if (!cleanup || detached) return timedPromise;
		const removeExitHandler = onExit(() => {
			spawned.kill();
		});
		return timedPromise.finally(() => {
			removeExitHandler();
		});
	};
	module.exports = {
		spawnedKill,
		spawnedCancel,
		setupTimeout,
		validateTimeout,
		setExitHandler
	};
}));

// node_modules/is-stream/index.js
var require_is_stream = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const isStream = (stream) => stream !== null && typeof stream === "object" && typeof stream.pipe === "function";
	isStream.writable = (stream) => isStream(stream) && stream.writable !== false && typeof stream._write === "function" && typeof stream._writableState === "object";
	isStream.readable = (stream) => isStream(stream) && stream.readable !== false && typeof stream._read === "function" && typeof stream._readableState === "object";
	isStream.duplex = (stream) => isStream.writable(stream) && isStream.readable(stream);
	isStream.transform = (stream) => isStream.duplex(stream) && typeof stream._transform === "function";
	module.exports = isStream;
}));

// node_modules/get-stream/buffer-stream.js
var require_buffer_stream = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const { PassThrough: PassThroughStream } = __require("stream");
	module.exports = (options) => {
		options = { ...options };
		const { array } = options;
		let { encoding } = options;
		const isBuffer = encoding === "buffer";
		let objectMode = false;
		if (array) objectMode = !(encoding || isBuffer);
		else encoding = encoding || "utf8";
		if (isBuffer) encoding = null;
		const stream = new PassThroughStream({ objectMode });
		if (encoding) stream.setEncoding(encoding);
		let length = 0;
		const chunks = [];
		stream.on("data", (chunk) => {
			chunks.push(chunk);
			if (objectMode) length = chunks.length;
			else length += chunk.length;
		});
		stream.getBufferedValue = () => {
			if (array) return chunks;
			return isBuffer ? Buffer.concat(chunks, length) : chunks.join("");
		};
		stream.getBufferedLength = () => length;
		return stream;
	};
}));

// node_modules/get-stream/index.js
var require_get_stream = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const { constants: BufferConstants } = __require("buffer");
	const stream = __require("stream");
	const { promisify } = __require("util");
	const bufferStream = require_buffer_stream();
	const streamPipelinePromisified = promisify(stream.pipeline);
	var MaxBufferError = class extends Error {
		constructor() {
			super("maxBuffer exceeded");
			this.name = "MaxBufferError";
		}
	};
	async function getStream(inputStream, options) {
		if (!inputStream) throw new Error("Expected a stream");
		options = {
			maxBuffer: 1e400,
			...options
		};
		const { maxBuffer } = options;
		const stream = bufferStream(options);
		await new Promise((resolve, reject) => {
			const rejectPromise = (error) => {
				if (error && stream.getBufferedLength() <= BufferConstants.MAX_LENGTH) error.bufferedData = stream.getBufferedValue();
				reject(error);
			};
			(async () => {
				try {
					await streamPipelinePromisified(inputStream, stream);
					resolve();
				} catch (error) {
					rejectPromise(error);
				}
			})();
			stream.on("data", () => {
				if (stream.getBufferedLength() > maxBuffer) rejectPromise(new MaxBufferError());
			});
		});
		return stream.getBufferedValue();
	}
	module.exports = getStream;
	module.exports.buffer = (stream, options) => getStream(stream, {
		...options,
		encoding: "buffer"
	});
	module.exports.array = (stream, options) => getStream(stream, {
		...options,
		array: true
	});
	module.exports.MaxBufferError = MaxBufferError;
}));

// node_modules/merge-stream/index.js
var require_merge_stream = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const { PassThrough } = __require("stream");
	module.exports = function() {
		var sources = [];
		var output = new PassThrough({ objectMode: true });
		output.setMaxListeners(0);
		output.add = add;
		output.isEmpty = isEmpty;
		output.on("unpipe", remove);
		Array.prototype.slice.call(arguments).forEach(add);
		return output;
		function add(source) {
			if (Array.isArray(source)) {
				source.forEach(add);
				return this;
			}
			sources.push(source);
			source.once("end", remove.bind(null, source));
			source.once("error", output.emit.bind(output, "error"));
			source.pipe(output, { end: false });
			return this;
		}
		function isEmpty() {
			return sources.length == 0;
		}
		function remove(source) {
			sources = sources.filter(function(it) {
				return it !== source;
			});
			if (!sources.length && output.readable) output.end();
		}
	};
}));

// node_modules/execa/lib/stream.js
var require_stream = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const isStream = require_is_stream();
	const getStream = require_get_stream();
	const mergeStream = require_merge_stream();
	const handleInput = (spawned, input) => {
		if (input === void 0 || spawned.stdin === void 0) return;
		if (isStream(input)) input.pipe(spawned.stdin);
		else spawned.stdin.end(input);
	};
	const makeAllStream = (spawned, { all }) => {
		if (!all || !spawned.stdout && !spawned.stderr) return;
		const mixed = mergeStream();
		if (spawned.stdout) mixed.add(spawned.stdout);
		if (spawned.stderr) mixed.add(spawned.stderr);
		return mixed;
	};
	const getBufferedData = async (stream, streamPromise) => {
		if (!stream) return;
		stream.destroy();
		try {
			return await streamPromise;
		} catch (error) {
			return error.bufferedData;
		}
	};
	const getStreamPromise = (stream, { encoding, buffer, maxBuffer }) => {
		if (!stream || !buffer) return;
		if (encoding) return getStream(stream, {
			encoding,
			maxBuffer
		});
		return getStream.buffer(stream, { maxBuffer });
	};
	const getSpawnedResult = async ({ stdout, stderr, all }, { encoding, buffer, maxBuffer }, processDone) => {
		const stdoutPromise = getStreamPromise(stdout, {
			encoding,
			buffer,
			maxBuffer
		});
		const stderrPromise = getStreamPromise(stderr, {
			encoding,
			buffer,
			maxBuffer
		});
		const allPromise = getStreamPromise(all, {
			encoding,
			buffer,
			maxBuffer: maxBuffer * 2
		});
		try {
			return await Promise.all([
				processDone,
				stdoutPromise,
				stderrPromise,
				allPromise
			]);
		} catch (error) {
			return Promise.all([
				{
					error,
					signal: error.signal,
					timedOut: error.timedOut
				},
				getBufferedData(stdout, stdoutPromise),
				getBufferedData(stderr, stderrPromise),
				getBufferedData(all, allPromise)
			]);
		}
	};
	const validateInputSync = ({ input }) => {
		if (isStream(input)) throw new TypeError("The `input` option cannot be a stream in sync mode");
	};
	module.exports = {
		handleInput,
		makeAllStream,
		getSpawnedResult,
		validateInputSync
	};
}));

// node_modules/execa/lib/promise.js
var require_promise = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const nativePromisePrototype = (async () => {})().constructor.prototype;
	const descriptors = [
		"then",
		"catch",
		"finally"
	].map((property) => [property, Reflect.getOwnPropertyDescriptor(nativePromisePrototype, property)]);
	const mergePromise = (spawned, promise) => {
		for (const [property, descriptor] of descriptors) {
			const value = typeof promise === "function" ? (...args) => Reflect.apply(descriptor.value, promise(), args) : descriptor.value.bind(promise);
			Reflect.defineProperty(spawned, property, {
				...descriptor,
				value
			});
		}
		return spawned;
	};
	const getSpawnedPromise = (spawned) => {
		return new Promise((resolve, reject) => {
			spawned.on("exit", (exitCode, signal) => {
				resolve({
					exitCode,
					signal
				});
			});
			spawned.on("error", (error) => {
				reject(error);
			});
			if (spawned.stdin) spawned.stdin.on("error", (error) => {
				reject(error);
			});
		});
	};
	module.exports = {
		mergePromise,
		getSpawnedPromise
	};
}));

// node_modules/execa/lib/command.js
var require_command = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const normalizeArgs = (file, args = []) => {
		if (!Array.isArray(args)) return [file];
		return [file, ...args];
	};
	const NO_ESCAPE_REGEXP = /^[\w.-]+$/;
	const DOUBLE_QUOTES_REGEXP = /"/g;
	const escapeArg = (arg) => {
		if (typeof arg !== "string" || NO_ESCAPE_REGEXP.test(arg)) return arg;
		return `"${arg.replace(DOUBLE_QUOTES_REGEXP, "\\\"")}"`;
	};
	const joinCommand = (file, args) => {
		return normalizeArgs(file, args).join(" ");
	};
	const getEscapedCommand = (file, args) => {
		return normalizeArgs(file, args).map((arg) => escapeArg(arg)).join(" ");
	};
	const SPACES_REGEXP = / +/g;
	const parseCommand = (command) => {
		const tokens = [];
		for (const token of command.trim().split(SPACES_REGEXP)) {
			const previousToken = tokens[tokens.length - 1];
			if (previousToken && previousToken.endsWith("\\")) tokens[tokens.length - 1] = `${previousToken.slice(0, -1)} ${token}`;
			else tokens.push(token);
		}
		return tokens;
	};
	module.exports = {
		joinCommand,
		getEscapedCommand,
		parseCommand
	};
}));

// node_modules/execa/index.js
var require_execa = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const path = __require("path");
	const childProcess = __require("child_process");
	const crossSpawn = require_cross_spawn();
	const stripFinalNewline = require_strip_final_newline();
	const npmRunPath = require_npm_run_path();
	const onetime = require_onetime();
	const makeError = require_error();
	const normalizeStdio = require_stdio();
	const { spawnedKill, spawnedCancel, setupTimeout, validateTimeout, setExitHandler } = require_kill();
	const { handleInput, getSpawnedResult, makeAllStream, validateInputSync } = require_stream();
	const { mergePromise, getSpawnedPromise } = require_promise();
	const { joinCommand, parseCommand, getEscapedCommand } = require_command();
	const DEFAULT_MAX_BUFFER = 1e8;
	const getEnv = ({ env: envOption, extendEnv, preferLocal, localDir, execPath }) => {
		const env = extendEnv ? {
			...process.env,
			...envOption
		} : envOption;
		if (preferLocal) return npmRunPath.env({
			env,
			cwd: localDir,
			execPath
		});
		return env;
	};
	const handleArguments = (file, args, options = {}) => {
		const parsed = crossSpawn._parse(file, args, options);
		file = parsed.command;
		args = parsed.args;
		options = parsed.options;
		options = {
			maxBuffer: DEFAULT_MAX_BUFFER,
			buffer: true,
			stripFinalNewline: true,
			extendEnv: true,
			preferLocal: false,
			localDir: options.cwd || process.cwd(),
			execPath: process.execPath,
			encoding: "utf8",
			reject: true,
			cleanup: true,
			all: false,
			windowsHide: true,
			...options
		};
		options.env = getEnv(options);
		options.stdio = normalizeStdio(options);
		if (process.platform === "win32" && path.basename(file, ".exe") === "cmd") args.unshift("/q");
		return {
			file,
			args,
			options,
			parsed
		};
	};
	const handleOutput = (options, value, error) => {
		if (typeof value !== "string" && !Buffer.isBuffer(value)) return error === void 0 ? void 0 : "";
		if (options.stripFinalNewline) return stripFinalNewline(value);
		return value;
	};
	const execa = (file, args, options) => {
		const parsed = handleArguments(file, args, options);
		const command = joinCommand(file, args);
		const escapedCommand = getEscapedCommand(file, args);
		validateTimeout(parsed.options);
		let spawned;
		try {
			spawned = childProcess.spawn(parsed.file, parsed.args, parsed.options);
		} catch (error) {
			const dummySpawned = new childProcess.ChildProcess();
			const errorPromise = Promise.reject(makeError({
				error,
				stdout: "",
				stderr: "",
				all: "",
				command,
				escapedCommand,
				parsed,
				timedOut: false,
				isCanceled: false,
				killed: false
			}));
			return mergePromise(dummySpawned, errorPromise);
		}
		const spawnedPromise = getSpawnedPromise(spawned);
		const timedPromise = setupTimeout(spawned, parsed.options, spawnedPromise);
		const processDone = setExitHandler(spawned, parsed.options, timedPromise);
		const context = { isCanceled: false };
		spawned.kill = spawnedKill.bind(null, spawned.kill.bind(spawned));
		spawned.cancel = spawnedCancel.bind(null, spawned, context);
		const handlePromise = async () => {
			const [{ error, exitCode, signal, timedOut }, stdoutResult, stderrResult, allResult] = await getSpawnedResult(spawned, parsed.options, processDone);
			const stdout = handleOutput(parsed.options, stdoutResult);
			const stderr = handleOutput(parsed.options, stderrResult);
			const all = handleOutput(parsed.options, allResult);
			if (error || exitCode !== 0 || signal !== null) {
				const returnedError = makeError({
					error,
					exitCode,
					signal,
					stdout,
					stderr,
					all,
					command,
					escapedCommand,
					parsed,
					timedOut,
					isCanceled: context.isCanceled,
					killed: spawned.killed
				});
				if (!parsed.options.reject) return returnedError;
				throw returnedError;
			}
			return {
				command,
				escapedCommand,
				exitCode: 0,
				stdout,
				stderr,
				all,
				failed: false,
				timedOut: false,
				isCanceled: false,
				killed: false
			};
		};
		const handlePromiseOnce = onetime(handlePromise);
		handleInput(spawned, parsed.options.input);
		spawned.all = makeAllStream(spawned, parsed.options);
		return mergePromise(spawned, handlePromiseOnce);
	};
	module.exports = execa;
	module.exports.sync = (file, args, options) => {
		const parsed = handleArguments(file, args, options);
		const command = joinCommand(file, args);
		const escapedCommand = getEscapedCommand(file, args);
		validateInputSync(parsed.options);
		let result;
		try {
			result = childProcess.spawnSync(parsed.file, parsed.args, parsed.options);
		} catch (error) {
			throw makeError({
				error,
				stdout: "",
				stderr: "",
				all: "",
				command,
				escapedCommand,
				parsed,
				timedOut: false,
				isCanceled: false,
				killed: false
			});
		}
		const stdout = handleOutput(parsed.options, result.stdout, result.error);
		const stderr = handleOutput(parsed.options, result.stderr, result.error);
		if (result.error || result.status !== 0 || result.signal !== null) {
			const error = makeError({
				stdout,
				stderr,
				error: result.error,
				signal: result.signal,
				exitCode: result.status,
				command,
				escapedCommand,
				parsed,
				timedOut: result.error && result.error.code === "ETIMEDOUT",
				isCanceled: false,
				killed: result.signal !== null
			});
			if (!parsed.options.reject) return error;
			throw error;
		}
		return {
			command,
			escapedCommand,
			exitCode: 0,
			stdout,
			stderr,
			failed: false,
			timedOut: false,
			isCanceled: false,
			killed: false
		};
	};
	module.exports.command = (command, options) => {
		const [file, ...args] = parseCommand(command);
		return execa(file, args, options);
	};
	module.exports.commandSync = (command, options) => {
		const [file, ...args] = parseCommand(command);
		return execa.sync(file, args, options);
	};
	module.exports.node = (scriptPath, args, options = {}) => {
		if (args && !Array.isArray(args) && typeof args === "object") {
			options = args;
			args = [];
		}
		const stdio = normalizeStdio.node(options);
		const defaultExecArgv = process.execArgv.filter((arg) => !arg.startsWith("--inspect"));
		const { nodePath = process.execPath, nodeOptions = defaultExecArgv } = options;
		return execa(nodePath, [
			...nodeOptions,
			scriptPath,
			...Array.isArray(args) ? args : []
		], {
			...options,
			stdin: void 0,
			stdout: void 0,
			stderr: void 0,
			stdio,
			shell: false
		});
	};
}));

// node_modules/@vercel/cli-exec/dist/envpath.js
var require_envpath = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __create = Object.create;
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __getProtoOf = Object.getPrototypeOf;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", {
		value: mod,
		enumerable: true
	}) : target, mod));
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var envpath_exports = {};
	__export(envpath_exports, {
		getEnvPath: () => getEnvPath,
		prependPathEntries: () => prependPathEntries,
		setEnvPath: () => setEnvPath,
		splitPath: () => splitPath
	});
	module.exports = __toCommonJS(envpath_exports);
	var import_node_path = __toESM(__require("node:path"));
	function prependPathEntries(pathValue, directories) {
		const pathParts = pathValue.split(import_node_path.default.delimiter).filter(Boolean);
		const prepended = [];
		for (const directory of directories) if (!pathParts.includes(directory) && !prepended.includes(directory)) prepended.push(directory);
		if (prepended.length === 0) return pathValue;
		return pathValue === "" || pathValue === import_node_path.default.delimiter ? `${prepended.join(import_node_path.default.delimiter)}${pathValue}` : [...prepended, pathValue].join(import_node_path.default.delimiter);
	}
	function splitPath(pathValue) {
		return pathValue.split(import_node_path.default.delimiter).filter(Boolean);
	}
	function getEnvPath(env = process.env) {
		if (process.platform !== "win32") return env.PATH ?? "";
		const pathKeys = Object.keys(env).filter((key) => key.toLowerCase() === "path");
		for (let index = pathKeys.length - 1; index >= 0; index--) {
			const value = env[pathKeys[index]];
			if (value !== void 0) return value;
		}
		return "";
	}
	function setEnvPath(env = process.env, pathValue) {
		if (process.platform !== "win32") return {
			...env,
			PATH: pathValue
		};
		const normalizedEnv = { ...env };
		for (const key of Object.keys(normalizedEnv)) if (key !== "PATH" && key.toLowerCase() === "path") delete normalizedEnv[key];
		normalizedEnv.PATH = pathValue;
		return normalizedEnv;
	}
	0 && (module.exports = {
		getEnvPath,
		prependPathEntries,
		setEnvPath,
		splitPath
	});
}));

// node_modules/@vercel/cli-exec/dist/errutils.js
var require_errutils = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var errutils_exports = {};
	__export(errutils_exports, {
		getErrorMessage: () => getErrorMessage,
		isMissingPathError: () => isMissingPathError
	});
	module.exports = __toCommonJS(errutils_exports);
	function getErrorMessage(error) {
		if (error instanceof Error) return error.message;
		return String(error);
	}
	function isMissingPathError(error) {
		return typeof error === "object" && error !== null && "code" in error && (error.code === "ENOENT" || error.code === "ENOTDIR");
	}
	0 && (module.exports = {
		getErrorMessage,
		isMissingPathError
	});
}));

// node_modules/@vercel/cli-exec/dist/fsutils.js
var require_fsutils = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __create = Object.create;
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __getProtoOf = Object.getPrototypeOf;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", {
		value: mod,
		enumerable: true
	}) : target, mod));
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var fsutils_exports = {};
	__export(fsutils_exports, {
		getCanonicalPath: () => getCanonicalPath,
		getCommandBase: () => getCommandBase,
		getDirectoriesBetween: () => getDirectoriesBetween,
		isNodeScript: () => isNodeScript,
		isSubpath: () => isSubpath,
		statIfExists: () => statIfExists
	});
	module.exports = __toCommonJS(fsutils_exports);
	var import_promises = __require("node:fs/promises");
	var import_node_path = __toESM(__require("node:path"));
	var import_errutils = require_errutils();
	async function getCanonicalPath(filePath) {
		try {
			return await (0, import_promises.realpath)(filePath);
		} catch {
			return filePath;
		}
	}
	function getDirectoriesBetween(parent, child) {
		const directories = [];
		let current = import_node_path.default.resolve(child);
		const resolvedParent = import_node_path.default.resolve(parent);
		while (true) {
			directories.push(current);
			if (current === resolvedParent) return directories.reverse();
			const next = import_node_path.default.dirname(current);
			if (next === current) return [];
			current = next;
		}
	}
	async function statIfExists(filePath) {
		try {
			return { stats: await (0, import_promises.stat)(filePath) };
		} catch (error) {
			if ((0, import_errutils.isMissingPathError)(error)) return { missing: true };
			return { reason: `could not inspect: ${(0, import_errutils.getErrorMessage)(error)}` };
		}
	}
	function isNodeScript(filePath) {
		return [
			".js",
			".cjs",
			".mjs"
		].includes(import_node_path.default.extname(filePath));
	}
	function isSubpath(parent, child) {
		const relativePath = import_node_path.default.relative(parent, child);
		return relativePath === "" || relativePath !== "" && !relativePath.startsWith("..") && !import_node_path.default.isAbsolute(relativePath);
	}
	function getCommandBase(command) {
		const extension = import_node_path.default.extname(command).toLowerCase();
		if (process.platform === "win32" && [".cmd", ".exe"].includes(extension)) return import_node_path.default.basename(command, extension);
		return import_node_path.default.basename(command);
	}
	0 && (module.exports = {
		getCanonicalPath,
		getCommandBase,
		getDirectoriesBetween,
		isNodeScript,
		isSubpath,
		statIfExists
	});
}));

// node_modules/@vercel/cli-exec/dist/safety.js
var require_safety = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __create = Object.create;
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __getProtoOf = Object.getPrototypeOf;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", {
		value: mod,
		enumerable: true
	}) : target, mod));
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var safety_exports = {};
	__export(safety_exports, {
		getSkippedNodeModulesReason: () => getSkippedNodeModulesReason,
		getUnsafeDirectoryReason: () => getUnsafeDirectoryReason,
		getUnsafePackageBinReason: () => getUnsafePackageBinReason,
		getUnsafePackageDirectoryReason: () => getUnsafePackageDirectoryReason,
		getUnsafePackageFileReason: () => getUnsafePackageFileReason,
		getUnsafeStatsReason: () => getUnsafeStatsReason
	});
	module.exports = __toCommonJS(safety_exports);
	var import_promises = __require("node:fs/promises");
	var import_node_path = __toESM(__require("node:path"));
	var import_errutils = require_errutils();
	var import_fsutils = require_fsutils();
	async function getSkippedNodeModulesReason(nodeModulesDirectory, parentDirectories) {
		const parentDirectory = import_node_path.default.dirname(nodeModulesDirectory);
		parentDirectories ??= [parentDirectory];
		for (const directory of parentDirectories) {
			let unsafeParentReason;
			try {
				unsafeParentReason = await getUnsafeDirectoryReason(directory);
			} catch (error) {
				unsafeParentReason = `could not inspect: ${(0, import_errutils.getErrorMessage)(error)}`;
			}
			if (unsafeParentReason) return `${directory} is ${unsafeParentReason}`;
		}
		const result = await (0, import_fsutils.statIfExists)(nodeModulesDirectory);
		if ("missing" in result) return null;
		if ("reason" in result) return result.reason;
		if (!result.stats.isDirectory()) return "not a directory";
		const unsafeNodeModulesReason = getUnsafeStatsReason(result.stats);
		if (unsafeNodeModulesReason) return unsafeNodeModulesReason;
		return await getSkippedLocalBinDirectoryReason(import_node_path.default.join(nodeModulesDirectory, ".bin"));
	}
	async function getSkippedLocalBinDirectoryReason(localBinDirectory) {
		const result = await (0, import_fsutils.statIfExists)(localBinDirectory);
		if ("missing" in result) return null;
		if ("reason" in result) return `${localBinDirectory} ${result.reason}`;
		if (!result.stats.isDirectory()) return `${localBinDirectory} is not a directory`;
		const unsafeLocalBinReason = getUnsafeStatsReason(result.stats);
		return unsafeLocalBinReason ? `${localBinDirectory} is ${unsafeLocalBinReason}` : null;
	}
	async function getUnsafePackageBinReason(nodeModulesDirectory, packageDirectory, binPath) {
		const unsafePackageDirectoryReason = await getUnsafePackageDirectoryReason(nodeModulesDirectory, packageDirectory);
		if (unsafePackageDirectoryReason) return unsafePackageDirectoryReason;
		return await getUnsafePackageFileReason(packageDirectory, binPath);
	}
	async function getUnsafePackageDirectoryReason(nodeModulesDirectory, packageDirectory) {
		const directoriesToCheck = (0, import_fsutils.getDirectoriesBetween)(nodeModulesDirectory, packageDirectory);
		if (directoriesToCheck.length === 0) return `${packageDirectory} resolves outside local node_modules`;
		for (const directory of directoriesToCheck) {
			const reason = await getUnsafeDirectoryReason(directory);
			if (reason) return `${directory} is ${reason}`;
		}
		return null;
	}
	async function getUnsafePackageFileReason(packageDirectory, filePath) {
		const directoriesToCheck = (0, import_fsutils.getDirectoriesBetween)(packageDirectory, import_node_path.default.dirname(filePath));
		if (directoriesToCheck.length === 0) return `${filePath} resolves outside package`;
		for (const directory of directoriesToCheck) {
			const reason2 = await getUnsafeDirectoryReason(directory);
			if (reason2) return `${directory} is ${reason2}`;
		}
		const reason = await getUnsafeFileReason(filePath);
		return reason ? `${filePath} is ${reason}` : null;
	}
	async function getUnsafeDirectoryReason(directory) {
		const stats = await (0, import_promises.stat)(directory);
		if (!stats.isDirectory()) return "not a directory";
		return getUnsafeStatsReason(stats);
	}
	async function getUnsafeFileReason(filePath) {
		const stats = await (0, import_promises.stat)(filePath);
		if (!stats.isFile()) return "not a file";
		return getUnsafeStatsReason(stats);
	}
	function getUnsafeStatsReason(stats) {
		const getuid = process.geteuid ?? process.getuid;
		if (typeof getuid !== "function") return null;
		const uid = getuid();
		if ((stats.mode & 18) !== 0) {
			if ((stats.mode & 2) !== 0) return "world-writable";
			return "group-writable";
		}
		if (stats.uid !== uid) return `owned by uid ${stats.uid}, current uid is ${uid}`;
		return null;
	}
	0 && (module.exports = {
		getSkippedNodeModulesReason,
		getUnsafeDirectoryReason,
		getUnsafePackageBinReason,
		getUnsafePackageDirectoryReason,
		getUnsafePackageFileReason,
		getUnsafeStatsReason
	});
}));

// node_modules/@vercel/cli-exec/dist/lookup.js
var require_lookup = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __create = Object.create;
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __getProtoOf = Object.getPrototypeOf;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", {
		value: mod,
		enumerable: true
	}) : target, mod));
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var lookup_exports = {};
	__export(lookup_exports, {
		clearCachedCliInvocation: () => clearCachedCliInvocation,
		clearVercelCliLookupCache: () => clearVercelCliLookupCache,
		findVercelCli: () => findVercelCli,
		getLocalBinSearch: () => getLocalBinSearch,
		resolveCachedCliInvocation: () => resolveCachedCliInvocation,
		stripCheckoutPathEntries: () => stripCheckoutPathEntries,
		toVercelCliInvocation: () => toVercelCliInvocation
	});
	module.exports = __toCommonJS(lookup_exports);
	var import_promises = __require("node:fs/promises");
	var import_node_path = __toESM(__require("node:path"));
	var import_envpath = require_envpath();
	var import_errutils = require_errutils();
	var import_fsutils = require_fsutils();
	var import_safety = require_safety();
	const cliInvocationCache = /* @__PURE__ */ new Map();
	async function findVercelCli(options = {}) {
		const resolution = await resolveCachedCliInvocation(import_node_path.default.resolve(options.cwd ?? process.cwd()), options.path ?? (0, import_envpath.getEnvPath)(process.env), options.localBin !== false);
		return resolution.found ? toVercelCliInvocation(resolution) : null;
	}
	function resolveCachedCliInvocation(cwd, pathValue, localBin = true) {
		const cacheKey = getCliInvocationCacheKey(cwd, pathValue, localBin);
		if (cliInvocationCache.has(cacheKey)) return cliInvocationCache.get(cacheKey);
		const resolution = resolveCliInvocation(cwd, pathValue, localBin).catch((error) => {
			cliInvocationCache.delete(cacheKey);
			throw error;
		});
		cliInvocationCache.set(cacheKey, resolution);
		return resolution;
	}
	function toVercelCliInvocation(resolution) {
		return {
			command: resolution.command,
			commandArgs: resolution.commandArgs,
			source: resolution.source
		};
	}
	function clearVercelCliLookupCache() {
		cliInvocationCache.clear();
	}
	function clearCachedCliInvocation(cwd, pathValue, localBin = true) {
		cliInvocationCache.delete(getCliInvocationCacheKey(cwd, pathValue, localBin));
	}
	async function resolveCliInvocation(cwd, pathValue, localBin) {
		const localBinSearch = await getLocalBinSearch(cwd);
		const trustedLocalBins = localBin ? localBinSearch : {
			directories: [],
			diagnostics: localBinSearch.diagnostics
		};
		const diagnostics = {
			localBinSearch: localBinSearch.diagnostics,
			skippedLocalBins: []
		};
		let resolvedPath = (0, import_envpath.prependPathEntries)(pathValue, trustedLocalBins.directories);
		if (!localBin) {
			const stripped = await stripCheckoutPathEntries(cwd, pathValue, localBinSearch.diagnostics);
			resolvedPath = stripped.pathValue;
			for (const skipped of stripped.skippedEntries) recordSkippedLocalBin(diagnostics, skipped.directory, skipped.reason);
		}
		for (const command of getVercelCommandNames()) {
			const resolvedCommand = await findCommandInPath(command, resolvedPath, cwd, trustedLocalBins, diagnostics);
			if (!resolvedCommand) continue;
			if ((0, import_fsutils.isNodeScript)(resolvedCommand.realPath)) return {
				found: true,
				command: process.execPath,
				commandArgs: [resolvedCommand.realPath],
				source: resolvedCommand.source,
				diagnostics
			};
			return {
				found: true,
				command: resolvedCommand.realPath,
				commandArgs: [],
				source: resolvedCommand.source,
				diagnostics
			};
		}
		return {
			found: false,
			diagnostics
		};
	}
	async function findCommandInPath(command, pathValue, cwd, localBinSearch, diagnostics) {
		for (const directory of (0, import_envpath.splitPath)(pathValue)) {
			const candidate = getPathCommandCandidate(directory, command, cwd);
			try {
				if (await canAccessCommandCandidate(candidate, localBinSearch, diagnostics)) {
					const resolvedCommand = await resolveCommandCandidate(command, candidate, localBinSearch, diagnostics);
					if (resolvedCommand) return resolvedCommand;
				}
			} catch {}
		}
		return null;
	}
	function getPathCommandCandidate(directory, command, cwd) {
		const candidateDirectory = import_node_path.default.isAbsolute(directory) ? directory : import_node_path.default.resolve(cwd, directory);
		return import_node_path.default.join(candidateDirectory, command);
	}
	async function canAccessCommandCandidate(candidate, localBinSearch, diagnostics) {
		try {
			await (0, import_promises.access)(candidate, process.platform === "win32" ? import_promises.constants.F_OK : import_promises.constants.F_OK | import_promises.constants.X_OK);
			return true;
		} catch (error) {
			if (!(0, import_errutils.isMissingPathError)(error)) await recordInaccessibleLocalBinCandidate(candidate, error, localBinSearch, diagnostics);
			return false;
		}
	}
	async function recordInaccessibleLocalBinCandidate(candidate, error, localBinSearch, diagnostics) {
		const localBinCandidate = await classifyPathLocalBinCandidate(candidate, localBinSearch.directories);
		if (!localBinCandidate) return;
		recordSkippedLocalBin(diagnostics, candidate, "reason" in localBinCandidate ? localBinCandidate.reason : `local bin is not accessible: ${(0, import_errutils.getErrorMessage)(error)}`);
	}
	async function resolveCommandCandidate(command, candidate, localBinSearch, diagnostics) {
		if (!(await (0, import_promises.stat)(candidate)).isFile()) return null;
		const realPath = await (0, import_promises.realpath)(candidate);
		const localBinCandidate = await classifyPathLocalBinCandidate(candidate, localBinSearch.directories);
		if (!localBinCandidate) return {
			realPath,
			source: "path"
		};
		if ("reason" in localBinCandidate) {
			recordSkippedLocalBin(diagnostics, candidate, localBinCandidate.reason);
			return null;
		}
		const localPackageBinResult = await getLocalVercelPackageBin(command, localBinCandidate.directory);
		if ("reason" in localPackageBinResult) {
			recordSkippedLocalBin(diagnostics, candidate, localPackageBinResult.reason);
			return null;
		}
		return {
			realPath: localPackageBinResult.binPath,
			source: "local-bin"
		};
	}
	function recordSkippedLocalBin(diagnostics, candidate, reason) {
		diagnostics.skippedLocalBins.push({
			candidate,
			reason
		});
	}
	function getVercelCommandNames() {
		const commandBases = ["vercel"];
		if (process.platform !== "win32") return commandBases;
		const extensions = [
			".cmd",
			".exe",
			""
		];
		return commandBases.flatMap((command) => extensions.map((extension) => `${command}${extension}`));
	}
	async function getLocalBinSearch(cwd) {
		const searchRoot = await (0, import_fsutils.getCanonicalPath)(import_node_path.default.resolve(cwd));
		const ancestorSearch = await getAncestorDirectorySearch(searchRoot);
		const skippedNodeModules = [];
		const directories = [];
		for (const directory of ancestorSearch.directories) {
			const nodeModulesDirectory = import_node_path.default.join(directory, "node_modules");
			const parentDirectories = ancestorSearch.stopReason === "project-root-marker" ? (0, import_fsutils.getDirectoriesBetween)(ancestorSearch.stoppedAt, directory) : (0, import_fsutils.getDirectoriesBetween)(directory, searchRoot);
			const skippedReason = await (0, import_safety.getSkippedNodeModulesReason)(nodeModulesDirectory, parentDirectories);
			if (skippedReason) {
				skippedNodeModules.push({
					directory: nodeModulesDirectory,
					reason: skippedReason
				});
				continue;
			}
			directories.push(import_node_path.default.join(nodeModulesDirectory, ".bin"));
		}
		return {
			directories,
			diagnostics: {
				searchRoot,
				stoppedAt: ancestorSearch.stoppedAt,
				stopReason: ancestorSearch.stopReason,
				markerPath: ancestorSearch.markerPath,
				skippedNodeModules
			}
		};
	}
	async function stripCheckoutPathEntries(cwd, pathValue, diagnostics) {
		const checkoutRoot = diagnostics.stopReason === "project-root-marker" ? diagnostics.stoppedAt : diagnostics.searchRoot;
		const entries = [];
		const skippedEntries = [];
		for (const entry of (0, import_envpath.splitPath)(pathValue)) {
			const directory = import_node_path.default.resolve(cwd, entry);
			const reason = getSkippedPathEntryReason(entry, directory, await (0, import_fsutils.getCanonicalPath)(directory), checkoutRoot);
			if (reason) skippedEntries.push({
				directory,
				reason
			});
			else entries.push(entry);
		}
		return {
			pathValue: entries.join(import_node_path.default.delimiter),
			skippedEntries
		};
	}
	function getSkippedPathEntryReason(entry, directory, canonicalDirectory, checkoutRoot) {
		if ((0, import_fsutils.isSubpath)(checkoutRoot, canonicalDirectory)) return "PATH entry is inside the project";
		if (isNodeModulesBin(directory) || isNodeModulesBin(canonicalDirectory)) return "PATH entry is a node_modules/.bin directory";
		if (!import_node_path.default.isAbsolute(entry)) return "PATH entry is relative";
		return null;
	}
	function isNodeModulesBin(directory) {
		return import_node_path.default.basename(directory) === ".bin" && import_node_path.default.basename(import_node_path.default.dirname(directory)) === "node_modules";
	}
	async function getAncestorDirectorySearch(cwd) {
		const directories = [];
		let current = import_node_path.default.resolve(cwd);
		while (true) {
			directories.push(current);
			const marker = await getProjectRootMarker(current);
			if (marker) return {
				directories,
				stoppedAt: current,
				stopReason: "project-root-marker",
				markerPath: marker.path
			};
			const parent = import_node_path.default.dirname(current);
			if (parent === current) return {
				directories,
				stoppedAt: current,
				stopReason: "filesystem-root"
			};
			current = parent;
		}
	}
	async function getProjectRootMarker(directory) {
		const gitPath = import_node_path.default.join(directory, ".git");
		try {
			await (0, import_promises.stat)(gitPath);
			return { path: gitPath };
		} catch {}
		return null;
	}
	async function getLocalBinDirectory(filePath, localBinDirectories) {
		const resolvedFilePath = import_node_path.default.resolve(filePath);
		let canonicalFilePath = resolvedFilePath;
		try {
			canonicalFilePath = import_node_path.default.join(await (0, import_promises.realpath)(import_node_path.default.dirname(resolvedFilePath)), import_node_path.default.basename(resolvedFilePath));
		} catch {}
		for (let localBinDirectory of localBinDirectories) {
			try {
				localBinDirectory = await (0, import_promises.realpath)(localBinDirectory);
			} catch {}
			if (canonicalFilePath.startsWith(`${localBinDirectory}${import_node_path.default.sep}`)) return localBinDirectory;
		}
		return null;
	}
	async function getNodeModulesBinDirectory(filePath) {
		const candidateDirectory = import_node_path.default.resolve(import_node_path.default.dirname(filePath));
		const directories = [candidateDirectory];
		try {
			const canonicalDirectory = await (0, import_promises.realpath)(candidateDirectory);
			if (!directories.includes(canonicalDirectory)) directories.push(canonicalDirectory);
		} catch {}
		for (const directory of directories) if (import_node_path.default.basename(directory) === ".bin" && import_node_path.default.basename(import_node_path.default.dirname(directory)) === "node_modules") return directory;
		return null;
	}
	async function classifyPathLocalBinCandidate(filePath, localBinDirectories) {
		const localBinDirectory = await getLocalBinDirectory(filePath, localBinDirectories);
		if (localBinDirectory) return { directory: localBinDirectory };
		const nodeModulesBinDirectory = await getNodeModulesBinDirectory(filePath);
		if (!nodeModulesBinDirectory) return null;
		const nodeModulesDirectory = import_node_path.default.dirname(nodeModulesBinDirectory);
		const skippedReason = await (0, import_safety.getSkippedNodeModulesReason)(nodeModulesDirectory);
		if (skippedReason) return { reason: `local node_modules is ${skippedReason}` };
		return { reason: "local bin is outside project lookup boundary" };
	}
	async function getLocalVercelPackageBin(command, localBinDirectory) {
		const commandBase = (0, import_fsutils.getCommandBase)(command);
		const nodeModulesDirectory = import_node_path.default.dirname(localBinDirectory);
		if (commandBase !== "vercel" || import_node_path.default.basename(nodeModulesDirectory) !== "node_modules") return { reason: "not a local vercel bin" };
		try {
			const localPackage = await getLocalVercelPackage(nodeModulesDirectory);
			if ("reason" in localPackage) return localPackage;
			const packageJsonResult = await readLocalVercelPackageJson(localPackage.realPackageDirectory);
			if ("reason" in packageJsonResult) return packageJsonResult;
			localPackage.packageJson = packageJsonResult.packageJson;
			return await getDeclaredLocalVercelPackageBin(localPackage, commandBase);
		} catch (error) {
			return { reason: `could not validate local vercel package: ${(0, import_errutils.getErrorMessage)(error)}` };
		}
	}
	async function getLocalVercelPackage(nodeModulesDirectory) {
		const packageDirectory = import_node_path.default.join(nodeModulesDirectory, "vercel");
		const realNodeModulesDirectory = await (0, import_promises.realpath)(nodeModulesDirectory);
		const realPackageDirectory = await (0, import_promises.realpath)(packageDirectory);
		if (!(0, import_fsutils.isSubpath)(realNodeModulesDirectory, realPackageDirectory)) return { reason: "local vercel package resolves outside local node_modules" };
		const unsafePackageDirectoryReason = await (0, import_safety.getUnsafePackageDirectoryReason)(realNodeModulesDirectory, realPackageDirectory);
		if (unsafePackageDirectoryReason) return { reason: `local vercel package is unsafe: ${unsafePackageDirectoryReason}` };
		return {
			realNodeModulesDirectory,
			realPackageDirectory,
			packageJson: {}
		};
	}
	async function readLocalVercelPackageJson(realPackageDirectory) {
		const packageJsonPath = import_node_path.default.join(realPackageDirectory, "package.json");
		const realPackageJsonPath = await (0, import_promises.realpath)(packageJsonPath);
		if (!(0, import_fsutils.isSubpath)(realPackageDirectory, realPackageJsonPath)) return { reason: "local vercel package.json resolves outside package" };
		const unsafePackageJsonReason = await (0, import_safety.getUnsafePackageFileReason)(realPackageDirectory, realPackageJsonPath);
		if (unsafePackageJsonReason) return { reason: `local vercel package.json is unsafe: ${unsafePackageJsonReason}` };
		const packageJson = JSON.parse(await (0, import_promises.readFile)(realPackageJsonPath, "utf8"));
		if (packageJson.name !== "vercel") return { reason: "local vercel package.json does not have name \"vercel\"" };
		return { packageJson };
	}
	async function getDeclaredLocalVercelPackageBin(localPackage, commandBase) {
		const { packageJson, realNodeModulesDirectory, realPackageDirectory } = localPackage;
		const binTarget = getPackageBinTarget(packageJson, commandBase);
		if (!binTarget) return { reason: "local vercel package does not declare bin.vercel" };
		const declaredBinPath = import_node_path.default.resolve(realPackageDirectory, binTarget);
		const realDeclaredBinPath = await (0, import_promises.realpath)(declaredBinPath);
		if (!(0, import_fsutils.isSubpath)(realPackageDirectory, realDeclaredBinPath)) return { reason: "local vercel package bin resolves outside package" };
		const unsafePackageBinReason = await (0, import_safety.getUnsafePackageBinReason)(realNodeModulesDirectory, realPackageDirectory, realDeclaredBinPath);
		if (unsafePackageBinReason) return { reason: `local vercel package bin is unsafe: ${unsafePackageBinReason}` };
		if (process.platform !== "win32" && !(0, import_fsutils.isNodeScript)(realDeclaredBinPath)) try {
			await (0, import_promises.access)(realDeclaredBinPath, import_promises.constants.F_OK | import_promises.constants.X_OK);
		} catch (error) {
			return { reason: `local vercel package bin is not executable: ${(0, import_errutils.getErrorMessage)(error)}` };
		}
		return { binPath: realDeclaredBinPath };
	}
	function getPackageBinTarget(packageJson, command) {
		const bin = packageJson.bin;
		if (typeof bin === "string") return command === "vercel" ? bin : null;
		if (bin && typeof bin === "object") {
			const target = bin[command];
			if (typeof target === "string") return target;
		}
		return null;
	}
	function getCliInvocationCacheKey(cwd, pathValue, localBin) {
		return `${cwd}\0${pathValue}\0${localBin ? "local-bin" : "path-only"}`;
	}
	0 && (module.exports = {
		clearCachedCliInvocation,
		clearVercelCliLookupCache,
		findVercelCli,
		getLocalBinSearch,
		resolveCachedCliInvocation,
		stripCheckoutPathEntries,
		toVercelCliInvocation
	});
}));

// node_modules/@vercel/cli-exec/dist/exec.js
var require_exec = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __create = Object.create;
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __getProtoOf = Object.getPrototypeOf;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", {
		value: mod,
		enumerable: true
	}) : target, mod));
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var exec_exports = {};
	__export(exec_exports, { execVercelCli: () => execVercelCli });
	module.exports = __toCommonJS(exec_exports);
	var import_node_path = __toESM(__require("node:path"));
	var import_execa = __toESM(require_execa());
	var import_envpath = require_envpath();
	var import_errors = require_errors();
	var import_lookup = require_lookup();
	async function execVercelCli(args, options = {}) {
		const cwd = import_node_path.default.resolve(options.cwd ?? process.cwd());
		await (0, import_errors.assertValidCwd)(cwd);
		const env = mergeExecEnv(options.env);
		const pathValue = (0, import_envpath.getEnvPath)(env);
		const localBin = options.localBin !== false;
		try {
			return await execResolvedVercelCli(args, options, cwd, env, pathValue, localBin);
		} catch (error) {
			if (error instanceof import_errors.VercelCliError && error.code === "VERCEL_CLI_NOT_FOUND") {
				(0, import_lookup.clearCachedCliInvocation)(cwd, pathValue, localBin);
				return await execResolvedVercelCli(args, options, cwd, env, pathValue, localBin);
			}
			throw error;
		}
	}
	async function execResolvedVercelCli(args, options, cwd, env, pathValue, localBin) {
		const invocation = await resolveInvocationOrThrow(cwd, pathValue, localBin);
		try {
			const execaOptions = {
				input: options.input,
				stdio: options.stdio,
				stdin: options.stdin,
				stdout: options.stdout,
				stderr: options.stderr,
				timeout: options.timeout,
				cwd,
				env: await buildChildEnvPath(cwd, env, localBin),
				windowsHide: true
			};
			if (options.signal) execaOptions.signal = options.signal;
			const { stdout, stderr } = await (0, import_execa.default)(invocation.command, [...invocation.commandArgs, ...args], execaOptions);
			return {
				stdout,
				stderr,
				invocation
			};
		} catch (error) {
			throw (0, import_errors.toVercelCliError)(invocation, error);
		}
	}
	async function resolveInvocationOrThrow(cwd, pathValue, localBin) {
		const resolution = await (0, import_lookup.resolveCachedCliInvocation)(cwd, pathValue, localBin);
		if (!resolution.found) throw new import_errors.VercelCliError({
			code: "VERCEL_CLI_NOT_FOUND",
			message: (0, import_errors.getCliNotFoundMessage)(resolution.diagnostics)
		});
		return (0, import_lookup.toVercelCliInvocation)(resolution);
	}
	function mergeExecEnv(env) {
		if (!env) return process.env;
		return {
			...process.env,
			...env
		};
	}
	async function buildChildEnvPath(cwd, env = process.env, localBin = true) {
		const localPath = await buildChildPathValue(cwd, (0, import_envpath.getEnvPath)(env), localBin);
		return (0, import_envpath.setEnvPath)(env, (0, import_envpath.prependPathEntries)(localPath, [import_node_path.default.dirname(process.execPath)]));
	}
	async function buildChildPathValue(cwd, pathValue = "", localBin = true) {
		const localBinSearch = await (0, import_lookup.getLocalBinSearch)(cwd);
		if (localBin) return (0, import_envpath.prependPathEntries)(pathValue, localBinSearch.directories);
		return (await (0, import_lookup.stripCheckoutPathEntries)(cwd, pathValue, localBinSearch.diagnostics)).pathValue;
	}
	0 && (module.exports = { execVercelCli });
}));

// node_modules/@vercel/cli-exec/dist/index.js
var require_dist$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var src_exports = {};
	__export(src_exports, {
		VercelCliError: () => import_errors.VercelCliError,
		clearVercelCliLookupCache: () => import_lookup.clearVercelCliLookupCache,
		execVercelCli: () => import_exec.execVercelCli,
		findVercelCli: () => import_lookup.findVercelCli
	});
	module.exports = __toCommonJS(src_exports);
	var import_errors = require_errors();
	var import_exec = require_exec();
	var import_lookup = require_lookup();
	0 && (module.exports = {
		VercelCliError,
		clearVercelCliLookupCache,
		execVercelCli,
		findVercelCli
	});
}));

// node_modules/os-paths/src/lib/index.js
var require_lib$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const os = __require("os");
	const paths = __require("path");
	const isWinOS = /^win/i.test(process.platform);
	function normalize_path(path) {
		return paths.normalize(paths.join(path, "."));
	}
	const base = () => {
		const { env } = process;
		const object = {};
		object.home = () => normalize_path(os.homedir ? os.homedir() : env.HOME);
		object.temp = () => normalize_path(os.tmpdir ? os.tmpdir() : env.TMPDIR || env.TEMP || env.TMP);
		return object;
	};
	const windows = () => {
		const { env } = process;
		const object = {};
		object.home = () => normalize_path(os.homedir ? os.homedir() : env.USERPROFILE || paths.join(env.HOMEDRIVE, env.HOMEPATH) || env.HOME);
		object.temp = () => normalize_path(os.tmpdir ? os.tmpdir() : env.TEMP || env.TMP || paths.join(env.LOCALAPPDATA || env.SystemRoot || env.windir, "Temp"));
		return object;
	};
	var _OSPaths = class _OSPaths {
		constructor() {
			const OSPaths = function() {
				return new _OSPaths();
			};
			this._fn = OSPaths;
			const extension = isWinOS ? windows() : base();
			Object.keys(extension).forEach((key) => {
				this._fn[key] = extension[key];
			});
			return this._fn;
		}
	};
	module.exports = new _OSPaths();
}));

// node_modules/xdg-portable/src/lib/index.js
var require_lib = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const path = __require("path");
	const osPaths = require_lib$1();
	const linux = () => {
		const object = {};
		object.cache = () => process.env.XDG_CACHE_HOME || path.join(osPaths.home() || osPaths.temp(), ".cache");
		object.config = () => process.env.XDG_CONFIG_HOME || path.join(osPaths.home() || osPaths.temp(), ".config");
		object.data = () => process.env.XDG_DATA_HOME || path.join(osPaths.home() || osPaths.temp(), ".local", "share");
		object.runtime = () => process.env.XDG_RUNTIME_DIR || void 0;
		object.state = () => process.env.XDG_STATE_HOME || path.join(osPaths.home() || osPaths.temp(), ".local", "state");
		return object;
	};
	const macos = () => {
		const object = {};
		object.cache = () => process.env.XDG_CACHE_HOME || path.join(path.join(osPaths.home() || osPaths.temp(), "Library"), "Caches");
		object.config = () => process.env.XDG_CONFIG_HOME || path.join(path.join(osPaths.home() || osPaths.temp(), "Library"), "Preferences");
		object.data = () => process.env.XDG_DATA_HOME || path.join(path.join(osPaths.home() || osPaths.temp(), "Library"), "Application Support");
		object.runtime = () => process.env.XDG_RUNTIME_DIR || void 0;
		object.state = () => process.env.XDG_STATE_HOME || path.join(path.join(osPaths.home() || osPaths.temp(), "Library"), "State");
		return object;
	};
	const windows = () => {
		const object = {};
		object.cache = () => {
			const localAppData = process.env.LOCALAPPDATA || path.join(osPaths.home() || osPaths.temp(), "AppData", "Local");
			return process.env.XDG_CACHE_HOME || path.join(localAppData, "xdg.cache");
		};
		object.config = () => {
			const appData = process.env.APPDATA || path.join(osPaths.home() || osPaths.temp(), "AppData", "Roaming");
			return process.env.XDG_CONFIG_HOME || path.join(appData, "xdg.config");
		};
		object.data = () => {
			const appData = process.env.APPDATA || path.join(osPaths.home() || osPaths.temp(), "AppData", "Roaming");
			return process.env.XDG_DATA_HOME || path.join(appData, "xdg.data");
		};
		object.runtime = () => process.env.XDG_RUNTIME_DIR || void 0;
		object.state = () => {
			const localAppData = process.env.LOCALAPPDATA || path.join(osPaths.home() || osPaths.temp(), "AppData", "Local");
			return process.env.XDG_STATE_HOME || path.join(localAppData, "xdg.state");
		};
		return object;
	};
	const _XDGPortable = () => {
		const XDGPortable = function() {
			return _XDGPortable();
		};
		let extension = {};
		if (/^darwin$/i.test(process.platform)) extension = macos();
		else if (/^win/i.test(process.platform)) extension = windows();
		else extension = linux();
		extension.configDirs = () => {
			const dirs = [];
			dirs.push(extension.config());
			if (process.env.XDG_CONFIG_DIRS) dirs.push(...process.env.XDG_CONFIG_DIRS.split(path.delimiter));
			return dirs;
		};
		extension.dataDirs = () => {
			const dirs = [];
			dirs.push(extension.data());
			if (process.env.XDG_DATA_DIRS) dirs.push(...process.env.XDG_DATA_DIRS.split(path.delimiter));
			return dirs;
		};
		Object.keys(extension).forEach((key) => {
			XDGPortable[key] = extension[key];
		});
		return XDGPortable;
	};
	module.exports = _XDGPortable();
}));

// node_modules/xdg-app-paths/index.js
var require_xdg_app_paths = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const path = __require("path");
	const os = __require("os");
	const xdg = require_lib();
	const isWinOS = /^win/i.test(process.platform);
	function _normalizeOptions(options, isolated) {
		options = options || {};
		if (typeof options !== "object") options = { isolated: options };
		options.isolated = options.isolated === void 0 || options.isolated === null ? isolated : options.isolated;
		if (typeof options.isolated !== "boolean") throw new TypeError(`Expected boolean for "isolated" argument, got ${typeof options.isolated}`);
		return options;
	}
	const base = (name, isolated) => {
		const object = {};
		object.cache = (options = { isolated: null }) => {
			options = _normalizeOptions(options, isolated);
			return path.join(xdg.cache(), options.isolated ? name : "");
		};
		object.config = (options = { isolated: null }) => {
			options = _normalizeOptions(options, isolated);
			return path.join(xdg.config(), options.isolated ? name : "");
		};
		object.data = (options = { isolated: null }) => {
			options = _normalizeOptions(options, isolated);
			return path.join(xdg.data(), options.isolated ? name : "");
		};
		object.runtime = (options = { isolated: null }) => {
			options = _normalizeOptions(options, isolated);
			return xdg.runtime() ? path.join(xdg.runtime(), options.isolated ? name : "") : void 0;
		};
		object.state = (options = { isolated: null }) => {
			options = _normalizeOptions(options, isolated);
			return path.join(xdg.state(), options.isolated ? name : "");
		};
		object.configDirs = (options = { isolated: null }) => {
			options = _normalizeOptions(options, isolated);
			return xdg.configDirs().map((s) => path.join(s, options.isolated ? name : ""));
		};
		object.dataDirs = (options = { isolated: null }) => {
			options = _normalizeOptions(options, isolated);
			return xdg.dataDirs().map((s) => path.join(s, options.isolated ? name : ""));
		};
		return object;
	};
	const windows = (name, isolated) => {
		const { env } = process;
		const homedir = os.homedir();
		const tmpdir = os.tmpdir();
		const appData = env.APPDATA || path.join(homedir || tmpdir, "AppData", "Roaming");
		const localAppData = env.LOCALAPPDATA || path.join(homedir || tmpdir, "AppData", "Local");
		const object = {};
		object.cache = (options = { isolated: null }) => {
			options = _normalizeOptions(options, isolated);
			return !options.isolated || env.XDG_CACHE_HOME ? path.join(xdg.cache(), options.isolated ? name : "") : path.join(localAppData, options.isolated ? name : "", "Cache");
		};
		object.config = (options = { isolated: null }) => {
			options = _normalizeOptions(options, isolated);
			return !options.isolated || env.XDG_CONFIG_HOME ? path.join(xdg.config(), options.isolated ? name : "") : path.join(appData, options.isolated ? name : "", "Config");
		};
		object.data = (options = { isolated: null }) => {
			options = _normalizeOptions(options, isolated);
			return !options.isolated || env.XDG_DATA_HOME ? path.join(xdg.data(), options.isolated ? name : "") : path.join(appData, options.isolated ? name : "", "Data");
		};
		object.runtime = (options = { isolated: null }) => {
			options = _normalizeOptions(options, isolated);
			return xdg.runtime() ? path.join(xdg.runtime(), options.isolated ? name : "") : void 0;
		};
		object.state = (options = { isolated: null }) => {
			options = _normalizeOptions(options, isolated);
			return !options.isolated || env.XDG_STATE_HOME ? path.join(xdg.state(), options.isolated ? name : "") : path.join(localAppData, options.isolated ? name : "", "State");
		};
		object.configDirs = (options = { isolated: null }) => {
			options = _normalizeOptions(options, isolated);
			const dirs = [object.config(options)];
			if (env.XDG_CONFIG_DIRS) dirs.push(...env.XDG_CONFIG_DIRS.split(path.delimiter).map((s) => path.join(s, options.isolated ? name : "")));
			return dirs;
		};
		object.dataDirs = (options = { isolated: null }) => {
			options = _normalizeOptions(options, isolated);
			const dirs = [object.data(options)];
			if (env.XDG_DATA_DIRS) dirs.push(...env.XDG_DATA_DIRS.split(path.delimiter).map((s) => path.join(s, options.isolated ? name : "")));
			return dirs;
		};
		return object;
	};
	var _XDGAppPaths = class _XDGAppPaths {
		constructor(options = {
			name: null,
			suffix: null,
			isolated: true
		}) {
			const XDGAppPaths = function(options = {
				name: null,
				suffix: null,
				isolated: true
			}) {
				return new _XDGAppPaths(options);
			};
			this._fn = XDGAppPaths;
			options = options || {};
			if (typeof options !== "object") options = { name: options };
			let name = options.name || "";
			if (typeof name !== "string") throw new TypeError(`Expected string for "name" argument, got ${typeof name}`);
			const suffix = options.suffix || "";
			if (typeof suffix !== "string") throw new TypeError(`Expected string for "suffix" argument, got ${typeof suffix}`);
			const isolated = options.isolated === void 0 || options.isolated === null ? true : options.isolated;
			if (typeof isolated !== "boolean") throw new TypeError(`Expected boolean for "isolated" argument, got ${typeof isolated}`);
			if (!name) name = path.parse(process.pkg ? process.execPath : __require.main ? __require.main.filename : process.argv[0]).name;
			if (suffix) name += suffix;
			this._fn.$name = () => name;
			this._fn.$isolated = () => isolated;
			const extension = isWinOS ? windows(name, isolated) : base(name, isolated);
			Object.keys(extension).forEach((key) => {
				this._fn[key] = extension[key];
			});
			return this._fn;
		}
	};
	module.exports = new _XDGAppPaths();
}));

// node_modules/@vercel/cli-config/dist/paths.js
var require_paths = /* @__PURE__ */ __commonJSMin(((exports, module, this$1) => {
	var __importDefault = this$1 && this$1.__importDefault || function(mod) {
		return mod && mod.__esModule ? mod : { "default": mod };
	};
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.getDataPath = getDataPath;
	exports.getCachePath = getCachePath;
	exports.getGlobalPathConfig = getGlobalPathConfig;
	exports.getConfigFilePath = getConfigFilePath;
	exports.getAuthConfigFilePath = getAuthConfigFilePath;
	exports.getDpopAuthConfigFilePath = getDpopAuthConfigFilePath;
	exports.readGlobalConfigFlag = readGlobalConfigFlag;
	const node_fs_1 = __importDefault(__require("node:fs"));
	const node_path_1 = __importDefault(__require("node:path"));
	const node_os_1 = __require("node:os");
	function isReadableDirectory(targetPath) {
		try {
			return node_fs_1.default.lstatSync(targetPath).isDirectory();
		} catch (_) {
			return false;
		}
	}
	function getAppPaths(appName) {
		return require_xdg_app_paths()(appName);
	}
	function getDataDirectories(appName) {
		return getAppPaths(appName).dataDirs();
	}
	/** Canonical platform application-data directory for the Vercel CLI. */
	function getDataPath() {
		return getDataDirectories("com.vercel.cli")[0];
	}
	/** Canonical platform cache directory for the Vercel CLI. */
	function getCachePath() {
		const xdgCacheHome = process.env.XDG_CACHE_HOME;
		if (xdgCacheHome) return node_path_1.default.join(xdgCacheHome, "com.vercel.cli");
		return getAppPaths("com.vercel.cli").cache();
	}
	/**
	* The Windows data directory of xdg-app-paths 5.5, which installs resolved
	* from this package's earlier `5` range: `%APPDATA%\xdg.data\com.vercel.cli`
	* instead of 5.1.0's `%APPDATA%\com.vercel.cli\Data`. With XDG_DATA_HOME set,
	* both versions use it, so there is nothing to fall back to.
	*/
	function getLegacyWindowsDataDirectory() {
		if (process.platform !== "win32" || process.env.XDG_DATA_HOME) return;
		const appData = process.env.APPDATA || node_path_1.default.join((0, node_os_1.homedir)(), "AppData", "Roaming");
		return node_path_1.default.join(appData, "xdg.data", "com.vercel.cli");
	}
	function getGlobalPathConfig() {
		const vercelDirectories = getDataDirectories("com.vercel.cli");
		const legacyWindowsDirectory = getLegacyWindowsDataDirectory();
		return [
			...vercelDirectories,
			...legacyWindowsDirectory ? [legacyWindowsDirectory] : [],
			node_path_1.default.join((0, node_os_1.homedir)(), ".now"),
			...getDataDirectories("now")
		].find((configPath) => isReadableDirectory(configPath)) || vercelDirectories[0];
	}
	function getConfigFilePath(configDir) {
		return node_path_1.default.join(configDir, "config.json");
	}
	function getAuthConfigFilePath(configDir) {
		return node_path_1.default.join(configDir, "auth.json");
	}
	/** Where a DPoP login is saved, apart from `auth.json` so older CLIs never read it. */
	function getDpopAuthConfigFilePath(configDir) {
		return node_path_1.default.join(configDir, "credentials.json");
	}
	function readGlobalConfigFlag(configPath, key) {
		try {
			const content = node_fs_1.default.readFileSync(configPath, "utf8").replace(/^\uFEFF/, "");
			const parsed = JSON.parse(content);
			if (parsed && typeof parsed === "object") return parsed[key];
		} catch {}
	}
}));

// node_modules/@vercel/oidc/dist/cli-files.js
var require_cli_files = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __create = Object.create;
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __getProtoOf = Object.getPrototypeOf;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", {
		value: mod,
		enumerable: true
	}) : target, mod));
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var cli_files_exports = {};
	__export(cli_files_exports, {
		CRED_STORAGE_VALUES: () => CRED_STORAGE_VALUES,
		getConfigFilePath: () => getConfigFilePath,
		getGlobalPathConfig: () => getGlobalPathConfig,
		getLikelyEffectiveCredStorage: () => getLikelyEffectiveCredStorage,
		readGlobalConfigFile: () => readGlobalConfigFile,
		tryReadAuthConfig: () => tryReadAuthConfig,
		writeAuthConfig: () => writeAuthConfig
	});
	module.exports = __toCommonJS(cli_files_exports);
	var import_node_fs = __toESM(__require("node:fs"));
	var import_node_path = __toESM(__require("node:path"));
	const cliConfigPaths = require_paths();
	const CRED_STORAGE_VALUES = [
		"auto",
		"file",
		"keyring"
	];
	const DEFAULT_CRED_STORAGE = "file";
	const TOKEN_STORAGE_ENV = "VERCEL_TOKEN_STORAGE";
	function getGlobalPathConfig() {
		return cliConfigPaths.getGlobalPathConfig();
	}
	function getConfigFilePath(configDir) {
		return cliConfigPaths.getConfigFilePath(configDir);
	}
	const BYTE_ORDER_MARK = String.fromCharCode(65279);
	function readJsonFile(filePath) {
		const content = import_node_fs.default.readFileSync(filePath, "utf8");
		return JSON.parse(content.startsWith(BYTE_ORDER_MARK) ? content.slice(1) : content);
	}
	function isRecord(value) {
		return typeof value === "object" && value !== null && !Array.isArray(value);
	}
	function isOptionalString(value) {
		return typeof value === "undefined" || typeof value === "string";
	}
	function hasValidTokenFields(value) {
		return isOptionalString(value.token) && isOptionalString(value.refreshToken) && (typeof value.expiresAt === "undefined" || typeof value.expiresAt === "number" && Number.isFinite(value.expiresAt));
	}
	function isErrnoException(error) {
		return typeof error === "object" && error !== null && "code" in error;
	}
	function tryReadAuthConfig(configDir) {
		try {
			const value = readJsonFile(cliConfigPaths.getAuthConfigFilePath(configDir));
			return isRecord(value) && hasValidTokenFields(value) ? value : null;
		} catch {
			return null;
		}
	}
	function writeAuthConfig(configDir, authConfig) {
		if (!hasValidTokenFields({ ...authConfig })) throw new TypeError("The login to save has a field of the wrong type.");
		const content = {
			token: authConfig.token,
			refreshToken: authConfig.refreshToken,
			expiresAt: authConfig.expiresAt
		};
		const filePath = cliConfigPaths.getAuthConfigFilePath(configDir);
		const tempFilePath = import_node_path.default.join(configDir, `.${import_node_path.default.basename(filePath)}.${process.pid}.${Date.now()}.tmp`);
		import_node_fs.default.mkdirSync(configDir, { recursive: true });
		try {
			import_node_fs.default.writeFileSync(tempFilePath, `${JSON.stringify(content, null, 2)}
`, {
				encoding: "utf8",
				mode: 384
			});
			import_node_fs.default.renameSync(tempFilePath, filePath);
		} catch (error) {
			try {
				import_node_fs.default.rmSync(tempFilePath, { force: true });
			} catch {}
			throw error;
		}
	}
	function readGlobalConfigFile(configPath) {
		const value = readJsonFile(configPath);
		if (!isRecord(value)) throw new TypeError("Expected the CLI config file to hold a JSON object.");
		if (typeof value.dpopLogin !== "undefined" && typeof value.dpopLogin !== "boolean") throw new TypeError(`Invalid value for \`dpopLogin\`: ${JSON.stringify(value.dpopLogin)}. Expected a boolean.`);
		return value;
	}
	function parseCredStorage(value, source) {
		if (typeof value === "undefined") return;
		if (CRED_STORAGE_VALUES.includes(value)) return value;
		throw new Error(`Invalid value for \`${source}\`: ${JSON.stringify(value)}. Expected one of: ${CRED_STORAGE_VALUES.map((storage) => JSON.stringify(storage)).join(", ")}.`);
	}
	function hasUsableTokenData(authConfig) {
		return Boolean(authConfig?.token || authConfig?.refreshToken);
	}
	function getLikelyEffectiveCredStorage(configDir) {
		let credStorage = parseCredStorage(process.env[TOKEN_STORAGE_ENV], TOKEN_STORAGE_ENV);
		if (typeof process.env[TOKEN_STORAGE_ENV] === "undefined") try {
			credStorage = parseCredStorage(readGlobalConfigFile(getConfigFilePath(configDir)).credStorage, "credStorage");
		} catch (error) {
			if (!(isErrnoException(error) && error.code === "ENOENT")) throw error;
		}
		if (credStorage === "keyring") return "keyring";
		if (credStorage !== "auto") return DEFAULT_CRED_STORAGE;
		return hasUsableTokenData(tryReadAuthConfig(configDir)) ? "file" : "keyring";
	}
	0 && (module.exports = {
		CRED_STORAGE_VALUES,
		getConfigFilePath,
		getGlobalPathConfig,
		getLikelyEffectiveCredStorage,
		readGlobalConfigFile,
		tryReadAuthConfig,
		writeAuthConfig
	});
}));

// node_modules/@vercel/oidc/dist/token-io.js
var require_token_io = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __create = Object.create;
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __getProtoOf = Object.getPrototypeOf;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", {
		value: mod,
		enumerable: true
	}) : target, mod));
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var token_io_exports = {};
	__export(token_io_exports, {
		findRootDir: () => findRootDir,
		getUserDataDir: () => getUserDataDir
	});
	module.exports = __toCommonJS(token_io_exports);
	var import_path = __toESM(__require("path"));
	var import_fs = __toESM(__require("fs"));
	var import_os = __toESM(__require("os"));
	var import_token_error = require_token_error();
	function findRootDir() {
		try {
			let dir = process.cwd();
			while (dir !== import_path.default.dirname(dir)) {
				const pkgPath = import_path.default.join(dir, ".vercel");
				if (import_fs.default.existsSync(pkgPath)) return dir;
				dir = import_path.default.dirname(dir);
			}
		} catch (_e) {
			throw new import_token_error.VercelOidcTokenError("Token refresh only supported in node server environments");
		}
		return null;
	}
	function getUserDataDir() {
		if (process.env.XDG_DATA_HOME) return process.env.XDG_DATA_HOME;
		switch (import_os.default.platform()) {
			case "darwin": return import_path.default.join(import_os.default.homedir(), "Library/Application Support");
			case "linux": return import_path.default.join(import_os.default.homedir(), ".local/share");
			case "win32":
				if (process.env.LOCALAPPDATA) return process.env.LOCALAPPDATA;
				return null;
			default: return null;
		}
	}
	0 && (module.exports = {
		findRootDir,
		getUserDataDir
	});
}));

// node_modules/@vercel/oidc/dist/oauth.js
var require_oauth = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var oauth_exports = {};
	__export(oauth_exports, {
		processTokenResponse: () => processTokenResponse,
		refreshTokenRequest: () => refreshTokenRequest
	});
	module.exports = __toCommonJS(oauth_exports);
	var import_os = __require("os");
	const VERCEL_ISSUER = "https://vercel.com";
	const VERCEL_CLI_CLIENT_ID = "cl_HYyOPBNtFMfHhaUn9L4QPfTZz6TP47bp";
	const userAgent = `@vercel/oidc node-${process.version} ${(0, import_os.platform)()} (${(0, import_os.arch)()}) ${(0, import_os.hostname)()}`;
	let _tokenEndpoint = null;
	async function getTokenEndpoint() {
		if (_tokenEndpoint) return _tokenEndpoint;
		const response = await fetch(`${VERCEL_ISSUER}/.well-known/openid-configuration`, { headers: { "user-agent": userAgent } });
		if (!response.ok) throw new Error("Failed to discover OAuth endpoints");
		const metadata = await response.json();
		if (!metadata || typeof metadata.token_endpoint !== "string") throw new Error("Invalid OAuth discovery response");
		const endpoint = metadata.token_endpoint;
		_tokenEndpoint = endpoint;
		return endpoint;
	}
	async function refreshTokenRequest(options) {
		const tokenEndpoint = await getTokenEndpoint();
		return await fetch(tokenEndpoint, {
			method: "POST",
			headers: {
				"Content-Type": "application/x-www-form-urlencoded",
				"user-agent": userAgent
			},
			body: new URLSearchParams({
				client_id: VERCEL_CLI_CLIENT_ID,
				grant_type: "refresh_token",
				...options
			})
		});
	}
	async function processTokenResponse(response) {
		const json = await response.json();
		if (!response.ok) {
			const errorMsg = typeof json === "object" && json && "error" in json ? String(json.error) : "Token refresh failed";
			return [new Error(errorMsg)];
		}
		if (typeof json !== "object" || json === null) return [/* @__PURE__ */ new Error("Invalid token response")];
		if (typeof json.access_token !== "string") return [/* @__PURE__ */ new Error("Missing access_token in response")];
		if (json.token_type !== "Bearer") return [/* @__PURE__ */ new Error("Invalid token_type in response")];
		if (typeof json.expires_in !== "number") return [/* @__PURE__ */ new Error("Missing expires_in in response")];
		return [null, json];
	}
	0 && (module.exports = {
		processTokenResponse,
		refreshTokenRequest
	});
}));

// node_modules/@vercel/oidc/dist/auth-errors.js
var require_auth_errors = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var auth_errors_exports = {};
	__export(auth_errors_exports, {
		AccessTokenMissingError: () => AccessTokenMissingError,
		RefreshAccessTokenFailedError: () => RefreshAccessTokenFailedError,
		VercelAppTokenError: () => VercelAppTokenError
	});
	module.exports = __toCommonJS(auth_errors_exports);
	var AccessTokenMissingError = class extends Error {
		constructor() {
			super("No authentication found. Please log in with the Vercel CLI (vercel login).");
			this.name = "AccessTokenMissingError";
		}
	};
	var RefreshAccessTokenFailedError = class extends Error {
		constructor(cause) {
			super("Failed to refresh authentication token.");
			this.name = "RefreshAccessTokenFailedError";
			if (cause !== void 0) this.cause = cause;
		}
	};
	var VercelAppTokenError = class extends Error {
		constructor(message, options = {}) {
			super(message);
			this.name = "VercelAppTokenError";
			this.code = options.code;
			this.status = options.status;
			this.retryAfterMs = options.retryAfterMs;
		}
	};
	0 && (module.exports = {
		AccessTokenMissingError,
		RefreshAccessTokenFailedError,
		VercelAppTokenError
	});
}));

// node_modules/@vercel/oidc/dist/token-util.js
var require_token_util = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __create = Object.create;
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __getProtoOf = Object.getPrototypeOf;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", {
		value: mod,
		enumerable: true
	}) : target, mod));
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var token_util_exports = {};
	__export(token_util_exports, {
		assertVercelOidcTokenResponse: () => assertVercelOidcTokenResponse,
		findProjectInfo: () => findProjectInfo,
		getTokenPayload: () => getTokenPayload,
		getVercelOidcToken: () => getVercelOidcToken,
		getVercelOidcTokenFromCli: () => getVercelOidcTokenFromCli,
		getVercelToken: () => getVercelToken,
		isExpired: () => isExpired,
		loadToken: () => loadToken,
		saveToken: () => saveToken
	});
	module.exports = __toCommonJS(token_util_exports);
	var path = __toESM(__require("path"));
	var fs = __toESM(__require("fs"));
	var import_cli_exec = require_dist$1();
	var import_cli_files = require_cli_files();
	var import_token_error = require_token_error();
	var import_token_io = require_token_io();
	var import_oauth = require_oauth();
	var import_auth_errors = require_auth_errors();
	async function getVercelToken(options) {
		const configDir = (0, import_cli_files.getGlobalPathConfig)();
		const authConfig = (0, import_cli_files.tryReadAuthConfig)(configDir);
		if (!authConfig || !authConfig.token && !authConfig.refreshToken) throw new import_auth_errors.AccessTokenMissingError();
		if (isValidAccessToken(authConfig, options?.expirationBufferMs)) return authConfig.token;
		if (!authConfig.refreshToken) {
			(0, import_cli_files.writeAuthConfig)(configDir, {});
			throw new import_auth_errors.RefreshAccessTokenFailedError("No refresh token available");
		}
		try {
			const tokenResponse = await (0, import_oauth.refreshTokenRequest)({ refresh_token: authConfig.refreshToken });
			const [tokensError, tokens] = await (0, import_oauth.processTokenResponse)(tokenResponse);
			if (tokensError || !tokens) {
				(0, import_cli_files.writeAuthConfig)(configDir, {});
				throw new import_auth_errors.RefreshAccessTokenFailedError(tokensError);
			}
			const updatedConfig = {
				token: tokens.access_token,
				expiresAt: Math.floor(Date.now() / 1e3) + tokens.expires_in,
				refreshToken: tokens.refresh_token || authConfig.refreshToken
			};
			(0, import_cli_files.writeAuthConfig)(configDir, updatedConfig);
			return updatedConfig.token;
		} catch (error) {
			(0, import_cli_files.writeAuthConfig)(configDir, {});
			if (error instanceof import_auth_errors.AccessTokenMissingError || error instanceof import_auth_errors.RefreshAccessTokenFailedError) throw error;
			throw new import_auth_errors.RefreshAccessTokenFailedError(error);
		}
	}
	function isValidAccessToken(authConfig, expirationBufferMs = 0) {
		if (!authConfig.token) return false;
		if (typeof authConfig.expiresAt !== "number") return true;
		const nowInSeconds = Math.floor(Date.now() / 1e3);
		const bufferInSeconds = expirationBufferMs / 1e3;
		return authConfig.expiresAt >= nowInSeconds + bufferInSeconds;
	}
	const CLI_ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;
	function assertCliId(value, kind) {
		if (!CLI_ID_PATTERN.test(value)) throw new import_token_error.VercelOidcTokenError(`Failed to refresh OIDC token: ${JSON.stringify(value)} is not a valid ${kind} ID or name. Try re-linking your project with \`vc link\``);
	}
	async function getVercelOidcTokenFromCli(projectId, teamId) {
		assertCliId(projectId, "project");
		if (teamId) assertCliId(teamId, "team");
		const args = [
			"project",
			"token",
			projectId,
			"--format=json"
		];
		if (teamId) args.push("--scope", teamId);
		try {
			const { stdout } = await (0, import_cli_exec.execVercelCli)(args, { localBin: false });
			let parsedOutput;
			if (typeof stdout !== "string") throw new import_token_error.VercelOidcTokenError("Failed to refresh OIDC token: `vercel project token` did not return stdout");
			try {
				parsedOutput = JSON.parse(stdout);
			} catch {
				throw new import_token_error.VercelOidcTokenError("Failed to refresh OIDC token: `vercel project token` returned invalid JSON: " + stdout);
			}
			assertVercelOidcTokenResponse(parsedOutput);
			return parsedOutput;
		} catch (error) {
			if (error instanceof import_token_error.VercelOidcTokenError) throw error;
			let message = error instanceof Error ? error.message : "";
			const stderr = error instanceof import_cli_exec.VercelCliError ? error.stderr?.trim() : void 0;
			if (stderr && !message.includes(stderr)) message = `${message}
${stderr}`.trim();
			throw new import_token_error.VercelOidcTokenError(message ? `Failed to refresh OIDC token with the Vercel CLI: ${message}` : "Failed to refresh OIDC token with the Vercel CLI", error);
		}
	}
	async function getVercelOidcToken(authToken, projectId, teamId) {
		const url = `https://api.vercel.com/v1/projects/${projectId}/token?source=vercel-oidc-refresh${teamId ? `&teamId=${teamId}` : ""}`;
		const res = await fetch(url, {
			method: "POST",
			headers: { Authorization: `Bearer ${authToken}` }
		});
		if (!res.ok) throw new import_token_error.VercelOidcTokenError(`Failed to refresh OIDC token: ${res.statusText}`);
		const tokenRes = await res.json();
		assertVercelOidcTokenResponse(tokenRes);
		return tokenRes;
	}
	function assertVercelOidcTokenResponse(res) {
		if (!res || typeof res !== "object") throw new TypeError("Vercel OIDC token is malformed. Expected an object.");
		if (!("token" in res) || typeof res.token !== "string") throw new TypeError("Vercel OIDC token is malformed. Expected a string-valued token property.");
	}
	function findProjectInfo() {
		const dir = (0, import_token_io.findRootDir)();
		if (!dir) throw new import_token_error.VercelOidcTokenError("Unable to find project root directory. Have you linked your project with `vc link?`");
		const prjPath = path.join(dir, ".vercel", "project.json");
		if (!fs.existsSync(prjPath)) throw new import_token_error.VercelOidcTokenError("project.json not found, have you linked your project with `vc link?`");
		const prj = JSON.parse(fs.readFileSync(prjPath, "utf8"));
		if (typeof prj.projectId !== "string" && typeof prj.orgId !== "string") throw new TypeError("Expected a string-valued projectId property. Try running `vc link` to re-link your project.");
		return {
			projectId: prj.projectId,
			teamId: prj.orgId
		};
	}
	function getTokenCachePath(dir, projectId) {
		assertCliId(projectId, "project");
		return path.join(dir, "com.vercel.token", `${projectId}.json`);
	}
	function saveToken(token, projectId) {
		const dir = (0, import_token_io.getUserDataDir)();
		if (!dir) throw new import_token_error.VercelOidcTokenError("Unable to find user data directory. Please reach out to Vercel support.");
		const tokenPath = getTokenCachePath(dir, projectId);
		const tokenJson = JSON.stringify(token);
		fs.mkdirSync(path.dirname(tokenPath), {
			mode: 504,
			recursive: true
		});
		fs.writeFileSync(tokenPath, tokenJson);
		fs.chmodSync(tokenPath, 432);
	}
	function loadToken(projectId) {
		const dir = (0, import_token_io.getUserDataDir)();
		if (!dir) throw new import_token_error.VercelOidcTokenError("Unable to find user data directory. Please reach out to Vercel support.");
		const tokenPath = getTokenCachePath(dir, projectId);
		if (!fs.existsSync(tokenPath)) return null;
		const token = JSON.parse(fs.readFileSync(tokenPath, "utf8"));
		assertVercelOidcTokenResponse(token);
		return token;
	}
	function getTokenPayload(token) {
		const tokenParts = token.split(".");
		if (tokenParts.length !== 3) throw new import_token_error.VercelOidcTokenError("Invalid token.");
		const base64 = tokenParts[1].replace(/-/g, "+").replace(/_/g, "/");
		const padded = base64.padEnd(base64.length + (4 - base64.length % 4) % 4, "=");
		return JSON.parse(Buffer.from(padded, "base64").toString("utf8"));
	}
	function isExpired(token, bufferMs = 0) {
		return token.exp * 1e3 < Date.now() + bufferMs;
	}
	0 && (module.exports = {
		assertVercelOidcTokenResponse,
		findProjectInfo,
		getTokenPayload,
		getVercelOidcToken,
		getVercelOidcTokenFromCli,
		getVercelToken,
		isExpired,
		loadToken,
		saveToken
	});
}));

// node_modules/@vercel/oidc/dist/token.js
var require_token = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var token_exports = {};
	__export(token_exports, { refreshToken: () => refreshToken });
	module.exports = __toCommonJS(token_exports);
	var import_cli_files = require_cli_files();
	var import_cli_exec = require_dist$1();
	var import_token_error = require_token_error();
	var import_token_util = require_token_util();
	async function refreshToken(options) {
		let projectId = options?.project;
		let teamId = options?.team;
		if (!projectId && !teamId) {
			const projectInfo = (0, import_token_util.findProjectInfo)();
			projectId = projectInfo.projectId;
			teamId = projectInfo.teamId;
		} else if (!projectId || !teamId) {
			const projectInfo = (0, import_token_util.findProjectInfo)();
			projectId = projectId ?? projectInfo.projectId;
			teamId = teamId ?? projectInfo.teamId;
		}
		if (!projectId) throw new import_token_error.VercelOidcTokenError("Failed to refresh OIDC token: No project specified. Try re-linking your project with `vc link`");
		let maybeToken = (0, import_token_util.loadToken)(projectId);
		if (!maybeToken || (0, import_token_util.isExpired)((0, import_token_util.getTokenPayload)(maybeToken.token), options?.expirationBufferMs)) {
			try {
				maybeToken = await (0, import_token_util.getVercelOidcTokenFromCli)(projectId, teamId);
			} catch (error) {
				if (!isCliCompatibilityFailure(error) || requiresCliLogin()) throw error;
				const authToken = await (0, import_token_util.getVercelToken)({ expirationBufferMs: options?.expirationBufferMs });
				maybeToken = await (0, import_token_util.getVercelOidcToken)(authToken, projectId, teamId);
			}
			if (!maybeToken) throw new import_token_error.VercelOidcTokenError("Failed to refresh OIDC token");
			(0, import_token_util.saveToken)(maybeToken, projectId);
		}
		process.env.VERCEL_OIDC_TOKEN = maybeToken.token;
	}
	function isCliCompatibilityFailure(error) {
		return error instanceof import_token_error.VercelOidcTokenError && error.cause instanceof import_cli_exec.VercelCliError && (error.cause.code === "VERCEL_CLI_NOT_FOUND" || error.cause.code === "VERCEL_CLI_ERRORED");
	}
	function requiresCliLogin() {
		const configDir = (0, import_cli_files.getGlobalPathConfig)();
		if (process.env.__VERCEL_FF_DPOP === "1" || (0, import_cli_files.getLikelyEffectiveCredStorage)(configDir) === "keyring") return true;
		if (process.env.__VERCEL_FF_DPOP === "0") return false;
		try {
			return (0, import_cli_files.readGlobalConfigFile)((0, import_cli_files.getConfigFilePath)(configDir)).dpopLogin === true;
		} catch (error) {
			if (error.code === "ENOENT") return false;
			throw error;
		}
	}
	0 && (module.exports = { refreshToken });
}));

// node_modules/@vercel/oidc/dist/get-vercel-oidc-token-with-refresh.js
var require_get_vercel_oidc_token_with_refresh = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var get_vercel_oidc_token_with_refresh_exports = {};
	__export(get_vercel_oidc_token_with_refresh_exports, { getVercelOidcToken: () => getVercelOidcToken });
	module.exports = __toCommonJS(get_vercel_oidc_token_with_refresh_exports);
	var import_promises = __require("node:fs/promises");
	var import_exchange_vercel_oidc_token = require_exchange_vercel_oidc_token();
	var import_get_context = require_get_context();
	var import_get_vercel_oidc_token_sync = require_get_vercel_oidc_token_sync();
	var import_token_error = require_token_error();
	async function getVercelOidcToken(options) {
		let token = "";
		let err;
		const tokenFromFile = (0, import_get_context.getContext)().headers?.["x-vercel-oidc-token"] ? null : await tryOidcTokenFromFile();
		try {
			token = tokenFromFile ?? (0, import_get_vercel_oidc_token_sync.getVercelOidcTokenSync)();
		} catch (error) {
			err = error;
		}
		try {
			const [{ getTokenPayload, isExpired }, { refreshToken }] = await Promise.all([await Promise.resolve().then(() => /* @__PURE__ */ __toESM$1(require_token_util())), await Promise.resolve().then(() => /* @__PURE__ */ __toESM$1(require_token()))]);
			if (!token || isExpired(getTokenPayload(token), options?.expirationBufferMs)) {
				await refreshToken(options);
				token = (0, import_get_vercel_oidc_token_sync.getVercelOidcTokenSync)();
			}
		} catch (error) {
			let message = err instanceof Error ? err.message : "";
			if (error instanceof Error) message = `${message}
${error.message}`;
			if (message) throw new import_token_error.VercelOidcTokenError(message);
			throw error;
		}
		if (options?.audience) token = await (0, import_exchange_vercel_oidc_token.exchangePlatformVercelOidcToken)({
			token,
			audience: options.audience,
			jti: options.jti,
			skipCache: options.skipCache,
			signal: options.signal,
			expirationBufferMs: options.expirationBufferMs
		});
		return token;
	}
	async function tryOidcTokenFromFile() {
		const tokenFile = process.env.VERCEL_OIDC_TOKEN_FILE;
		if (!tokenFile) return null;
		const token = (await (0, import_promises.readFile)(tokenFile, "utf8")).trim();
		if (!token) throw new import_token_error.VercelOidcTokenError(`The Vercel OIDC token file is empty: ${tokenFile}`);
		return token;
	}
	0 && (module.exports = { getVercelOidcToken });
}));

// node_modules/@vercel/oidc/dist/create-vercel-app-token-provider.js
var require_create_vercel_app_token_provider = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var create_vercel_app_token_provider_exports = {};
	__export(create_vercel_app_token_provider_exports, {
		createVercelAppAuthHeaders: () => createVercelAppAuthHeaders,
		createVercelAppTokenProvider: () => createVercelAppTokenProvider
	});
	module.exports = __toCommonJS(create_vercel_app_token_provider_exports);
	var import_auth_errors = require_auth_errors();
	var import_until_aborted = require_until_aborted();
	var import_version = require_version();
	const TOKEN_ENDPOINT = "https://api.vercel.com/login/oauth/token";
	const OIDC_BEARER_ASSERTION_TYPE = "urn:vercel:params:oauth:client-assertion-type:oidc-bearer";
	const DEFAULT_EXPIRATION_BUFFER_MS = 6e4;
	const REQUEST_TIMEOUT_MS = 3e4;
	const RETRY_DELAY_MS = 5e3;
	const MAX_RETRY_DELAY_MS = 3e4;
	const MAX_RETRY_AFTER_MS = 3e5;
	function createVercelAppTokenProvider(options) {
		const { clientId, teamId } = options;
		if (!clientId) throw new TypeError("`clientId` is required.");
		if (options.oidcToken === void 0 === (options.clientSecret === void 0)) throw new TypeError("Pass exactly one of `oidcToken` or `clientSecret`.");
		if (options.clientSecret !== void 0 && !options.clientSecret) throw new TypeError("`clientSecret` must not be empty.");
		if (options.oidcToken === "") throw new TypeError("`oidcToken` must not be empty.");
		const bufferMs = options.expirationBufferMs ?? DEFAULT_EXPIRATION_BUFFER_MS;
		if (!(bufferMs >= 0)) throw new TypeError("`expirationBufferMs` must be 0 or more.");
		let cached;
		let pending;
		let failure;
		let failures = 0;
		async function getNewToken() {
			try {
				const signal = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
				const auth = options.clientSecret !== void 0 ? { clientSecret: options.clientSecret } : { oidcToken: await (0, import_until_aborted.untilAborted)(readOidcToken(options.oidcToken), signal) };
				const requestedAt = Date.now();
				const { accessToken, expiresIn } = await requestVercelAppToken({
					clientId,
					teamId: teamId || ("oidcToken" in auth ? getOwnerId(auth.oidcToken) : void 0),
					auth,
					signal
				});
				const lifetimeMs = expiresIn * 1e3;
				const expiresAt = requestedAt + lifetimeMs;
				const refreshMs = Math.min(bufferMs, lifetimeMs / 2);
				cached = {
					token: accessToken,
					expiresAt,
					refreshAt: expiresAt - refreshMs,
					waitAt: expiresAt - refreshMs / 2
				};
				failure = void 0;
				failures = 0;
				return accessToken;
			} catch (error) {
				failures += 1;
				failure = {
					error,
					retryAt: Date.now() + getRetryDelayMs(failures, error)
				};
				if (cached !== void 0 && Date.now() < cached.expiresAt) return cached.token;
				throw error;
			}
		}
		return () => {
			const now = Date.now();
			if (cached !== void 0 && now < cached.refreshAt) return Promise.resolve(cached.token);
			const validToken = cached !== void 0 && now < cached.expiresAt ? cached.token : void 0;
			if (pending === void 0 && failure !== void 0 && now < failure.retryAt) return validToken !== void 0 ? Promise.resolve(validToken) : Promise.reject(failure.error);
			if (pending === void 0) {
				pending = getNewToken().finally(() => {
					pending = void 0;
				});
				pending.catch(() => {});
			}
			if (cached === void 0 || now >= cached.expiresAt) return pending;
			if (now < cached.waitAt) return Promise.resolve(cached.token);
			return waitAtMost(pending, (cached.expiresAt - now) / 2, cached.token);
		};
	}
	function createVercelAppAuthHeaders(options) {
		const getVercelAppToken = createVercelAppTokenProvider(options);
		return async () => ({ authorization: `Bearer ${await getVercelAppToken()}` });
	}
	function getRetryDelayMs(failures, error) {
		const backoffMs = Math.min(RETRY_DELAY_MS * 2 ** (failures - 1), MAX_RETRY_DELAY_MS) * (.5 + Math.random());
		const retryAfterMs = error instanceof import_auth_errors.VercelAppTokenError && error.retryAfterMs !== void 0 ? Math.min(error.retryAfterMs, MAX_RETRY_AFTER_MS) : 0;
		return Math.max(backoffMs, retryAfterMs);
	}
	function parseRetryAfterMs(value) {
		if (value === null || !value.trim()) return;
		const seconds = Number(value);
		if (Number.isFinite(seconds)) return Math.max(0, seconds * 1e3);
		const date = Date.parse(value);
		return Number.isNaN(date) ? void 0 : Math.max(0, date - Date.now());
	}
	const VERCEL_OIDC_ISSUER = "https://oidc.vercel.com";
	function getOwnerId(oidcToken) {
		const payload = oidcToken.split(".")[1];
		if (!payload) return;
		try {
			const claims = asRecord(JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/"))));
			const iss = asString(claims?.iss);
			if (iss !== VERCEL_OIDC_ISSUER && !iss?.startsWith(`${VERCEL_OIDC_ISSUER}/`)) return;
			const ownerId = asString(claims?.owner_id);
			return ownerId?.startsWith("team_") ? ownerId : void 0;
		} catch {
			return;
		}
	}
	function waitAtMost(promise, ms, fallback) {
		return new Promise((resolve, reject) => {
			const timer = setTimeout(() => resolve(fallback), ms);
			promise.then((value) => {
				clearTimeout(timer);
				resolve(value);
			}, (error) => {
				clearTimeout(timer);
				reject(error);
			});
		});
	}
	async function readOidcToken(oidcToken) {
		const token = typeof oidcToken === "function" ? await oidcToken() : oidcToken;
		if (typeof token !== "string" || !token.trim()) throw new import_auth_errors.VercelAppTokenError("The OIDC token is empty.");
		return token.trim();
	}
	async function requestVercelAppToken({ clientId, teamId, auth, signal }) {
		const form = new URLSearchParams({
			grant_type: "client_credentials",
			client_id: clientId
		});
		if ("clientSecret" in auth) form.set("client_secret", auth.clientSecret);
		else {
			form.set("client_assertion_type", OIDC_BEARER_ASSERTION_TYPE);
			form.set("client_assertion", auth.oidcToken);
		}
		if (teamId) form.set("team_id", teamId);
		const response = await fetch(TOKEN_ENDPOINT, {
			method: "POST",
			headers: {
				"Content-Type": "application/x-www-form-urlencoded",
				Accept: "application/json",
				"User-Agent": `@vercel/oidc@${import_version.version}`
			},
			body: form,
			signal
		});
		let data;
		try {
			data = await response.json();
		} catch (error) {
			if (response.ok && !(error instanceof SyntaxError)) throw error;
			data = void 0;
		}
		if (!response.ok) throw createErrorFromResponse(response, data);
		if (!data || typeof data !== "object") throw new import_auth_errors.VercelAppTokenError("Failed to get a Vercel App token: response was not a JSON object", { status: response.status });
		const body = data;
		if (typeof body.access_token !== "string" || !body.access_token) throw new import_auth_errors.VercelAppTokenError("Failed to get a Vercel App token: response did not contain an access token", { status: response.status });
		if (typeof body.token_type !== "string" || body.token_type.toLowerCase() !== "bearer") throw new import_auth_errors.VercelAppTokenError("Failed to get a Vercel App token: response did not contain a Bearer token", { status: response.status });
		const expiresIn = typeof body.expires_in === "number" && Number.isFinite(body.expires_in) && body.expires_in > 0 ? body.expires_in : 0;
		return {
			accessToken: body.access_token,
			expiresIn
		};
	}
	function createErrorFromResponse(response, data) {
		const body = asRecord(data);
		const apiError = asRecord(body?.error);
		const code = asString(body?.error) ?? asString(apiError?.code);
		const reason = [code, asString(body?.error_description) ?? asString(apiError?.message)].filter(Boolean).join(": ") || response.statusText || "unknown error";
		return new import_auth_errors.VercelAppTokenError(`Failed to get a Vercel App token (HTTP ${response.status}): ${reason}`, {
			code,
			status: response.status,
			retryAfterMs: parseRetryAfterMs(response.headers.get("retry-after"))
		});
	}
	function asRecord(value) {
		return value && typeof value === "object" ? value : void 0;
	}
	function asString(value) {
		return typeof value === "string" ? value : void 0;
	}
	0 && (module.exports = {
		createVercelAppAuthHeaders,
		createVercelAppTokenProvider
	});
}));

// node_modules/@vercel/oidc/dist/oidc-token-file.js
var require_oidc_token_file = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var oidc_token_file_exports = {};
	__export(oidc_token_file_exports, { oidcTokenFromFile: () => oidcTokenFromFile });
	module.exports = __toCommonJS(oidc_token_file_exports);
	var import_promises = __require("node:fs/promises");
	var import_auth_errors = require_auth_errors();
	function oidcTokenFromFile(filePath) {
		if (!filePath) throw new TypeError("`filePath` is required.");
		let pendingRead;
		return () => {
			pendingRead ??= readTokenFile(filePath).finally(() => {
				pendingRead = void 0;
			});
			return pendingRead;
		};
	}
	async function readTokenFile(filePath) {
		const token = (await (0, import_promises.readFile)(filePath, "utf8")).trim();
		if (!token) throw new import_auth_errors.VercelAppTokenError(`The OIDC token file is empty: ${filePath}`);
		return token;
	}
	0 && (module.exports = { oidcTokenFromFile });
}));

// node_modules/@vercel/oidc/dist/index.js
var require_dist = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __export = (target, all) => {
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
	var src_exports = {};
	__export(src_exports, {
		AccessTokenMissingError: () => import_auth_errors.AccessTokenMissingError,
		RefreshAccessTokenFailedError: () => import_auth_errors.RefreshAccessTokenFailedError,
		VercelAppTokenError: () => import_auth_errors.VercelAppTokenError,
		createVercelAppAuthHeaders: () => import_create_vercel_app_token_provider.createVercelAppAuthHeaders,
		createVercelAppTokenProvider: () => import_create_vercel_app_token_provider.createVercelAppTokenProvider,
		exchangeVercelOidcToken: () => import_exchange_vercel_oidc_token.exchangeVercelOidcToken,
		getContext: () => import_get_context.getContext,
		getVercelOidcToken: () => import_get_vercel_oidc_token_with_refresh.getVercelOidcToken,
		getVercelOidcTokenSync: () => import_get_vercel_oidc_token_sync.getVercelOidcTokenSync,
		getVercelToken: () => import_token_util.getVercelToken,
		oidcTokenFromFile: () => import_oidc_token_file.oidcTokenFromFile
	});
	module.exports = __toCommonJS(src_exports);
	var import_get_vercel_oidc_token_with_refresh = require_get_vercel_oidc_token_with_refresh();
	var import_get_vercel_oidc_token_sync = require_get_vercel_oidc_token_sync();
	var import_get_context = require_get_context();
	var import_auth_errors = require_auth_errors();
	var import_exchange_vercel_oidc_token = require_exchange_vercel_oidc_token();
	var import_token_util = require_token_util();
	var import_create_vercel_app_token_provider = require_create_vercel_app_token_provider();
	var import_oidc_token_file = require_oidc_token_file();
	0 && (module.exports = {
		AccessTokenMissingError,
		RefreshAccessTokenFailedError,
		VercelAppTokenError,
		createVercelAppAuthHeaders,
		createVercelAppTokenProvider,
		exchangeVercelOidcToken,
		getContext,
		getVercelOidcToken,
		getVercelOidcTokenSync,
		getVercelToken,
		oidcTokenFromFile
	});
}));

// node_modules/@vercel/blob/dist/chunk-LNAVPVPL.js
var import_dist = require_dist();
var supportsNewBlobFromArrayBuffer = new Promise((resolve) => {
	try {
		const helloAsArrayBuffer = new Uint8Array([
			104,
			101,
			108,
			108,
			111
		]);
		new Blob([helloAsArrayBuffer]).text().then((text) => {
			resolve(text === "hello");
		}).catch(() => {
			resolve(false);
		});
	} catch {
		resolve(false);
	}
});
function isWebReadableStream(value) {
	return typeof value === "object" && value !== null && typeof value.getReader === "function" && typeof value.cancel === "function";
}
function isArrayBuffer(value) {
	return value instanceof ArrayBuffer || Object.prototype.toString.call(value) === "[object ArrayBuffer]";
}
function isBlobWithStream(value) {
	return typeof value === "object" && value !== null && typeof value.stream === "function" && typeof value.arrayBuffer === "function" && typeof value.size === "number";
}
async function toReadableStream(value) {
	if (isWebReadableStream(value)) return value;
	if (isBlobWithStream(value)) return value.stream();
	if (isNodeJsReadableStream(value)) return nodeReadableToWeb(value);
	let streamValue;
	if (isArrayBuffer(value)) streamValue = new Uint8Array(value);
	else if (value instanceof Uint8Array) streamValue = value;
	else if (ArrayBuffer.isView(value)) streamValue = new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
	else streamValue = stringToUint8Array(value);
	if (await supportsNewBlobFromArrayBuffer) {
		const blobPart = isArrayBuffer(streamValue.buffer) ? streamValue : new Uint8Array(streamValue);
		return new Blob([blobPart]).stream();
	}
	return new ReadableStream({ start(controller) {
		controller.enqueue(streamValue);
		controller.close();
	} });
}
function isNodeJsReadableStream(value) {
	return typeof value === "object" && value !== null && typeof value.pipe === "function" && value.readable && typeof value._read === "function" && typeof value._readableState === "object";
}
function findReadableToWeb(stream) {
	var _a2;
	let proto = Object.getPrototypeOf(stream);
	let toWeb;
	while (proto && proto !== Object.prototype) {
		const candidate = (_a2 = proto.constructor) == null ? void 0 : _a2.toWeb;
		if (typeof candidate === "function") toWeb = candidate;
		proto = Object.getPrototypeOf(proto);
	}
	return toWeb;
}
function toUint8ArrayChunk(value) {
	if (typeof value === "string") return stringToUint8Array(value);
	if (value instanceof Uint8Array) return value;
	if (ArrayBuffer.isView(value)) return new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
	if (isArrayBuffer(value)) return new Uint8Array(value);
	return stringToUint8Array(String(value));
}
function nodeReadableToWeb(stream) {
	const toWeb = findReadableToWeb(stream);
	if (toWeb) {
		const webStream = toWeb(stream);
		if (isWebReadableStream(webStream)) return webStream;
		if (typeof webStream === "object" && webStream !== null && isWebReadableStream(webStream.readable)) return webStream.readable;
	}
	if (typeof stream[Symbol.asyncIterator] === "function") {
		const iterator = stream[Symbol.asyncIterator]();
		return new ReadableStream({
			async pull(controller) {
				const { value, done } = await iterator.next();
				if (done) {
					controller.close();
					return;
				}
				controller.enqueue(toUint8ArrayChunk(value));
			},
			async cancel(reason) {
				var _a2;
				await ((_a2 = iterator.return) == null ? void 0 : _a2.call(iterator, reason));
			}
		});
	}
	throw new TypeError("Vercel Blob: Unsupported Readable stream; expected a Node.js Readable stream or an async iterable stream.");
}
function stringToUint8Array(s) {
	return new TextEncoder().encode(s);
}
async function getVercelOidcToken$1() {
	try {
		const token = (await (0, import_dist.getVercelOidcToken)()).trim();
		return token === "" ? void 0 : token;
	} catch {
		return;
	}
}
var defaultVercelBlobApiUrl = "https://vercel.com/api/blob";
function readEnv(name) {
	try {
		const value = process.env[name];
		return typeof value === "string" && value.trim() !== "" ? value.trim() : void 0;
	} catch {
		return;
	}
}
function parseStoreIdFromReadWriteToken(token) {
	const [, , , storeId = ""] = token.split("_");
	return storeId;
}
function base64UrlDecodeDelegationSegment(segment) {
	let base64 = segment.replace(/-/g, "+").replace(/_/g, "/");
	const padding = 4 - base64.length % 4;
	if (padding !== 4) base64 += "=".repeat(padding);
	if (typeof atob === "function") return atob(base64);
	if (typeof Buffer !== "undefined") return Buffer.from(base64, "base64").toString("utf8");
	throw new BlobError("Cannot decode base64: no atob or Buffer available.");
}
function parseStoreIdFromDelegationToken(delegationToken) {
	const dot = delegationToken.indexOf(".");
	if (dot < 0) throw new BlobError("Invalid delegation token format.");
	const payloadSeg = delegationToken.slice(0, dot);
	let parsed;
	try {
		parsed = JSON.parse(base64UrlDecodeDelegationSegment(payloadSeg));
	} catch {
		throw new BlobError("Invalid delegation token payload.");
	}
	if (!parsed.storeId || typeof parsed.storeId !== "string") throw new BlobError("Delegation token payload is missing `storeId`.");
	return normalizeStoreId(parsed.storeId);
}
function normalizeStoreId(storeId) {
	return storeId.startsWith("store_") ? storeId.slice(6) : storeId;
}
async function resolveBlobAuth(options) {
	var _a2, _b2;
	if (options == null ? void 0 : options.presignedUrlPayload) return {
		kind: "presigned",
		storeId: parseStoreIdFromDelegationToken(options.presignedUrlPayload.delegationToken)
	};
	if (options == null ? void 0 : options.token) {
		const storeId = parseStoreIdFromReadWriteToken(options.token);
		return {
			kind: "readWrite",
			token: options.token,
			storeId
		};
	}
	const manualOidcToken = (_a2 = options == null ? void 0 : options.oidcToken) == null ? void 0 : _a2.trim();
	const oidcToken = manualOidcToken || await getVercelOidcToken$1();
	if (oidcToken) {
		const manualStoreId = (_b2 = options == null ? void 0 : options.storeId) == null ? void 0 : _b2.trim();
		if (manualStoreId) return {
			kind: "oidc",
			token: oidcToken,
			storeId: normalizeStoreId(manualStoreId)
		};
		const blobStoreId = readEnv("BLOB_STORE_ID");
		if (blobStoreId) return {
			kind: "oidc",
			token: oidcToken,
			storeId: normalizeStoreId(blobStoreId)
		};
		if (manualOidcToken) throw new BlobError("oidcToken was passed, but no storeId was found. Pass a `storeId` option or set `BLOB_STORE_ID` to use OIDC auth");
	}
	const readWrite = readEnv("BLOB_READ_WRITE_TOKEN");
	if (readWrite) return {
		kind: "readWrite",
		token: readWrite,
		storeId: parseStoreIdFromReadWriteToken(readWrite)
	};
	throw new BlobError("No blob credentials found. Pass a `token` option, set `BLOB_READ_WRITE_TOKEN`, or use `oidcToken` (or `VERCEL_OIDC_TOKEN`) with `storeId` or `BLOB_STORE_ID`.");
}
var BlobError = class extends Error {
	constructor(message) {
		super(`Vercel Blob: ${message}`);
	}
};
function isPlainObject(value) {
	if (typeof value !== "object" || value === null) return false;
	const prototype = Object.getPrototypeOf(value);
	return (prototype === null || prototype === Object.prototype || Object.getPrototypeOf(prototype) === null) && !(Symbol.toStringTag in value) && !(Symbol.iterator in value);
}
var disallowedPathnameCharacters = ["//"];
var cachedRequestDuplexSupport;
function supportsRequestDuplex() {
	if (cachedRequestDuplexSupport !== void 0) return cachedRequestDuplexSupport;
	try {
		let duplexAccessed = false;
		const hasContentType = new Request("https://vercel.com", {
			body: new ReadableStream(),
			method: "POST",
			get duplex() {
				duplexAccessed = true;
				return "half";
			}
		}).headers.has("Content-Type");
		cachedRequestDuplexSupport = duplexAccessed && !hasContentType;
	} catch {
		cachedRequestDuplexSupport = false;
	}
	return cachedRequestDuplexSupport;
}
function isLocalhostUrl(url) {
	return url.startsWith("http://localhost") || url.startsWith("http://127.0.0.1") || url.startsWith("http://[::1]");
}
function isBrowserLikeContext() {
	return typeof window !== "undefined" || typeof globalThis.importScripts === "function";
}
function supportsRequestStreams() {
	if (isBrowserLikeContext() && isLocalhostUrl(getApiUrl())) return false;
	return supportsRequestDuplex();
}
function getApiUrlOverride() {
	try {
		return process.env.VERCEL_BLOB_API_URL || process.env.NEXT_PUBLIC_VERCEL_BLOB_API_URL || null;
	} catch {
		return null;
	}
}
function getApiUrl(pathname = "") {
	var _a2;
	return `${(_a2 = getApiUrlOverride()) != null ? _a2 : defaultVercelBlobApiUrl}${pathname}`;
}
var TEXT_ENCODER = typeof TextEncoder === "function" ? new TextEncoder() : null;
function computeBodyLength(body) {
	if (!body) return 0;
	if (typeof body === "string") {
		if (TEXT_ENCODER) return TEXT_ENCODER.encode(body).byteLength;
		return new Blob([body]).size;
	}
	if ("byteLength" in body && typeof body.byteLength === "number") return body.byteLength;
	if ("size" in body && typeof body.size === "number") return body.size;
	return 0;
}
var createChunkTransformStream = (chunkSize, onProgress) => {
	let buffer = /* @__PURE__ */ new Uint8Array(0);
	return new TransformStream({
		transform(chunk, controller) {
			const newBuffer = new Uint8Array(buffer.length + chunk.byteLength);
			newBuffer.set(buffer);
			newBuffer.set(new Uint8Array(chunk), buffer.length);
			buffer = newBuffer;
			while (buffer.length >= chunkSize) {
				const newChunk = buffer.slice(0, chunkSize);
				controller.enqueue(newChunk);
				onProgress?.(newChunk.byteLength);
				buffer = buffer.slice(chunkSize);
			}
		},
		flush(controller) {
			if (buffer.length > 0) {
				controller.enqueue(buffer);
				onProgress?.(buffer.byteLength);
			}
		}
	});
};
function isReadableStream(value) {
	return typeof value === "object" && value !== null && typeof value.getReader === "function" && typeof value.cancel === "function";
}
function isStream(value) {
	if (isReadableStream(value)) return true;
	if (isNodeJsReadableStream(value)) return true;
	return false;
}
var addPresignedParams = (url, presignedUrlPayload) => {
	const urlObj = new URL(url);
	for (const [key, value] of Object.entries(presignedUrlPayload.params)) urlObj.searchParams.set(key, value);
	urlObj.searchParams.set("vercel-blob-delegation", presignedUrlPayload.delegationToken);
	urlObj.searchParams.set("vercel-blob-signature", presignedUrlPayload.signature);
	return urlObj.toString();
};
function isUrl(urlOrPathname) {
	return urlOrPathname.startsWith("http://") || urlOrPathname.startsWith("https://");
}
function isAllowedBlobUrl(url) {
	if (url.hostname.endsWith(".blob.vercel-storage.com")) return true;
	const apiUrlOverride = getApiUrlOverride();
	if (!apiUrlOverride) return false;
	try {
		return new URL(apiUrlOverride).origin === url.origin;
	} catch {
		return false;
	}
}
function constructBlobUrl(storeId, pathname, access) {
	return `https://${storeId}.${access}.blob.vercel-storage.com/${pathname}`;
}
var debugIsActive = false;
var _a;
var _b;
try {
	if (((_a = process.env.DEBUG) == null ? void 0 : _a.includes("blob")) || ((_b = process.env.NEXT_PUBLIC_DEBUG) == null ? void 0 : _b.includes("blob"))) debugIsActive = true;
} catch {}
function debug(message, ...args) {
	if (debugIsActive) console.debug(`vercel-blob: ${message}`, ...args);
}
var objectToString = Object.prototype.toString;
var isError = (value) => objectToString.call(value) === "[object Error]";
var errorMessages = /* @__PURE__ */ new Set([
	"network error",
	"Failed to fetch",
	"NetworkError when attempting to fetch resource.",
	"The Internet connection appears to be offline.",
	"Load failed",
	"Network request failed",
	"fetch failed",
	"terminated"
]);
function isNetworkError(error) {
	if (!(error && isError(error) && error.name === "TypeError" && typeof error.message === "string")) return false;
	if (error.message === "Load failed") return error.stack === void 0;
	return errorMessages.has(error.message);
}
function hasFetch() {
	return typeof fetch === "function";
}
function hasFetchWithUploadProgress() {
	return hasFetch() && supportsRequestStreams();
}
var CHUNK_SIZE = 65536;
var blobFetch = async ({ input, init, onUploadProgress }) => {
	debug("using fetch");
	let body;
	if (init.body) {
		if (onUploadProgress) {
			const stream = await toReadableStream(init.body);
			let loaded = 0;
			const chunkTransformStream = createChunkTransformStream(CHUNK_SIZE, (newLoaded) => {
				loaded += newLoaded;
				onUploadProgress(loaded);
			});
			body = stream.pipeThrough(chunkTransformStream);
		} else body = init.body;
	}
	const duplex = supportsRequestDuplex() && body && isStream(body) ? "half" : void 0;
	return fetch(input, {
		...init,
		...init.body ? { body } : {},
		duplex
	});
};
function hasXhr() {
	return typeof XMLHttpRequest !== "undefined";
}
var blobXhr = async ({ input, init, onUploadProgress }) => {
	debug("using xhr");
	let body = null;
	if (init.body) {
		if (isReadableStream(init.body)) body = await new Response(init.body).blob();
		else body = init.body;
	}
	return new Promise((resolve, reject) => {
		const xhr = new XMLHttpRequest();
		xhr.open(init.method || "GET", input.toString(), true);
		if (onUploadProgress) xhr.upload.addEventListener("progress", (event) => {
			if (event.lengthComputable) onUploadProgress(event.loaded);
		});
		xhr.onload = () => {
			var _a2;
			if ((_a2 = init.signal) == null ? void 0 : _a2.aborted) {
				reject(new DOMException("The user aborted the request.", "AbortError"));
				return;
			}
			const headers = new Headers();
			xhr.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((line) => {
				const parts = line.split(": ");
				const key = parts.shift();
				const value = parts.join(": ");
				if (key) headers.set(key.toLowerCase(), value);
			});
			resolve(new Response(xhr.response, {
				status: xhr.status,
				statusText: xhr.statusText,
				headers
			}));
		};
		xhr.onerror = () => {
			reject(/* @__PURE__ */ new TypeError("Network request failed"));
		};
		xhr.ontimeout = () => {
			reject(/* @__PURE__ */ new TypeError("Network request timed out"));
		};
		xhr.onabort = () => {
			reject(new DOMException("The user aborted a request.", "AbortError"));
		};
		if (init.headers) new Headers(init.headers).forEach((value, key) => {
			xhr.setRequestHeader(key, value);
		});
		if (init.signal) {
			init.signal.addEventListener("abort", () => {
				xhr.abort();
			});
			if (init.signal.aborted) {
				xhr.abort();
				return;
			}
		}
		xhr.send(body);
	});
};
var blobRequest = async ({ input, init, onUploadProgress }) => {
	if (onUploadProgress) {
		if (hasFetchWithUploadProgress()) return blobFetch({
			input,
			init,
			onUploadProgress
		});
		if (hasXhr()) return blobXhr({
			input,
			init,
			onUploadProgress
		});
	}
	if (hasFetch()) return blobFetch({
		input,
		init
	});
	if (hasXhr()) return blobXhr({
		input,
		init
	});
	throw new Error("No request implementation available");
};
var MAX_TIMEOUT_MS = 0x7fffffff;
function sleep(ms, signal) {
	var _a2;
	if (signal == null ? void 0 : signal.aborted) return Promise.reject((_a2 = signal.reason) != null ? _a2 : new DOMException("The operation was aborted.", "AbortError"));
	return new Promise((resolve, reject) => {
		const onAbort = () => {
			var _a3;
			clearTimeout(timer);
			reject((_a3 = signal == null ? void 0 : signal.reason) != null ? _a3 : new DOMException("The operation was aborted.", "AbortError"));
		};
		const timer = setTimeout(() => {
			signal?.removeEventListener("abort", onAbort);
			resolve();
		}, ms);
		signal?.addEventListener("abort", onAbort, { once: true });
	});
}
async function retry(fn, options) {
	const { retries, factor = 2, minTimeout = 1e3, maxTimeout = 1e400, randomize = true, signal, onRetry } = options;
	const maxRetries = retries > 0 ? retries : 0;
	for (let attempt = 0;; attempt++) {
		let bailed = false;
		let bailError;
		let rejectOnBail;
		const bailPromise = new Promise((_resolve, reject) => {
			rejectOnBail = reject;
		});
		bailPromise.catch(() => {});
		const bail = (error) => {
			if (!bailed) {
				bailed = true;
				bailError = error;
				rejectOnBail?.(error);
			}
		};
		let result;
		try {
			result = await Promise.race([fn(bail, attempt + 1), bailPromise]);
		} catch (error) {
			if (bailed) throw bailError;
			if (attempt >= maxRetries) throw error;
			onRetry?.(error, attempt + 1);
			const random = randomize ? Math.random() + 1 : 1;
			await sleep(Math.min(Math.round(random * Math.max(minTimeout, 1) * factor ** attempt), maxTimeout, MAX_TIMEOUT_MS), signal);
			continue;
		}
		if (bailed) throw bailError;
		return result;
	}
}
var MAXIMUM_PATHNAME_LENGTH = 950;
var BlobAccessError = class extends BlobError {
	constructor() {
		super("Access denied, please provide a valid token for this resource.");
	}
};
var BlobOidcEnvironmentNotAllowedError = class extends BlobError {
	constructor(message) {
		super(message != null ? message : "OIDC is enabled for this project, but not for this token's environment.");
	}
};
var BlobContentTypeNotAllowedError = class extends BlobError {
	constructor(message) {
		super(`Content type mismatch, ${message}.`);
	}
};
var BlobPathnameMismatchError = class extends BlobError {
	constructor(message) {
		super(`Pathname mismatch, ${message}. Check the pathname used in upload() or put() matches the one from the client token.`);
	}
};
var BlobClientTokenExpiredError = class extends BlobError {
	constructor() {
		super("Client token has expired.");
	}
};
var BlobFileTooLargeError = class extends BlobError {
	constructor(message) {
		super(`File is too large, ${message}.`);
	}
};
var BlobStoreNotFoundError = class extends BlobError {
	constructor() {
		super("This store does not exist.");
	}
};
var BlobStoreSuspendedError = class extends BlobError {
	constructor() {
		super("This store has been suspended.");
	}
};
var BlobUnknownError = class extends BlobError {
	constructor() {
		super("Unknown error, please visit https://vercel.com/help.");
	}
};
var BlobNotFoundError = class extends BlobError {
	constructor() {
		super("The requested blob does not exist");
	}
};
var BlobServiceNotAvailable = class extends BlobError {
	constructor() {
		super("The blob service is currently not available. Please try again.");
	}
};
var BlobServiceRateLimited = class extends BlobError {
	constructor(seconds) {
		super(`Too many requests please lower the number of concurrent requests ${seconds ? ` - try again in ${seconds} seconds` : ""}.`);
		this.retryAfter = seconds != null ? seconds : 0;
	}
};
var BlobRequestAbortedError = class extends BlobError {
	constructor() {
		super("The request was aborted.");
	}
};
var BlobPreconditionFailedError = class extends BlobError {
	constructor() {
		super("Precondition failed: ETag mismatch.");
	}
};
var BLOB_API_VERSION = 13;
function getApiVersion() {
	let versionOverride = null;
	try {
		versionOverride = process.env.VERCEL_BLOB_API_VERSION_OVERRIDE || process.env.NEXT_PUBLIC_VERCEL_BLOB_API_VERSION_OVERRIDE;
	} catch {}
	return `${versionOverride != null ? versionOverride : BLOB_API_VERSION}`;
}
function getRetries() {
	try {
		const retries = process.env.VERCEL_BLOB_RETRIES || "10";
		return parseInt(retries, 10);
	} catch {
		return 10;
	}
}
function createBlobServiceRateLimited(response) {
	const retryAfter = response.headers.get("retry-after");
	return new BlobServiceRateLimited(retryAfter ? parseInt(retryAfter, 10) : void 0);
}
async function getBlobError(response) {
	var _a2, _b2, _c;
	let code;
	let message;
	try {
		const data = await response.json();
		code = (_b2 = (_a2 = data.error) == null ? void 0 : _a2.code) != null ? _b2 : "unknown_error";
		message = (_c = data.error) == null ? void 0 : _c.message;
	} catch {
		code = "unknown_error";
	}
	if ((message == null ? void 0 : message.includes("contentType")) && message.includes("is not allowed")) code = "content_type_not_allowed";
	if ((message == null ? void 0 : message.includes("\"pathname\"")) && message.includes("does not match the token payload")) code = "client_token_pathname_mismatch";
	if (message === "Token expired") code = "client_token_expired";
	if (message == null ? void 0 : message.includes("the file length cannot be greater than")) code = "file_too_large";
	if ((message == null ? void 0 : message.startsWith("OIDC is enabled for this project, but not for the")) && message.includes("environment.")) code = "oidc_environment_not_allowed";
	let error;
	switch (code) {
		case "store_suspended":
			error = new BlobStoreSuspendedError();
			break;
		case "forbidden":
			error = new BlobAccessError();
			break;
		case "oidc_environment_not_allowed":
			error = new BlobOidcEnvironmentNotAllowedError(message);
			break;
		case "content_type_not_allowed":
			error = new BlobContentTypeNotAllowedError(message);
			break;
		case "client_token_pathname_mismatch":
			error = new BlobPathnameMismatchError(message);
			break;
		case "client_token_expired":
			error = new BlobClientTokenExpiredError();
			break;
		case "file_too_large":
			error = new BlobFileTooLargeError(message);
			break;
		case "not_found":
			error = new BlobNotFoundError();
			break;
		case "client_token_not_allowed":
			error = new BlobError(message != null ? message : "This operation is not available when using a client token. Use a read–write or OIDC token on the server.");
			break;
		case "store_not_found":
			error = new BlobStoreNotFoundError();
			break;
		case "bad_request":
			error = new BlobError(message != null ? message : "Bad request");
			break;
		case "service_unavailable":
			error = new BlobServiceNotAvailable();
			break;
		case "rate_limited":
			error = createBlobServiceRateLimited(response);
			break;
		case "precondition_failed":
			error = new BlobPreconditionFailedError();
			break;
		default: error = new BlobUnknownError();
	}
	return {
		code,
		error
	};
}
function isAbortError(error) {
	return typeof error === "object" && error !== null && "name" in error && error.name === "AbortError";
}
function getTimeoutReason(signal) {
	const reason = (signal == null ? void 0 : signal.aborted) ? signal.reason : void 0;
	return typeof reason === "object" && reason !== null && reason.name === "TimeoutError" ? reason : void 0;
}
function isTypeError(error) {
	return error instanceof TypeError || typeof error === "object" && error !== null && "name" in error && error.name === "TypeError";
}
async function requestApi(pathname, init, commandOptions) {
	var _a2, _b2;
	const apiVersion = getApiVersion();
	const auth = await resolveBlobAuth(commandOptions);
	const bearerToken = auth.kind === "presigned" ? void 0 : auth.token;
	const extraHeaders = getProxyThroughAlternativeApiHeaderFromEnv();
	let requestInput = getApiUrl(pathname);
	if (commandOptions == null ? void 0 : commandOptions.presignedUrlPayload) requestInput = addPresignedParams(requestInput, commandOptions.presignedUrlPayload);
	const requestId = `${auth.storeId}:${Date.now()}:${Math.random().toString(16).slice(2)}`;
	let retryCount = 0;
	let bodyLength = 0;
	let totalLoaded = 0;
	const sendBodyLength = (commandOptions == null ? void 0 : commandOptions.onUploadProgress) || shouldUseXContentLength();
	if (init.body && sendBodyLength) bodyLength = computeBodyLength(init.body);
	if (commandOptions == null ? void 0 : commandOptions.onUploadProgress) commandOptions.onUploadProgress({
		loaded: 0,
		total: bodyLength,
		percentage: 0
	});
	let apiResponse;
	try {
		apiResponse = await retry(async (bail) => {
			var _a3;
			let res;
			try {
				res = await blobRequest({
					input: requestInput,
					init: {
						...init,
						headers: {
							"x-api-blob-request-id": requestId,
							"x-vercel-blob-store-id": auth.storeId,
							"x-api-blob-request-attempt": String(retryCount),
							"x-api-version": apiVersion,
							...sendBodyLength ? { "x-content-length": String(bodyLength) } : {},
							...bearerToken !== void 0 ? { authorization: `Bearer ${bearerToken}` } : {},
							...extraHeaders,
							...init.headers
						}
					},
					onUploadProgress: (commandOptions == null ? void 0 : commandOptions.onUploadProgress) ? (loaded) => {
						var _a4;
						const total = bodyLength !== 0 ? bodyLength : loaded;
						totalLoaded = loaded;
						const percentage = bodyLength > 0 ? Number((loaded / total * 100).toFixed(2)) : 0;
						if (percentage === 100 && bodyLength > 0) return;
						(_a4 = commandOptions.onUploadProgress) == null || _a4.call(commandOptions, {
							loaded,
							total,
							percentage
						});
					} : void 0
				});
			} catch (error2) {
				const timeoutReason = getTimeoutReason(init.signal);
				if (timeoutReason) {
					bail(timeoutReason);
					return;
				}
				if (isAbortError(error2) || ((_a3 = init.signal) == null ? void 0 : _a3.aborted)) {
					bail(new BlobRequestAbortedError());
					return;
				}
				if (isNetworkError(error2)) throw error2;
				if (isTypeError(error2)) {
					bail(error2);
					return;
				}
				throw error2;
			}
			if (res.ok) return res;
			const { code, error } = await getBlobError(res);
			if (code === "unknown_error" || code === "service_unavailable" || code === "internal_server_error") throw error;
			bail(error);
		}, {
			retries: getRetries(),
			signal: (_a2 = init.signal) != null ? _a2 : void 0,
			onRetry: (error) => {
				if (error instanceof Error) debug(`retrying API request to ${pathname}`, error.message);
				retryCount = retryCount + 1;
			}
		});
	} catch (error) {
		const timeoutReason = getTimeoutReason(init.signal);
		if (timeoutReason) throw timeoutReason;
		if (isAbortError(error) || ((_b2 = init.signal) == null ? void 0 : _b2.aborted)) throw new BlobRequestAbortedError();
		throw error;
	}
	if (!apiResponse) throw new BlobUnknownError();
	if (commandOptions == null ? void 0 : commandOptions.onUploadProgress) commandOptions.onUploadProgress({
		loaded: totalLoaded,
		total: totalLoaded,
		percentage: 100
	});
	return await apiResponse.json();
}
function getProxyThroughAlternativeApiHeaderFromEnv() {
	const extraHeaders = {};
	try {
		if ("VERCEL_BLOB_PROXY_THROUGH_ALTERNATIVE_API" in process.env && process.env.VERCEL_BLOB_PROXY_THROUGH_ALTERNATIVE_API !== void 0) extraHeaders["x-proxy-through-alternative-api"] = process.env.VERCEL_BLOB_PROXY_THROUGH_ALTERNATIVE_API;
		else if ("NEXT_PUBLIC_VERCEL_BLOB_PROXY_THROUGH_ALTERNATIVE_API" in process.env && process.env.NEXT_PUBLIC_VERCEL_BLOB_PROXY_THROUGH_ALTERNATIVE_API !== void 0) extraHeaders["x-proxy-through-alternative-api"] = process.env.NEXT_PUBLIC_VERCEL_BLOB_PROXY_THROUGH_ALTERNATIVE_API;
	} catch {}
	return extraHeaders;
}
function shouldUseXContentLength() {
	try {
		return process.env.VERCEL_BLOB_USE_X_CONTENT_LENGTH === "1";
	} catch {
		return false;
	}
}
var optimizeImageFormatToMimeType = {
	jpeg: "image/jpeg",
	png: "image/png",
	webp: "image/webp",
	avif: "image/avif"
};
function validateOptimizeImageOptions(optimizeImage) {
	if (typeof optimizeImage !== "object" || optimizeImage === null) throw new BlobError("optimizeImage must be an object, see usage");
	const { width, quality, format } = optimizeImage;
	if (!Number.isInteger(width) || width < 1 || width > 8192) throw new BlobError("optimizeImage.width must be an integer between 1 and 8192");
	if (quality !== void 0 && (!Number.isInteger(quality) || quality < 1 || quality > 100)) throw new BlobError("optimizeImage.quality must be an integer between 1 and 100");
	if (format !== void 0 && !(format in optimizeImageFormatToMimeType)) throw new BlobError(`optimizeImage.format must be one of: ${Object.keys(optimizeImageFormatToMimeType).join(", ")}`);
}
function validateOptimizeImageSourceContentType(contentType) {
	if (contentType && contentType !== "application/octet-stream" && !contentType.startsWith("image/")) throw new BlobError(`optimizeImage requires an image body, but the content type is "${contentType}"`);
}
function addOptimizeImageParams(params, optimizeImage) {
	var _a2;
	validateOptimizeImageOptions(optimizeImage);
	params.set("width", String(optimizeImage.width));
	params.set("quality", String((_a2 = optimizeImage.quality) != null ? _a2 : 75));
	if (optimizeImage.format) params.set("format", optimizeImageFormatToMimeType[optimizeImage.format]);
}
var putOptionHeaderMap = {
	cacheControlMaxAge: "x-cache-control-max-age",
	addRandomSuffix: "x-add-random-suffix",
	allowOverwrite: "x-allow-overwrite",
	contentType: "x-content-type",
	access: "x-vercel-blob-access",
	ifMatch: "x-if-match",
	ttlDays: "x-ttl-days"
};
function toPutBlobResult(response) {
	return {
		url: response.url,
		downloadUrl: response.downloadUrl,
		pathname: response.pathname,
		contentType: response.contentType,
		contentDisposition: response.contentDisposition,
		etag: response.etag,
		...response.expiresAt && { expiresAt: new Date(response.expiresAt) }
	};
}
function createPutHeaders(allowedOptions, options) {
	const headers = {};
	headers[putOptionHeaderMap.access] = options.access;
	if (allowedOptions.includes("contentType") && options.contentType) headers[putOptionHeaderMap.contentType] = options.contentType;
	if (allowedOptions.includes("addRandomSuffix") && options.addRandomSuffix !== void 0) headers[putOptionHeaderMap.addRandomSuffix] = options.addRandomSuffix ? "1" : "0";
	if (allowedOptions.includes("ifMatch") && options.ifMatch) {
		if (options.allowOverwrite === false) throw new BlobError("ifMatch and allowOverwrite: false are contradictory. ifMatch is used for conditional overwrites, which requires allowOverwrite to be true.");
		headers[putOptionHeaderMap.ifMatch] = options.ifMatch;
		if (allowedOptions.includes("allowOverwrite") && options.allowOverwrite === void 0) headers[putOptionHeaderMap.allowOverwrite] = "1";
	}
	if (allowedOptions.includes("allowOverwrite") && options.allowOverwrite !== void 0) headers[putOptionHeaderMap.allowOverwrite] = options.allowOverwrite ? "1" : "0";
	if (allowedOptions.includes("cacheControlMaxAge") && options.cacheControlMaxAge !== void 0) headers[putOptionHeaderMap.cacheControlMaxAge] = options.cacheControlMaxAge.toString();
	if (allowedOptions.includes("ttlDays") && options.ttlDays !== void 0) headers[putOptionHeaderMap.ttlDays] = options.ttlDays.toString();
	return headers;
}
async function createPutOptions({ pathname, options, extraChecks, getToken }) {
	if (!pathname) throw new BlobError("pathname is required");
	if (pathname.length > 950) throw new BlobError(`pathname is too long, maximum length is ${950}`);
	for (const invalidCharacter of disallowedPathnameCharacters) if (pathname.includes(invalidCharacter)) throw new BlobError(`pathname cannot contain "${invalidCharacter}", please encode it if needed`);
	if (!options) throw new BlobError("missing options, see usage");
	if (options.access !== "public" && options.access !== "private") throw new BlobError("access must be \"private\" or \"public\", see https://vercel.com/docs/vercel-blob");
	if (extraChecks) extraChecks(options);
	if (getToken) options.token = await getToken(pathname, options);
	return options;
}
function createCompleteMultipartUploadMethod({ allowedOptions, getToken, extraChecks }) {
	return async (pathname, parts, optionsInput) => {
		const options = await createPutOptions({
			pathname,
			options: optionsInput,
			extraChecks,
			getToken
		});
		const headers = createPutHeaders(allowedOptions, options);
		return completeMultipartUpload$1({
			uploadId: options.uploadId,
			key: options.key,
			pathname,
			headers,
			options,
			parts
		});
	};
}
async function completeMultipartUpload$1({ uploadId, key, pathname, parts, headers, options }) {
	const params = new URLSearchParams({ pathname });
	try {
		const response = await requestApi(`/mpu?${params.toString()}`, {
			method: "POST",
			headers: {
				...headers,
				"content-type": "application/json",
				"x-mpu-action": "complete",
				"x-mpu-upload-id": uploadId,
				"x-mpu-key": encodeURIComponent(key)
			},
			body: JSON.stringify(parts),
			signal: options.abortSignal
		}, options);
		debug("mpu: complete", response);
		return toPutBlobResult(response);
	} catch (error) {
		if (error instanceof TypeError && (error.message === "Failed to fetch" || error.message === "fetch failed")) throw new BlobServiceNotAvailable();
		else throw error;
	}
}
function createCreateMultipartUploadMethod({ allowedOptions, getToken, extraChecks }) {
	return async (pathname, optionsInput) => {
		const options = await createPutOptions({
			pathname,
			options: optionsInput,
			extraChecks,
			getToken
		});
		const createMultipartUploadResponse = await createMultipartUpload$1(pathname, createPutHeaders(allowedOptions, options), options);
		return {
			key: createMultipartUploadResponse.key,
			uploadId: createMultipartUploadResponse.uploadId
		};
	};
}
async function createMultipartUpload$1(pathname, headers, options) {
	debug("mpu: create", "pathname:", pathname);
	const params = new URLSearchParams({ pathname });
	try {
		const response = await requestApi(`/mpu?${params.toString()}`, {
			method: "POST",
			headers: {
				...headers,
				"x-mpu-action": "create"
			},
			signal: options.abortSignal
		}, options);
		debug("mpu: create", response);
		return response;
	} catch (error) {
		if (error instanceof TypeError && (error.message === "Failed to fetch" || error.message === "fetch failed")) throw new BlobServiceNotAvailable();
		throw error;
	}
}
function throttle(fn, wait) {
	let timeoutId;
	let lastCallTime = -1e400;
	function throttled(...args) {
		clearTimeout(timeoutId);
		const now = Date.now();
		const delayForNextCall = wait - (now - lastCallTime);
		if (delayForNextCall <= 0) {
			lastCallTime = now;
			timeoutId = void 0;
			fn.apply(this, args);
		} else timeoutId = setTimeout(() => {
			lastCallTime = Date.now();
			timeoutId = void 0;
			fn.apply(this, args);
		}, delayForNextCall);
	}
	throttled.cancel = () => {
		clearTimeout(timeoutId);
		timeoutId = void 0;
	};
	return throttled;
}
function createUploadPartMethod({ allowedOptions, getToken, extraChecks }) {
	return async (pathname, body, optionsInput) => {
		const options = await createPutOptions({
			pathname,
			options: optionsInput,
			extraChecks,
			getToken
		});
		const headers = createPutHeaders(allowedOptions, options);
		if (isPlainObject(body)) throw new BlobError("Body must be a string, buffer or stream. You sent a plain JavaScript object, double check what you're trying to upload.");
		return {
			etag: (await uploadPart$1({
				uploadId: options.uploadId,
				key: options.key,
				pathname,
				part: {
					blob: body,
					partNumber: options.partNumber
				},
				headers,
				options
			})).etag,
			partNumber: options.partNumber
		};
	};
}
async function uploadPart$1({ uploadId, key, pathname, headers, options, internalAbortController = new AbortController(), part }) {
	var _a2, _b2, _c;
	const responsePromise = requestApi(`/mpu?${new URLSearchParams({ pathname }).toString()}`, {
		signal: internalAbortController.signal,
		method: "POST",
		headers: {
			...headers,
			"x-mpu-action": "upload",
			"x-mpu-key": encodeURIComponent(key),
			"x-mpu-upload-id": uploadId,
			"x-mpu-part-number": part.partNumber.toString()
		},
		body: part.blob
	}, options);
	function handleAbort() {
		var _a3;
		internalAbortController.abort((_a3 = options.abortSignal) == null ? void 0 : _a3.reason);
	}
	if ((_a2 = options.abortSignal) == null ? void 0 : _a2.aborted) handleAbort();
	else (_b2 = options.abortSignal) == null || _b2.addEventListener("abort", handleAbort);
	const response = await responsePromise;
	(_c = options.abortSignal) == null || _c.removeEventListener("abort", handleAbort);
	return response;
}
var maxConcurrentUploads = typeof window !== "undefined" ? 6 : 8;
var partSizeInBytes = 8388608;
var maxBytesInMemory = maxConcurrentUploads * partSizeInBytes * 2;
function uploadAllParts({ uploadId, key, pathname, stream, headers, options, totalToLoad }) {
	debug("mpu: upload init", "key:", key);
	const internalAbortController = new AbortController();
	return new Promise((resolve, reject) => {
		const partsToUpload = [];
		const completedParts = [];
		const reader = stream.getReader();
		let activeUploads = 0;
		let reading = false;
		let currentPartNumber = 1;
		let rejected = false;
		let currentBytesInMemory = 0;
		let doneReading = false;
		let bytesSent = 0;
		let arrayBuffers = [];
		let currentPartBytesRead = 0;
		let onUploadProgress;
		const totalLoadedPerPartNumber = {};
		if (options.onUploadProgress) onUploadProgress = throttle(() => {
			var _a2;
			const loaded = Object.values(totalLoadedPerPartNumber).reduce((acc, cur) => {
				return acc + cur;
			}, 0);
			const total = totalToLoad || loaded;
			const percentage = totalToLoad > 0 ? Number(((loaded / totalToLoad || loaded) * 100).toFixed(2)) : 0;
			(_a2 = options.onUploadProgress) == null || _a2.call(options, {
				loaded,
				total,
				percentage
			});
		}, 150);
		read().catch(cancel);
		async function read() {
			debug("mpu: upload read start", "activeUploads:", activeUploads, "currentBytesInMemory:", `${currentBytesInMemory}/${maxBytesInMemory}`, "bytesSent:", bytesSent);
			reading = true;
			while (currentBytesInMemory < maxBytesInMemory && !rejected) try {
				const { value, done } = await reader.read();
				if (done) {
					doneReading = true;
					debug("mpu: upload read consumed the whole stream");
					if (arrayBuffers.length > 0) {
						partsToUpload.push({
							partNumber: currentPartNumber++,
							blob: new Blob(arrayBuffers, { type: "application/octet-stream" })
						});
						sendParts();
					} else if (activeUploads === 0) {
						reader.releaseLock();
						resolve(completedParts);
					}
					reading = false;
					return;
				}
				currentBytesInMemory += value.byteLength;
				let valueOffset = 0;
				while (valueOffset < value.byteLength) {
					const remainingPartSize = partSizeInBytes - currentPartBytesRead;
					const endOffset = Math.min(valueOffset + remainingPartSize, value.byteLength);
					const chunk = value.slice(valueOffset, endOffset);
					arrayBuffers.push(chunk);
					currentPartBytesRead += chunk.byteLength;
					valueOffset = endOffset;
					if (currentPartBytesRead === partSizeInBytes) {
						partsToUpload.push({
							partNumber: currentPartNumber++,
							blob: new Blob(arrayBuffers, { type: "application/octet-stream" })
						});
						arrayBuffers = [];
						currentPartBytesRead = 0;
						sendParts();
					}
				}
			} catch (error) {
				cancel(error);
			}
			debug("mpu: upload read end", "activeUploads:", activeUploads, "currentBytesInMemory:", `${currentBytesInMemory}/${maxBytesInMemory}`, "bytesSent:", bytesSent);
			reading = false;
		}
		async function sendPart(part) {
			activeUploads++;
			debug("mpu: upload send part start", "partNumber:", part.partNumber, "size:", part.blob.size, "activeUploads:", activeUploads, "currentBytesInMemory:", `${currentBytesInMemory}/${maxBytesInMemory}`, "bytesSent:", bytesSent);
			try {
				const uploadProgressForPart = options.onUploadProgress ? (event) => {
					totalLoadedPerPartNumber[part.partNumber] = event.loaded;
					if (onUploadProgress) onUploadProgress();
				} : void 0;
				const completedPart = await uploadPart$1({
					uploadId,
					key,
					pathname,
					headers,
					options: {
						...options,
						onUploadProgress: uploadProgressForPart
					},
					internalAbortController,
					part
				});
				debug("mpu: upload send part end", "partNumber:", part.partNumber, "activeUploads", activeUploads, "currentBytesInMemory:", `${currentBytesInMemory}/${maxBytesInMemory}`, "bytesSent:", bytesSent);
				if (rejected) return;
				completedParts.push({
					partNumber: part.partNumber,
					etag: completedPart.etag
				});
				currentBytesInMemory -= part.blob.size;
				activeUploads--;
				bytesSent += part.blob.size;
				if (partsToUpload.length > 0) sendParts();
				if (doneReading) {
					if (activeUploads === 0) {
						reader.releaseLock();
						resolve(completedParts);
					}
					return;
				}
				if (!reading) read().catch(cancel);
			} catch (error) {
				cancel(error);
			}
		}
		function sendParts() {
			if (rejected) return;
			debug("send parts", "activeUploads", activeUploads, "partsToUpload", partsToUpload.length);
			while (activeUploads < maxConcurrentUploads && partsToUpload.length > 0) {
				const partToSend = partsToUpload.shift();
				if (partToSend) sendPart(partToSend);
			}
		}
		function cancel(error) {
			if (rejected) return;
			rejected = true;
			onUploadProgress?.cancel();
			internalAbortController.abort();
			reader.releaseLock();
			if (error instanceof TypeError && (error.message === "Failed to fetch" || error.message === "fetch failed")) reject(new BlobServiceNotAvailable());
			else reject(error);
		}
	});
}
function createCreateMultipartUploaderMethod({ allowedOptions, getToken, extraChecks }) {
	return async (pathname, optionsInput) => {
		const options = await createPutOptions({
			pathname,
			options: optionsInput,
			extraChecks,
			getToken
		});
		const headers = createPutHeaders(allowedOptions, options);
		const createMultipartUploadResponse = await createMultipartUpload$1(pathname, headers, options);
		return {
			key: createMultipartUploadResponse.key,
			uploadId: createMultipartUploadResponse.uploadId,
			async uploadPart(partNumber, body) {
				if (isPlainObject(body)) throw new BlobError("Body must be a string, buffer or stream. You sent a plain JavaScript object, double check what you're trying to upload.");
				return {
					etag: (await uploadPart$1({
						uploadId: createMultipartUploadResponse.uploadId,
						key: createMultipartUploadResponse.key,
						pathname,
						part: {
							partNumber,
							blob: body
						},
						headers,
						options
					})).etag,
					partNumber
				};
			},
			async complete(parts) {
				return completeMultipartUpload$1({
					uploadId: createMultipartUploadResponse.uploadId,
					key: createMultipartUploadResponse.key,
					pathname,
					parts,
					headers,
					options
				});
			}
		};
	};
}
async function uncontrolledMultipartUpload(pathname, body, headers, options) {
	debug("mpu: init", "pathname:", pathname, "headers:", headers);
	const optionsWithoutOnUploadProgress = {
		...options,
		onUploadProgress: void 0
	};
	if (options.maximumSizeInBytes !== void 0 && !isStream(body) && computeBodyLength(body) > options.maximumSizeInBytes) throw new BlobError(`Body size of ${computeBodyLength(body)} bytes exceeds the maximum allowed size of ${options.maximumSizeInBytes} bytes`);
	const createMultipartUploadResponse = await createMultipartUpload$1(pathname, headers, optionsWithoutOnUploadProgress);
	const totalToLoad = computeBodyLength(body);
	const stream = await toReadableStream(body);
	const parts = await uploadAllParts({
		uploadId: createMultipartUploadResponse.uploadId,
		key: createMultipartUploadResponse.key,
		pathname,
		stream,
		headers,
		options,
		totalToLoad
	});
	return await completeMultipartUpload$1({
		uploadId: createMultipartUploadResponse.uploadId,
		key: createMultipartUploadResponse.key,
		pathname,
		parts,
		headers,
		options: optionsWithoutOnUploadProgress
	});
}
function createPutMethod({ allowedOptions, getToken, getPresignedUrlPayload, extraChecks }) {
	return async function put(pathname, body, optionsInput) {
		var _a2;
		if (!body) throw new BlobError("body is required");
		if (isPlainObject(body)) throw new BlobError("Body must be a string, buffer or stream. You sent a plain JavaScript object, double check what you're trying to upload.");
		const options = await createPutOptions({
			pathname,
			options: optionsInput,
			extraChecks,
			getToken
		});
		const presignedUrlPayload = await (getPresignedUrlPayload == null ? void 0 : getPresignedUrlPayload(pathname, options));
		const optionsWithPresignedUrlPayload = {
			...options,
			presignedUrlPayload
		};
		const headers = createPutHeaders(allowedOptions, options);
		if (options.optimizeImage) {
			if (options.multipart === true) throw new BlobError("optimizeImage cannot be combined with multipart uploads");
			validateOptimizeImageSourceContentType((_a2 = options.contentType) != null ? _a2 : typeof Blob !== "undefined" && body instanceof Blob ? body.type : void 0);
			const params2 = new URLSearchParams({ pathname });
			addOptimizeImageParams(params2, options.optimizeImage);
			return toPutBlobResult(await requestApi(`/put-optimized?${params2.toString()}`, {
				method: "POST",
				body,
				headers,
				signal: options.abortSignal
			}, optionsWithPresignedUrlPayload));
		}
		if (options.multipart === true) return uncontrolledMultipartUpload(pathname, body, headers, optionsWithPresignedUrlPayload);
		const onUploadProgress = options.onUploadProgress ? throttle(options.onUploadProgress, 100) : void 0;
		const params = new URLSearchParams({ pathname });
		try {
			return toPutBlobResult(await requestApi(`/?${params.toString()}`, {
				method: "PUT",
				body,
				headers,
				signal: options.abortSignal
			}, {
				...optionsWithPresignedUrlPayload,
				onUploadProgress
			}));
		} catch (error) {
			onUploadProgress?.cancel();
			throw error;
		}
	};
}
var utf8Encoder = new TextEncoder();

// node_modules/@vercel/blob/dist/index.js
async function del(urlOrPathname, options) {
	const urls = Array.isArray(urlOrPathname) ? urlOrPathname : [urlOrPathname];
	if ((options == null ? void 0 : options.ifMatch) && urls.length > 1) throw new BlobError("ifMatch can only be used when deleting a single URL.");
	const headers = { "content-type": "application/json" };
	if (options == null ? void 0 : options.ifMatch) headers["x-if-match"] = options.ifMatch;
	await requestApi("/delete", {
		method: "POST",
		headers,
		body: JSON.stringify({ urls }),
		signal: options == null ? void 0 : options.abortSignal
	}, options);
}
function extractPathnameFromUrl(url) {
	try {
		return new URL(url).pathname.slice(1);
	} catch {
		return url;
	}
}
async function get(urlOrPathname, options) {
	if (!urlOrPathname) throw new BlobError("url or pathname is required");
	if (!options) throw new BlobError("missing options, see usage");
	if (options.access !== "public" && options.access !== "private") throw new BlobError("access must be \"private\" or \"public\", see https://vercel.com/docs/vercel-blob");
	const auth = await resolveBlobAuth(options);
	if (auth.kind === "presigned") throw new BlobError("Presigned URLs are not supported for the get method");
	let blobUrl;
	let pathname;
	const access = options.access;
	if (isUrl(urlOrPathname)) {
		blobUrl = urlOrPathname;
		pathname = extractPathnameFromUrl(urlOrPathname);
		try {
			if (!isAllowedBlobUrl(new URL(blobUrl))) throw new BlobError("Invalid URL: the URL does not point to a Vercel Blob store. Use a pathname instead, see https://vercel.com/docs/vercel-blob");
		} catch (error) {
			if (error instanceof BlobError) throw error;
			throw new BlobError("Invalid URL: unable to parse the provided URL");
		}
	} else {
		if (!auth.storeId) throw new BlobError("Invalid token: unable to extract store ID");
		pathname = urlOrPathname;
		blobUrl = constructBlobUrl(auth.storeId, pathname, access);
	}
	const requestHeaders = new Headers();
	if (options.ifNoneMatch) requestHeaders.set("If-None-Match", options.ifNoneMatch);
	requestHeaders.set("authorization", `Bearer ${auth.token}`);
	if (options.headers) new Headers(options.headers).forEach((value, key) => {
		requestHeaders.set(key, value);
	});
	let fetchUrl = blobUrl;
	if (options.useCache === false && access === "private") {
		const url = new URL(blobUrl);
		url.searchParams.set("cache", "0");
		fetchUrl = url.toString();
	}
	const response = await fetch(fetchUrl, {
		method: "GET",
		headers: requestHeaders,
		signal: options.abortSignal
	});
	if (response.status === 304) {
		const downloadUrlObj = new URL(blobUrl);
		downloadUrlObj.searchParams.set("download", "1");
		const lastModified2 = response.headers.get("last-modified");
		return {
			statusCode: 304,
			stream: null,
			headers: response.headers,
			blob: {
				url: blobUrl,
				downloadUrl: downloadUrlObj.toString(),
				pathname,
				contentType: null,
				contentDisposition: response.headers.get("content-disposition") || "",
				cacheControl: response.headers.get("cache-control") || "",
				size: null,
				uploadedAt: lastModified2 ? new Date(lastModified2) : /* @__PURE__ */ new Date(),
				etag: response.headers.get("etag") || ""
			}
		};
	}
	if (response.status === 404) return null;
	if (!response.ok) throw new BlobError(`Failed to fetch blob: ${response.status} ${response.statusText}`);
	const stream = response.body;
	if (!stream) throw new BlobError("Response body is null");
	const contentLength = response.headers.get("content-length");
	const lastModified = response.headers.get("last-modified");
	const downloadUrl = new URL(blobUrl);
	downloadUrl.searchParams.set("download", "1");
	return {
		statusCode: 200,
		stream,
		headers: response.headers,
		blob: {
			url: blobUrl,
			downloadUrl: downloadUrl.toString(),
			pathname,
			contentType: response.headers.get("content-type") || "application/octet-stream",
			contentDisposition: response.headers.get("content-disposition") || "",
			cacheControl: response.headers.get("cache-control") || "",
			size: contentLength ? parseInt(contentLength, 10) : 0,
			uploadedAt: lastModified ? new Date(lastModified) : /* @__PURE__ */ new Date(),
			etag: response.headers.get("etag") || ""
		}
	};
}
async function list(options) {
	var _a;
	const searchParams = new URLSearchParams();
	if (options == null ? void 0 : options.limit) searchParams.set("limit", options.limit.toString());
	if (options == null ? void 0 : options.prefix) searchParams.set("prefix", options.prefix);
	if (options == null ? void 0 : options.cursor) searchParams.set("cursor", options.cursor);
	if (options == null ? void 0 : options.mode) searchParams.set("mode", options.mode);
	const response = await requestApi(`?${searchParams.toString()}`, {
		method: "GET",
		signal: options == null ? void 0 : options.abortSignal
	}, options);
	if ((options == null ? void 0 : options.mode) === "folded") return {
		folders: (_a = response.folders) != null ? _a : [],
		cursor: response.cursor,
		hasMore: response.hasMore,
		blobs: response.blobs.map(mapBlobResult)
	};
	return {
		cursor: response.cursor,
		hasMore: response.hasMore,
		blobs: response.blobs.map(mapBlobResult)
	};
}
function mapBlobResult(blobResult) {
	return {
		url: blobResult.url,
		downloadUrl: blobResult.downloadUrl,
		pathname: blobResult.pathname,
		size: blobResult.size,
		uploadedAt: new Date(blobResult.uploadedAt),
		etag: blobResult.etag
	};
}
var put = createPutMethod({ allowedOptions: [
	"cacheControlMaxAge",
	"addRandomSuffix",
	"allowOverwrite",
	"contentType",
	"ifMatch",
	"ttlDays"
] });
var createMultipartUpload = createCreateMultipartUploadMethod({ allowedOptions: [
	"cacheControlMaxAge",
	"addRandomSuffix",
	"allowOverwrite",
	"contentType",
	"ifMatch",
	"ttlDays"
] });
var createMultipartUploader = createCreateMultipartUploaderMethod({ allowedOptions: [
	"cacheControlMaxAge",
	"addRandomSuffix",
	"allowOverwrite",
	"contentType",
	"ifMatch",
	"ttlDays"
] });
var uploadPart = createUploadPartMethod({ allowedOptions: [
	"cacheControlMaxAge",
	"addRandomSuffix",
	"allowOverwrite",
	"contentType"
] });
var completeMultipartUpload = createCompleteMultipartUploadMethod({ allowedOptions: [
	"cacheControlMaxAge",
	"addRandomSuffix",
	"allowOverwrite",
	"contentType"
] });

// server/store.mjs
const sha = (s, as) => createHash("sha256").update(s).digest(as);
const KEY = /^[\w-]{20,64}$/;
const folder = (view) => sha(view, "hex").slice(0, 32);
/** Who is asking: { id, edit } for a complete link, or null. */
function who(req) {
	const e = req.headers.get("x-edit") ?? "", v = req.headers.get("x-view") ?? "";
	if (KEY.test(e)) return {
		id: folder(sha(`view:${e}`, "base64url").slice(0, 27)),
		edit: true
	};
	return KEY.test(v) ? {
		id: folder(v),
		edit: false
	} : null;
}
const FIRST = "bd851b0a9eca2decdb7f6e39979b4912";
const ID = /^[a-f0-9]{32}$/;
const say = (status, body) => Response.json(body, {
	status,
	headers: { "Cache-Control": "no-store" }
});
/** Runs a handler and turns a missing or full storage into an answer the edit page can explain. */
const guard = (fn) => async (req) => {
	try {
		return await fn(req);
	} catch (e) {
		console.error(e?.name, e?.message);
		return say(503, { error: "storage" });
	}
};
const write = (path, body, contentType) => put(path, body, {
	access: "private",
	addRandomSuffix: false,
	allowOverwrite: true,
	contentType
});
const read = async (path, fresh) => {
	const r = await get(path, {
		access: "private",
		...fresh ? { useCache: false } : {}
	});
	return r?.statusCode === 200 ? r : null;
};
const remove = async (paths) => {
	for (let i = 0; i < paths.length; i += 100) await del(paths.slice(i, i + 100));
};
async function all(prefix) {
	const out = [];
	let cursor;
	do {
		const r = await list({
			prefix,
			cursor,
			limit: 1e3
		});
		out.push(...r.blobs);
		cursor = r.hasMore ? r.cursor : void 0;
	} while (cursor);
	return out;
}
const wordsPath = (p) => `p/${p}/content.json`;
const mediaOf = (p) => all(`p/${p}/m/`);
async function readContent(p) {
	const r = await read(wordsPath(p), true) ?? (p === FIRST ? await read("content.json", true) : null);
	return r ? JSON.parse(await new Response(r.stream).text()) : null;
}
async function removeAll(p) {
	const old = p === FIRST ? [...await all("content.json"), ...await all("media/")] : [], paths = [...await all(`p/${p}/`), ...old].map((b) => b.pathname);
	if (paths.length) await remove(paths);
}
/** Keeps one visitor, or a flood of them, from filling the storage. Holds only a daily scrambled form of the address, dropped the next day. */
const EACH = 10;
const TOTAL = 60;
async function mayCreate(req, p) {
	const day = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), ip = req.headers.get("x-real-ip") ?? "", from = sha(`${process.env.BLOB_READ_WRITE_TOKEN ?? process.env.BLOB_STORE_ID ?? ""}:${day}:${ip}`, "hex").slice(0, 24);
	const marks = (await all("limit/")).map((b) => b.pathname), today = marks.filter((m) => m.startsWith(`limit/${day}/`)), old = marks.filter((m) => !m.startsWith(`limit/${day}/`));
	if (old.length) await remove(old).catch(() => {});
	if (today.length >= TOTAL || today.filter((m) => m.startsWith(`limit/${day}/${from}/`)).length >= EACH) return false;
	await write(`limit/${day}/${from}/${p}`, "1", "text/plain");
	return true;
}

// server/content.mjs
const text = (v, max) => typeof v === "string" ? v.slice(0, max) : "";
function clean(c) {
	const id = (v) => ID.test(v ?? "") ? v : "";
	const song = c.song && ID.test(c.song.id ?? "") && Number.isInteger(c.song.parts) && c.song.parts > 0 && c.song.parts <= 6 && /^audio\/[\w.+-]+$/.test(c.song.type) ? {
		id: c.song.id,
		parts: c.song.parts,
		type: c.song.type,
		name: text(c.song.name, 120)
	} : null;
	return {
		her: text(c.her, 40),
		me: text(c.me, 40),
		memories: (Array.isArray(c.memories) ? c.memories : []).slice(0, 8).map((m) => ({
			title: text(m?.title, 60),
			caption: text(m?.caption, 220),
			photo: id(m?.photo)
		})),
		gift: text(c.gift, 160),
		lanterns: (Array.isArray(c.lanterns) ? c.lanterns : []).slice(0, 5).map((t) => text(t, 140)),
		letter: text(c.letter, 4e3),
		question: text(c.question, 60),
		song
	};
}
/** Photos and songs that the words no longer mention. Very new ones stay, because they may still be on their way into the words. */
async function sweep(p, c) {
	const used = /* @__PURE__ */ new Set([...c.memories.map((m) => m.photo), c.song?.id]), gone = (await mediaOf(p)).filter((b) => !used.has(b.pathname.split("/")[3]) && Date.now() - new Date(b.uploadedAt) > 6e5).map((b) => b.pathname);
	if (gone.length) await remove(gone);
}
const GET = guard(async (req) => {
	const w = who(req);
	if (!w) return say(403, { error: "key" });
	const now = await readContent(w.id);
	return say(200, {
		id: w.id,
		content: now?.content ?? null,
		rev: now?.rev ?? 0
	});
});
const PUT = guard(async (req) => {
	const w = who(req);
	if (!w?.edit) return say(403, { error: "key" });
	const raw = await req.text();
	if (raw.length > 6e4) return say(413, { error: "size" });
	let body;
	try {
		body = JSON.parse(raw);
	} catch {}
	if (!body?.content) return say(400, { error: "empty" });
	const before = await readContent(w.id), rev = before?.rev ?? 0;
	if (body.rev !== rev) return say(409, {
		error: "changed",
		rev
	});
	if (!before && !await mayCreate(req, w.id)) return say(429, { error: "busy" });
	const content = clean(body.content);
	await write(wordsPath(w.id), JSON.stringify({
		rev: rev + 1,
		content
	}), "application/json");
	await sweep(w.id, content).catch(() => {});
	return say(200, {
		id: w.id,
		rev: rev + 1,
		content
	});
});
const DELETE = guard(async (req) => {
	const w = who(req);
	if (!w?.edit) return say(403, { error: "key" });
	await removeAll(w.id);
	return say(200, {});
});

export { DELETE, GET, PUT };