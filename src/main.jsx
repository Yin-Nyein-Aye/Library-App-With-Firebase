import { createRoot } from 'react-dom/client'
import './index.css'
import Router from './router/index'
import { ThemeContextProvider } from './contexts/themeContext'
import AuthContextProvider from './contexts/authContext'

createRoot(document.getElementById('root')).render(
    <AuthContextProvider>
        <ThemeContextProvider>
            <Router />
        </ThemeContextProvider>
    </AuthContextProvider>
)
