import clsx from "clsx"
import bkdLogo from "assets/bkd.png"
import type { ImgHTMLAttributes } from "react"

const Logo = ({ className }: ImgHTMLAttributes<HTMLImageElement>) => {
    return (
        <img
            src={bkdLogo}
            alt="Badan Kepegawaian Daerah Provinsi Bengkulu"
            className={clsx(className, "max-w-40")}
        />
    )
}

export default Logo
