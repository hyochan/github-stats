export const isEmptyObject = (param: any): boolean =>
  Object.keys(param).length === 0 && param.constructor === Object;

type ScoreType = {
  tierName:
    | 'Iron'
    | 'Bronze'
    | 'Silver'
    | 'Gold'
    | 'Platinum'
    | 'Master'
    | 'Diamond'
    | 'Challenger';
  score: number;
};

export const getTierName = (
  score: number,
  pluginJSON: any,
): ScoreType['tierName'] => {
  if (pluginJSON) {
    type TierType = {
      tier: string;
      score: number;
    };

    const tierJSONArray: TierType[] = JSON.parse(JSON.stringify(pluginJSON));

    const tiers = tierJSONArray.filter((el) => el.score <= score);

    return !tiers.length
      ? 'Iron'
      : (tiers[tiers.length - 1].tier as ScoreType['tierName']);
  }

  return 'Iron';
};

export type PluginUser = {
  login: string;
  githubId: string;
  score: number;
  avatarUrl: string | null;
  tierName:
    | 'Iron'
    | 'Bronze'
    | 'Silver'
    | 'Gold'
    | 'Platinum'
    | 'Master'
    | 'Diamond'
    | 'Challenger';
  createdAt: string;
};

export const getTierSvg = (tier: ScoreType['tierName']): string => {
  return tier === 'Challenger'
    ? '/assets/tier_challenger.svg'
    : tier === 'Master'
    ? '/assets/tier_master.svg'
    : tier === 'Diamond'
    ? '/assets/tier_diamond.svg'
    : tier === 'Platinum'
    ? '/assets/tier_platinum.svg'
    : tier === 'Gold'
    ? '/assets/tier_gold.svg'
    : tier === 'Silver'
    ? '/assets/tier_silver.svg'
    : tier === 'Bronze'
    ? '/assets/tier_bronze.svg'
    : '/assets/tier_iron.svg';
};
