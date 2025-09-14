import { type FC } from 'react'

export const Dashboard: FC = () => {
  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome to your loyalty program dashboard</p>
      </div>
      
      <div className="dashboard-content mt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900">Points Balance</h3>
            <p className="text-3xl font-bold text-blue-600 mt-2">2,450</p>
            <p className="text-sm text-gray-500 mt-1">Total points earned</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900">Tier Status</h3>
            <p className="text-3xl font-bold text-green-600 mt-2">Gold</p>
            <p className="text-sm text-gray-500 mt-1">Current membership tier</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900">Rewards Available</h3>
            <p className="text-3xl font-bold text-purple-600 mt-2">8</p>
            <p className="text-sm text-gray-500 mt-1">Rewards ready to claim</p>
          </div>
        </div>
      </div>
    </div>
  )
}
