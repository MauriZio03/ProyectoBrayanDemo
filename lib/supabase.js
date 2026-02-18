import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://zodtycjimxeiyydvpuwr.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpvZHR5Y2ppbXhlaXl5ZHZwdXdyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEzNzM5ODIsImV4cCI6MjA4Njk0OTk4Mn0.5YnKtT5yA5lfU9__ZArwrLhacaXb3r7SIzdPNrpUTCA'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
