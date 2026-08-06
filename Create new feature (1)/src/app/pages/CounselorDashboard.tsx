import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Users, FileText, MessageSquare, Video, CheckCircle, Search, Edit3 } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function CounselorDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<"students" | "content" | "chat" | "webinars">("students");

  return (
    <div className="flex-1 flex flex-col lg:flex-row h-full">
      {/* Sidebar Navigation */}
      <aside className="w-full lg:w-64 bg-slate-900 text-white lg:min-h-[calc(100vh-4rem)] flex-shrink-0">
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-blue-400">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold leading-tight">Counselor Portal</h2>
              <p className="text-xs text-slate-400">Dr. Sarah Jenkins</p>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-1">
          {[
            { id: "students", name: "Student Profiles", icon: Users },
            { id: "content", name: "Manage Content", icon: FileText },
            { id: "chat", name: "Messages", icon: MessageSquare },
            { id: "webinars", name: "Webinars", icon: Video },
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
        {activeTab === "students" && <StudentsView />}
        {activeTab === "content" && <ContentView />}
        {activeTab === "chat" && <CounselorChatView />}
        {activeTab === "webinars" && <WebinarsView />}
      </div>
    </div>
  );
}

function StudentsView() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Assigned Students</h1>
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search students..." className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
        </div>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-sm font-medium text-gray-500">
              <th className="p-4">Student Name</th>
              <th className="p-4">Major</th>
              <th className="p-4">AI Suggestion Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 text-sm">
            <tr>
              <td className="p-4 font-medium text-gray-900">Alex Johnson</td>
              <td className="p-4 text-gray-600">Computer Science</td>
              <td className="p-4">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-yellow-100 text-yellow-800">
                   Pending Review
                </span>
              </td>
              <td className="p-4">
                <button className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1">
                  <Edit3 className="w-4 h-4" /> Review AI Path
                </button>
              </td>
            </tr>
            <tr>
              <td className="p-4 font-medium text-gray-900">Maria Garcia</td>
              <td className="p-4 text-gray-600">Business Admin</td>
              <td className="p-4">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-green-100 text-green-800">
                   <CheckCircle className="w-3.5 h-3.5" /> Verified
                </span>
              </td>
              <td className="p-4">
                <button className="text-gray-500 hover:text-gray-700 font-medium">View Profile</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

function ContentView() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Content Management</h1>
          <p className="text-gray-600 text-sm mt-1">Post articles and guidance videos.</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700">Create New Post</button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded">Article</span>
            <span className="text-xs text-gray-500">Published 2d ago</span>
          </div>
          <h3 className="text-lg font-bold text-gray-900">Resume Tips for 2026</h3>
          <p className="text-gray-600 text-sm mt-2 line-clamp-2">Make your resume stand out to ATS systems and recruiters alike with these proven strategies.</p>
          <div className="mt-4 flex gap-2">
            <button className="text-sm font-medium text-blue-600 hover:text-blue-800">Edit</button>
            <button className="text-sm font-medium text-red-600 hover:text-red-800">Delete</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function CounselorChatView() {
   return (
    <div className="h-[calc(100vh-12rem)] flex bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Contact List */}
      <div className="w-1/3 border-r border-gray-200 bg-gray-50 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <input type="text" placeholder="Search students..." className="w-full text-sm border border-gray-300 rounded-lg px-3 py-2 outline-none" />
        </div>
        <div className="flex-1 overflow-y-auto">
          <div className="p-3 border-b border-gray-200 bg-white cursor-pointer border-l-4 border-l-blue-600">
            <h4 className="text-sm font-bold text-gray-900">Alex Johnson</h4>
            <p className="text-xs text-gray-500 truncate mt-0.5">Yes! Should I learn PyTorch or...</p>
          </div>
          <div className="p-3 border-b border-gray-200 hover:bg-gray-100 cursor-pointer">
            <h4 className="text-sm font-bold text-gray-900">Maria Garcia</h4>
            <p className="text-xs text-gray-500 truncate mt-0.5">Thanks for reviewing my path!</p>
          </div>
        </div>
      </div>
      
      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-gray-900">Alex Johnson</h3>
            <p className="text-xs text-gray-500">Computer Science Major</p>
          </div>
        </div>
        <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-50/50">
          {/* Messages identical to student view but flipped */}
           <div className="flex gap-3 flex-row-reverse">
             <div className="w-8 h-8 rounded-full bg-blue-600 flex-shrink-0 flex items-center justify-center text-white text-xs font-bold">C</div>
             <div className="bg-blue-600 text-white p-3 rounded-2xl rounded-tr-none shadow-sm max-w-[80%]">
               <p className="text-sm">Hi there! I saw you generated a roadmap for Machine Learning. Do you have any questions about the first few steps?</p>
             </div>
          </div>
          <div className="flex gap-3">
             <div className="w-8 h-8 rounded-full bg-gray-200 flex-shrink-0 flex items-center justify-center text-gray-600 text-xs font-bold">A</div>
             <div className="bg-white border border-gray-200 p-3 rounded-2xl rounded-tl-none shadow-sm max-w-[80%]">
               <p className="text-sm text-gray-800">Yes! Should I learn PyTorch or TensorFlow first?</p>
             </div>
          </div>
        </div>
        <div className="p-4 border-t border-gray-200 bg-white">
          <div className="flex gap-2">
            <input type="text" placeholder="Type your reply..." className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700">Send</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function WebinarsView() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Host Webinars</h1>
          <p className="text-gray-600 text-sm mt-1">Schedule and manage live sessions.</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700">Schedule Session</button>
      </div>
      
      <div className="bg-white border border-gray-200 rounded-xl p-8 text-center">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
          <Video className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold text-gray-900">No Upcoming Webinars</h3>
        <p className="text-gray-500 mt-2 max-w-sm mx-auto">Schedule a new session to connect with multiple students at once.</p>
      </div>
    </div>
  )
}
