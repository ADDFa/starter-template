import { type RouteObject } from "react-router"
import Dashboard from "pages/dashboard/Dashboard"

const routes: RouteObject[] = [
    {
        path: "dashboard",
        element: <Dashboard />
    }
]

export default routes
