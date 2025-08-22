export interface WebSocketMessage {
  client_id?: string,

  context?:any,
  created_at?:any,
  done?: boolean,
  step?: string,
  done_reason?: any,
  eval_count?: number,
  eval_duration?: number,
  load_duration?: number,
  model?: any,
  prompt_eval_count?: number,
  prompt_eval_duration?: number,
  query_id?: string,
  response?: string,
  total_duration?: number,
}
