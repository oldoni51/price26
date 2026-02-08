import { supabase } from './supabase';
import { NewQuotePayload } from '../types/quote';

export async function fetchSegments() {
  const { data, error } = await supabase
    .from('segments')
    .select('id, name')
    .order('name');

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
