import { useState } from "react";
import { Search, Clock, ArrowRight, Bookmark, TrendingUp, BookOpen, Code, Briefcase, GraduationCap, DollarSign } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Avatar, AvatarFallback } from "../components/ui/avatar";

const CATEGORIES = [
  { id: "all", label: "All Articles", icon: BookOpen },
  { id: "tech", label: "Technology", icon: Code },
  { id: "business", label: "Business", icon: Briefcase },
  { id: "career", label: "Career Tips", icon: TrendingUp },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "finance", label: "Finance", icon: DollarSign },
];

const ARTICLES = [
  {
    id: 1,
    title: "How to Break Into Data Science: A Complete 2026 Roadmap",
    excerpt: "A comprehensive step-by-step guide covering essential skills, certifications, and portfolio projects needed to land your first data science role in today's competitive market.",
    category: "tech",
    categoryLabel: "Technology",
    author: "Dr. Sarah Jenkins",
    authorRole: "Lead Counselor",
    authorInitials: "SJ",
    authorColor: "from-blue-500 to-indigo-600",
    date: "May 8, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1585123607190-72ec2979a269?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    featured: true,
    views: "12.4K",
  },
  {
    id: 2,
    title: "Resume Writing Tips That Beat Modern ATS Systems",
    excerpt: "Learn how to craft a resume that passes automated applicant tracking systems while still impressing human recruiters at top companies.",
    category: "career",
    categoryLabel: "Career Tips",
    author: "Marcus Williams",
    authorRole: "Career Coach",
    authorInitials: "MW",
    authorColor: "from-emerald-500 to-teal-600",
    date: "May 5, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1650735311937-1876825e971b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    featured: false,
    views: "9.1K",
  },
  {
    id: 3,
    title: "Leadership Skills That Every Modern Manager Needs",
    excerpt: "Explore the top soft skills and strategic frameworks that define successful leaders in the post-pandemic workplace environment.",
    category: "business",
    categoryLabel: "Business",
    author: "Dr. Lisa Chen",
    authorRole: "Business Counselor",
    authorInitials: "LC",
    authorColor: "from-purple-500 to-pink-600",
    date: "May 2, 2026",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1758518729466-827cd8293992?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    featured: false,
    views: "7.8K",
  },
  {
    id: 4,
    title: "The Future of AI in Career Guidance: What Students Should Know",
    excerpt: "How artificial intelligence is transforming career planning, from personalized recommendations to automated interview coaching.",
    category: "tech",
    categoryLabel: "Technology",
    author: "Dr. Sarah Jenkins",
    authorRole: "Lead Counselor",
    authorInitials: "SJ",
    authorColor: "from-blue-500 to-indigo-600",
    date: "Apr 28, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1655393001768-d946c97d6fd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    featured: false,
    views: "15.2K",
  },
  {
    id: 5,
    title: "Choosing the Right Postgraduate Program for Your Career Goals",
    excerpt: "A practical framework for evaluating master's programs, MBA vs. specialized degrees, and how to align your academic path with industry demands.",
    category: "education",
    categoryLabel: "Education",
    author: "James R. Thompson",
    authorRole: "Academic Advisor",
    authorInitials: "JT",
    authorColor: "from-orange-500 to-red-600",
    date: "Apr 22, 2026",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1620829813573-7c9e1877706f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    featured: false,
    views: "6.5K",
  },
  {
    id: 6,
    title: "Negotiating Your First Salary: A Step-by-Step Guide",
    excerpt: "Unlock strategies for confidently negotiating your starting salary, understanding market rates, and getting the compensation you deserve.",
    category: "finance",
    categoryLabel: "Finance",
    author: "Priya Sharma",
    authorRole: "Career Coach",
    authorInitials: "PS",
    authorColor: "from-teal-500 to-cyan-600",
    date: "Apr 18, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1758518727653-5650fd9e146c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    featured: false,
    views: "11.3K",
  },
];

const CATEGORY_COLORS: Record<string, string> = {
  tech: "bg-blue-50 text-blue-700",
  business: "bg-purple-50 text-purple-700",
  career: "bg-emerald-50 text-emerald-700",
  education: "bg-orange-50 text-orange-700",
  finance: "bg-teal-50 text-teal-700",
};

