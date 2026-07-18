import { useEffect, useState } from "react";
import { getRefundedPayments } from "../../api/payment";

export default function RefundHistory() {
  const [refunds, setRefunds] = useState<any[]>([]);

  useEffect(() => {
    loadRefunds();
  }, []);

  async function loadRefunds() {
    try {
      const data = await getRefundedPayments();
      setRefunds(data.data || data);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100/50 p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 sm:mb-5">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 flex items-center gap-2">
          Refund History
          <span className="text-2xl">💵</span>
        </h2>
        <span className="text-sm text-gray-500 bg-gray-50 px-3 py-1 rounded-full">
          {refunds.length} {refunds.length === 1 ? 'refund' : 'refunds'}
        </span>
      </div>

      {refunds.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12">
          <svg className="w-12 h-12 text-gray-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-gray-500 text-sm sm:text-base">No refunds found.</p>
        </div>
      ) : (
        <div className="overflow-x-auto -mx-4 sm:mx-0">
          <div className="inline-block min-w-full align-middle">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50/50">
                  <th className="px-3 sm:px-4 py-2.5 sm:py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                    Booking
                  </th>
                  <th className="px-3 sm:px-4 py-2.5 sm:py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                    Customer
                  </th>
                  <th className="px-3 sm:px-4 py-2.5 sm:py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                    Amount
                  </th>
                  <th className="hidden sm:table-cell px-3 sm:px-4 py-2.5 sm:py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                    Provider
                  </th>
                  <th className="hidden md:table-cell px-3 sm:px-4 py-2.5 sm:py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                    Refund Date
                  </th>
                  <th className="hidden lg:table-cell px-3 sm:px-4 py-2.5 sm:py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                    Refund ID
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {refunds.map((payment) => (
                  <tr
                    key={payment.id}
                    className="hover:bg-gray-50/50 transition-colors duration-150"
                  >
                    <td className="px-3 sm:px-4 py-2.5 sm:py-3">
                      <span className="text-xs sm:text-sm font-mono font-medium text-gray-900">
                        {payment.booking?.bookingReference || "N/A"}
                      </span>
                    </td>
                    <td className="px-3 sm:px-4 py-2.5 sm:py-3">
                      <div className="font-medium text-sm text-gray-900 truncate max-w-[100px] sm:max-w-[140px]">
                        {payment.booking?.customerName || "N/A"}
                      </div>
                    </td>
                    <td className="px-3 sm:px-4 py-2.5 sm:py-3">
                      <span className="text-sm font-semibold text-green-600 whitespace-nowrap">
                        ${payment.amount} CAD
                      </span>
                    </td>
                    <td className="hidden sm:table-cell px-3 sm:px-4 py-2.5 sm:py-3">
                      <span className="text-xs sm:text-sm text-gray-700 capitalize">
                        {payment.provider || "N/A"}
                      </span>
                    </td>
                    <td className="hidden md:table-cell px-3 sm:px-4 py-2.5 sm:py-3">
                      <span className="text-xs sm:text-sm text-gray-600">
                        {payment.refundedAt
                          ? new Date(payment.refundedAt).toLocaleString()
                          : "-"}
                      </span>
                    </td>
                    <td className="hidden lg:table-cell px-3 sm:px-4 py-2.5 sm:py-3">
                      <span className="text-xs font-mono text-gray-500">
                        {payment.refundTransactionId || "-"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}