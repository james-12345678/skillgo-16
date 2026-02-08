import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { UserCircle, Share2, ExternalLink, Award, Code, Globe } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const Portfolio = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-logo-teal/10 flex items-center justify-center text-logo-teal">
            <UserCircle className="h-10 w-10" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">{user?.name || "Professional Portfolio"}</h1>
            <p className="text-muted-foreground italic">Evidence-backed professional identity</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Share2 className="h-4 w-4 mr-2" />
            Share Profile
          </Button>
          <Button className="bg-logo-teal hover:bg-logo-teal/90" size="sm">
            <ExternalLink className="h-4 w-4 mr-2" />
            View Public Page
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Award className="h-5 w-5 text-logo-teal" />
                Verified Competencies
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-lg bg-muted/30 border border-logo-teal/10">
                <h4 className="font-bold mb-1">AI Logic & Strategy</h4>
                <p className="text-sm text-muted-foreground mb-3">Verified through 12 completed projects and 4 certification paths.</p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Neural Networks</Badge>
                  <Badge variant="secondary">Prompt Engineering</Badge>
                  <Badge variant="secondary">LLM Fine-tuning</Badge>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-muted/30 border border-logo-teal/10">
                <h4 className="font-bold mb-1">Full-Stack Development</h4>
                <p className="text-sm text-muted-foreground mb-3">Demonstrated through real-world deployment of 3 production applications.</p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">React</Badge>
                  <Badge variant="secondary">Node.js</Badge>
                  <Badge variant="secondary">PostgreSQL</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Code className="h-5 w-5 text-logo-teal" />
                Featured Projects
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <Globe className="h-12 w-12 text-muted-foreground mb-4 mx-auto opacity-20" />
                <p className="text-muted-foreground font-medium">No featured projects yet</p>
                <p className="text-sm text-muted-foreground">Select projects from your dashboard to feature them here.</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-bold">Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Evidence Score</span>
                <span className="font-bold text-logo-teal">85/100</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Verified Skills</span>
                <span className="font-bold">14</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Endorsements</span>
                <span className="font-bold">5</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-logo-teal/5 border-logo-teal/20">
            <CardHeader>
              <CardTitle className="text-base font-bold text-logo-teal">Portfolio Tip</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-logo-teal/80 leading-relaxed">
                Adding links to your GitHub or LinkedIn profile helps build more trust with potential employers looking at your Evidence Log.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
