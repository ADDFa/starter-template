import { createRoot } from "react-dom/client"
import { RouterProvider } from "react-router/dom"
import router from "routes/routes"

// config
import "config/date-fns"
import "config/axios"

// css
import "assets/main.css"

createRoot(document.getElementById("root")!).render(
    <RouterProvider router={router} />
)
