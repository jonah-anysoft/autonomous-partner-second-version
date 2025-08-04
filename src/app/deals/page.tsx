'use client';

import { useState } from "react";
import { Navbar } from "@/components/ui/navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Footer from "@/components/ui/Footer";
import { dataEngine } from "@/lib/data/dataengine";
import { 
  Target, Plus, MessageSquare, Brain, CheckCircle, AlertTriangle, 
  TrendingUp, Search, Filter, MoreHorizontal, DollarSign, Calendar,
  User, Building, Zap, Shield, Globe, Clock, Award, BarChart3,
  Send, Mic, Sparkles, Users, FileText, ArrowRight
} from "lucide-react";

export default function DealsPage() {
  const [deals] = useState(dataEngine.getDeals());
  const [partners] = useState(dataEngine.getPartners());
  const [showRegistration, setShowRegistration] = useState(false);
  const [dealDescription, setDealDescription] = useState("");
  const [aiProcessing, setAiProcessing] = useState(false);
  const [aiResults, setAiResults] = useState(null);
  const [registrationStep, setRegistrationStep] = useState(1);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      registered: { color: "bg-blue-100 text-blue-800", label: "Registered" },
      qualified: { color: "bg-green-100 text-green-800", label: "Qualified" },
      proposal: { color: "bg-purple-100 text-purple-800", label: "Proposal" },
      negotiation: { color: "bg-orange-100 text-orange-800", label: "Negotiation" },
      closed_won: { color: "bg-green-100 text-green-800", label: "Closed Won" },
      closed_lost: { color: "bg-red-100 text-red-800", label: "Closed Lost" }
    };
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.registered;
    return <Badge className={config.color}>{config.label}</Badge>;
  };

  const handleAIProcessing = async () => {
    if (!dealDescription.trim()) return;
    
    setAiProcessing(true);
    
    // Simulate AI processing delay
    setTimeout(() => {
      setAiResults({
        customerName: "Acme Financial Corp",
        dealValue: 750000,
        products: ["SecureCloud Pro", "Identity Management Suite"],
        probability: 85,
        expectedCloseDate: "2024-03-15",
        industry: "Financial Services",
        territory: "North America - East",
        dealSize: "Large",
        confidence: 92,
        conflicts: [],
        recommendedOwner: "Sarah Johnson",
        aiInsights: [
          "High-value enterprise deal with strong buying signals",
          "Customer has existing relationship with TechCorp Solutions",
          "Timeline aligns with Q1 budget approval cycle"
        ]
      });
      setAiProcessing(false);
      setRegistrationStep(2);
    }, 3000);
  };

  const totalPipelineValue = deals.reduce((sum, deal) => sum + deal.value, 0);
  const activeDealCount = deals.filter(deal => !['closed_won', 'closed_lost'].includes(deal.status)).length;
  const avgDealSize = totalPipelineValue / deals.length;
  const winRate = (deals.filter(deal => deal.status === 'closed_won').length / deals.length) * 100;

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 p-6 bg-gray-50/30">
        <div className="max-w-7xl mx-auto space-y-6">
          
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-gray-900">Deal Registration</h1>
              <p className="text-gray-600">
                Natural language deal entry with AI-powered conflict detection
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline" className="flex items-center space-x-2">
                <Filter className="h-4 w-4" />
                <span>Filter</span>
              </Button>
              <Dialog open={showRegistration} onOpenChange={setShowRegistration}>
                <DialogTrigger asChild>
                  <Button className="flex items-center space-x-2">
                    <Plus className="h-4 w-4" />
                    <span>Register Deal</span>
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="flex items-center space-x-2">
                      <MessageSquare className="h-5 w-5 text-blue-500" />
                      <span>AI-Powered Deal Registration</span>
                    </DialogTitle>
                    <DialogDescription>
                      Describe your deal in natural language and let AI handle the rest
                    </DialogDescription>
                  </DialogHeader>
                  
                  <div className="space-y-6">
                    {/* Progress Indicator */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Registration Progress</span>
                        <span>{registrationStep}/3 Steps</span>
                      </div>
                      <Progress value={(registrationStep / 3) * 100} />
                    </div>

                    {/* Step 1: Natural Language Input */}
                    {registrationStep === 1 && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center space-x-2">
                            <MessageSquare className="h-5 w-5" />
                            <span>Step 1: Describe Your Deal</span>
                          </CardTitle>
                          <CardDescription>
                            Tell us about your opportunity in your own words. AI will extract all the details.
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="space-y-2">
                            <Label>Deal Description</Label>
                            <Textarea
                              placeholder="E.g., I have a potential deal with Acme Financial Corp for about $750K. They need our SecureCloud Pro solution for their upcoming digital transformation project. The decision maker is John Smith, their CISO. They want to implement by Q1 2024 and I think we have an 85% chance of winning this. They're comparing us with two other vendors but they seem to prefer our solution..."
                              value={dealDescription}
                              onChange={(e) => setDealDescription(e.target.value)}
                              className="min-h-[120px] resize-none"
                            />
                          </div>
                          
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <div className="flex items-center space-x-2">
                              <Mic className="h-4 w-4" />
                              <span>Voice input available</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Brain className="h-4 w-4" />
                              <span>AI will structure all fields</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Shield className="h-4 w-4" />
                              <span>Conflict detection included</span>
                            </div>
                          </div>
                          
                          {aiProcessing && (
                            <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg">
                              <div className="animate-spin h-5 w-5 border-2 border-blue-500 border-t-transparent rounded-full"></div>
                              <div>
                                <p className="text-sm font-medium text-blue-900">AI is analyzing your deal...</p>
                                <p className="text-xs text-blue-700">Extracting details, checking conflicts, and routing to best owner</p>
                              </div>
                            </div>
                          )}
                          
                          <div className="flex justify-end space-x-3">
                            <Button variant="outline" disabled={aiProcessing}>
                              Save Draft
                            </Button>
                            <Button 
                              onClick={handleAIProcessing}
                              disabled={!dealDescription.trim() || aiProcessing}
                              className="flex items-center space-x-2"
                            >
                              <Sparkles className="h-4 w-4" />
                              <span>Process with AI</span>
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* Step 2: AI Analysis Results */}
                    {registrationStep === 2 && aiResults && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center space-x-2">
                            <Brain className="h-5 w-5 text-purple-500" />
                            <span>Step 2: AI Analysis Results</span>
                            <Badge className="bg-green-100 text-green-800">
                              {aiResults.confidence}% Confidence
                            </Badge>
                          </CardTitle>
                          <CardDescription>
                            AI has extracted and structured the following information from your description
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                          {/* Extracted Deal Information */}
                          <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-4">
                              <div>
                                <Label className="text-sm font-medium">Customer Name</Label>
                                <Input value={aiResults.customerName} className="bg-blue-50 border-blue-200" />
                              </div>
                              <div>
                                <Label className="text-sm font-medium">Deal Value</Label>
                                <Input value={formatCurrency(aiResults.dealValue)} className="bg-blue-50 border-blue-200" />
                              </div>
                              <div>
                                <Label className="text-sm font-medium">Products</Label>
                                <div className="flex flex-wrap gap-2 mt-1">
                                  {aiResults.products.map((product, index) => (
                                    <Badge key={index} variant="outline" className="bg-blue-50">
                                      {product}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            </div>
                            <div className="space-y-4">
                              <div>
                                <Label className="text-sm font-medium">Win Probability</Label>
                                <div className="flex items-center space-x-2 mt-1">
                                  <Progress value={aiResults.probability} className="flex-1" />
                                  <span className="text-sm font-medium">{aiResults.probability}%</span>
                                </div>
                              </div>
                              <div>
                                <Label className="text-sm font-medium">Expected Close Date</Label>
                                <Input value={aiResults.expectedCloseDate} type="date" className="bg-blue-50 border-blue-200" />
                              </div>
                              <div>
                                <Label className="text-sm font-medium">Industry</Label>
                                <Input value={aiResults.industry} className="bg-blue-50 border-blue-200" />
                              </div>
                            </div>
                          </div>

                          {/* AI Conflict Detection */}
                          <div className="border-t pt-4">
                            <div className="flex items-center space-x-2 mb-3">
                              <Shield className="h-5 w-5 text-green-500" />
                              <h3 className="font-medium">Conflict Detection Results</h3>
                            </div>
                            <div className="bg-green-50 p-4 rounded-lg">
                              <div className="flex items-center space-x-2">
                                <CheckCircle className="h-5 w-5 text-green-500" />
                                <span className="text-sm font-medium text-green-900">No conflicts detected</span>
                              </div>
                              <p className="text-xs text-green-700 mt-1">
                                AI verified no existing deals with this customer in the system
                              </p>
                            </div>
                          </div>

                          {/* Smart Deal Routing */}
                          <div className="border-t pt-4">
                            <div className="flex items-center space-x-2 mb-3">
                              <Users className="h-5 w-5 text-blue-500" />
                              <h3 className="font-medium">Recommended Deal Owner</h3>
                            </div>
                            <div className="bg-blue-50 p-4 rounded-lg">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                  <div className="w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center">
                                    <User className="h-5 w-5 text-blue-600" />
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium text-blue-900">{aiResults.recommendedOwner}</p>
                                    <p className="text-xs text-blue-700">Senior Sales Manager - Financial Services</p>
                                  </div>
                                </div>
                                <Badge className="bg-blue-100 text-blue-800">97% Match</Badge>
                              </div>
                              <p className="text-xs text-blue-700 mt-2">
                                Best match based on industry expertise and past performance with similar deals
                              </p>
                            </div>
                          </div>

                          {/* AI Insights */}
                          <div className="border-t pt-4">
                            <div className="flex items-center space-x-2 mb-3">
                              <Sparkles className="h-5 w-5 text-purple-500" />
                              <h3 className="font-medium">AI Deal Insights</h3>
                            </div>
                            <div className="space-y-2">
                              {aiResults.aiInsights.map((insight, index) => (
                                <div key={index} className="flex items-start space-x-3 p-3 bg-purple-50 rounded-lg">
                                  <Brain className="h-4 w-4 text-purple-500 mt-0.5" />
                                  <p className="text-sm text-purple-900">{insight}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                          
                          <div className="flex justify-end space-x-3">
                            <Button variant="outline" onClick={() => setRegistrationStep(1)}>
                              Back to Edit
                            </Button>
                            <Button onClick={() => setRegistrationStep(3)}>
                              Review & Submit
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* Step 3: Final Review */}
                    {registrationStep === 3 && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center space-x-2">
                            <CheckCircle className="h-5 w-5 text-green-500" />
                            <span>Step 3: Final Review & Submit</span>
                          </CardTitle>
                          <CardDescription>
                            Review the AI-processed deal information before final submission
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="bg-green-50 p-4 rounded-lg">
                            <div className="flex items-center space-x-3 mb-3">
                              <CheckCircle className="h-5 w-5 text-green-500" />
                              <h3 className="font-medium text-green-900">Deal Ready for Submission</h3>
                            </div>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="text-gray-600">Customer:</span>
                                <span className="ml-2 font-medium">{aiResults?.customerName}</span>
                              </div>
                              <div>
                                <span className="text-gray-600">Value:</span>
                                <span className="ml-2 font-medium">{formatCurrency(aiResults?.dealValue || 0)}</span>
                              </div>
                              <div>
                                <span className="text-gray-600">Owner:</span>
                                <span className="ml-2 font-medium">{aiResults?.recommendedOwner}</span>
                              </div>
                              <div>
                                <span className="text-gray-600">Close Date:</span>
                                <span className="ml-2 font-medium">{aiResults?.expectedCloseDate}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="bg-blue-50 p-4 rounded-lg">
                            <div className="flex items-start space-x-3">
                              <Zap className="h-5 w-5 text-blue-500 mt-0.5" />
                              <div>
                                <p className="text-sm font-medium text-blue-900">Automated Next Steps</p>
                                <ul className="text-xs text-blue-700 mt-1 space-y-1">
                                  <li>• Deal owner will be notified automatically</li>
                                  <li>• Customer qualification workflow initiated</li>
                                  <li>• Competitive intelligence alerts activated</li>
                                  <li>• Partner enablement materials sent</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex justify-end space-x-3">
                            <Button variant="outline" onClick={() => setRegistrationStep(2)}>
                              Back to Review
                            </Button>
                            <Button 
                              className="flex items-center space-x-2"
                              onClick={() => {
                                setShowRegistration(false);
                                setRegistrationStep(1);
                                setDealDescription("");
                                setAiResults(null);
                              }}
                            >
                              <Send className="h-4 w-4" />
                              <span>Submit Deal</span>
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <Target className="h-8 w-8 text-blue-500" />
                  <div>
                    <p className="text-2xl font-bold">{activeDealCount}</p>
                    <p className="text-sm text-gray-500">Active Deals</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <DollarSign className="h-8 w-8 text-green-500" />
                  <div>
                    <p className="text-2xl font-bold">{formatCurrency(totalPipelineValue)}</p>
                    <p className="text-sm text-gray-500">Pipeline Value</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <BarChart3 className="h-8 w-8 text-orange-500" />
                  <div>
                    <p className="text-2xl font-bold">{formatCurrency(avgDealSize)}</p>
                    <p className="text-sm text-gray-500">Avg Deal Size</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <Award className="h-8 w-8 text-purple-500" />
                  <div>
                    <p className="text-2xl font-bold">{winRate.toFixed(0)}%</p>
                    <p className="text-sm text-gray-500">Win Rate</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Deals Pipeline */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Deal Pipeline</CardTitle>
                  <CardDescription>
                    Track and manage all registered deals with AI insights
                  </CardDescription>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input placeholder="Search deals..." className="pl-10 w-64" />
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Deal</TableHead>
                    <TableHead>Partner</TableHead>
                    <TableHead>Value</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Probability</TableHead>
                    <TableHead>Close Date</TableHead>
                    <TableHead>AI Score</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {deals.map((deal) => {
                    const partner = partners.find(p => p.id === deal.partnerId);
                    return (
                      <TableRow key={deal.id} className="cursor-pointer hover:bg-gray-50">
                        <TableCell>
                          <div className="space-y-1">
                            <p className="font-medium">{deal.title}</p>
                            <p className="text-sm text-gray-500">{deal.customerName}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <p className="text-sm">{partner?.name || 'Unknown'}</p>
                        </TableCell>
                        <TableCell>{formatCurrency(deal.value)}</TableCell>
                        <TableCell>{getStatusBadge(deal.status)}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <div className="w-12 bg-gray-200 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full ${
                                  deal.probability >= 80 ? 'bg-green-500' : 
                                  deal.probability >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                                }`}
                                style={{ width: `${deal.probability}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-medium">{deal.probability}%</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <p className="text-sm">{deal.expectedCloseDate.toLocaleDateString()}</p>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-xs">
                            AI: 85%
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}