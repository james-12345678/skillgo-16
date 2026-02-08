import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Briefcase, Clock, CheckCircle2 } from "lucide-react";

const Projects = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-foreground">My Projects</h1>
        <Button className="bg-logo-teal hover:bg-logo-teal/90">
          <Plus className="h-4 w-4 mr-2" />
          Create New Project
        </Button>
      </div>

      <Tabs defaultValue="assigned" className="w-full">
        <TabsList className="grid w-full max-w-[400px] grid-cols-2 mb-8">
          <TabsTrigger value="assigned">Assigned to Me</TabsTrigger>
          <TabsTrigger value="create">Create New Project</TabsTrigger>
        </TabsList>

        <TabsContent value="assigned" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Example Project Cards */}
            <Card className="hover:shadow-md transition-shadow cursor-pointer border-logo-teal/10">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <Badge variant="outline" className="text-[10px] uppercase tracking-wider">In Progress</Badge>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </div>
                <CardTitle className="text-lg mt-2">AI Integration Study</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Implementing neural pattern matching for user personality extraction.
                </p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Briefcase className="h-3 w-3" />
                  <span>Research Division</span>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow cursor-pointer border-logo-teal/10">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <Badge variant="outline" className="text-[10px] uppercase tracking-wider bg-green-50 text-green-700 border-green-200">Completed</Badge>
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                </div>
                <CardTitle className="text-lg mt-2">Data Privacy Audit</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Reviewing encryption protocols for decentralized twin storage.
                </p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Briefcase className="h-3 w-3" />
                  <span>Security Team</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex flex-col items-center justify-center py-12 bg-muted/20 rounded-lg border-2 border-dashed border-muted">
            <Briefcase className="h-12 w-12 text-muted-foreground mb-4 opacity-20" />
            <p className="text-muted-foreground font-medium">No other projects assigned yet</p>
            <p className="text-sm text-muted-foreground">Projects from your team will appear here.</p>
          </div>
        </TabsContent>

        <TabsContent value="create" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Create New Project</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-w-xl">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Project Name</label>
                  <input
                    type="text"
                    className="w-full p-2 rounded-md border bg-background"
                    placeholder="e.g. Build ML Pipeline"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Goal</label>
                  <textarea
                    className="w-full p-2 rounded-md border bg-background min-h-[80px]"
                    placeholder="What should they accomplish?"
                  ></textarea>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Obtained Results</label>
                  <textarea
                    className="w-full p-2 rounded-md border bg-background min-h-[80px]"
                    placeholder="What are the expected outcomes and deliverables?"
                  ></textarea>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Duration</label>
                  <input
                    type="text"
                    className="w-full p-2 rounded-md border bg-background"
                    placeholder="e.g. 4 weeks"
                  />
                </div>
                <Button className="w-full bg-logo-teal hover:bg-logo-teal/90">
                  Initialize Project
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

// Helper Badge component since I didn't import it
const Badge = ({ children, variant = "outline", className = "" }: any) => (
  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${className}`}>
    {children}
  </span>
);

export default Projects;
