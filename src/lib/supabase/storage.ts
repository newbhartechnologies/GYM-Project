import { createClient } from './client'

export async function uploadGymAsset(bucket: string, path: string, file: File) {
  const supabase = createClient()
  if (!supabase) {
    throw new Error('Supabase Storage is not configured. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.')
  }

  const { data, error } = await supabase.storage.from(bucket).upload(path, file, {
    upsert: true,
    contentType: file.type,
  })

  if (error) throw error

  const { data: publicUrlData } = supabase.storage.from(bucket).getPublicUrl(data.path)
  return { path: data.path, publicUrl: publicUrlData.publicUrl }
}

export async function deleteGymAsset(bucket: string, path: string) {
  const supabase = createClient()
  if (!supabase) {
    throw new Error('Supabase Storage is not configured.')
  }
  const { error } = await supabase.storage.from(bucket).remove([path])
  if (error) throw error
}
