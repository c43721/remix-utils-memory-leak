import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [index("routes/home.tsx"), route("time", "routes/time.tsx"), route("/sse/time", "routes/sse/time.tsx")] satisfies RouteConfig;
