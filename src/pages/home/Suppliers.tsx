import { useNavigate } from "react-router";
import { useGetAllPayableTxnQuery } from "../../redux/features/partyledger/partyLedgerApi";
import Loading from "../../components/Loading";
import { useGetTotalPayableToSupplierQuery } from "../../redux/features/supplierTxn/supplierTxnApi";
import { customRound } from "../../utils/customRound";
import { useAppSelector } from "../../redux/hook";



type Props = {
    searchTerm: string;
    limit: number
};



const Suppliers = ({ searchTerm, limit }: Props) => {
    const navigate = useNavigate()
    const { data: payable, isLoading } = useGetAllPayableTxnQuery({ search: searchTerm, type: 'regular', limit })
    const payableData = payable?.data

    const { data: total } = useGetTotalPayableToSupplierQuery({ supplierType: 'regular' })

    const user = useAppSelector(
        (state: any) => state?.auth?.auth?.user
    );
    if (isLoading) {
        return <Loading />
    }
    return (
        <div>
            <div className="mb-1 ">
                <div className="flex items-center justify-between">
                    {
                        user.role === 'audit' ? '' : <h2 className="text-xl font-bold text-slate-800">↗️দেনা: {customRound(total?.data?.totalPayable).toLocaleString() || 0} ৳</h2>
                    }

                </div>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="min-w-full text-sm">
                    <thead className="bg-slate-100 text-left text-slate-600">
                        <tr>
                            <th className="px-4 py-3 font-semibold">নাম</th>
                            <th className="px-4 py-3 font-semibold text-right">দেনা</th>
                        </tr>
                    </thead>
                    <tbody>
                        {payableData?.length > 0 ? (
                            payableData?.map((item: any, idx: number) => (
                                <tr
                                    onClick={() => navigate(`/supplierTxn/${item.party._id}`)}
                                    key={item.party._id}
                                    className="border-t border-slate-200 hover:bg-slate-50"
                                >

                                    <td className=" px-4 py-3 text-slate-800"><p>{idx + 1}) {item.party.name}</p> <p>{item.party.phone.split(',')[0]}</p></td>
                                    <td className="px-4 py-3 text-right font-bold text-rose-600">
                                        ৳ {item.balance.toLocaleString()}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan={5}
                                    className="px-4 py-10 text-center text-slate-500"
                                >
                                    কোনো দেনাদার পাওয়া যায়নি
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Suppliers;