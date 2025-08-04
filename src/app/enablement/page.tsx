'use client';

import { useState } from "react";
import { Navbar } from "@/components/ui/navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import Footer from "@/components/ui/Footer";
import { dataEngine } from "@/lib/data/dataengine";
import { 
  BookOpen, Video, FileText, Users, Brain, Star, Play, 
  Download, Search, Filter, Clock, Award, Target, Zap,
  Calendar, MessageSquare, BarChart3, TrendingUp, CheckCircle,
  Lightbulb, Rocket, Globe, Building, User, Mail, Phone
} from "lucide-react";

export default function EnablementPage() {
  const [partners] = useState(dataEngine.getPartners());
  const [selectedContent, setSelectedContent] = useState(null);
  const [showAIAssistant, setShowAIAssistant] = useState(false);
  const [aiQuery, setAiQuery] = useState("");

  // Mock enablement content data
  const contentLibrary = [
    {
      id: 1,
      title: "Cybersecurity Sales Fundamentals",
      type: "training",
      category: "Sales",
      duration: 120,
      difficulty: "beginner",
      description: "Complete training program covering cybersecurity market, value propositions, and competitive positioning.",
      completionRate: 85,
      aiRecommendation: 95,
      tags: ["fundamentals", "cybersecurity", "sales"],
      targetAudience: ["new_partners", "sales_teams"],
      url: "#"
    },
    {
      id: 2,
      title: "Technical Deep Dive: Network Security",
      type: "video",
      category: "Technical",
      duration: 45,
      difficulty: "advanced",
      description: "In-depth technical overview of network security solutions and implementation best practices.",
      completionRate: 72,
      aiRecommendation: 88,
      tags: ["technical", "network", "security"],
      targetAudience: ["technical_partners", "engineers"],
      url: "#"
    },
    {
      id: 3,
      title: "ROI Calculator & Business Case Templates",
      type: "presentation",
      category: "Sales Tools",
      duration: 30,
      difficulty: "intermediate",
      description: "Ready-to-use templates and calculators for building compelling business cases.",
      completionRate: 91,
      aiRecommendation: 92,
      tags: ["roi", "templates", "business-case"],
      targetAudience: ["sales_teams", "partners"],
      url: "#"
    },
    {
      id: 4,
      title: "Customer Success Stories Q4 2024",
      type: "case_study",
      category: "Marketing",
      duration: 15,
      difficulty: "beginner",
      description: "Latest customer wins, use cases, and testimonials for partner presentations.",
      completionRate: 95,
      aiRecommendation: 89,
      tags: ["success-stories", "testimonials", "q4"],
      targetAudience: ["all_partners"],
      url: "#"
    },
    {
      id: 5,
      title: "Competitive Battlecards 2024",
      type: "datasheet",
      category: "Competitive",
      duration: 20,
      difficulty: "intermediate",
      description: "Updated competitive intelligence and positioning against major competitors.",
      completionRate: 78,
      aiRecommendation: 94,
      tags: ["competitive", "battlecards", "positioning"],
      targetAudience: ["sales_teams"],
      url: "#"
    },
    {
      id: 6,
      title: "Partner Portal Advanced Features",
      type: "webinar",
      category: "Platform",
      duration: 60,
      difficulty: "intermediate",
      description: "Live webinar covering advanced portal features and automation capabilities.",
      completionRate: 67,
      aiRecommendation: 85,
      tags: ["portal", "features", "automation"],
      targetAudience: ["admin_users"],
      url: "#"
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'training': return <BookOpen className="h-4 w-4" />;
      case 'video': return <Video className="h-4 w-4" />;
      case 'presentation': return <FileText className="h-4 w-4" />;
      case 'case_study': return <Award className="h-4 w-4" />;
      case 'datasheet': return <FileText className="h-4 w-4" />;
      case 'webinar': return <Users className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getDifficultyBadge = (difficulty: string) => {
    const config = {
      beginner: { color: "bg-green-100 text-green-800", label: "Beginner" },
      intermediate: { color: "bg-yellow-100 text-yellow-800", label: "Intermediate" },
      advanced: { color: "bg-red-100 text-red-800", label: "Advanced" }
    };
    const badgeConfig = config[difficulty as keyof typeof config] || config.beginner;
    return <Badge className={badgeConfig.color}>{badgeConfig.label}</Badge>;
  };

  const handleAIQuery = () => {
    if (!aiQuery.trim()) return;
    
    // Simulate AI response
    const response = dataEngine.generateAIResponse(aiQuery);
    console.log("AI Response:", response);
    
    // Mock AI content recommendation based on query
    setSelectedContent({
      recommendation: response,
      suggestedContent: contentLibrary.filter(c => 
        c.aiRecommendation > 85 && 
        (aiQuery.toLowerCase().includes('sales') ? c.category === 'Sales' : true)
      ).slice(0, 3)
    });
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 p-6 bg-gray-50/30">
        <div className="max-w-7xl mx-auto space-y-6">
          
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-gray-900">Partner Enablement</h1>
              <p className="text-gray-600">
                AI-powered content recommendations and adaptive training paths
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline" className="flex items-center space-x-2">
                <Filter className="h-4 w-4" />
                <span>Filter</span>
              </Button>
              <Dialog open={showAIAssistant} onOpenChange={setShowAIAssistant}>
                <DialogTrigger asChild>
                  <Button className="flex items-center space-x-2">
                    <Brain className="h-4 w-4" />
                    <span>AI Content Assistant</span>
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle className="flex items-center space-x-2">
                      <Brain className="h-5 w-5 text-purple-500" />
                      <span>AI Content Recommendation Engine</span>
                    </DialogTitle>
                    <DialogDescription>
                      Describe what your partners need and get personalized content recommendations
                    </DialogDescription>
                  </DialogHeader>
                  
                  <div className="space-y-4">
                    <div className="flex space-x-2">
                      <Input 
                        placeholder="e.g., I need sales training for new partners in financial services..."
                        value={aiQuery}
                        onChange={(e) => setAiQuery(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleAIQuery()}
                        className="flex-1"
                      />
                      <Button onClick={handleAIQuery} disabled={!aiQuery.trim()}>
                        <Brain className="h-4 w-4 mr-2" />
                        Ask AI
                      </Button>
                    </div>
                    
                    {selectedContent?.recommendation && (
                      <div className="space-y-4">
                        <div className="bg-blue-50 p-4 rounded-lg">
                          <div className="flex items-start space-x-3">
                            <Lightbulb className="h-5 w-5 text-blue-500 mt-0.5" />
                            <div>
                              <p className="text-sm font-medium text-blue-900">{selectedContent.recommendation.title}</p>
                              <p className="text-xs text-blue-700 mt-1">{selectedContent.recommendation.content}</p>
                              <Badge className="bg-blue-100 text-blue-800 mt-2">
                                Confidence: {selectedContent.recommendation.confidence}%
                              </Badge>
                            </div>
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-medium mb-2">Recommended Content:</h4>
                          <div className="space-y-2">
                            {selectedContent.suggestedContent.map((content) => (
                              <div key={content.id} className="flex items-center justify-between p-3 border rounded-lg">
                                <div className="flex items-center space-x-3">
                                  {getTypeIcon(content.type)}
                                  <div>
                                    <p className="text-sm font-medium">{content.title}</p>
                                    <p className="text-xs text-gray-500">{content.category} • {content.duration} min</p>
                                  </div>
                                </div>
                                <Badge className="bg-green-100 text-green-800">
                                  {content.aiRecommendation}% match
                                </Badge>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* Enablement Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <BookOpen className="h-8 w-8 text-blue-500" />
                  <div>
                    <p className="text-2xl font-bold">{contentLibrary.length}</p>
                    <p className="text-sm text-gray-500">Content Items</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <TrendingUp className="h-8 w-8 text-green-500" />
                  <div>
                    <p className="text-2xl font-bold">87%</p>
                    <p className="text-sm text-gray-500">Avg Completion</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <Users className="h-8 w-8 text-purple-500" />
                  <div>
                    <p className="text-2xl font-bold">156</p>
                    <p className="text-sm text-gray-500">Active Learners</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <Brain className="h-8 w-8 text-orange-500" />
                  <div>
                    <p className="text-2xl font-bold">94%</p>
                    <p className="text-sm text-gray-500">AI Accuracy</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="library" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="library">Content Library</TabsTrigger>
              <TabsTrigger value="recommendations">AI Recommendations</TabsTrigger>
              <TabsTrigger value="analytics">Usage Analytics</TabsTrigger>
              <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
            </TabsList>

            {/* Content Library */}
            <TabsContent value="library" className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input placeholder="Search content..." className="pl-10" />
                </div>
                <Button variant="outline" className="flex items-center space-x-2">
                  <Filter className="h-4 w-4" />
                  <span>Category</span>
                </Button>
                <Button variant="outline" className="flex items-center space-x-2">
                  <Clock className="h-4 w-4" />
                  <span>Duration</span>
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {contentLibrary.map((content) => (
                  <Card key={content.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-2">
                          {getTypeIcon(content.type)}
                          <Badge variant="outline" className="text-xs">
                            {content.category}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 text-yellow-500" />
                          <span className="text-xs text-gray-600">{content.aiRecommendation}%</span>
                        </div>
                      </div>
                      <CardTitle className="text-lg">{content.title}</CardTitle>
                      <CardDescription className="text-sm">
                        {content.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{content.duration} min</span>
                          </div>
                          {getDifficultyBadge(content.difficulty)}
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Partner Completion</span>
                          <span>{content.completionRate}%</span>
                        </div>
                        <Progress value={content.completionRate} className="h-2" />
                      </div>
                      
                      <div className="flex flex-wrap gap-1">
                        {content.tags.slice(0, 3).map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      
                      <div className="flex space-x-2 pt-2">
                        <Button size="sm" className="flex-1">
                          <Play className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button size="sm" variant="outline">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* AI Recommendations */}
            <TabsContent value="recommendations" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Brain className="h-5 w-5 text-purple-500" />
                    <span>Personalized Content Recommendations</span>
                  </CardTitle>
                  <CardDescription>
                    AI-curated content based on partner profiles, performance, and learning patterns
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {partners.slice(0, 3).map((partner) => (
                      <div key={partner.id} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                              <Building className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <p className="font-medium">{partner.name}</p>
                              <p className="text-sm text-gray-500">{partner.type} • {partner.tier}</p>
                            </div>
                          </div>
                          <Badge className="bg-green-100 text-green-800">
                            Health: {partner.healthScore}%
                          </Badge>
                        </div>
                        
                        <div className="bg-purple-50 p-3 rounded-lg">
                          <div className="flex items-start space-x-2">
                            <Rocket className="h-4 w-4 text-purple-500 mt-0.5" />
                            <div className="flex-1">
                              <p className="text-sm font-medium text-purple-900">AI Recommendation</p>
                              <p className="text-xs text-purple-700 mt-1">
                                Based on recent deal patterns, recommend technical deep-dive training 
                                to improve conversion rates by 25%
                              </p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="mt-3 flex space-x-2">
                          <Button size="sm" variant="outline">Send Recommendation</Button>
                          <Button size="sm" variant="outline">Schedule Training</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Usage Analytics */}
            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Content Performance</CardTitle>
                    <CardDescription>Most popular and effective content</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {contentLibrary
                        .sort((a, b) => b.completionRate - a.completionRate)
                        .slice(0, 5)
                        .map((content, index) => (
                          <div key={content.id} className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                              <span className="text-sm font-medium text-blue-600">{index + 1}</span>
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium">{content.title}</p>
                              <p className="text-xs text-gray-500">{content.category}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-medium">{content.completionRate}%</p>
                              <p className="text-xs text-gray-500">completion</p>
                            </div>
                          </div>
                        ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Learning Engagement</CardTitle>
                    <CardDescription>Partner learning activity trends</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8 text-gray-500">
                      Learning analytics charts will be implemented...
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Campaigns */}
            <TabsContent value="campaigns" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Automated Enablement Campaigns</CardTitle>
                  <CardDescription>
                    AI-orchestrated training and content distribution campaigns
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8 text-gray-500">
                    Campaign management interface will be implemented...
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}