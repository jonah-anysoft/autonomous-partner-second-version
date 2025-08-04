// ChannelForce AI Data Models

export interface BaseData {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

// Partner Management Types
export interface Partner extends BaseData {
  name: string;
  email: string;
  type: 'reseller' | 'distributor' | 'tech_partner' | 'oem';
  status: 'active' | 'inactive' | 'pending' | 'suspended';
  tier: 'platinum' | 'gold' | 'silver' | 'bronze';
  region: 'americas' | 'emea' | 'apac';
  country: string;
  website?: string;
  logo?: string;
  
  // Business Information
  companySize: 'startup' | 'smb' | 'mid_market' | 'enterprise';
  industry: string[];
  specializations: string[];
  certifications: Certification[];
  
  // Performance Metrics
  healthScore: number; // 0-100
  totalRevenue: number;
  dealsWon: number;
  dealsInProgress: number;
  avgDealSize: number;
  avgDealVelocity: number; // days
  lastActivity: Date;
  
  // Onboarding Progress
  onboardingStatus: 'not_started' | 'in_progress' | 'completed';
  onboardingSteps: OnboardingStep[];
  timeToFirstDeal?: number; // days
  
  // AI Insights
  aiPredictions: PartnerPrediction[];
  riskFactors: string[];
  opportunities: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  issueDate: Date;
  expiryDate?: Date;
  status: 'active' | 'expired' | 'pending';
  documentUrl?: string;
}

export interface OnboardingStep {
  id: string;
  name: string;
  description: string;
  status: 'pending' | 'in_progress' | 'completed' | 'skipped';
  order: number;
  requiredDocuments?: string[];
  estimatedDuration?: number; // hours
  completedAt?: Date;
}

export interface PartnerPrediction {
  type: 'revenue' | 'churn_risk' | 'growth_potential' | 'deal_velocity';
  prediction: number;
  confidence: number; // 0-100
  reasoning: string;
  generatedAt: Date;
  validUntil: Date;
}

// Deal Management Types
export interface Deal extends BaseData {
  title: string;
  description: string;
  partnerId: string;
  customerName: string;
  customerEmail?: string;
  
  // Financial Information
  value: number;
  currency: string;
  margin?: number;
  commission?: number;
  
  // Status and Timeline
  status: 'registered' | 'qualified' | 'proposal' | 'negotiation' | 'closed_won' | 'closed_lost';
  stage: string;
  probability: number; // 0-100
  expectedCloseDate: Date;
  actualCloseDate?: Date;
  
  // Deal Classification
  products: string[];
  industry: string;
  region: string;
  dealSource: 'partner_sourced' | 'partner_influenced' | 'lead_distributed';
  
  // Conflict Resolution
  conflicts: DealConflict[];
  attribution: DealAttribution[];
  
  // AI Analysis
  aiInsights: DealInsight[];
  riskFactors: string[];
  recommendedActions: string[];
}

export interface DealConflict {
  id: string;
  type: 'territory' | 'customer' | 'product' | 'timing';
  description: string;
  conflictingPartnerId?: string;
  status: 'pending' | 'resolved' | 'escalated';
  resolution?: string;
  resolvedAt?: Date;
  aiRecommendation?: string;
}

export interface DealAttribution {
  partnerId: string;
  attributionType: 'sourced' | 'influenced' | 'assisted';
  percentage: number;
  contribution: string;
  evidence: string[];
}

export interface DealInsight {
  type: 'risk_assessment' | 'velocity_prediction' | 'win_probability' | 'action_recommendation';
  insight: string;
  confidence: number;
  impact: 'high' | 'medium' | 'low';
  generatedAt: Date;
}

// Performance Analytics Types
export interface PerformanceMetrics {
  partnerId: string;
  period: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly';
  periodStart: Date;
  periodEnd: Date;
  
  // Revenue Metrics
  totalRevenue: number;
  revenueGrowth: number; // percentage
  dealCount: number;
  avgDealSize: number;
  avgDealVelocity: number;
  winRate: number; // percentage
  
  // Activity Metrics
  dealsRegistered: number;
  meetingsAttended: number;
  trainingsCompleted: number;
  contentDownloads: number;
  portalLogins: number;
  
  // Engagement Scores
  engagementScore: number; // 0-100
  enablementScore: number; // 0-100
  satisfactionScore?: number; // 0-100
  
