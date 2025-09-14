import { createBrowserRouter } from 'react-router'
import { createMemoryRouter, type RouteObject } from '@remix-run/router'

export const routes: RouteObject[] = [
  {
    path: '/',
    async lazy() {
      const { Layout } = await import('@/layouts/Layout')
      return { Component: Layout }
    },
    children: [
      {
        index: true,
        async lazy() {
          const { Dashboard } = await import('@/pages/Dashboard')
          return { Component: Dashboard }
        },
      },
      {
        path: 'profile',
        async lazy() {
          const { Profile } = await import('@/pages/Profile')
          return { Component: Profile }
        },
      },
      {
        path: 'settings',
        async lazy() {
          const { Settings } = await import('@/pages/Settings')
          return { Component: Settings }
        },
      },
      {
        path: 'reports',
        async lazy() {
          const { Reports } = await import('@/pages/Reports')
          return { Component: Reports }
        },
      },
      {
        path: '*',
        async lazy() {
          const { NotFound } = await import('@/pages/NotFound')
          return { Component: NotFound }
        },
      },
    ],
  },
]

export const router = typeof window === 'undefined' 
  ? createMemoryRouter(routes)
  : createBrowserRouter(routes)
