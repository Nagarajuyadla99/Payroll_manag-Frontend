import { NavLink } from "react-router-dom";
import { useState } from "react";
import {
  Home,
  Users,
  Wallet,
  Briefcase,
  CheckCircle,
  FileText,
  Calendar,
  PlayCircle,
  HelpCircle,
  Bell,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

export default function Sidebar({ open }) {
  const [collapsed, setCollapsed] = useState(false);

  const baseLink =
    "flex items-center gap-3 px-4 py-3 rounded-xl text-[15px] font-medium transition-all duration-300 group";

  const activeLink = "bg-indigo-600 text-white shadow-md";
  const inactiveLink =
    "text-slate-600 hover:bg-indigo-50 hover:text-indigo-700";

  return (
    <aside
      className={`
        fixed lg:static top-0 left-0 z-40
        h-screen
        ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        ${collapsed ? "w-20" : "w-72"}
        bg-white border-r shadow-sm
        transition-all duration-300 ease-in-out
      `}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-5">
        {!collapsed && (
          <div>
            <h2 className="text-xl font-semibold text-slate-800">
              Payroll Pro
            </h2>
            <p className="text-xs text-slate-500">Management System</p>
          </div>
        )}

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 rounded-lg hover:bg-gray-100 transition"
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      <nav className="flex flex-col gap-2 p-3 overflow-y-auto">

        <SideItem collapsed={collapsed} to="/dashboard" label="Home"
          icon={<Home size={18} />}
          color="blue"
          {...{ baseLink, activeLink, inactiveLink }}
        />

        <SideItem collapsed={collapsed} to="/employee" label="Employees"
          icon={<Users size={18} />}
          color="emerald"
          {...{ baseLink, activeLink, inactiveLink }}
        />

        <SideItem collapsed={collapsed} to="/payruns" label="Pay Runs"
          icon={<Wallet size={18} />}
          color="amber"
          {...{ baseLink, activeLink, inactiveLink }}
        />

        <SideItem collapsed={collapsed} to="/approvals" label="Approvals"
          icon={<CheckCircle size={18} />}
          color="purple"
          {...{ baseLink, activeLink, inactiveLink }}
        />

        <SideItem collapsed={collapsed} to="/loans" label="Loans"
          icon={<Briefcase size={18} />}
          color="rose"
          {...{ baseLink, activeLink, inactiveLink }}
        />

        <SideItem collapsed={collapsed} to="/attendance" label="Attendance"
          icon={<Calendar size={18} />}
          color="cyan"
          {...{ baseLink, activeLink, inactiveLink }}
        />

        <SideItem collapsed={collapsed} to="/payroll" label="Process Payroll"
          icon={<PlayCircle size={18} />}
          color="orange"
          {...{ baseLink, activeLink, inactiveLink }}
        />

        <div className="my-3 border-t" />

        <SideItem collapsed={collapsed} to="/noticeboard" label="Noticeboard"
          icon={<Bell size={18} />}
          color="pink"
          {...{ baseLink, activeLink, inactiveLink }}
        />

        <SideItem collapsed={collapsed} to="/help" label="Help"
          icon={<HelpCircle size={18} />}
          color="gray"
          {...{ baseLink, activeLink, inactiveLink }}
        />

      </nav>
    </aside>
  );
}

function SideItem({
  to,
  label,
  icon,
  color,
  collapsed,
  baseLink,
  activeLink,
  inactiveLink
}) {

  const colorMap = {
    blue: "bg-blue-100 text-blue-600 group-hover:bg-blue-200",
    emerald: "bg-emerald-100 text-emerald-600 group-hover:bg-emerald-200",
    amber: "bg-amber-100 text-amber-600 group-hover:bg-amber-200",
    purple: "bg-purple-100 text-purple-600 group-hover:bg-purple-200",
    rose: "bg-rose-100 text-rose-600 group-hover:bg-rose-200",
    cyan: "bg-cyan-100 text-cyan-600 group-hover:bg-cyan-200",
    orange: "bg-orange-100 text-orange-600 group-hover:bg-orange-200",
    pink: "bg-pink-100 text-pink-600 group-hover:bg-pink-200",
    gray: "bg-gray-100 text-gray-600 group-hover:bg-gray-200"
  };

  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `${baseLink} ${isActive ? activeLink : inactiveLink}`
      }
    >
      {({ isActive }) => (
        <>
          <div
            className={`
              p-2 rounded-lg transition-all duration-300
              ${isActive ? "bg-white/20 text-white" : colorMap[color]}
              group-hover:scale-110
            `}
          >
            {icon}
          </div>

          {!collapsed && (
            <span className="transition-all duration-200">
              {label}
            </span>
          )}
        </>
      )}
    </NavLink>
  );
}
