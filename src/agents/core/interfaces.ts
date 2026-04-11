// Core AI Agent Interfaces

export interface AgentContext {
  userId: string;
  permissions: string[];
}

export interface AgentRequest {
  query: string;
  context: AgentContext;
  metadata?: Record<string, unknown>;
}

export interface AgentResponse {
  success: boolean;
  data?: unknown;
  error?: string;
  suggestedActions?: string[];
}

export interface BaseAgent {
  id: string;
  name: string;
  description: string;
  process(request: AgentRequest): Promise<AgentResponse>;
}
