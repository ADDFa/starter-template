import { Button, Card, Input, message, Space } from "antd"
import { Form, useActionData } from "react-router"
import clsx from "clsx"
import Logo from "components/Logo"
import { useNavigation } from "react-router"
import { useEffect } from "react"

const SignIn = () => {
    const navigation = useNavigation()
    const errors = useActionData<Record<string, any>>()
    const isSubmitting = navigation.state === "submitting"

    const [messageApi, contextHolder] = message.useMessage()

    useEffect(() => {
        if (errors)
            messageApi.open({
                type: "error",
                content: "Login gagal, periksa username dan password anda."
            })
    }, [errors])

    return (
        <section className="h-screen flex justify-center items-center">
            {contextHolder}

            <Card className="m-2! md:max-w-sm w-full">
                <Logo className="w-20 mx-auto" />

                {/* header */}
                <div className="mt-5 text-center">
                    <h1 className="text-xl font-bold">LOGIN</h1>
                    <p className="font-medium text-gray-500">
                        Layanan Informasi Kepegawaian (LIKE) - BKD
                    </p>
                </div>

                {/* content / form */}
                <Form className="mt-5 mb-10" method="post" action="/">
                    <Space vertical className="w-full">
                        <div>
                            <label htmlFor="username">Username</label>
                            <Input
                                id="username"
                                name="username"
                                autoFocus
                                autoComplete="off"
                                status={
                                    errors?.username ? "error" : "validating"
                                }
                            />
                        </div>
                        <div>
                            <label htmlFor="password">Password</label>
                            <Input.Password
                                id="password"
                                name="password"
                                status={
                                    errors?.username ? "error" : "validating"
                                }
                            />
                        </div>
                    </Space>

                    <Button
                        disabled={isSubmitting}
                        loading={isSubmitting}
                        htmlType="submit"
                        className={clsx(
                            "mt-5 w-full h-9! rounded-xl!",
                            "border-red-700! text-red-700!",
                            "hover:bg-red-700! hover:text-white!",
                            "font-medium!"
                        )}
                    >
                        Masuk
                    </Button>
                </Form>
            </Card>
        </section>
    )
}

export default SignIn
