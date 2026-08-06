import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth, Role } from "../context/AuthContext";
import { Eye, EyeOff, Sparkles, GraduationCap, Briefcase, ShieldCheck, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const ROLES: { id: Role; label: string; icon: React.ElementType; desc: string; color: string }[] = [
  { id: "student", label: "Student", icon: GraduationCap, desc: "Get AI career guidance", color: "blue" },
  { id: "counselor", label: "Counselor", icon: Briefcase, desc: "Support & guide students", color: "purple" },
  { id: "admin", label: "Admin", icon: ShieldCheck, desc: "Manage the platform", color: "red" },
];

const DEMO_CREDS: Record<string, { email: string; password: string }> = {
  student: { email: "alex@student.edu", password: "student123" },
  counselor: { email: "sarah@careerpathAI.com", password: "counselor123" },
  admin: { email: "admin@careerpathAI.com", password: "admin123" },
};

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<Role>("student");
  const [email, setEmail] = useState(DEMO_CREDS.student.email);
  const [password, setPassword] = useState(DEMO_CREDS.student.password);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRoleSelect = (role: Role) => {
    setSelectedRole(role);
    setEmail(DEMO_CREDS[role].email);
    setPassword(DEMO_CREDS[role].password);
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) { setError("Please fill in all fields."); return; }
    setLoading(true);
    setError("");
    try {
      await login(email, password, selectedRole);
      if (selectedRole === "student") navigate("/student");
      else if (selectedRole === "counselor") navigate("/counselor");
      else navigate("/admin");
    } catch {
      setError("Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 p-12 flex-col justify-between relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-white font-bold text-xl">CareerPath AI</span>
          </div>

          <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
            Your dream career<br />starts here.
          </h1>
          <p className="text-blue-100 text-lg leading-relaxed max-w-sm">
            AI-powered guidance, expert counselors, and step-by-step roadmaps — all in one platform.
          </p>
        </div>

        <div className="relative z-10">
          <div className="rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1620829813573-7c9e1877706f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
              alt="Students studying"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent"></div>
          </div>
          <div className="mt-6 flex gap-6 text-white">
            {[{ num: "50K+", label: "Students" }, { num: "200+", label: "Counselors" }, { num: "95%", label: "Success Rate" }].map(s => (
              <div key={s.label}>
                <div className="text-2xl font-bold">{s.num}</div>
                <div className="text-blue-200 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 bg-white">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Welcome back</h2>
            <p className="text-gray-500 mt-1">Sign in to continue your career journey</p>
          </div>

          {/* Role Selector */}
          <div className="grid grid-cols-3 gap-2 mb-6">
            {ROLES.map(({ id, label, icon: Icon, desc, color }) => (
              <button
                key={id}
                onClick={() => handleRoleSelect(id)}
                className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all text-center ${
                  selectedRole === id
                    ? color === "blue" ? "border-blue-500 bg-blue-50"
                    : color === "purple" ? "border-purple-500 bg-purple-50"
                    : "border-red-500 bg-red-50"
                    : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                }`}
              >
                <Icon className={`w-5 h-5 ${
                  selectedRole === id
                    ? color === "blue" ? "text-blue-600"
                    : color === "purple" ? "text-purple-600"
                    : "text-red-600"
                    : "text-gray-400"
                }`} />
                <span className={`text-xs font-semibold ${selectedRole === id ? "text-gray-800" : "text-gray-500"}`}>{label}</span>
                <span className="text-[10px] text-gray-400 leading-tight hidden sm:block">{desc}</span>
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label className="text-sm font-medium text-gray-700 mb-1.5 block">Email address</Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="h-11"
                required
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <Label className="text-sm font-medium text-gray-700">Password</Label>
                <button type="button" className="text-xs text-blue-600 hover:text-blue-700 font-medium">
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="h-11 pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">{error}</p>
            )}

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
              <p className="text-xs text-amber-700 font-medium mb-1">Demo credentials pre-filled for "{selectedRole}":</p>
              <p className="text-xs text-amber-600">Email: <span className="font-mono">{DEMO_CREDS[selectedRole].email}</span></p>
              <p className="text-xs text-amber-600">Password: <span className="font-mono">{DEMO_CREDS[selectedRole].password}</span></p>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-11 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white border-0 shadow-md"
            >
              {loading ? (
                <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Signing in...</>
              ) : (
                <>Sign In <ArrowRight className="w-4 h-4 ml-2" /></>
              )}
            </Button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Don't have an account?{" "}
            <Link to="/signup" className="text-blue-600 font-semibold hover:text-blue-700">
              Create one free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
