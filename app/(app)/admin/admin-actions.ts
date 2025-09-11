'use server';

import { createSupabaseAppServerClient } from "@/app/lib/supabase/server";


export const getCreatorDemands = async () => {
  const supabase = await createSupabaseAppServerClient();

  const { user } = (await supabase.auth.getUser()).data;
  if (!user) {
    return { error: 'User not found', data: null };
  }

  const { data, error } = await supabase
    .from('creator_demand')
    .select('*')
    .eq('status', 'pending');

  if (error) {
    return { error: error.message, data: null };
  }
  return { data: data, error: null };
};

export const getReports = async () => {
  const supabase = await createSupabaseAppServerClient();

  const { data, error } = await supabase
    .from('report')
    .select(
      '*, reported_by:profile!report_user_reported_by_id_fkey(*), reported_user:profile!report_user_reported_id_fkey(*)'
    )
    .eq('status', 'pending');

  if (error) {
    console.error({ error });
    return { error: error.message, data: null };
  }
  return { data: data, error: null };
};

export const updateReport = async ({
  reportId,
  is_accepting,
  user_id,
}: {
  reportId: number;
  is_accepting: boolean;
  user_id: string;
}) => {
  const supabase = await createSupabaseAppServerClient();
  const { data, error } = await supabase
    .from('report')
    .update({ status: is_accepting ? 'accepted' : 'refused' })
    .eq('id', reportId);

  if (error) {
    return { error: error.message, data: null };
  }

  if (is_accepting) {
    const { data, error } = await supabase
      .from('profile')
      .update({ is_banned: true })
      .eq('id', user_id);
    if (error) {
      return { error: error.message, data: null };
    }
  }

  return { data: data, error: null };
};

export const unBanUser = async ({ userId }: { userId: string }) => {
  const supabase = await createSupabaseAppServerClient();
  const { data, error } = await supabase
    .from('profile')
    .update({ is_banned: false })
    .eq('id', userId);

  if (error) {
    return { error: error.message, data: null };
  }

  return { data: data, error: null };
};

export const updateCreatorDemand = async ({
  demandId,
  is_accepting,
  user_id,
}: {
  demandId: number;
  is_accepting: boolean;
  user_id: string;
}) => {
  const supabase = await createSupabaseAppServerClient();

  const { data, error } = await supabase
    .from('creator_demand')
    .update({ status: is_accepting ? 'accepted' : 'refused' })
    .eq('id', demandId);

  if (error) {
    return { error: error.message, data: null };
  }

  if (is_accepting) {
    const { data, error } = await supabase
      .from('profile')
      .update({ role: 'creator' })
      .eq('id', user_id);
    if (error) {
      return { error: error.message, data: null };
    }
  }

  return { data: data, error: null };
};


export const getUsersBanned = async () => {
  const supabase = await createSupabaseAppServerClient();

  const { data, error } = await supabase
    .from('profile')
    .select('*')
    .eq('is_banned', true);

  if (error) {
    return { error: error.message, data: null };
  }

  return { data: data, error: null };
};