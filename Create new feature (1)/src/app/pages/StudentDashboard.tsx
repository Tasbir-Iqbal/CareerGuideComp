import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { BrainCircuit, GraduationCap, Map, MessageSquare, Star, FileText, Download, ChevronRight, CheckCircle2, Sparkles } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function StudentDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<"ai-guide" | "roadmaps" | "saved" | "chat">("ai-guide");

  return (
    <div className="flex-1 flex flex-col lg:flex-row h-full">
      {/* Sidebar Navigation */}
      <aside className="w-full lg:w-64 bg-white border-r border-gray-200 lg:min-h-[calc(100vh-4rem)] flex-shrink-0">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-bold text-gray-900 leading-tight">Student Portal</h2>
              <p className="text-sm text-gray-500">Welcome, Student</p>
            </div>
          </div>

          <nav className="space-y-1">
            {[
              { id: "ai-guide", name: "AI Career Match", icon: BrainCircuit },
              { id: "roadmaps", name: "My Roadmaps", icon: Map },
              { id: "saved", name: "Saved Paths", icon: Star },
              { id: "chat", name: "Counselor Chat", icon: MessageSquare },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === item.id
                    ? "bg-blue-50 text-blue-700"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </button>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 p-6 lg:p-8 bg-gray-50 overflow-y-auto">
        {activeTab === "ai-guide" && <AIGuideView />}
        {activeTab === "roadmaps" && <RoadmapsView />}
        {activeTab === "saved" && <SavedPathsView />}
        {activeTab === "chat" && <ChatView />}
      </div>
    </div>
  );
}

function AIGuideView() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const handleGenerate = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(2);
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">AI Career Matcher</h1>
        <p className="text-gray-600 mt-1">Enter your details to get personalized career recommendations.</p>
      </div>

      {step === 1 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sm:p-8">
          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleGenerate(); }}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Current Academic Major / Field</label>
              <input type="text" placeholder="e.g. Computer Science, Psychology" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" required />
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Current CGPA / Grade</label>
                <input type="text" placeholder="e.g. 3.8" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Expected Graduation</label>
                <input type="text" placeholder="e.g. 2027" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Top Skills (comma separated)</label>
              <textarea rows={3} placeholder="e.g. Python, Public Speaking, Data Analysis" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" required></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Interests / Hobbies</label>
              <textarea rows={2} placeholder="e.g. Writing, Open Source, Design" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"></textarea>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-70"
            >
              {loading ? (
                <span className="flex items-center gap-2"><BrainCircuit className="animate-pulse w-5 h-5" /> Analyzing profile...</span>
              ) : (
                <span className="flex items-center gap-2"><Sparkles className="w-5 h-5" /> Generate AI Recommendations</span>
              )}
            </button>
          </form>
        </div>
      ) : (
        <div className="space-y-6">
          <button onClick={() => setStep(1)} className="text-sm text-blue-600 hover:text-blue-800 font-medium mb-4 inline-flex items-center">
            &larr; Refine Inputs
          </button>
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 border-l-4 border-l-blue-500">
            <div className="flex justify-between items-start">
              <div>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 mb-2">98% Match</span>
                <h3 className="text-xl font-bold text-gray-900">Machine Learning Engineer</h3>
                <p className="text-gray-600 mt-1">Based on your strong Python skills and CS major.</p>
              </div>
              <button className="text-gray-400 hover:text-yellow-500 transition-colors"><Star className="w-6 h-6" /></button>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100 flex gap-3">
              <button className="flex-1 bg-blue-50 text-blue-700 py-2 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors">View Roadmap</button>
              <button className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">Discuss with Counselor</button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 border-l-4 border-l-indigo-500">
            <div className="flex justify-between items-start">
              <div>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 mb-2">85% Match</span>
                <h3 className="text-xl font-bold text-gray-900">Data Analyst</h3>
                <p className="text-gray-600 mt-1">Good fit for your data analysis skills, but might need more SQL.</p>
              </div>
              <button className="text-gray-400 hover:text-yellow-500 transition-colors"><Star className="w-6 h-6" /></button>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100 flex gap-3">
              <button className="flex-1 bg-blue-50 text-blue-700 py-2 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors">View Roadmap</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function RoadmapsView() {
  return (
    <div className="max-w-4xl mx-auto">
       <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Software Engineer Roadmap</h1>
          <p className="text-gray-600 mt-1">Your active step-by-step career guide.</p>
        </div>
        <button className="flex items-center gap-2 bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 shadow-sm">
          <Download className="w-4 h-4" /> Download PDF
        </button>
      </div>

      <div className="relative border-l-2 border-blue-200 ml-4 space-y-8 pb-8">
        {[
          { title: "Learn Fundamentals", desc: "Master Data Structures & Algorithms, Basic Networking.", status: "completed" },
          { title: "Choose a Stack", desc: "Decide between Frontend (React, Vue), Backend (Node, Python), or Fullstack.", status: "current" },
          { title: "Build Projects", desc: "Create 3-5 solid projects to showcase your skills on GitHub.", status: "upcoming" },
          { title: "Prepare for Interviews", desc: "Practice LeetCode, system design, and mock interviews.", status: "upcoming" },
        ].map((step, idx) => (
          <div key={idx} className="relative pl-8">
            {step.status === 'completed' ? (
              <span className="absolute -left-[11px] bg-white text-green-500 rounded-full"><CheckCircle2 className="w-5 h-5 bg-white" /></span>
            ) : step.status === 'current' ? (
              <span className="absolute -left-[9px] w-4 h-4 rounded-full border-4 border-blue-100 bg-blue-600"></span>
            ) : (
              <span className="absolute -left-[9px] w-4 h-4 rounded-full border-2 border-gray-300 bg-white"></span>
            )}
            
            <div className={`bg-white p-5 rounded-xl border ${step.status === 'current' ? 'border-blue-300 shadow-md ring-1 ring-blue-100' : 'border-gray-200 shadow-sm'}`}>
              <h3 className={`font-bold text-lg ${step.status === 'completed' ? 'text-gray-500 line-through' : 'text-gray-900'}`}>{step.title}</h3>
              <p className="text-gray-600 mt-1">{step.desc}</p>
              {step.status === 'current' && (
                <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700">Mark as Completed</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function SavedPathsView() {
  return (
    <div className="max-w-4xl mx-auto">
       <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Saved Career Paths</h1>
        <p className="text-gray-600 mt-1">Careers you've bookmarked for later.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {/* Placeholder saved paths */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col h-full">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <button className="text-yellow-500"><Star className="w-5 h-5 fill-current" /></button>
          </div>
          <h3 className="text-lg font-bold text-gray-900">Machine Learning Engineer</h3>
          <p className="text-sm text-gray-500 mt-2 flex-grow">Requires strong math, Python, and understanding of neural networks.</p>
          <button className="mt-6 w-full py-2 border border-blue-200 text-blue-700 bg-blue-50 rounded-lg text-sm font-medium hover:bg-blue-100">View Details</button>
        </div>
      </div>
    </div>
  )
}

function ChatView() {
  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-12rem)] flex flex-col bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
            C
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Dr. Sarah Jenkins</h3>
            <p className="text-xs text-green-600 font-medium">Online • Career Counselor</p>
          </div>
        </div>
        <button className="text-sm border border-gray-300 bg-white px-3 py-1.5 rounded-md font-medium text-gray-700 hover:bg-gray-50">Switch to AI Bot</button>
      </div>
      
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-50/50">
        <div className="flex gap-3">
           <div className="w-8 h-8 rounded-full bg-blue-600 flex-shrink-0 flex items-center justify-center text-white text-xs font-bold">C</div>
           <div className="bg-white border border-gray-200 p-3 rounded-2xl rounded-tl-none shadow-sm max-w-[80%]">
             <p className="text-sm text-gray-800">Hi there! I saw you generated a roadmap for Machine Learning. Do you have any questions about the first few steps?</p>
             <span className="text-[10px] text-gray-400 mt-1 block">10:42 AM</span>
           </div>
        </div>
        
        <div className="flex gap-3 flex-row-reverse">
           <div className="w-8 h-8 rounded-full bg-gray-200 flex-shrink-0 flex items-center justify-center text-gray-600 text-xs font-bold">Me</div>
           <div className="bg-blue-600 text-white p-3 rounded-2xl rounded-tr-none shadow-sm max-w-[80%]">
             <p className="text-sm">Yes! Should I learn PyTorch or TensorFlow first?</p>
             <span className="text-[10px] text-blue-200 mt-1 block text-right">10:45 AM</span>
           </div>
        </div>
      </div>
      
      <div className="p-4 border-t border-gray-200 bg-white">
        <div className="flex gap-2">
          <input type="text" placeholder="Type your message..." className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700">Send</button>
        </div>
      </div>
    </div>
  )
}