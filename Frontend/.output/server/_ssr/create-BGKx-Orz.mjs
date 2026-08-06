import { m as createFileRoute, p as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/create-BGKx-Orz.js
var $$splitComponentImporter = () => import("./create-Db5kPKEY.mjs");
var Route = createFileRoute("/create")({
	validateSearch: (search) => ({
		templateId: search.templateId || "",
		id: search.id || ""
	}),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
