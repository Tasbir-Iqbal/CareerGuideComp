import { useState } from "react";
import { Search, Star, MapPin, Users, Calendar, MessageSquare, CheckCircle, Filter, ChevronDown, Sparkles } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "../components/ui/avatar";

const SPECIALTIES = ["All", "Tech & Engineering", "Business & Finance", "Medicine & Healthcare", "Arts & Design", "Law & Policy", "Academic Advising"];

const COUNSELORS = [
  {
    id: 1,
    name: "Dr. Sarah Jenkins",
    title: "Senior Career Counselor",
    specialty: "Tech & Engineering",
    image: "https://images.unsplash.com/photo-1762522921456-cdfe882d36c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    rating: 4.9,
    reviews: 214,
    students: 540,
    location: "New York, NY",
    experience: "12 years",
    tags: ["Software Engineering", "Data Science", "AI Careers", "Career Pivots"],
    bio: "Specializing in tech career transitions and FAANG interview prep. Former SWE at Google with deep expertise in helping CS students navigate the industry.",
    available: true,
    sessions: 1200,
    avatarColor: "from-blue-500 to-indigo-600",
    initials: "SJ",
  },
  {
    id: 2,
    name: "Marcus Williams",
    title: "Career & Life Coach",
    specialty: "Business & Finance",
    image: "https://images.unsplash.com/photo-1720805752653-10ddccea4c94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    rating: 4.8,
    reviews: 189,
    students: 410,
    location: "Chicago, IL",
    experience: "9 years",
    tags: ["MBA Prep", "Entrepreneurship", "Investment Banking", "Leadership"],
    bio: "MBA from Wharton, ex-Goldman Sachs. I help students break into competitive finance roles and build entrepreneurial ventures from the ground up.",
    available: true,
    sessions: 890,
    avatarColor: "from-emerald-500 to-teal-600",
    initials: "MW",
  },
  {
    id: 3,
    name: "Dr. Lisa Chen",
    title: "Academic & Career Advisor",
    specialty: "Medicine & Healthcare",
    image: "https://images.unsplash.com/photo-1581065178047-8ee15951ede6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    rating: 4.9,
    reviews: 267,
    students: 620,
    location: "San Francisco, CA",
    experience: "15 years",
    tags: ["Pre-Med", "Medical School Applications", "MCAT Prep", "Healthcare Policy"],
    bio: "MD/PhD from Johns Hopkins. I guide pre-med students through med school applications, personal statements, and help them discover diverse healthcare career paths.",
    available: true,
    sessions: 1540,
    avatarColor: "from-purple-500 to-pink-600",
    initials: "LC",
  },
  {
    id: 4,
    name: "James R. Thompson",
    title: "Academic Advisor",
    specialty: "Academic Advising",
    image: "https://images.unsplash.com/photo-1750741268857-7e44510f867d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    rating: 4.7,
    reviews: 143,
    students: 330,
    location: "Boston, MA",
    experience: "8 years",
    tags: ["Study Abroad", "Graduate Admissions", "Scholarships", "Research Programs"],
    bio: "Former Harvard admissions officer turned full-time advisor. Expert in graduate school applications, research opportunities, and academic excellence strategies.",
    available: false,
    sessions: 720,
    avatarColor: "from-orange-500 to-red-600",
    initials: "JT",
  },
  {
    id: 5,
    name: "Priya Sharma",
    title: "UX & Creative Career Coach",
    specialty: "Arts & Design",
    image: "https://images.unsplash.com/photo-1762522921456-cdfe882d36c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    rating: 4.8,
    reviews: 95,
    students: 210,
    location: "Austin, TX",
    experience: "7 years",
    tags: ["UX/UI Design", "Product Design", "Portfolio Building", "Freelancing"],
    bio: "Senior UX Designer at Adobe. I help creative students land roles at top product companies through portfolio reviews, networking strategies and interview coaching.",
    available: true,
    sessions: 450,
    avatarColor: "from-teal-500 to-cyan-600",
    initials: "PS",
  },
  {
    id: 6,
    name: "Dr. Amir Hassan",
    title: "Legal & Policy Advisor",
    specialty: "Law & Policy",
    image: "https://images.unsplash.com/photo-1720805752653-10ddccea4c94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    rating: 4.6,
    reviews: 78,
    students: 180,
    location: "Washington, D.C.",
    experience: "10 years",
    tags: ["LSAT Prep", "Law School Applications", "Public Policy", "International Law"],
    bio: "JD from Yale Law School with experience in public interest law. I help aspiring lawyers navigate law school admissions and choose the right legal specialty.",
    available: true,
    sessions: 380,
    avatarColor: "from-slate-500 to-gray-600",
    initials: "AH",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={`w-3.5 h-3.5 ${s <= Math.round(rating) ? "text-amber-400 fill-amber-400" : "text-gray-300"}`}
        />
      ))}
    </div>
  );
}