export function ArticlesPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [saved, setSaved] = useState<number[]>([]);

  const toggleSave = (id: number) =>
    setSaved((prev) => prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]);

  const filtered = ARTICLES.filter((a) => {
    const matchesCategory = activeCategory === "all" || a.category === activeCategory;
    const matchesSearch =
      !searchQuery ||
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featured = filtered.find((a) => a.featured);
  const rest = filtered.filter((a) => !a.featured);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-900 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 text-white text-sm font-medium mb-5">
            <BookOpen className="w-4 h-4" /> Career Guidance Library
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Articles & Insights
          </h1>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Expert-written career guidance to help you navigate your professional journey with confidence.
          </p>

          {/* Search */}
          <div className="relative max-w-lg mx-auto">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <Input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-12 bg-white border-0 shadow-lg text-gray-900 placeholder-gray-400 rounded-xl"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Category Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide mb-8">
          {CATEGORIES.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveCategory(id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all shrink-0 ${
                activeCategory === id
                  ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-blue-300 hover:text-blue-600"
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-700 mb-2">No articles found</h3>
            <p className="text-gray-500">Try a different search term or category.</p>
          </div>
        ) : (
          <>
            {/* Featured Article */}
            {featured && activeCategory === "all" && !searchQuery && (
              <div className="mb-10">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-semibold text-blue-600 uppercase tracking-wide">Featured</span>
                </div>
                <div className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer grid lg:grid-cols-2">
                  <div className="aspect-video lg:aspect-auto overflow-hidden">
                    <ImageWithFallback
                      src={featured.image}
                      alt={featured.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${CATEGORY_COLORS[featured.category]}`}>
                          {featured.categoryLabel}
                        </span>
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {featured.readTime}
                        </span>
                      </div>
                      <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors leading-snug">
                        {featured.title}
                      </h2>
                      <p className="text-gray-600 leading-relaxed line-clamp-3">{featured.excerpt}</p>
                    </div>
                    <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
                      <div className="flex items-center gap-2.5">
                        <Avatar className="w-9 h-9">
                          <AvatarFallback className={`bg-gradient-to-br ${featured.authorColor} text-white text-xs font-bold`}>
                            {featured.authorInitials}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-semibold text-gray-900 leading-none">{featured.author}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{featured.date}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="gap-1.5 text-blue-600 hover:text-blue-700 hover:bg-blue-50">
                        Read More <ArrowRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Articles Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rest.map((article) => (
                <article key={article.id} className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all hover:-translate-y-0.5 cursor-pointer flex flex-col">
                  <div className="aspect-[16/9] overflow-hidden relative">
                    <ImageWithFallback
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <button
                      onClick={(e) => { e.stopPropagation(); toggleSave(article.id); }}
                      className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                        saved.includes(article.id)
                          ? "bg-blue-600 text-white shadow-md"
                          : "bg-white/90 backdrop-blur text-gray-500 hover:text-blue-600 shadow-sm"
                      }`}
                    >
                      <Bookmark className="w-4 h-4" fill={saved.includes(article.id) ? "currentColor" : "none"} />
                    </button>
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${CATEGORY_COLORS[article.category]}`}>
                        {article.categoryLabel}
                      </span>
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {article.readTime}
                      </span>
                    </div>

                    <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 mb-2 flex-1 leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-sm text-gray-500 line-clamp-2 mb-4">{article.excerpt}</p>

                    <div className="flex items-center justify-between pt-3 border-t border-gray-100 mt-auto">
                      <div className="flex items-center gap-2">
                        <Avatar className="w-7 h-7">
                          <AvatarFallback className={`bg-gradient-to-br ${article.authorColor} text-white text-[10px] font-bold`}>
                            {article.authorInitials}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-xs font-semibold text-gray-800 leading-none">{article.author}</p>
                          <p className="text-[10px] text-gray-400 mt-0.5">{article.date}</p>
                        </div>
                      </div>
                      <span className="text-xs text-gray-400">{article.views} views</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-12">
              <Button variant="outline" className="px-8 border-gray-300 text-gray-600 hover:border-blue-400 hover:text-blue-600">
                Load More Articles
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
