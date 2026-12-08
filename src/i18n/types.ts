import type { EmergencyContact, EvidenceLayer, MentalModelItem } from '../data/emergency';
import type { ScenarioPlaybook } from '../data/scenarios';
import type { SafetyTool, ToolCategory } from '../data/tools';
import type { ChecklistItem } from '../data/checklist';
import type { LegalRow, RedFlagItem, MythCheckItem } from '../data/lawAndMyths';

export type Lang = 'en' | 'de';

export interface SiteBundle {
  ui: Record<string, string>;
  emergencyContacts: EmergencyContact[];
  evidenceLayers: EvidenceLayer[];
  coreHabits: MentalModelItem[];
  esdPrinciples: MentalModelItem[];
  bystander5ds: MentalModelItem[];
  scenarios: ScenarioPlaybook[];
  toolCategories: { id: 'all' | 'top' | ToolCategory; label: string }[];
  tools: SafetyTool[];
  checklistGroups: { id: ChecklistItem['group']; title: string; subtitle: string }[];
  checklistItems: ChecklistItem[];
  lawRows: LegalRow[];
  travelRules: { title: string; detail: string }[];
  doNotBuy: RedFlagItem[];
  myths: MythCheckItem[];
}
