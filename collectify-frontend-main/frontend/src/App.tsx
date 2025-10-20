import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/auth/LoginPage'
import SignupPage from './pages/auth/SignupPage'
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage'
import NewPasswordPage from './pages/auth/NewPasswordPage'
import PrivacyPolicyPage from './pages/privacyPolicy/PrivacyPolicyPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* main page route */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* auth routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* reset password routes */}
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/new-password" element={<NewPasswordPage />} />

        {/* privacy policy route */}
        <Route path="/privacy" element={<PrivacyPolicyPage />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App