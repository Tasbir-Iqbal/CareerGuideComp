import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { UserCheck, Tags, BarChart3, FileDown, MessageSquareWarning, Search, Check, X } from "lucide-react";

export function AdminDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<"accounts" | "categories" | "stats" | "reports" | "feedback">("accounts");

  return (
    <div className="flex-1 flex flex-col lg:flex-row h-full">
      {/* Sidebar Navigation */}
      <aside className="w-full lg:w-64 bg-slate-900 text-white lg:min-h-[calc(100vh-4rem)] flex-shrink-0">
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-red-900/50 rounded-full flex items-center justify-center text-red-400">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold leading-tight">Admin Console</h2>
              <p className="text-xs text-slate-400">System Administrator</p>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-1">
          {[
            { id: "accounts", name: "Approve Accounts", icon: UserCheck },
            { id: "categories", name: "Career Categories", icon: Tags },
            { id: "stats", name: "System Stats", icon: BarChart3 },
            { id: "reports", name: "Activity Reports", icon: FileDown },
            { id: "feedback", name: "Feedback", icon: MessageSquareWarning },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                activeTab === item.id
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 p-6 lg:p-8 bg-gray-50 overflow-y-auto">
        {activeTab === "accounts" && <AccountApprovalsView />}
        {activeTab === "categories" && <CategoriesView />}
        {activeTab === "stats" && <StatsView />}
        {activeTab === "reports" && <ReportsView />}
        {activeTab === "feedback" && <FeedbackView />}
      </div>
    </div>
  );
}

function AccountApprovalsView() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Pending Account Approvals</h1>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-sm font-medium text-gray-500">
              <th className="p-4">Name</th>
              <th className="p-4">Role Requested</th>
              <th className="p-4">Date Applied</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 text-sm">
            <tr>
              <td className="p-4 font-medium text-gray-900">Dr. James Wilson</td>
              <td className="p-4"><span className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs font-bold">Counselor</span></td>
              <td className="p-4 text-gray-500">Oct 12, 2026</td>
              <td className="p-4 flex gap-2">
                <button className="p-1.5 bg-green-100 text-green-700 rounded hover:bg-green-200"><Check className="w-4 h-4" /></button>
                <button className="p-1.5 bg-red-100 text-red-700 rounded hover:bg-red-200"><X className="w-4 h-4" /></button>
              </td>
            </tr>
             <tr>
              <td className="p-4 font-medium text-gray-900">Emma Thompson</td>
              <td className="p-4"><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-bold">Student</span></td>
              <td className="p-4 text-gray-500">Oct 14, 2026</td>
              <td className="p-4 flex gap-2">
                <button className="p-1.5 bg-green-100 text-green-700 rounded hover:bg-green-200"><Check className="w-4 h-4" /></button>
                <button className="p-1.5 bg-red-100 text-red-700 rounded hover:bg-red-200"><X className="w-4 h-4" /></button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

function CategoriesView() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Career Categories</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700">Add Category</button>
      </div>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {["Engineering", "Medical", "Arts & Design", "Business", "Law", "Data Science"].map(cat => (
          <div key={cat} className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex justify-between items-center">
            <span className="font-medium text-gray-900">{cat}</span>
            <button className="text-gray-400 hover:text-red-500"><X className="w-4 h-4" /></button>
          </div>
        ))}
      </div>
    </div>
  )
}

function StatsView() {
  return (
    <div>
       <h1 className="text-2xl font-bold text-gray-900 mb-6">System Statistics</h1>
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <p className="text-sm text-gray-500 font-medium mb-1">Total Users</p>
            <h3 className="text-3xl font-bold text-gray-900">12,450</h3>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <p className="text-sm text-gray-500 font-medium mb-1">AI Roadmaps Generated</p>
            <h3 className="text-3xl font-bold text-gray-900">8,204</h3>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <p className="text-sm text-gray-500 font-medium mb-1">Active Counselors</p>
            <h3 className="text-3xl font-bold text-gray-900">145</h3>
          </div>
       </div>

       <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
         <h3 className="text-lg font-bold text-gray-900 mb-4">Most Searched Careers</h3>
         <ul className="space-y-3">
           <li className="flex items-center justify-between">
             <span className="text-gray-700">Software Engineer</span>
             <span className="font-medium text-gray-900">24%</span>
           </li>
           <li className="flex items-center justify-between">
             <span className="text-gray-700">Data Scientist</span>
             <span className="font-medium text-gray-900">18%</span>
           </li>
           <li className="flex items-center justify-between">
             <span className="text-gray-700">UX Designer</span>
             <span className="font-medium text-gray-900">12%</span>
           </li>
           <li className="flex items-center justify-between">
             <span className="text-gray-700">Product Manager</span>
             <span className="font-medium text-gray-900">9%</span>
           </li>
         </ul>
       </div>
    </div>
  )
}

function ReportsView() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Activity Reports</h1>
      <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm text-center">
        <FileDown className="w-12 h-12 text-blue-500 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-gray-900 mb-2">Generate Monthly Report</h3>
        <p className="text-gray-600 mb-6 max-w-md mx-auto">Export a comprehensive PDF report detailing user engagement, top careers, and counselor activity.</p>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 inline-flex items-center gap-2">
          <FileDown className="w-5 h-5" /> Download PDF Report
        </button>
      </div>
    </div>
  )
}

function FeedbackView() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Feedback & Complaints</h1>
      <div className="space-y-4">
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <h4 className="font-bold text-gray-900">Bug in AI Roadmap generation</h4>
            <span className="text-xs text-gray-500">Oct 15, 2026</span>
          </div>
          <p className="text-sm text-gray-600">The roadmap step 3 is sometimes blank when generating paths for Arts majors.</p>
          <div className="mt-4 flex gap-3">
             <button className="text-sm text-blue-600 font-medium">Mark as Resolved</button>
             <button className="text-sm text-gray-500 font-medium">Reply to User</button>
          </div>
        </div>
      </div>
    </div>
  )
}
