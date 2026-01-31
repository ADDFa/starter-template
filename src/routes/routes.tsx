import { createBrowserRouter } from "react-router"
import { env } from "utils/app"
import routes from "./app.routes"

// layouts
import App from "layouts/App"

// pages
import SignIn from "pages/sign-in/SignIn"

// actions
import signInAction from "actions/sign-in.action"

const router = createBrowserRouter(
    [
        {
            index: true,
            element: <SignIn />,
            action: signInAction
        },
        {
            element: <App />,
            children: routes
        }
    ],
    {
        basename: env("BASE_URL")
    }
)

export default router
