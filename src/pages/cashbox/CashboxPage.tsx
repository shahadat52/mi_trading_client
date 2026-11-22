import { useState } from "react";
import { useGetCashInQuery, useGetCashOutQuery, useGetOpeningBalQuery } from "../../redux/features/cashbox/cashboxApi";
import CashOutPage from "./cash_out/CashOutPage";
import CashInPage from "./cash_in/CashInPage";
import { BsThreeDotsVertical } from "react-icons/bs";
import { AddOpeningBalModal } from "./AddOpeningBalModal";
import { useAppSelector } from "../../redux/hook";
import { endOfDay, format, startOfDay } from "date-fns";

const CashboxPage = () => {

    const [startDate, setStartDate] = useState<string>(
        format(startOfDay(new Date()), "yyyy-MM-dd")
    );

    const [endDate, setEndDate] = useState<string>(
        format(endOfDay(new Date()), "yyyy-MM-dd")
    );
    const [action, setAction] = useState('cash_out')
    const tabs = ['cash_out', 'cash_in'];
    const [modalController, setModalController] = useState(false)
    const user = useAppSelector((state) => state.auth.auth.user)

    const { data } = useGetOpeningBalQuery({ date: startDate });
    const openingBalance = data?.data;

    const { data: cashIn } = useGetCashInQuery({ startDate, endDate });
    const cashInHistories = cashIn?.data;

    const { data: cashOut } = useGetCashOutQuery({ startDate, endDate })
    const cashOutHistories = cashOut?.data


    const cash = ((openingBalance?.openingBalance || 0) + (cashInHistories?.totalCashIn || 0) - (cashOutHistories?.totalCashOut || 0))

    return (
        <div className="min-w-screen bg-gray-100 p-1">
            {/* Page Header */}
            <header className="flex justify-between  items-center p-5">
                {
                    openingBalance?.openingBalance && <h1 className="text-xs font-semibold uppercase text-gray-800">Opening Bal <span className="text-xs">({openingBalance?.openingBalance || 0})</span> </h1>
                }
                {
                    openingBalance?.closingBalance && <h1 className="text-xs font-semibold uppercase text-gray-800">Closing Bal <span className="text-xs">({openingBalance?.closingBalance || 0})</span> </h1>
                }
                <div className="dropdown dropdown-left">
                    <div tabIndex={0} role="button" className="text-2xl">
                        <BsThreeDotsVertical />
                    </div>
                    <ul tabIndex={-1} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                        <li><button onClick={() => setModalController(true)}>+ Opening Balance</button></li>
                    </ul>
                </div>
            </header>

            <div className=" flex justify-around mb-2">
                <div>
                    <p>Start Date</p>
                    <input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="border rounded px-3 py-2 text-sm"
                    />
                </div>

                <div>
                    <p>End Date</p>
                    <input
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="border rounded px-3 py-2 text-sm"
                    />
                </div>
            </div>

            {/* Summary Section */}
            <section className="grid grid-cols-3 sm:grid-cols-3 gap-6">
                <div className=" bg-white shadow-md rounded-lg p-2 text-center mt-5">
                    <p className="text-sm font-semibold text-gray-600">Cash In</p>
                    <p className="text-sm font-bold text-green-600 mt-2">৳ {user?.role === 'manager' ? 0 : cashInHistories?.totalCashIn}</p>
                </div>

                <div className="bg-white shadow-md rounded-lg p-2 text-center">
                    <p className="text-sm font-semibold text-gray-600">Cash</p>
                    <p className="text-sm font-bold text-blue-600 mt-2">৳ {user?.role === 'manager' ? 0 : cash}</p>
                </div>

                <div className="bg-white shadow-md rounded-lg p-2 text-center mt-5">
                    <p className="text-sm font-semibold text-gray-600">Cash Out</p>
                    <p className="text-sm font-bold text-red-600 mt-2">৳ {user?.role === 'manager' ? 0 : cashOutHistories?.totalCashOut}</p>
                </div>
            </section>



            {/* Transactions Section */}
            <div className="p-2">
                <div className="relative flex justify-start gap-10 border-b-2 border-gray-300">
                    {/* Animated underline */}
                    <span
                        className="absolute bottom-0 left-0 h-[2px] bg-blue-600 transition-all duration-300 ease-in-out"
                        style={{
                            width: '90px',
                            transform: `translateX(${tabs.indexOf(action) * 108}px)`
                        }}
                    />

                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setAction(tab)}
                            className={`px-1 py-2 text-sm font-medium uppercase transition-all duration-200 ease-out active:scale-[0.97] ${action === tab
                                ? 'text-blue-600'
                                : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* main contain */}
                <div>
                    {
                        cashOutHistories?.transactions && action === 'cash_out' && <CashOutPage transactions={cashOutHistories?.transactions} startDate={startDate} endDate={endDate} />
                    }

                    {
                        cashInHistories?.transactions && action === 'cash_in' && <CashInPage transactions={cashInHistories?.transactions} />
                    }
                </div>

                {
                    modalController && <AddOpeningBalModal setModalController={setModalController} />
                }
            </div>
        </div>
    );
};

export default CashboxPage;
