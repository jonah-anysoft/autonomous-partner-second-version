'use client';

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { dataEngine } from "@/lib/data/dataengine";
import { 
  Brain, MessageSquare, Plus, Target, TrendingUp, Award, 
  BookOpen, Download, Bell, Settings, User, Building,
  Calendar, DollarSign, BarChart3, FileText, Video,
  Globe, Phone, Mail, ExternalLink, Star, Clock,
  Zap, Shield, CheckCircle, AlertTriangle, Send
} from "lucide-react";

export default function PartnerPortal() {
  const [partners] = useState(dataEngine.getPartners());
  const [currentPartner] = useState(partners[0]); // Simulate logged-in partner
  const [showDealRegistration, setShowDealRegistration] = useState(false);
  const [dealDescription, setDealDescription] = useState("");

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  // Mock partner dashboard data
  const partnerStats = {
    thisMonth: {
      dealsRegistered: 3,
      revenue: 450000,
      activitiesCompleted: 12,
      trainingProgress: 85
    },
    targets: {
      monthlyRevenue: 500000,
      quarterlyDeals: 15,
      trainingCompletion: 100
    }
  };

  const recentDeals = [
    {
      id: 1,
      customer: "Acme Financial Corp",
      value: 750000,
      stage: "Proposal",
      probability: 85,
      closeDate: "2024-03-15",
      status: "on_track"
    },
    {
      id: 2,
      customer: "Global Tech Solutions",
      value: 320000,
      stage: "Negotiation",
      probability: 70,
      closeDate: "2024-02-28",
      status: "at_risk"
    },
    {
      id: 3,
      customer: "SecureBank Ltd",
      value: 180000,
      stage: "Qualified",
      probability: 60,
      closeDate: "2024-04-10",
      status: "on_track"
    }
  ];

  const aiInsights = [
    {
      type: "opportunity",
      message: "Based on your recent activities, you're 23% more likely to close the Acme Financial deal if you schedule a technical demo this week.",
      confidence: 87
    },
    {
      type: "training",
      message: "Complete the 'ROI Calculation' module to improve your win rate by an estimated 15% based on similar partners.",
      confidence: 92
    },
    {
      type: "market",
      message: "3 new leads in your territory match your expertise profile. Request lead assignment to maximize conversion potential.",
      confidence: 78
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* White-labeled Header */}
      <header className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Building className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">{currentPartner.name}</h1>
                <p className="text-sm text-gray-500">Partner Portal</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="h-5 w-5" />
                <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 text-xs">2</Badge>
              </Button>
              <Button variant="ghost" size="sm">
                <Settings className="h-5 w-5" />
              </Button>
              <Avatar>
                <AvatarFallback className="bg-blue-100 text-blue-600">
                  {currentPartner.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          
          {/* Welcome Section */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 text-white">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
              <div className="space-y-2 mb-4 md:mb-0">
                <h2 className="text-2xl font-bold">Welcome back, {currentPartner.name}!</h2>
                <p className="text-blue-100">
                  Your AI assistant is ready to help accelerate your success
                </p>
              </div>
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
                <Dialog open={showDealRegistration} onOpenChange={setShowDealRegistration}>
                  <DialogTrigger asChild>
                    <Button className="bg-white text-blue-600 hover:bg-blue-50">
                      <Plus className="h-4 w-4 mr-2" />
                      Register Deal
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Quick Deal Registration</DialogTitle>
                      <DialogDescription>
                        Describe your deal and let AI handle the details
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <Textarea
                        placeholder="Tell us about your opportunity... e.g., 'I have a $500K deal with ABC Corp for network security. Decision maker is John Smith, timeline is Q1...'"
                        value={dealDescription}
                        onChange={(e) => setDealDescription(e.target.value)}
                        className="min-h-[100px]"
                      />
                      <div className="flex justify-end space-x-2">
                        <Button variant="outline" onClick={() => setShowDealRegistration(false)}>
                          Cancel
                        </Button>
                        <Button onClick={() => {
                          setShowDealRegistration(false);
                          setDealDescription("");
                        }}>
                          <Brain className="h-4 w-4 mr-2" />
                          Process with AI
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Ask AI Anything
                </Button>
              </div>
            </div>
          </div>

          {/* AI Insights Alert */}
          <Card className="border-purple-200 bg-purple-50">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <Brain className="h-6 w-6 text-purple-500 mt-0.5" />
                <div className="flex-1">
                  <h3 className="font-medium text-purple-900 mb-2">AI Insights for You</h3>
                  <div className="space-y-2">
                    {aiInsights.slice(0, 1).map((insight, index) => (
                      <div key={index} className="text-sm text-purple-800">
                        <p>{insight.message}</p>
                        <Badge className="bg-purple-100 text-purple-800 mt-1 text-xs">
                          {insight.confidence}% confidence
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
                <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                  View All
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Performance Dashboard */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-l-4 border-l-green-500">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">This Month Revenue</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {formatCurrency(partnerStats.thisMonth.revenue)}
                    </p>
                    <div className="flex items-center space-x-1 mt-1">
                      <Progress 
                        value={(partnerStats.thisMonth.revenue / partnerStats.targets.monthlyRevenue) * 100} 
                        className="w-16 h-1" 
                      />
                      <span className="text-xs text-gray-500">
                        {Math.round((partnerStats.thisMonth.revenue / partnerStats.targets.monthlyRevenue) * 100)}%
                      </span>
                    </div>
                  </div>
                  <DollarSign className="h-8 w-8 text-green-500" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-blue-500">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Active Deals</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {partnerStats.thisMonth.dealsRegistered}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Target: {partnerStats.targets.quarterlyDeals}/quarter
                    </p>
                  </div>
                  <Target className="h-8 w-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-purple-500">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Training Progress</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {partnerStats.thisMonth.trainingProgress}%
                    </p>
                    <Progress value={partnerStats.thisMonth.trainingProgress} className="w-16 h-1 mt-1" />
                  </div>
                  <BookOpen className="h-8 w-8 text-purple-500" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-orange-500">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Partner Health</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {currentPartner.healthScore}%
                    </p>
                    <div className="flex items-center space-x-1 mt-1">
                      <TrendingUp className="h-3 w-3 text-green-500" />
                      <span className="text-xs text-green-600">+5 this month</span>
                    </div>
                  </div>
                  <Award className="h-8 w-8 text-orange-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="deals" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="deals">My Deals</TabsTrigger>
              <TabsTrigger value="training">Training</TabsTrigger>
              <TabsTrigger value="resources">Resources</TabsTrigger>
              <TabsTrigger value="support">Support</TabsTrigger>
            </TabsList>

            {/* Deals Tab */}
            <TabsContent value="deals" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Active Deal Pipeline</CardTitle>
                  <CardDescription>
                    Your current opportunities with AI insights
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentDeals.map((deal) => (
                      <div key={deal.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="space-y-1">
                          <p className="font-medium">{deal.customer}</p>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span>{formatCurrency(deal.value)}</span>
                            <span>{deal.stage}</span>
                            <span>Close: {deal.closeDate}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="text-right">
                            <p className="text-sm font-medium">{deal.probability}%</p>
                            <Badge 
                              className={deal.status === 'on_track' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'}
                            >
                              {deal.status === 'on_track' ? 'On Track' : 'At Risk'}
                            </Badge>
                          </div>
                          <Button size="sm" variant="outline">
                            View Details
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Training Tab */}
            <TabsContent value="training" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Recommended for You</CardTitle>
                    <CardDescription>AI-personalized training path</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Video className="h-5 w-5 text-blue-500" />
                        <div>
                          <p className="text-sm font-medium">ROI Calculation Mastery</p>
                          <p className="text-xs text-gray-500">45 min • Intermediate</p>
                        </div>
                      </div>
                      <Badge className="bg-blue-100 text-blue-800">95% match</Badge>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <FileText className="h-5 w-5 text-gray-500" />
                        <div>
                          <p className="text-sm font-medium">Competitive Battlecards</p>
                          <p className="text-xs text-gray-500">20 min • Beginner</p>
                        </div>
                      </div>
                      <Badge variant="outline">88% match</Badge>
                    </div>
                    
                    <Button className="w-full">
                      Start Learning Path
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Learning Progress</CardTitle>
                    <CardDescription>Your certification journey</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>Overall Progress</span>
                          <span>85%</span>
                        </div>
                        <Progress value={85} />
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Sales Fundamentals</span>
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Technical Deep Dive</span>
                          <Clock className="h-4 w-4 text-orange-500" />
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Advanced Certification</span>
                          <div className="w-4 h-4 border-2 border-gray-300 rounded"></div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Resources Tab */}
            <TabsContent value="resources" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardContent className="p-6 text-center">
                    <FileText className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                    <h3 className="font-medium mb-2">Sales Materials</h3>
                    <p className="text-sm text-gray-600 mb-4">Presentations, datasheets, and proposals</p>
                    <Button variant="outline" className="w-full">
                      Browse Library
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6 text-center">
                    <BarChart3 className="h-12 w-12 text-green-500 mx-auto mb-4" />
                    <h3 className="font-medium mb-2">ROI Tools</h3>
                    <p className="text-sm text-gray-600 mb-4">Calculators and business case templates</p>
                    <Button variant="outline" className="w-full">
                      Access Tools
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6 text-center">
                    <Award className="h-12 w-12 text-purple-500 mx-auto mb-4" />
                    <h3 className="font-medium mb-2">Success Stories</h3>
                    <p className="text-sm text-gray-600 mb-4">Customer wins and testimonials</p>
                    <Button variant="outline" className="w-full">
                      View Stories
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Support Tab */}
            <TabsContent value="support" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Get Help</CardTitle>
                    <CardDescription>Multiple ways to get assistance</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Button className="w-full justify-start" variant="outline">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Live Chat Support
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <Phone className="h-4 w-4 mr-2" />
                      Schedule Call
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <Mail className="h-4 w-4 mr-2" />
                      Email Support
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <Brain className="h-4 w-4 mr-2" />
                      AI Assistant
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                    <CardDescription>Common partner tasks</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Button className="w-full justify-start" variant="outline">
                      <Target className="h-4 w-4 mr-2" />
                      Update Deal Status
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Download Resources
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <Calendar className="h-4 w-4 mr-2" />
                      Schedule Training
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Partner Portal Guide
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}