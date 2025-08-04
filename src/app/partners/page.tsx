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
  Users, Plus, Upload, Brain, CheckCircle, Clock, AlertTriangle, 
  TrendingUp, Search, Filter, MoreHorizontal, FileText, Shield,
  Target, Award, Globe, Building, Mail, Phone, ExternalLink,
  Activity, BarChart3, Zap
} from "lucide-react";

export default function PartnersPage() {
  const [partners] = useState(dataEngine.getPartners());
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [selectedPartner, setSelectedPartner] = useState(null);
  const [onboardingStep, setOnboardingStep] = useState(1);
  const [uploadedFile, setUploadedFile] = useState(null);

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
      active: { color: "bg-green-100 text-green-800", label: "Active" },
      inactive: { color: "bg-gray-100 text-gray-800", label: "Inactive" },
      pending: { color: "bg-yellow-100 text-yellow-800", label: "Pending" },
      suspended: { color: "bg-red-100 text-red-800", label: "Suspended" }
    };
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.active;
    return <Badge className={config.color}>{config.label}</Badge>;
  };

  const getTierBadge = (tier: string) => {
    const tierConfig = {
      platinum: { color: "bg-purple-100 text-purple-800", label: "Platinum" },
      gold: { color: "bg-yellow-100 text-yellow-800", label: "Gold" },
      silver: { color: "bg-gray-100 text-gray-800", label: "Silver" },
      bronze: { color: "bg-orange-100 text-orange-800", label: "Bronze" }
    };
    const config = tierConfig[tier as keyof typeof tierConfig] || tierConfig.silver;
    return <Badge className={config.color}>{config.label}</Badge>;
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      // Simulate AI processing
      setTimeout(() => {
        setOnboardingStep(2);
      }, 2000);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 p-6 bg-gray-50/30">
        <div className="max-w-7xl mx-auto space-y-6">
          
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-gray-900">Partner Management</h1>
              <p className="text-gray-600">
                AI-powered partner lifecycle management and onboarding
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline" className="flex items-center space-x-2">
                <Filter className="h-4 w-4" />
                <span>Filter</span>
              </Button>
              <Dialog open={showOnboarding} onOpenChange={setShowOnboarding}>
                <DialogTrigger asChild>
                  <Button className="flex items-center space-x-2">
                    <Plus className="h-4 w-4" />
                    <span>Add Partner</span>
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="flex items-center space-x-2">
                      <Brain className="h-5 w-5 text-blue-500" />
                      <span>AI-Powered Partner Onboarding</span>
                    </DialogTitle>
                    <DialogDescription>
                      Upload partner agreement and let AI handle the complete onboarding process
                    </DialogDescription>
                  </DialogHeader>
                  
                  <div className="space-y-6">
                    {/* Progress Indicator */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Onboarding Progress</span>
                        <span>{onboardingStep}/4 Steps</span>
                      </div>
                      <Progress value={(onboardingStep / 4) * 100} />
                    </div>

                    {/* Step 1: Document Upload */}
                    {onboardingStep === 1 && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center space-x-2">
                            <Upload className="h-5 w-5" />
                            <span>Step 1: Upload Partner Agreement</span>
                          </CardTitle>
                          <CardDescription>
                            AI will automatically extract all partner terms and create their profile
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                            <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                            <div className="space-y-2">
                              <p className="text-lg font-medium">Drop your partner agreement here</p>
                              <p className="text-sm text-gray-500">or click to browse files</p>
                              <p className="text-xs text-gray-400">Supports PDF, DOC, DOCX up to 10MB</p>
                            </div>
                            <Input
                              type="file"
                              accept=".pdf,.doc,.docx"
                              onChange={handleFileUpload}
                              className="mt-4 w-auto mx-auto"
                            />
                          </div>
                          
                          {uploadedFile && (
                            <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                              <FileText className="h-5 w-5 text-blue-500" />
                              <div className="flex-1">
                                <p className="text-sm font-medium">{uploadedFile.name}</p>
                                <p className="text-xs text-gray-500">Processing with AI...</p>
                              </div>
                              <div className="animate-spin h-4 w-4 border-2 border-blue-500 border-t-transparent rounded-full"></div>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    )}

                    {/* Step 2: AI Analysis Results */}
                    {onboardingStep === 2 && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center space-x-2">
                            <Brain className="h-5 w-5 text-purple-500" />
                            <span>Step 2: AI Document Analysis</span>
                            <Badge className="bg-green-100 text-green-800">Completed</Badge>
                          </CardTitle>
                          <CardDescription>
                            AI has extracted the following information from the partner agreement
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-3">
                              <div>
                                <Label className="text-sm font-medium">Company Name</Label>
                                <Input value="TechFlow Solutions Inc." readOnly className="bg-gray-50" />
                              </div>
                              <div>
                                <Label className="text-sm font-medium">Partner Type</Label>
                                <Select defaultValue="reseller">
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="reseller">Reseller</SelectItem>
                                    <SelectItem value="distributor">Distributor</SelectItem>
                                    <SelectItem value="tech_partner">Tech Partner</SelectItem>
                                    <SelectItem value="oem">OEM</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <Label className="text-sm font-medium">Territory</Label>
                                <Input value="North America - Western Region" readOnly className="bg-gray-50" />
                              </div>
                            </div>
                            <div className="space-y-3">
                              <div>
                                <Label className="text-sm font-medium">Contact Email</Label>
                                <Input value="partnerships@techflow.com" readOnly className="bg-gray-50" />
                              </div>
                              <div>
                                <Label className="text-sm font-medium">Tier Level</Label>
                                <Select defaultValue="gold">
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="platinum">Platinum</SelectItem>
                                    <SelectItem value="gold">Gold</SelectItem>
                                    <SelectItem value="silver">Silver</SelectItem>
                                    <SelectItem value="bronze">Bronze</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <Label className="text-sm font-medium">Commission Rate</Label>
                                <Input value="15%" readOnly className="bg-gray-50" />
                              </div>
                            </div>
                          </div>
                          
                          <div className="bg-blue-50 p-4 rounded-lg">
                            <div className="flex items-start space-x-3">
                              <Brain className="h-5 w-5 text-blue-500 mt-0.5" />
                              <div>
                                <p className="text-sm font-medium text-blue-900">AI Confidence Score: 94%</p>
                                <p className="text-xs text-blue-700 mt-1">
                                  All required fields extracted successfully. Ready for compliance verification.
                                </p>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex justify-end space-x-3">
                            <Button variant="outline" onClick={() => setOnboardingStep(1)}>
                              Back
                            </Button>
                            <Button onClick={() => setOnboardingStep(3)}>
                              Continue to Verification
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* Step 3: Compliance Verification */}
                    {onboardingStep === 3 && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center space-x-2">
                            <Shield className="h-5 w-5 text-green-500" />
                            <span>Step 3: Smart Compliance Verification</span>
                          </CardTitle>
                          <CardDescription>
                            AI is verifying certifications and compliance requirements
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                              <div className="flex items-center space-x-3">
                                <CheckCircle className="h-5 w-5 text-green-500" />
                                <div>
                                  <p className="text-sm font-medium">Business License</p>
                                  <p className="text-xs text-gray-500">Valid until 2025-12-31</p>
                                </div>
                              </div>
                              <Badge className="bg-green-100 text-green-800">Verified</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                              <div className="flex items-center space-x-3">
                                <CheckCircle className="h-5 w-5 text-green-500" />
                                <div>
                                  <p className="text-sm font-medium">Cybersecurity Certification</p>
                                  <p className="text-xs text-gray-500">ISO 27001 Certified</p>
                                </div>
                              </div>
                              <Badge className="bg-green-100 text-green-800">Verified</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                              <div className="flex items-center space-x-3">
                                <Clock className="h-5 w-5 text-yellow-500" />
                                <div>
                                  <p className="text-sm font-medium">Insurance Coverage</p>
                                  <p className="text-xs text-gray-500">Pending verification</p>
                                </div>
                              </div>
                              <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
                            </div>
                          </div>
                          
                          <div className="bg-amber-50 p-4 rounded-lg">
                            <div className="flex items-start space-x-3">
                              <AlertTriangle className="h-5 w-5 text-amber-500 mt-0.5" />
                              <div>
                                <p className="text-sm font-medium text-amber-900">Action Required</p>
                                <p className="text-xs text-amber-700 mt-1">
                                  Insurance documentation needs manual review. Partner notified automatically.
                                </p>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex justify-end space-x-3">
                            <Button variant="outline" onClick={() => setOnboardingStep(2)}>
                              Back
                            </Button>
                            <Button onClick={() => setOnboardingStep(4)}>
                              Continue to Training
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* Step 4: Adaptive Training Path */}
                    {onboardingStep === 4 && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center space-x-2">
                            <Target className="h-5 w-5 text-blue-500" />
                            <span>Step 4: Personalized Training Program</span>
                          </CardTitle>
                          <CardDescription>
                            AI has created a customized training path based on partner profile
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="bg-blue-50 p-4 rounded-lg">
                            <div className="flex items-start space-x-3">
                              <Brain className="h-5 w-5 text-blue-500 mt-0.5" />
                              <div>
                                <p className="text-sm font-medium text-blue-900">AI Training Recommendation</p>
                                <p className="text-xs text-blue-700 mt-1">
                                  Based on "Reseller" type and "Cybersecurity" focus, estimated completion: 5 days
                                </p>
                              </div>
                            </div>
                          </div>
                          
                          <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 border rounded-lg">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                  <span className="text-sm font-medium text-blue-600">1</span>
                                </div>
                                <div>
                                  <p className="text-sm font-medium">Product Overview & Value Proposition</p>
                                  <p className="text-xs text-gray-500">2 hours • Interactive modules</p>
                                </div>
                              </div>
                              <Badge variant="outline">Required</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 border rounded-lg">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                  <span className="text-sm font-medium text-blue-600">2</span>
                                </div>
                                <div>
                                  <p className="text-sm font-medium">Sales Methodology & Tools</p>
                                  <p className="text-xs text-gray-500">3 hours • Hands-on practice</p>
                                </div>
                              </div>
                              <Badge variant="outline">Required</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 border rounded-lg">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                                  <span className="text-sm font-medium text-green-600">3</span>
                                </div>
                                <div>
                                  <p className="text-sm font-medium">Technical Deep Dive</p>
                                  <p className="text-xs text-gray-500">4 hours • Recommended for your vertical</p>
                                </div>
                              </div>
                              <Badge className="bg-green-100 text-green-800">Recommended</Badge>
                            </div>
                          </div>
                          
                          <div className="bg-green-50 p-4 rounded-lg">
                            <div className="flex items-start space-x-3">
                              <Zap className="h-5 w-5 text-green-500 mt-0.5" />
                              <div>
                                <p className="text-sm font-medium text-green-900">Predictive Readiness Score: 89%</p>
                                <p className="text-xs text-green-700 mt-1">
                                  AI predicts first deal registration within 12 days of training completion
                                </p>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex justify-end space-x-3">
                            <Button variant="outline" onClick={() => setOnboardingStep(3)}>
                              Back
                            </Button>
                            <Button onClick={() => {
                              setShowOnboarding(false);
                              setOnboardingStep(1);
                              setUploadedFile(null);
                            }}>
                              Complete Onboarding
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
                  <Users className="h-8 w-8 text-blue-500" />
                  <div>
                    <p className="text-2xl font-bold">{partners.length}</p>
                    <p className="text-sm text-gray-500">Total Partners</p>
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
                    <p className="text-sm text-gray-500">Avg Health Score</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <Clock className="h-8 w-8 text-orange-500" />
                  <div>
                    <p className="text-2xl font-bold">7 days</p>
                    <p className="text-sm text-gray-500">Avg Onboarding</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <Award className="h-8 w-8 text-purple-500" />
                  <div>
                    <p className="text-2xl font-bold">94%</p>
                    <p className="text-sm text-gray-500">AI Confidence</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Partners Table */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Partner Directory</CardTitle>
                  <CardDescription>
                    Manage and monitor all partner relationships
                  </CardDescription>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input placeholder="Search partners..." className="pl-10 w-64" />
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Partner</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Tier</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Health Score</TableHead>
                    <TableHead>Revenue</TableHead>
                    <TableHead>Deals</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {partners.map((partner) => (
                    <TableRow key={partner.id} className="cursor-pointer hover:bg-gray-50">
                      <TableCell>
                        <div className="space-y-1">
                          <p className="font-medium">{partner.name}</p>
                          <p className="text-sm text-gray-500">{partner.country}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          {partner.type.replace('_', ' ').toUpperCase()}
                        </Badge>
                      </TableCell>
                      <TableCell>{getTierBadge(partner.tier)}</TableCell>
                      <TableCell>{getStatusBadge(partner.status)}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <div className="w-12 bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${
                                partner.healthScore >= 80 ? 'bg-green-500' : 
                                partner.healthScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                              }`}
                              style={{ width: `${partner.healthScore}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium">{partner.healthScore}%</span>
                        </div>
                      </TableCell>
                      <TableCell>{formatCurrency(partner.totalRevenue)}</TableCell>
                      <TableCell>
                        <span className="text-sm">{partner.dealsWon}</span>
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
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