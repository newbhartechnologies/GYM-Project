export default {
  async scheduled(_event, env) {
    if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) {
      throw new Error('Supabase server configuration is required for renewal reminders.')
    }
    const endpoint = new URL('/rest/v1/rpc/enqueue_renewal_reminders',env.SUPABASE_URL)
    if (endpoint.protocol !== 'https:') throw new Error('The Supabase Worker endpoint must use HTTPS.')
    const key = env.SUPABASE_SERVICE_ROLE_KEY
    const response = await fetch(endpoint,{
      method:'POST',
      headers:{ apikey:key, Authorization:'Bearer ' + key, 'Content-Type':'application/json' },
      body:'{}',
    })
    if (!response.ok) throw new Error('Renewal reminder job failed with HTTP ' + response.status)
    console.log('Renewal reminders created',await response.json())
  },
}
