// 一次agent任务可能处于的状态
export type RunStatus =
  "queued" | "running" | "awaiting_approval" | "paused" | "completed" | "failed" | "cancelled";

// 一次项目会话
export interface Session {
  id: string;
  workspacePath: string;
  createdAt: string;
}

// 会话中的一次任务执行
export interface Run {
  id: string;
  sessionId: string;
  prompt: string;
  status: RunStatus;
  createdAt: string;
}

// 所有事件共有的字段
interface EventBase {
  id: string;
  runId: string;
  timestamp: string;
}

// 执行过程中产生的事件
export type RunEvent =
  | (EventBase & { type: "status.changed"; status: RunStatus })
  | (EventBase & { type: "message.delta"; text: string });
