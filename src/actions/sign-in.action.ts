import axios from "axios"
import { redirect, type ActionFunction } from "react-router"

const signInAction: ActionFunction<any> = async ({ request }) => {
    try {
        await axios.post("login", await request.formData())
        return redirect("/dashboard")
    } catch (err: any) {
        console.log(err?.response.data)
        return err?.response.data.errors
    }
}

export default signInAction
