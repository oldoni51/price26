import { supabase } from './supabase';

export async function fetchQuoteSummary() {
  const { data, error } = await supabase
    .from('quote_requests')
    .select('status');

  if (error) throw error;

  const summary = data.reduce<Record<string, number>>((acc, item) => {
    acc[item.status] = (acc[item.status] || 0) + 1;
    return acc;
  }, {});

  return summary;
}

export async function fetchLatestQuotes() {
  const { data, error } = await supabase
    .from('quote_requests')
    .select('id, title, status, created_at')
    .order('created_at', { ascending: false })
    .limit(5);

  if (error) throw error;
  return data;
}
