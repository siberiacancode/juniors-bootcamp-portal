export type TaskType = 'cars' | 'cinema' | 'delivery' | 'games' | 'pizza';
export type TaskLevel = 'junior' | 'middle' | 'senior';
export type TaskApi = 'graphQL' | 'rest';
export interface TaskSettings {
  api: TaskApi;
  level: TaskLevel;
}