  // AI-Generated Insights
  performanceInsights: PerformanceInsight[];
  benchmarkComparison: BenchmarkData;
}

export interface PerformanceInsight {
  category: 'improvement' | 'risk' | 'opportunity' | 'benchmark';
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  actionable: boolean;
  recommendedActions?: string[];
  generatedAt: Date;
}

export interface BenchmarkData {
  peerGroup: string;
  partnerRank: number;
  totalPeers: number;
  percentile: number;
  topPerformerGap: number;
  keyDifferentiators: string[];
}

// Communication & Enablement Types
export interface Activity extends BaseData {
  type: 'meeting' | 'email' | 'call' | 'training' | 'deal_registration' | 'document_upload';
  partnerId: string;
  userId?: string; // Internal user
  dealId?: string;
  
  subject: string;
  description: string;
  outcome?: string;
  nextSteps?: string[];
  
  // AI Analysis
  sentiment: 'positive' | 'neutral' | 'negative';
  keyTopics: string[];
  actionItems: ActionItem[];
  aiSummary?: string;
}

export interface ActionItem {
  id: string;
  description: string;
  assignedTo: 'partner' | 'internal';
  assigneeId: string;
  dueDate?: Date;
  status: 'pending' | 'in_progress' | 'completed' | 'overdue';
  priority: 'high' | 'medium' | 'low';
}

export interface EnablementContent {
  id: string;
  title: string;
  description: string;
  type: 'training' | 'presentation' | 'datasheet' | 'video' | 'webinar' | 'case_study';
  category: string;
  tags: string[];
  targetAudience: string[];
  
  // Content Metadata
  url?: string;
  duration?: number; // minutes
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  language: string;
  
  // Personalization
  aiRecommendations: ContentRecommendation[];
  usageAnalytics: ContentUsage[];
}

export interface ContentRecommendation {
  partnerId: string;
  relevanceScore: number; // 0-100
  reasoning: string;
  recommendedAt: Date;
  dealContext?: string;
  partnerNeed: string;
}

export interface ContentUsage {
  partnerId: string;
  accessedAt: Date;
  timeSpent?: number; // minutes
  completed: boolean;
  rating?: number; // 1-5
  feedback?: string;
}

// AI Assistant Types
export interface AIInteraction {
  id: string;
  userId: string;
  partnerId?: string;
  timestamp: Date;
  
  query: string;
  intent: string;
  entities: Record<string, any>;
  
  response: string;
  responseType: 'text' | 'chart' | 'table' | 'action';
  confidence: number;
  
  actions?: AIAction[];
  followUpSuggestions?: string[];
}

export interface AIAction {
  type: 'create_deal' | 'update_partner' | 'schedule_meeting' | 'send_email' | 'generate_report';
  parameters: Record<string, any>;
  status: 'pending' | 'executed' | 'failed';
  result?: any;
}

// Dashboard & Reporting Types
export interface DashboardWidget {
  id: string;
  type: 'metric' | 'chart' | 'table' | 'ai_insight' | 'activity_feed';
  title: string;
  size: 'small' | 'medium' | 'large';
  position: { x: number; y: number; w: number; h: number };
  
  config: Record<string, any>;
  data?: any;
  refreshInterval?: number; // seconds
  lastUpdated?: Date;
}

export interface Dashboard {
  id: string;
  name: string;
  userId: string;
  isDefault: boolean;
  widgets: DashboardWidget[];
  createdAt: Date;
  updatedAt: Date;
}

// Application State
export interface AppState {
  // Core Data
  partners: Partner[];
  deals: Deal[];
  activities: Activity[];
  performanceMetrics: PerformanceMetrics[];
  enablementContent: EnablementContent[];
  
  // AI & Analytics
  aiInteractions: AIInteraction[];
  dashboards: Dashboard[];
  
  // UI State
  selectedPartnerId?: string;
  selectedDealId?: string;
  currentView: 'dashboard' | 'partners' | 'deals' | 'analytics' | 'enablement' | 'settings';
  
  // Real-time Data
  totalChannelRevenue: number;
  activePartners: number;
  dealsPipeline: number;
  aiInsights: string[];
  
  // Filters and Search
  filters: {
    partners: Record<string, any>;
    deals: Record<string, any>;
    dateRange: { start: Date; end: Date };
  };
}

// Mock Data Generators (for prototype)
export interface MockAIResponse {
  type: 'insight' | 'recommendation' | 'prediction' | 'analysis';
  title: string;
  content: string;
  confidence: number;
  actions?: string[];
}

export type DataUpdateCallback = (state: AppState) => void;