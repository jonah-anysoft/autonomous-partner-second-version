// ChannelForce AI Data Engine
// Generates realistic mock data for the autonomous partner revenue platform

import { 
  Partner, Deal, Activity, PerformanceMetrics, AppState, 
  MockAIResponse, PartnerPrediction, DealInsight, PerformanceInsight,
  OnboardingStep, Certification, EnablementContent
} from './types';

export class ChannelForceDataEngine {
  private static instance: ChannelForceDataEngine;
  private appState: AppState;

  private constructor() {
    this.appState = this.generateInitialState();
  }

  public static getInstance(): ChannelForceDataEngine {
    if (!ChannelForceDataEngine.instance) {
      ChannelForceDataEngine.instance = new ChannelForceDataEngine();
    }
    return ChannelForceDataEngine.instance;
  }

  private generateInitialState(): AppState {
    const partners = this.generateMockPartners();
    const deals = this.generateMockDeals(partners);
    const activities = this.generateMockActivities(partners, deals);
    const performanceMetrics = this.generateMockPerformanceMetrics(partners);
    const enablementContent = this.generateMockEnablementContent();

    return {
      partners,
      deals,
      activities,
      performanceMetrics,
      enablementContent,
      aiInteractions: [],
      dashboards: [],
      selectedPartnerId: undefined,
      selectedDealId: undefined,
      currentView: 'dashboard',
      totalChannelRevenue: deals.filter(d => d.status === 'closed_won').reduce((sum, d) => sum + d.value, 0),
      activePartners: partners.filter(p => p.status === 'active').length,
      dealsPipeline: deals.filter(d => !['closed_won', 'closed_lost'].includes(d.status)).length,
      aiInsights: ['EMEA partners show 3x deal velocity', '3 partners need attention', 'Q4 revenue tracking 15% ahead'],
      filters: {
        partners: {},
        deals: {},
        dateRange: { 
          start: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000), 
          end: new Date() 
        }
      }
    };
  }

  private generateMockPartners(): Partner[] {
    const companies = [
      { name: 'TechCorp Solutions', type: 'reseller', tier: 'platinum', region: 'americas' },
      { name: 'GlobalSys International', type: 'distributor', tier: 'gold', region: 'emea' },
      { name: 'NetPro Dynamics', type: 'tech_partner', tier: 'platinum', region: 'americas' },
      { name: 'CloudFirst Technologies', type: 'reseller', tier: 'gold', region: 'apac' },
      { name: 'StartupCo Innovations', type: 'tech_partner', tier: 'silver', region: 'americas' }
    ];

    return companies.map((company, index) => ({
      id: `partner-${index + 1}`,
      name: company.name,
      email: `contact@${company.name.toLowerCase().replace(/\s+/g, '')}.com`,
      type: company.type as any,
      status: 'active' as any,
      tier: company.tier as any,
      region: company.region as any,
      country: company.region === 'americas' ? 'United States' : company.region === 'emea' ? 'United Kingdom' : 'Japan',
      website: `https://${company.name.toLowerCase().replace(/\s+/g, '')}.com`,
      companySize: 'enterprise' as any,
      industry: ['Technology'],
      specializations: ['Cloud Security'],
      certifications: [{
        name: 'Partner Certification',
        issuer: 'TechVendor',
        issueDate: new Date(),
        status: 'active'
      }],
      healthScore: 85,
      totalRevenue: 2500000,
      dealsWon: 15,
      dealsInProgress: 5,
      avgDealSize: 250000,
      avgDealVelocity: 30,
      lastActivity: new Date(),
      onboardingStatus: 'completed',
      onboardingSteps: [],
      timeToFirstDeal: 14,
      aiPredictions: [],
      riskFactors: [],
      opportunities: [],
      createdAt: new Date(),
      updatedAt: new Date()
    }));
  }

  private generateMockDeals(partners: Partner[]): Deal[] {
    const deals: Deal[] = [];
    partners.forEach((partner, index) => {
      deals.push({
        id: `deal-${index + 1}`,
        title: `Enterprise Security Deal ${index + 1}`,
        description: 'Enterprise cybersecurity solution',
        partnerId: partner.id,
        customerName: 'Acme Corporation',
        value: 500000,
        currency: 'USD',
        status: 'qualified',
        stage: 'Proposal',
        probability: 75,
        expectedCloseDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        products: ['SecureCloud Pro'],
        industry: 'Technology',
        region: partner.region,
        dealSource: 'partner_sourced',
        conflicts: [],
        attribution: [],
        aiInsights: [],
        riskFactors: [],
        recommendedActions: [],
        createdAt: new Date(),
        updatedAt: new Date()
      });
    });
    return deals;
  }

  private generateMockActivities(partners: Partner[], deals: Deal[]): Activity[] {
    return [];
  }

  private generateMockPerformanceMetrics(partners: Partner[]): PerformanceMetrics[] {
    return [];
  }

  private generateMockEnablementContent(): EnablementContent[] {
    return [];
  }

  // Public methods
  public getAppState(): AppState {
    return this.appState;
  }

  public updateAppState(updates: Partial<AppState>): void {
    this.appState = { ...this.appState, ...updates };
  }

  public getPartners(): Partner[] {
    return this.appState.partners;
  }

  public getDeals(): Deal[] {
    return this.appState.deals;
  }

  public getTotalRevenue(): number {
    return this.appState.totalChannelRevenue;
  }

  public getRevenueGrowth(): number {
    return 23; // Mock 23% growth
  }

  public generateAIResponse(query: string): MockAIResponse {
    return {
      type: 'insight',
      title: 'AI Analysis',
      content: `Based on your query "${query}", here's my analysis of the channel data.`,
      confidence: 85,
      actions: ['Review recommendations', 'Take action']
    };
  }
}

export const dataEngine = ChannelForceDataEngine.getInstance();