import { supabase } from './supabase';
import { NewQuotePayload } from '../types/quote';

export async function fetchSegments() {
  const { data, error } = await supabase
    .from('segments')
    .select('id, name')
    .order('name');

  console.log('SEGMENTS → data:', data);
  console.log('SEGMENTS → error:', error);
  
  if (error) throw error;
  return data;
}

export async function createQuote(payload: NewQuotePayload) {
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new Error('Usuário não autenticado');
  }

  const { error } = await supabase.from('quote_requests').insert({
    buyer_id: user.id,
    ...payload,
  });

  if (error) throw error;
}

export async function getMyQuotes(userId: string) {
  console.log('SERVICE → getMyQuotes userId:', userId)
  
  const { data, error } = await supabase
    .from('quote_requests')
    .select('*')
    .eq('buyer_id', userId)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('ERRO getMyQuotes:', error)
    return []
  }

  console.log('SERVICE → data:', data)
  return data ?? []
}

