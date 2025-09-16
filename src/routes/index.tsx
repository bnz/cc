import { Routes, Route } from 'react-router-dom'  // Используем Routes вместо Switch
import User from '../components/User/User'
import { User2Provider } from "../components/User/User2/User2Provider"

export function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<User2Provider />} />
            <Route path="/user" element={<User2Provider />} />
            <Route path="*" element={<User2Provider />} />
        </Routes>
    )
}
