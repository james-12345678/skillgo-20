import { useState, useMemo } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Briefcase, Target, Clock, Trophy, Lightbulb, Mail, Calendar, Search } from "lucide-react";

const Portfolio = () => {
  const { user } = useAuth();
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);
  const [searchYear, setSearchYear] = useState("");

  const projects = useMemo(() => [
    {
      id: 1,
      title: "Growth Accelerator Phase I",
      year: "2024",
      description: "Market Entry & Scale",
      thoughtProcess: "Segment Analysis: Identified that \"Executive Mentors\" value time-efficiency. Logic: Prioritized \"Low-Friction\" messaging. Synthesis: Combined competitor data for \"Verification & Trust\" angle.",
      goal: "Establish brand authority for Skillgo among executive-level mentors.",
      duration: "8 Weeks",
      attainedResults: "Developed a full multi-channel marketing campaign, including a high-conversion landing page, 12 targeted LinkedIn ad sets, and an automated email nurture sequence for 100+ mentor prospects."
    },
    {
      id: 2,
      title: "Curriculum Integrity Initiative",
      year: "2024",
      description: "Strategic Content Framework",
      thoughtProcess: "Gap Detection: Found lack of \"Success Metrics\". Architectural Reasoning: Structured blueprints using \"Scaffolding\" method. Risk Mitigation: Cross-referenced with Neural Pattern Matching.",
      goal: "Standardize educational quality across 10 different technical domains.",
      duration: "5 Weeks",
      attainedResults: "Produced a comprehensive Mentor Playbook and 50+ modular \"Learning Blueprints\" that allow mentors to launch new courses in under 48 hours."
    },
    {
      id: 3,
      title: "The \"Active Learner\" Campaign",
      year: "2023",
      description: "User Engagement & Retention",
      thoughtProcess: "Behavioral Audit: Identified engagement drops. Strategic Pivot: Designed \"Contextual Prompt\" system. Inference: \"Quality of Interaction\" > \"Frequency\".",
      goal: "Increase student-to-mentor interaction rates by 25%.",
      duration: "4 Weeks",
      attainedResults: "Engineered an automated engagement ecosystem featuring personalized \"Trigger Alerts\" for mentors and interactive weekly progress reports for students."
    }
  ], []);

  const filteredProjects = useMemo(() => {
    if (!searchYear) return projects;
    return projects.filter(p => p.year.includes(searchYear));
  }, [projects, searchYear]);

  const selectedProject = projects.find(p => p.id === selectedProjectId);

  return (
    <div className="space-y-8 animate-in fade-in duration-500 font-poppins">
      <div className="space-y-6">
        {/* Filter and Project List Area */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
          <div className="flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-logo-teal" />
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest">My Projects</h2>
          </div>

          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              type="text"
              placeholder="Filter by year..."
              value={searchYear}
              onChange={(e) => setSearchYear(e.target.value)}
              className="pl-10 h-10 text-xs border-slate-200 focus:ring-logo-teal focus:border-logo-teal rounded-xl bg-slate-50/50 font-bold font-poppins"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <button
                key={project.id}
                onClick={() => setSelectedProjectId(project.id)}
                className={`px-5 py-2.5 rounded-lg text-xs font-bold transition-all duration-200 border-2 flex items-center gap-2 font-poppins ${
                  selectedProjectId === project.id
                    ? "bg-logo-teal text-white border-logo-teal shadow-md shadow-logo-teal/20"
                    : "bg-white border-slate-100 text-slate-500 hover:border-slate-200 hover:bg-slate-50"
                }`}
              >
                {project.title}
                <span className={`text-[10px] px-2 py-0.5 rounded font-bold border ${
                  selectedProjectId === project.id
                    ? "bg-white/20 text-white border-white/20"
                    : "bg-slate-50 text-slate-900 border-slate-100"
                }`}>
                  {project.year}
                </span>
              </button>
            ))
          ) : (
            <p className="text-xs text-slate-400 italic font-poppins">No projects found for "{searchYear}"</p>
          )}
        </div>
      </div>

      {/* Content: Selected Project Details */}
      <div className="pt-4">
        {selectedProject && (
          <Card className="border-slate-100 shadow-sm overflow-hidden animate-in slide-in-from-bottom-4 duration-500 w-full font-poppins">
            <CardHeader className="bg-slate-50/30 border-b border-slate-50 pb-8 pt-8 px-8 text-center md:text-left">
              <div className="space-y-4">
                <div className="inline-flex px-3 py-1 rounded bg-amber-100 text-amber-700 text-xs font-bold uppercase tracking-widest">
                  Year {selectedProject.year}
                </div>
                <CardTitle className="text-2xl font-bold text-slate-900 leading-tight">
                  {selectedProject.title}
                </CardTitle>
                <p className="text-sm font-bold text-logo-teal italic">
                  "{selectedProject.description}"
                </p>
              </div>
            </CardHeader>

            <CardContent className="p-0">
              <div className="divide-y divide-slate-50">
                {/* Goal Row */}
                <div className="grid grid-cols-1 md:grid-cols-4 items-center">
                  <div className="py-6 px-8 bg-slate-50/20 md:border-r border-slate-50 h-full flex items-center">
                    <div className="flex items-center gap-2.5 text-slate-900">
                      <Target className="h-4 w-4 text-amber-600" />
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Goal</span>
                    </div>
                  </div>
                  <div className="py-6 px-8 md:col-span-3">
                    <p className="text-sm text-slate-800 font-bold leading-relaxed">
                      {selectedProject.goal}
                    </p>
                  </div>
                </div>

                {/* Duration Row */}
                <div className="grid grid-cols-1 md:grid-cols-4 items-center">
                  <div className="py-6 px-8 bg-slate-50/20 md:border-r border-slate-50 h-full flex items-center">
                    <div className="flex items-center gap-2.5 text-slate-900">
                      <Clock className="h-4 w-4 text-logo-teal" />
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Duration</span>
                    </div>
                  </div>
                  <div className="py-6 px-8 md:col-span-3">
                    <p className="text-sm text-slate-800 font-bold leading-relaxed">
                      {selectedProject.duration}
                    </p>
                  </div>
                </div>

                {/* Results and Thought Process Row - Side by Side */}
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className="flex flex-col border-b md:border-b-0 md:border-r border-slate-50 h-full">
                    <div className="py-4 px-8 bg-slate-50/20 border-b border-slate-50">
                      <div className="flex items-center gap-2.5 text-slate-900">
                        <Trophy className="h-4 w-4 text-amber-600" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Results</span>
                      </div>
                    </div>
                    <div className="py-6 px-8 flex-1">
                      <p className="text-sm text-slate-800 font-bold leading-relaxed">
                        {selectedProject.attainedResults}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col h-full">
                    <div className="py-4 px-8 bg-slate-50/20 border-b border-slate-50">
                      <div className="flex items-center gap-2.5 text-slate-900">
                        <Lightbulb className="h-4 w-4 text-logo-teal" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Thought Process</span>
                      </div>
                    </div>
                    <div className="py-6 px-8 flex-1">
                      <p className="text-sm text-slate-800 font-bold leading-relaxed">
                        {selectedProject.thoughtProcess}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Portfolio;
