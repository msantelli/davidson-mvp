import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App'
import Tour from './routes/Tour'
import Observations from './routes/Observations'
import Builder from './routes/Builder'
import RestrictionLab from './routes/RestrictionLab'
import TarskiLab from './routes/TarskiLab'
import MetaphorPlay from './routes/MetaphorPlay'
import TTheoryLab from './routes/TTheoryLab'
import './i18n'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Tour /> },
      { path: 'observations', element: <Observations /> },
      { path: 'builder', element: <Builder /> },
      { path: 'restriction', element: <RestrictionLab /> },
      { path: 'tarski', element: <TarskiLab /> },
      { path: 't-theory', element: <TTheoryLab /> },
      { path: 'metaphor', element: <MetaphorPlay /> },
    ]
  }
])

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