export function CounselorsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSpecialty, setActiveSpecialty] = useState("All");
  const [availableOnly, setAvailableOnly] = useState(false);

  const filtered = COUNSELORS.filter((c) => {
    const matchesSpecialty = activeSpecialty === "All" || c.specialty === activeSpecialty;
    const matchesSearch =
      !searchQuery ||
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
      c.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesAvailable = !availableOnly || c.available;
    return matchesSpecialty && matchesSearch && matchesAvailable;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-indigo-700 via-indigo-800 to-blue-900 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 text-white text-sm font-medium mb-5">
            <Users className="w-4 h-4" /> Expert Counselors
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Find Your Perfect Counselor</h1>
          <p className="text-indigo-100 text-lg mb-8 max-w-2xl mx-auto">
            Connect with verified career experts who have helped thousands of students land their dream roles.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
            <div className="relative flex-1">
              <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <Input
                type="text"
                placeholder="Search by name, specialty, or skill..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 bg-white border-0 shadow-lg text-gray-900 placeholder-gray-400 rounded-xl"
              />
            </div>
            <Button
              onClick={() => setAvailableOnly(!availableOnly)}
              variant={availableOnly ? "default" : "outline"}
              className={`h-12 px-5 rounded-xl whitespace-nowrap ${availableOnly ? "bg-white text-blue-700 hover:bg-gray-50" : "bg-white/10 border-white/30 text-white hover:bg-white/20"}`}
            >
              <Filter className="w-4 h-4 mr-2" />
              {availableOnly ? "Available Now ✓" : "Available Now"}
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Specialty Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-8">
          {SPECIALTIES.map((s) => (
            <button
              key={s}
              onClick={() => setActiveSpecialty(s)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all shrink-0 ${
                activeSpecialty === s
                  ? "bg-indigo-600 text-white shadow-md"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-indigo-300 hover:text-indigo-600"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-gray-500">
            Showing <span className="font-semibold text-gray-800">{filtered.length}</span> counselors
          </p>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            Sort by:
            <button className="flex items-center gap-1 font-medium text-gray-700 hover:text-indigo-600 transition-colors">
              Top Rated <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-700 mb-2">No counselors found</h3>
            <p className="text-gray-500">Try a different search or filter.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map((counselor) => (
              <div key={counselor.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all hover:-translate-y-0.5 flex flex-col overflow-hidden group">
                {/* Card Header */}
                <div className="p-6 pb-4">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="relative shrink-0">
                      <Avatar className="w-16 h-16 ring-2 ring-white shadow-md">
                        <AvatarImage src={counselor.image} alt={counselor.name} className="object-cover" />
                        <AvatarFallback className={`bg-gradient-to-br ${counselor.avatarColor} text-white font-bold text-lg`}>
                          {counselor.initials}
                        </AvatarFallback>
                      </Avatar>
                      {counselor.available && (
                        <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-400 rounded-full border-2 border-white"></span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-bold text-gray-900 leading-snug group-hover:text-indigo-700 transition-colors">
                            {counselor.name}
                          </h3>
                          <p className="text-sm text-gray-500 mt-0.5">{counselor.title}</p>
                        </div>
                        <CheckCircle className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                      </div>

                      <div className="flex items-center gap-1.5 mt-2">
                        <StarRating rating={counselor.rating} />
                        <span className="text-sm font-bold text-gray-800">{counselor.rating}</span>
                        <span className="text-xs text-gray-400">({counselor.reviews})</span>
                      </div>
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="text-sm text-gray-600 leading-relaxed line-clamp-2 mb-4">{counselor.bio}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {counselor.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-lg font-medium">
                        {tag}
                      </span>
                    ))}
                    {counselor.tags.length > 3 && (
                      <span className="text-xs bg-gray-100 text-gray-500 px-2.5 py-1 rounded-lg">
                        +{counselor.tags.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Stats Row */}
                  <div className="grid grid-cols-3 gap-2 py-3 border-y border-gray-100 mb-4">
                    <div className="text-center">
                      <div className="text-sm font-bold text-gray-900">{counselor.students}+</div>
                      <div className="text-[10px] text-gray-400 mt-0.5">Students</div>
                    </div>
                    <div className="text-center border-x border-gray-100">
                      <div className="text-sm font-bold text-gray-900">{counselor.experience}</div>
                      <div className="text-[10px] text-gray-400 mt-0.5">Experience</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-bold text-gray-900">{counselor.sessions}</div>
                      <div className="text-[10px] text-gray-400 mt-0.5">Sessions</div>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-1.5 text-xs text-gray-500">
                    <MapPin className="w-3.5 h-3.5" />
                    {counselor.location}
                    <span className={`ml-auto flex items-center gap-1 font-medium ${counselor.available ? "text-green-600" : "text-gray-400"}`}>
                      <span className={`w-2 h-2 rounded-full ${counselor.available ? "bg-green-400" : "bg-gray-300"}`}></span>
                      {counselor.available ? "Available" : "Unavailable"}
                    </span>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="mt-auto p-4 pt-0 grid grid-cols-2 gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-9 text-gray-700 border-gray-200 hover:border-indigo-300 hover:text-indigo-600 text-xs"
                  >
                    <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
                    Message
                  </Button>
                  <Button
                    size="sm"
                    disabled={!counselor.available}
                    className={`h-9 text-xs ${
                      counselor.available
                        ? "bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white border-0 shadow-sm"
                        : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    <Calendar className="w-3.5 h-3.5 mr-1.5" />
                    Book Session
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CTA Banner */}
        <div className="mt-16 bg-gradient-to-r from-indigo-600 to-blue-700 rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-indigo-200" />
              <span className="text-sm font-semibold text-indigo-200 uppercase tracking-wide">AI-Powered</span>
            </div>
            <h3 className="text-2xl font-bold mb-1">Can't decide? Let AI match you</h3>
            <p className="text-indigo-100">Our AI analyzes your profile and finds the best counselor for your specific goals.</p>
          </div>
          <Button className="bg-white text-indigo-700 hover:bg-indigo-50 font-semibold px-6 h-11 shrink-0 border-0">
            Get AI Match <Sparkles className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
