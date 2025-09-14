import { type FC } from 'react'

export const Profile: FC = () => {
  return (
    <div className="profile-page">
      <div className="profile-header">
        <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
        <p className="text-gray-600">Manage your account settings and preferences</p>
      </div>
      
      <div className="profile-content mt-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Account Information</h2>
          <div className="space-y-4">
            <div>
              <span className="block text-sm font-medium text-gray-700">Full Name</span>
              <p className="mt-1 text-sm text-gray-900">John Doe</p>
            </div>
            <div>
              <span className="block text-sm font-medium text-gray-700">Email</span>
              <p className="mt-1 text-sm text-gray-900">john.doe@example.com</p>
            </div>
            <div>
              <span className="block text-sm font-medium text-gray-700">Member Since</span>
              <p className="mt-1 text-sm text-gray-900">January 2024</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
