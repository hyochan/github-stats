import type {PluginRow, UserPluginRow} from '../../src/types/types';
import type {PluginUser} from '../../src/utils/functions';
import {getTierName} from '../../src/utils/functions';
import {getSupabaseClient} from '../supabaseClient';

// Moved out of `src/utils/functions.ts`, which is also imported by client
// components, so the server-only Supabase client never enters a browser bundle.
export const getUserPlugins = async ({
  plugin,
  take = 20,
  dateStr = new Date().toISOString(),
}: {
  plugin: PluginRow;
  take?: number;
  dateStr?: string;
}): Promise<PluginUser[]> => {
  const supabase = getSupabaseClient();

  const {data: userPlugins}: {data: UserPluginRow[] | null} = await supabase
    .from('user_plugins')
    .select('*')
    .match({plugin_id: 'dooboo-github'})
    .order('created_at', {ascending: false})
    .lt('created_at', dateStr?.toLocaleString())
    .limit(take || 20);

  const pluginTiers = (plugin.json || []) as {tier: string; score: number}[];

  const users = (userPlugins || [])
    .filter((user) => user.github_id !== null)
    .map((user) => {
      const tierName = getTierName(user.score || 0, pluginTiers);

      return {
        login: user.login,
        githubId: user.github_id,
        score: user.score,
        avatarUrl: user.avatar_url,
        tierName,
        createdAt: user.created_at || '',
      };
    });

  return users;
};
