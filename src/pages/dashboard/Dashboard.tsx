import { parseISO, format } from "date-fns"
import { ExportOutlined } from "@ant-design/icons"
import { Card } from "antd"
import { Link } from "react-router"
import clsx from "clsx"
import usePageSubTitle from "hooks/usePageSubTitle"
import usePageTitle from "hooks/usePageTitle"
import usePrintClassIf from "hooks/usePrintClassIf"
import RunningSync from "./components/RunningSync"
import ScheduleSync from "./components/ScheduleSync"
import ActivitySync from "./components/ActivitySync"

const Dashboard = () => {
    usePageTitle("Dashboard")
    usePageSubTitle(
        "Sinkronisasi otomatis dengan SIASN, Data Utama - Riwayat - dll."
    )
    const printClassIf = usePrintClassIf()

    const totalSinkronisasi = [
        {
            label: "Total Sinkron",
            total: 13537,
            sync_at: "2026-01-09 01:48:14"
        },
        {
            label: "Sisa Belum Disinkron",
            total: 20,
            sync_at: "2026-01-09 01:48:14"
        },
        {
            label: "Berhasil Disinkron",
            total: 70,
            sync_at: "2026-01-09 01:48:14"
        },
        {
            label: "Gagal Disinkron",
            total: 10,
            sync_at: "2026-01-09 01:48:14"
        }
    ]

    const isFirstIndex = (index: number) => index === 0

    return (
        <section
            className={clsx(
                "px-8 pb-8",
                "grid lg:grid-cols-4 xl:grid-cols-8 gap-2"
            )}
        >
            {/* Total Sinkronisasi */}
            {totalSinkronisasi.map((data, i) => (
                <Card
                    key={i}
                    className={clsx(
                        "lg:col-span-2 xl:col-span-2",
                        printClassIf(
                            isFirstIndex(i),
                            clsx(
                                "text-white!",
                                "bg-linear-to-tl! from-red-500",
                                "via-red-700 to-red-800"
                            )
                        )
                    )}
                >
                    <Link
                        to=""
                        className="mb-2 flex justify-between text-inherit!"
                    >
                        <h6 className={clsx("font-medium text-lg")}>
                            {data.label}
                        </h6>
                        <button
                            title={`Detail ${data.label}`}
                            className={clsx(
                                "size-9 rounded-full border transition-colors",
                                "text-red-800 border-red-800",
                                printClassIf(isFirstIndex(i), "bg-white"),
                                printClassIf(
                                    !isFirstIndex(i),
                                    clsx("hover:bg-red-800 hover:text-white")
                                )
                            )}
                        >
                            <ExportOutlined />
                        </button>
                    </Link>
                    <p className="mb-3 text-4xl font-semibold">
                        {Intl.NumberFormat("id-ID").format(data.total)}
                    </p>
                    <p
                        className={clsx(
                            printClassIf(!isFirstIndex(i), "text-red-700"),
                            "text-xs"
                        )}
                    >
                        Sinkron sejak Tanggal.{" "}
                        {format(parseISO(data.sync_at), "dd-MMM-yyyy")}
                    </p>
                </Card>
            ))}

            {/* aktifitas sinkron */}
            <ActivitySync />

            {/* sinkron yang sedang berjalan */}
            <RunningSync />

            {/* jadwal sinkron otomatis */}
            <ScheduleSync />

            {/* hasil analisis sinkron */}
            {/* <AnalitycsSync /> */}
        </section>
    )
}

export default Dashboard
