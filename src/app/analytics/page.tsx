'use client';

import { useState } from "react";
import { Navbar } from "@/components/ui/navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Footer from "@/components/ui/Footer";
import { dataEngine } from "@/lib/data/dataengine";
import { 
  BarChart3, TrendingUp, TrendingDown, Users, DollarSign, Target, 
  Brain, Star, Trophy, AlertCircle, CheckCircle, Clock, Zap,
  Globe, Building, Award, Activity, LineChart, PieChart, 
  ArrowUpRight, ArrowDownRight, Calendar, Filter, Download,
  Lightbulb, Shield, Rocket, ChevronUp, ChevronDown
} from "lucide-react";

export default function AnalyticsPage() {
  const [partners] = useState(dataEngine.getPartners());
  const [selectedTimeframe, setSelectedTimeframe] = useState("monthly");
  const [selectedRegion, setSelectedRegion] = useState("all");

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatPercentage = (value: number) => {
    return `${value > 0 ? '+' : ''}${value.toFixed(1)}%`;
  };

  // Calculate analytics data
  const totalRevenue = partners.reduce((sum, p) => sum + p.totalRevenue, 0);
  const avgHealthScore = partners.reduce((sum, p) => sum + p.healthScore, 0) / partners.length;
  const topPerformers = partners.filter(p => p.healthScore >= 85).length;
  const atRiskPartners = partners.filter(p => p.healthScore < 60).length;

  // Partner segmentation data
  const partnersByTier = {
    platinum: partners.filter(p => p.tier === 'platinum'),
    gold: partners.filter(p => p.tier === 'gold'),
    silver: partners.filter(p => p.tier === 'silver'),
    bronze: partners.filter(p => p.tier === 'bronze')
  };

  const partnersByRegion = {
    americas: partners.filter(p => p.region === 'americas'),
    emea: partners.filter(p => p.region === 'emea'),
    apac: partners.filter(p => p.region === 'apac')
  };

  // Mock AI insights data
  const aiInsights = [
    {
      type: "opportunity",
      title: "Revenue Acceleration Opportunity",
      description: "EMEA partners show 3x deal velocity compared to other regions. Expanding distributor program could increase Q4 revenue by $15M.",
      confidence: 94,
      impact: "high",
      actions: ["Recruit 3 new EMEA distributors", "Increase EMEA marketing budget by 40%"]
    },
    {
      type: "risk",
      title: "Partner Churn Risk Detected",
      description: "3 silver-tier partners show declining engagement patterns similar to previously churned partners.",
      confidence: 87,
      impact: "medium",
      actions: ["Schedule immediate health checks", "Launch retention program"]
    },
    {
      type: "performance",
      title: "Training Impact Analysis",
      description: "Partners completing advanced certification program achieve 45% higher deal closure rates.",
      confidence: 92,
      impact: "high",
      actions: ["Expand certification program", "Incentivize training completion"]
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 p-6 bg-gray-50/30">
        <div className="max-w-7xl mx-auto space-y-6">
          
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-gray-900">Partner Analytics</h1>
              <p className="text-gray-600">
                AI-powered insights and predictive partner performance intelligence
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                </SelectContent>
              </Select>
              <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Regions</SelectItem>
                  <SelectItem value="americas">Americas</SelectItem>
                  <SelectItem value="emea">EMEA</SelectItem>
                  <SelectItem value="apac">APAC</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="flex items-center space-x-2">
                <Download className="h-4 w-4" />
                <span>Export</span>
              </Button>
            </div>
          </div>

          {/* AI Insights Alert Bar */}
          <Card className="border-blue-200 bg-blue-50">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <Brain className="h-6 w-6 text-blue-500" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-blue-900">
                    AI detected 3 high-impact opportunities requiring immediate attention
                  </p>
                  <p className="text-xs text-blue-700">
                    Potential revenue impact: +$18M this quarter
                  </p>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                  View Insights
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Key Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-l-4 border-l-green-500">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total Partner Revenue</p>
                    <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalRevenue)}</p>
                    <div className="flex items-center space-x-1 mt-1">
                      <TrendingUp className="h-4 w-4 text-green-500" />
                      <span className="text-sm text-green-600 font-medium">+23% QTD</span>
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
                    <p className="text-sm text-gray-600">Avg Health Score</p>
                    <p className="text-2xl font-bold text-gray-900">{avgHealthScore.toFixed(0)}%</p>
                    <div className="flex items-center space-x-1 mt-1">
                      <TrendingUp className="h-4 w-4 text-green-500" />
                      <span className="text-sm text-green-600 font-medium">+5 points</span>
                    </div>
                  </div>
                  <Activity className="h-8 w-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-purple-500">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Top Performers</p>
                    <p className="text-2xl font-bold text-gray-900">{topPerformers}</p>
                    <div className="flex items-center space-x-1 mt-1">
                      <Star className="h-4 w-4 text-purple-500" />
                      <span className="text-sm text-purple-600 font-medium">Health ≥85%</span>
                    </div>
                  </div>
                  <Trophy className="h-8 w-8 text-purple-500" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-orange-500">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">At Risk Partners</p>
                    <p className="text-2xl font-bold text-gray-900">{atRiskPartners}</p>
                    <div className="flex items-center space-x-1 mt-1">
                      <AlertCircle className="h-4 w-4 text-orange-500" />
                      <span className="text-sm text-orange-600 font-medium">Need attention</span>
                    </div>
                  </div>
                  <Shield className="h-8 w-8 text-orange-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="performance" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="insights">AI Insights</TabsTrigger>
              <TabsTrigger value="benchmarks">Benchmarks</TabsTrigger>
              <TabsTrigger value="predictions">Predictions</TabsTrigger>
            </TabsList>

            {/* Performance Analytics */}
            <TabsContent value="performance" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Revenue by Partner Tier */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <BarChart3 className="h-5 w-5" />
                      <span>Revenue by Partner Tier</span>
                    </CardTitle>
                    <CardDescription>Performance breakdown by tier level</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {Object.entries(partnersByTier).map(([tier, tierPartners]) => {
                      const tierRevenue = tierPartners.reduce((sum, p) => sum + p.totalRevenue, 0);
                      const percentage = (tierRevenue / totalRevenue) * 100;
                      
                      return (
                        <div key={tier} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center space-x-2">
                              <Badge 
                                className={
                                  tier === 'platinum' ? 'bg-purple-100 text-purple-800' :
                                  tier === 'gold' ? 'bg-yellow-100 text-yellow-800' :
                                  tier === 'silver' ? 'bg-gray-100 text-gray-800' :
                                  'bg-orange-100 text-orange-800'
                                }
                              >
                                {tier.charAt(0).toUpperCase() + tier.slice(1)}
                              </Badge>
                              <span className="text-sm text-gray-600">({tierPartners.length} partners)</span>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-medium">{formatCurrency(tierRevenue)}</p>
                              <p className="text-xs text-gray-500">{percentage.toFixed(1)}%</p>
                            </div>
                          </div>
                          <Progress value={percentage} className="h-2" />
                        </div>
                      );
                    })}
                  </CardContent>
                </Card>

                {/* Geographic Performance */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Globe className="h-5 w-5" />
                      <span>Geographic Performance</span>
                    </CardTitle>
                    <CardDescription>Revenue distribution by region</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {Object.entries(partnersByRegion).map(([region, regionPartners]) => {
                      const regionRevenue = regionPartners.reduce((sum, p) => sum + p.totalRevenue, 0);
                      const percentage = (regionRevenue / totalRevenue) * 100;
                      
                      return (
                        <div key={region} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center space-x-2">
                              <span className="font-medium capitalize">{region}</span>
                              <span className="text-sm text-gray-600">({regionPartners.length} partners)</span>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-medium">{formatCurrency(regionRevenue)}</p>
                              <p className="text-xs text-gray-500">{percentage.toFixed(1)}%</p>
                            </div>
                          </div>
                          <Progress value={percentage} className="h-2" />
                        </div>
                      );
                    })}
                  </CardContent>
                </Card>
              </div>

              {/* Partner Performance Matrix */}
              <Card>
                <CardHeader>
                  <CardTitle>Partner Performance Matrix</CardTitle>
                  <CardDescription>
                    Revenue vs Activity quadrant analysis with AI recommendations
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-6 h-80">
                    
                    {/* Stars (High Revenue, High Activity) */}
                    <div className="border-2 border-green-200 bg-green-50 rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-3">
                        <Star className="h-5 w-5 text-green-600" />
                        <h3 className="font-semibold text-green-900">Stars</h3>
                        <Badge className="bg-green-100 text-green-800">High Revenue, High Activity</Badge>
                      </div>
                      <div className="space-y-2">
                        {partners.filter(p => p.totalRevenue > 2000000 && p.healthScore > 80).slice(0, 3).map(partner => (
                          <div key={partner.id} className="flex items-center justify-between p-2 bg-white rounded">
                            <span className="text-sm font-medium">{partner.name}</span>
                            <div className="text-right">
                              <p className="text-xs text-gray-600">{formatCurrency(partner.totalRevenue)}</p>
                              <p className="text-xs text-green-600">{partner.healthScore}% health</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-3 p-2 bg-green-100 rounded text-xs text-green-800">
                        <strong>AI Recommendation:</strong> Expand partnership levels, co-marketing opportunities
                      </div>
                    </div>

                    {/* Question Marks (High Revenue, Low Activity) */}
                    <div className="border-2 border-yellow-200 bg-yellow-50 rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-3">
                        <AlertCircle className="h-5 w-5 text-yellow-600" />
                        <h3 className="font-semibold text-yellow-900">Question Marks</h3>
                        <Badge className="bg-yellow-100 text-yellow-800">High Revenue, Low Activity</Badge>
                      </div>
                      <div className="space-y-2">
                        {partners.filter(p => p.totalRevenue > 2000000 && p.healthScore <= 80).slice(0, 3).map(partner => (
                          <div key={partner.id} className="flex items-center justify-between p-2 bg-white rounded">
                            <span className="text-sm font-medium">{partner.name}</span>
                            <div className="text-right">
                              <p className="text-xs text-gray-600">{formatCurrency(partner.totalRevenue)}</p>
                              <p className="text-xs text-yellow-600">{partner.healthScore}% health</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-3 p-2 bg-yellow-100 rounded text-xs text-yellow-800">
                        <strong>AI Recommendation:</strong> Investigate engagement issues, targeted re-activation
                      </div>
                    </div>

                    {/* Rising Stars (Low Revenue, High Activity) */}
                    <div className="border-2 border-blue-200 bg-blue-50 rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-3">
                        <Rocket className="h-5 w-5 text-blue-600" />
                        <h3 className="font-semibold text-blue-900">Rising Stars</h3>
                        <Badge className="bg-blue-100 text-blue-800">Low Revenue, High Activity</Badge>
                      </div>
                      <div className="space-y-2">
                        {partners.filter(p => p.totalRevenue <= 2000000 && p.healthScore > 80).slice(0, 3).map(partner => (
                          <div key={partner.id} className="flex items-center justify-between p-2 bg-white rounded">
                            <span className="text-sm font-medium">{partner.name}</span>
                            <div className="text-right">
                              <p className="text-xs text-gray-600">{formatCurrency(partner.totalRevenue)}</p>
                              <p className="text-xs text-blue-600">{partner.healthScore}% health</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-3 p-2 bg-blue-100 rounded text-xs text-blue-800">
                        <strong>AI Recommendation:</strong> Accelerate enablement, increase deal flow
                      </div>
                    </div>

                    {/* Dogs (Low Revenue, Low Activity) */}
                    <div className="border-2 border-gray-200 bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-3">
                        <Target className="h-5 w-5 text-gray-600" />
                        <h3 className="font-semibold text-gray-900">Dogs</h3>
                        <Badge className="bg-gray-100 text-gray-800">Low Revenue, Low Activity</Badge>
                      </div>
                      <div className="space-y-2">
                        {partners.filter(p => p.totalRevenue <= 2000000 && p.healthScore <= 80).slice(0, 3).map(partner => (
                          <div key={partner.id} className="flex items-center justify-between p-2 bg-white rounded">
                            <span className="text-sm font-medium">{partner.name}</span>
                            <div className="text-right">
                              <p className="text-xs text-gray-600">{formatCurrency(partner.totalRevenue)}</p>
                              <p className="text-xs text-gray-600">{partner.healthScore}% health</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-3 p-2 bg-gray-100 rounded text-xs text-gray-800">
                        <strong>AI Recommendation:</strong> Review partnership value, consider termination
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* AI Insights */}
            <TabsContent value="insights" className="space-y-6">
              <div className="space-y-4">
                {aiInsights.map((insight, index) => (
                  <Card key={index} className={`border-l-4 ${
                    insight.type === 'opportunity' ? 'border-l-green-500' :
                    insight.type === 'risk' ? 'border-l-red-500' :
                    'border-l-blue-500'
                  }`}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-3">
                          {insight.type === 'opportunity' && <TrendingUp className="h-6 w-6 text-green-500" />}
                          {insight.type === 'risk' && <AlertCircle className="h-6 w-6 text-red-500" />}
                          {insight.type === 'performance' && <BarChart3 className="h-6 w-6 text-blue-500" />}
                          <div>
                            <CardTitle className="text-lg">{insight.title}</CardTitle>
                            <CardDescription className="mt-1">{insight.description}</CardDescription>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge 
                            className={`${
                              insight.impact === 'high' ? 'bg-red-100 text-red-800' :
                              insight.impact === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-blue-100 text-blue-800'
                            }`}
                          >
                            {insight.impact.toUpperCase()} IMPACT
                          </Badge>
                          <Badge variant="outline">
                            {insight.confidence}% Confidence
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div>
                          <h4 className="text-sm font-medium text-gray-900 mb-2">Recommended Actions:</h4>
                          <ul className="space-y-1">
                            {insight.actions.map((action, actionIndex) => (
                              <li key={actionIndex} className="flex items-center space-x-2 text-sm">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                <span>{action}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm">Implement Actions</Button>
                          <Button size="sm" variant="outline">Learn More</Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Benchmarks */}
            <TabsContent value="benchmarks" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Partner Benchmark Analysis</CardTitle>
                  <CardDescription>
                    Compare your partners against industry peers and top performers
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8 text-gray-500">
                    Benchmark comparison dashboard will be implemented next...
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Predictions */}
            <TabsContent value="predictions" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>AI Revenue Predictions</CardTitle>
                  <CardDescription>
                    Machine learning forecasts and partner performance predictions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8 text-gray-500">
                    Predictive analytics dashboard will be implemented next...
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