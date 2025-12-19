'use client';

import { useAuth } from '@/app/context/AuthContext';
import Link from 'next/link';

export default function DashboardPage() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 justify-between">
            <div className="flex">
              <div className="flex flex-shrink-0 items-center">
                <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-700">
                Welcome, {user?.first_name || 'User'}
              </span>
              <button
                onClick={logout}
                className="text-sm font-medium text-gray-700 hover:text-gray-900"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            href="/users"
            className="block rounded-lg bg-white p-6 shadow hover:shadow-md transition-shadow"
          >
            <h3 className="text-lg font-semibold text-gray-900">User Management</h3>
            <p className="mt-2 text-sm text-gray-600">
              View, create, edit, and delete users
            </p>
          </Link>

          <div className="block rounded-lg bg-white p-6 shadow">
            <h3 className="text-lg font-semibold text-gray-900">Profile</h3>
            <p className="mt-2 text-sm text-gray-600">
              Email: {user?.email}
            </p>
            <p className="mt-1 text-sm text-gray-600">
              ID: {user?.id}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
