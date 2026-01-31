import { PlusCircleOutlined } from "@ant-design/icons"
import { Card, Modal, Table } from "antd"
import {
    Fragment,
    useEffect,
    useState,
    type Dispatch,
    type Key,
    type SetStateAction
} from "react"
import { addHours, format, setDay } from "date-fns"
import clsx from "clsx"

interface DataType {
    key: Key
    day: string
    syncStartAt: string
    syncEndAt: string
}

interface AddScheduleModalProps {
    open: boolean
    handleClose: Dispatch<SetStateAction<boolean>>
}

const { Column } = Table

const AddScheduleModal = ({ open, handleClose }: AddScheduleModalProps) => {
    return (
        <Modal
            title="Tambah Jadwal"
            open={open}
            onCancel={() => handleClose(false)}
        >
            <p>Test</p>
        </Modal>
    )
}

const ScheduleSync = () => {
    const [data, setData] = useState<DataType[]>([])
    const [openAddScheduleModal, setOpenAddScheduleModal] = useState(false)

    useEffect(() => {
        const result: DataType[] = []

        // senin-minggu
        for (let day = 6; day >= 0; day--) {
            const date = setDay(new Date(), day)
            const record = {
                key: day,
                day: format(date, "EEEE"),
                syncStartAt: format(date, "HH:mm"),
                syncEndAt: format(addHours(new Date(date), 2), "HH:mm")
            }

            if (day === 0) {
                result.push(record)
            } else {
                result.unshift(record)
            }
        }

        setData(result)
    }, [])

    return (
        <Fragment>
            <Card className="lg:col-span-4">
                <div className="flex justify-between">
                    <div className="flex-1">
                        <h6 className="font-bold text-[16px]">
                            Jadwal sinkron dalam hari
                        </h6>
                        <p className="mt-1 text-xs font-medium text-gray-400">
                            Sinkron dijalankan setiap hari dengan mengikuti
                            waktu yang ditentukan.
                        </p>
                    </div>
                    <button
                        type="button"
                        title="Tambah Jadwal Sinkron"
                        onClick={() => setOpenAddScheduleModal(true)}
                        className={clsx(
                            "bg-red-700! size-10 rounded-full",
                            "flex justify-center items-center"
                        )}
                    >
                        <PlusCircleOutlined className="text-2xl text-white!" />
                    </button>
                </div>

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
                        key="day"
                        dataIndex="day"
                        title="Hari"
                        className="text-xs!"
                    />
                    <Column
                        key="sync-time"
                        title="Waktu Sinkron"
                        className="text-xs!"
                        render={(_, record) =>
                            `${record.syncStartAt} - ${record.syncEndAt} WIB`
                        }
                    />
                </Table>
            </Card>

            {/* modal untuk menambahkan jadwal */}
            <AddScheduleModal
                open={openAddScheduleModal}
                handleClose={setOpenAddScheduleModal}
            />
        </Fragment>
    )
}

export default ScheduleSync
