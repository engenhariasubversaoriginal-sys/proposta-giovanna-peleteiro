export interface DeliverableItem {
  id: string;
  title: string;
  description: string;
  category: 'implantacao' | 'mensal';
  iconName: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  metricLabel: string;
  iconName: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  questionsList?: string[];
}

export interface ComparisonFeature {
  feature: string;
  antes: string;
  depois: string;
  isUpgrade: boolean;
}

export interface FlowStep {
  stepNumber: number;
  title: string;
  description: string;
  iconName: string;
  tag: string;
}
