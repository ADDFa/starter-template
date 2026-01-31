import { PauseOutlined, PlayCircleOutlined } from "@ant-design/icons"
import { Card, Table } from "antd"
import clsx from "clsx"
import { format, parseISO } from "date-fns"
import usePrintClassIf from "hooks/usePrintClassIf"
import { Fragment, useState, type Key } from "react"

const { Column } = Table

type StatusType = "paused" | "started"

interface DataType {
    key: Key
    type: string
    startBy: string | null
    startAt: string
    pausedBy: string | null
    pausedAt: string | null
    status: StatusType
}

const ActivitySync = () => {
    const printClassIf = usePrintClassIf()

    const [data, setData] = useState<DataType[]>([
        {
            key: 1,
            type: "Data Utama",
            startBy: "Adha",
            startAt: "2026-01-30 10:00:00",
            pausedBy: null,
            pausedAt: null,
            status: "started"
        },
        {
            key: 2,
            type: "Riwayat Pendidikan",
            startBy: "Adha",
            startAt: "2026-01-25 11:00:00",
            pausedBy: null,
            pausedAt: null,
            status: "started"
        },
        {
            key: 3,
            type: "Riwayat Jabatan",
            startBy: null,
            startAt: "2026-01-20 10:00:00",
            pausedBy: "User A",
            pausedAt: "2026-01-29 12:00:00",
            status: "paused"
        },
        {
            key: 4,
            type: "Riwayat Golongan",
            startBy: "User B",
            startAt: "2026-01-27 10:00:00",
            pausedBy: null,
            pausedAt: null,
            status: "started"
        }
    ])

    const reverseStatus = (id: any) => {
        const current = data.find((_, i) => i === id)!
        const status: StatusType =
            current.status === "started" ? "paused" : "started"

        setData((prev) =>
            prev.map((record, i) => (i === id ? { ...record, status } : record))
        )
    }

    return (
        <Card className="lg:col-span-4 xl:col-span-8">
            <h6 className="font-bold text-[16px]">Aktifitas Sinkron</h6>
            <p className="mt-1 text-xs font-medium text-gray-400">
                Aktifitas sinkron yang sedang berjalan/dipause
            </p>

            <Table<DataType>
                dataSource={data}
                pagination={{ hideOnSinglePage: true }}
                className="mt-5"
            >
                <Column
                    key="no"
                    title="No."
                    align="center"
                    width={20}
                    className="text-xs!"
                    render={(_value, _, index) => index + 1}
                />
                <Column
                    key="type"
                    title="Jenis"
                    dataIndex="type"
                    className="text-xs!"
                />
                <Column
                    key="startBy"
                    title="Dimulai Oleh"
                    dataIndex="startBy"
                    className="text-xs!"
                    render={(value, record) => {
                        if (!value) return "-"

                        return (
                            <Fragment>
                                <p>{value}</p>
                                <p className="text-gray-500">
                                    {format(
                                        parseISO(record.startAt),
                                        "dd-MMM-yyyy HH:mm"
                                    )}{" "}
                                    WIB
                                </p>
                            </Fragment>
                        )
                    }}
                />
                <Column
                    key="pausedBy"
                    title="Dihentikan Oleh"
                    dataIndex="pausedBy"
                    className="text-xs!"
                    render={(value, record) => {
                        if (!value) return "-"

                        return (
                            <Fragment>
                                <p>{value}</p>
                                <p className="text-gray-500">
                                    {format(
                                        parseISO(record.pausedAt),
                                        "dd-MMM-yyyy HH:mm"
                                    )}{" "}
                                    WIB
                                </p>
                            </Fragment>
                        )
                    }}
                />
                <Column
                    key="actions"
                    title="Aksi"
                    align="center"
                    render={(_, record, index) => {
                        const title =
                            record.status === "started"
                                ? "Pause/Hentikan"
                                : "Start/Mulai"

                        return (
                            <button
                                type="button"
                                title={title}
                                onClick={() => reverseStatus(index)}
                            >
                                {record.status === "started" ? (
                                    <PauseOutlined
                                        className={clsx(
                                            "text-xl text-yellow-300! transition-colors",
                                            printClassIf(
                                                record.status === "started",
                                                "hover:text-yellow-600!"
                                            )
                                        )}
                                    />
                                ) : (
                                    <PlayCircleOutlined
                                        className={clsx(
                                            "text-xl text-green-300! transition-colors",
                                            printClassIf(
                                                record.status === "paused",
                                                "hover:text-green-600!"
                                            )
                                        )}
                                    />
                                )}
                            </button>
                        )
                    }}
                />
            </Table>
        </Card>
    )
}

export default ActivitySync
