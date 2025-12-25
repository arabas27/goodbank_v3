import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route("login","routes/login.tsx"),
    route("input","routes/input.tsx"),
    route("viewer","routes/viewer.tsx"),
] satisfies RouteConfig;
