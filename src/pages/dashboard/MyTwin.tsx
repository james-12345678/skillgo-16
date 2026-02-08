import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { Link } from "react-router-dom";
import { 
  Sparkles, 
  ArrowRight, 
  FolderKanban, 
  UserCircle,
  TrendingUp,
  Layout
} from "lucide-react";

const DashboardHome = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-8 max-w-5xl mx-auto py-4 sm:py-8">
      {/* Welcome Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-logo-teal/20 via-background to-logo-blue/20 border border-logo-teal/10 p-8 sm:p-12">
        <div className="relative z-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-4">
            Welcome back, <span className="text-logo-teal">{user?.name || "Explorer"}</span>! ✨
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl leading-relaxed">
            Your evidence-based journey continues. We've updated your workspace to help you focus on what matters most: building proof of your logic and execution.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/train-your-twin-app/projects">
              <Button className="bg-logo-teal hover:bg-logo-teal/90 h-12 px-8 text-base font-bold shadow-lg shadow-logo-teal/20">
                Go to My Projects
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/train-your-twin-app/portfolio">
              <Button variant="outline" className="h-12 px-8 text-base font-bold border-logo-teal/20">
                View My Portfolio
              </Button>
            </Link>
          </div>
        </div>
        
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-logo-teal/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-64 h-64 bg-logo-blue/5 rounded-full blur-3xl animate-pulse" />
      </div>

      {/* Quick Actions / Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-logo-teal/10 hover:shadow-md transition-shadow group">
          <CardHeader className="pb-2">
            <div className="w-10 h-10 rounded-lg bg-logo-teal/10 flex items-center justify-center text-logo-teal mb-2 group-hover:scale-110 transition-transform">
              <FolderKanban className="h-6 w-6" />
            </div>
            <CardTitle className="text-lg">Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">Manage your assigned tasks and create new evidence-building projects.</p>
            <Link to="/train-your-twin-app/projects" className="text-logo-teal text-sm font-bold flex items-center hover:underline">
              Manage Projects <ArrowRight className="ml-1 h-3 w-3" />
            </Link>
          </CardContent>
        </Card>

        <Card className="border-logo-teal/10 hover:shadow-md transition-shadow group">
          <CardHeader className="pb-2">
            <div className="w-10 h-10 rounded-lg bg-logo-blue/10 flex items-center justify-center text-logo-blue mb-2 group-hover:scale-110 transition-transform">
              <UserCircle className="h-6 w-6" />
            </div>
            <CardTitle className="text-lg">Portfolio</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">View and customize how your verified skills are presented to the world.</p>
            <Link to="/train-your-twin-app/portfolio" className="text-logo-blue text-sm font-bold flex items-center hover:underline">
              View Portfolio <ArrowRight className="ml-1 h-3 w-3" />
            </Link>
          </CardContent>
        </Card>

        <Card className="border-logo-teal/10 hover:shadow-md transition-shadow group">
          <CardHeader className="pb-2">
            <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-600 mb-2 group-hover:scale-110 transition-transform">
              <TrendingUp className="h-6 w-6" />
            </div>
            <CardTitle className="text-lg">Analytics</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">Track your growth and see how your evidence score evolves over time.</p>
            <Link to="/train-your-twin-app/analytics" className="text-purple-600 text-sm font-bold flex items-center hover:underline">
              Check Stats <ArrowRight className="ml-1 h-3 w-3" />
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity Placeholder */}
      <Card className="border-logo-teal/10">
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <Layout className="h-5 w-5 text-logo-teal" />
            Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Sparkles className="h-12 w-12 text-logo-teal/20 mb-4" />
            <h3 className="text-lg font-bold mb-2">Ready to build?</h3>
            <p className="text-muted-foreground max-w-sm">
              Your dashboard is clean and ready. Start by checking your assigned projects or creating a new one to begin logging your work.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardHome;
