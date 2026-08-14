globalThis.__nitro_main__ = import.meta.url;
import { a as FastResponse, n as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/assets/AuthContext-CPgO7oA9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b3fc-+67zYeFs3bf8f+J36FeN81n6iww\"",
		"mtime": "2026-07-28T08:19:37.864Z",
		"size": 46076,
		"path": "../public/assets/AuthContext-CPgO7oA9.js"
	},
	"/assets/clock-BHr5QTu0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9a-uk3ucrYQjsxLzcjRKttparyeUzs\"",
		"mtime": "2026-07-28T08:19:37.864Z",
		"size": 154,
		"path": "../public/assets/clock-BHr5QTu0.js"
	},
	"/assets/circle-check-big-B-lPdVRO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"123-NOGb8QDGLCBtG2jf8yPHJuf0w5c\"",
		"mtime": "2026-07-28T08:19:37.864Z",
		"size": 291,
		"path": "../public/assets/circle-check-big-B-lPdVRO.js"
	},
	"/assets/create-B-Cjowia.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"306-qiFQBdd4AAggG/pAEok49n4T0Kk\"",
		"mtime": "2026-07-28T08:19:37.864Z",
		"size": 774,
		"path": "../public/assets/create-B-Cjowia.js"
	},
	"/assets/dashboard-DogRfC4u.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21ee-7PkyDKMDmDolG9ShmSZB4gZY9vs\"",
		"mtime": "2026-07-28T08:19:37.864Z",
		"size": 8686,
		"path": "../public/assets/dashboard-DogRfC4u.js"
	},
	"/assets/DashboardLayout-DfEeXFQy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1661-HYKTWT0AnQPqDrWclNZCCzsTHgg\"",
		"mtime": "2026-07-28T08:19:37.864Z",
		"size": 5729,
		"path": "../public/assets/DashboardLayout-DfEeXFQy.js"
	},
	"/assets/create-Cf79EUrD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"68bb-9OBH/EEqFDZfLjyb383HU4JiV7E\"",
		"mtime": "2026-07-28T08:19:37.864Z",
		"size": 26811,
		"path": "../public/assets/create-Cf79EUrD.js"
	},
	"/assets/hero-bg-MXWWQVUn.jpg": {
		"type": "image/jpeg",
		"etag": "\"1d60d-wgYoydoJCekQMySaZFBXGbLSxUk\"",
		"mtime": "2026-07-28T08:19:37.878Z",
		"size": 120333,
		"path": "../public/assets/hero-bg-MXWWQVUn.jpg"
	},
	"/assets/invitations._id-Cd31UTnc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19fe-TYbiONKcl2aEUQscjf00ICuFHxU\"",
		"mtime": "2026-07-28T08:19:37.864Z",
		"size": 6654,
		"path": "../public/assets/invitations._id-Cd31UTnc.js"
	},
	"/assets/index-DJo7d34c.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"52fa5-wnFCcC2UbbtHCBPLCcs39bZQPwA\"",
		"mtime": "2026-07-28T08:19:37.864Z",
		"size": 339877,
		"path": "../public/assets/index-DJo7d34c.js"
	},
	"/assets/invitations._id-DEYu_AZY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"232-0zQwsIur1H8N29JsOG75QoHePfY\"",
		"mtime": "2026-07-28T08:19:37.864Z",
		"size": 562,
		"path": "../public/assets/invitations._id-DEYu_AZY.js"
	},
	"/assets/invitation.service-DmDvAQGm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a7f-3jiVcQGFHVoM/j41GuKlH9vXgt4\"",
		"mtime": "2026-07-28T08:19:37.864Z",
		"size": 2687,
		"path": "../public/assets/invitation.service-DmDvAQGm.js"
	},
	"/assets/lock-DXaZIN0r.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bf-Wk92Cn5Cg1S0UuAzJyKJClKkhRY\"",
		"mtime": "2026-07-28T08:19:37.870Z",
		"size": 191,
		"path": "../public/assets/lock-DXaZIN0r.js"
	},
	"/assets/link-XjtKFdPm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8b1a-mR8NzVjZpBpVnXWealraT39Af9o\"",
		"mtime": "2026-07-28T08:19:37.870Z",
		"size": 35610,
		"path": "../public/assets/link-XjtKFdPm.js"
	},
	"/assets/login-DbXLzHde.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1106-A9FUypUIWUK4AID/G95xEOPdQFw\"",
		"mtime": "2026-07-28T08:19:37.870Z",
		"size": 4358,
		"path": "../public/assets/login-DbXLzHde.js"
	},
	"/assets/preload-helper-DF6jObBx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1617-tzWwjrmCMga9En0yBJDV5tn0vJw\"",
		"mtime": "2026-07-28T08:19:37.870Z",
		"size": 5655,
		"path": "../public/assets/preload-helper-DF6jObBx.js"
	},
	"/assets/profile-Bvmkxmk9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1fa1-O9cn8S5hwpnhTnW9cR7+yuC5IEU\"",
		"mtime": "2026-07-28T08:19:37.870Z",
		"size": 8097,
		"path": "../public/assets/profile-Bvmkxmk9.js"
	},
	"/assets/my-invitations-eq2YSdEV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e3a-eIUkLo0b+lQsuY7Wi+B/zadsVNQ\"",
		"mtime": "2026-07-28T08:19:37.870Z",
		"size": 7738,
		"path": "../public/assets/my-invitations-eq2YSdEV.js"
	},
	"/assets/search-q6fLgVc6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9f-T22cs1hntt1wfJa/m7deOdMS9O4\"",
		"mtime": "2026-07-28T08:19:37.870Z",
		"size": 159,
		"path": "../public/assets/search-q6fLgVc6.js"
	},
	"/assets/register-DH1WL6m7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"151c-ZH/QO+yupaIpSs9+NrDRuo49aew\"",
		"mtime": "2026-07-28T08:19:37.870Z",
		"size": 5404,
		"path": "../public/assets/register-DH1WL6m7.js"
	},
	"/assets/template-baby-DYcO6FGP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cb-lItOoaPox2ve58FZaWIWZ7xPbHA\"",
		"mtime": "2026-07-28T08:19:37.870Z",
		"size": 203,
		"path": "../public/assets/template-baby-DYcO6FGP.js"
	},
	"/assets/styles-DzIqDiZK.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1a074-w1d/eEhy54BehCEtbfkxoohV5CM\"",
		"mtime": "2026-07-28T08:19:37.878Z",
		"size": 106612,
		"path": "../public/assets/styles-DzIqDiZK.css"
	},
	"/assets/template-baby-DF7Aj9Al.jpg": {
		"type": "image/jpeg",
		"etag": "\"f17c-aAvc7wPn1akYCjmvN+zDs59aKps\"",
		"mtime": "2026-07-28T08:19:37.880Z",
		"size": 61820,
		"path": "../public/assets/template-baby-DF7Aj9Al.jpg"
	},
	"/assets/template-corporate-I9WVIPOL.jpg": {
		"type": "image/jpeg",
		"etag": "\"12037-MvD3YpeVIm09tC/W3axakZnojVk\"",
		"mtime": "2026-07-28T08:19:37.880Z",
		"size": 73783,
		"path": "../public/assets/template-corporate-I9WVIPOL.jpg"
	},
	"/assets/template-birthday-BQI4EgVK.jpg": {
		"type": "image/jpeg",
		"etag": "\"e65c-uQGilegoJmGcWLFCHFmCf9o+oIc\"",
		"mtime": "2026-07-28T08:19:37.880Z",
		"size": 58972,
		"path": "../public/assets/template-birthday-BQI4EgVK.jpg"
	},
	"/assets/template.service-Cou8cGSF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1273-UzaL65uzv85c56oB0d7nX/LfVos\"",
		"mtime": "2026-07-28T08:19:37.870Z",
		"size": 4723,
		"path": "../public/assets/template.service-Cou8cGSF.js"
	},
	"/assets/templates-mj1E-nnO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"137f-GFP7aPbqFcQ1Vk1PP7CQPXx3/HE\"",
		"mtime": "2026-07-28T08:19:37.870Z",
		"size": 4991,
		"path": "../public/assets/templates-mj1E-nnO.js"
	},
	"/assets/trash-2-BLUGNeEz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"314-9PRnRSYbF25dWRFafZG1bwYje74\"",
		"mtime": "2026-07-28T08:19:37.870Z",
		"size": 788,
		"path": "../public/assets/trash-2-BLUGNeEz.js"
	},
	"/assets/templateRegistry-CuRk5pIG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2e942-bi5UCAjkm0tkhubrqxKqBR6G2E8\"",
		"mtime": "2026-07-28T08:19:37.870Z",
		"size": 190786,
		"path": "../public/assets/templateRegistry-CuRk5pIG.js"
	},
	"/assets/useMatch-dsqaiSCu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"242-zxxxtNgeIOctZckArMGho5vRts8\"",
		"mtime": "2026-07-28T08:19:37.877Z",
		"size": 578,
		"path": "../public/assets/useMatch-dsqaiSCu.js"
	},
	"/assets/x-DXihmjDt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5c2-Cwaly0fN0Z0ZhYcaZ/x8cznfUxY\"",
		"mtime": "2026-07-28T08:19:37.878Z",
		"size": 1474,
		"path": "../public/assets/x-DXihmjDt.js"
	},
	"/assets/template-wedding-CKjFj4ig.jpg": {
		"type": "image/jpeg",
		"etag": "\"9326-C5KzAwtZaYnHdZ9ssSWPuspw8FQ\"",
		"mtime": "2026-07-28T08:19:37.880Z",
		"size": 37670,
		"path": "../public/assets/template-wedding-CKjFj4ig.jpg"
	},
	"/assets/template-royal-wedding-D6stLQCF.png": {
		"type": "image/png",
		"etag": "\"dc1d5-y9gd9NBJTBH3HUVFL5mza0jiTGI\"",
		"mtime": "2026-07-28T08:19:37.880Z",
		"size": 901589,
		"path": "../public/assets/template-royal-wedding-D6stLQCF.png"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_O14wez = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_O14wez
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
