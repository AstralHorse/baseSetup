import { type FC } from 'react'

export const Reports: FC = () => {
  return (
    <div className="reports-page">
      <div className="reports-header">
        <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
        <p className="text-gray-600">View your loyalty program activity and history</p>
      </div>
      
      <div className="reports-content mt-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Activity Summary</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-sm text-gray-600">Points Earned This Month</span>
              <span className="font-semibold text-green-600">+150</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-sm text-gray-600">Points Redeemed This Month</span>
              <span className="font-semibold text-red-600">-50</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-gray-600">Total Transactions</span>
              <span className="font-semibold text-gray-900">24</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
