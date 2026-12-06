import { createContext, useCallback, useContext } from 'react'
import { db } from './model'

export type WorkspaceClient = typeof db
export const WorkspaceBackend = createContext<WorkspaceClient>(db)
export const useWorkspaceClient = () => useContext(WorkspaceBackend)
export function useWorkspaceBackend() {
  const client = useWorkspaceClient()
  const call = useCallback(async <T,>(name: string, args: Record<string, unknown> = {}): Promise<T> => {
    if (!client) throw new Error('Connect a Supabase project to use the live workspace.')
    const result = await client.rpc(name,args)
    if (result.error) throw result.error
    return result.data as T
  },[client])
  return {db:client,rpc:call}
}
