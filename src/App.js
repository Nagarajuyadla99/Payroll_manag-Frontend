import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./components/pages/Login";
import Dashboard from "./components/pages/Dashboard";

import Attendance from "./components/pages/Attendance";
import Payroll from "./components/pages/Payroll";
import Form16 from "./components/pages/Form16";

import Layout from "./components/layout/Layout";
import Protected from "./components/Protected";

import Payruns from "./components/pages/Payruns";
import Approvals from "./components/pages/Approvals";
import Loans from "./components/pages/Loans";
import Employee from "./components/pages/Employee";
import EmployeeReceipt from "./components/pages/EmployeeReceipt";
import Tax from "./components/pages/Tax";
import NoticeBoard from "./components/layout/NoticeBoard";
import Help from "./components/pages/Help"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ===== PUBLIC ROUTE ===== */}
        <Route path="/" element={<Login />} />

        {/* ===== PROTECTED ROUTES WITH LAYOUT ===== */}
        <Route
          element={
            <Protected>
              <Layout />
            </Protected>
          }
        >

          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/payroll" element={<Payroll />} />
          <Route path="/form16" element={<Form16 />} />
          <Route path="/payruns" element={<Payruns />} />
          <Route path="/approvals" element={<Approvals />} />
          <Route path="/loans" element={<Loans />} />
          <Route path="/employee" element={<Employee />} />
          <Route path="/employee/:id" element={<EmployeeReceipt />} />
          <Route path="/Tax" element={<Tax/>}/>
         
          <Route path="/help" element={<Help />}/>


        </Route>

      </Routes>
    </BrowserRouter>
  );
}
