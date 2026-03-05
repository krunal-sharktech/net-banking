import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './component/Login';
import ProtectedRoute from './component/ProtectedRoute';
import DashboardLayout from './pages/DashboardLayout';
import Dashboard from './pages/Dashboard';
import Sliders from './pages/Sliders';
import AdminServices from './pages/AdminServices';
import Accounts from './pages/Accounts';
import CreditCards from './pages/CreditCards';
import AdminBlogs from './pages/AdminBlogs';
import Pages from './pages/Pages';
import Contacts from './pages/Contacts';
import Settings from './pages/Settings';
import 'bootstrap/dist/css/bootstrap.min.css'
import AdminCreditCards from './pages/CardCategories';
import AdminCardApplications from './pages/AdminCardApplications';
import AdminMortgageApplications from './pages/AdminMortgageApplications';
import PersonalLoanApply from './pages/AdminLoanList';
import AdminCaseStudies  from './pages/AdminCaseStudies';


function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }>
            <Route index element={<Dashboard />} />
            <Route path="card-applications" element={<AdminCardApplications />} />
            <Route path="sliders" element={<Sliders />} />
            <Route path="services" element={<AdminServices />} />
            <Route path="accounts" element={<Accounts />} />
            <Route path="AdminMortgageApplications" element={<AdminMortgageApplications />} />
            <Route path="AdminCaseStudies" element = {<AdminCaseStudies/>} />
            <Route path="loan-applications" element={<PersonalLoanApply />} />
            <Route path="credit-cards" element={<CreditCards />} />
            <Route path="credit-cards/categories" element={<AdminCreditCards />} />
            <Route path="blogs" element={<AdminBlogs />} />         
            <Route path="pages" element={<Pages />} />
            <Route path="contacts" element={<Contacts />} />
            <Route path="settings" element={<Settings />} />
          </Route>
          <Route path="/" element={<Navigate to="/dashboard" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
