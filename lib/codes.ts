import raw from "@/data/codes.json";

export type ActiveCode = {
  code: string;
  reward: string;
  added: string;
  sources: string[];
  consensus: string;
};

export type ExpiredCode = {
  code: string;
  reward: string;
  expired?: string;
  sources?: string[];
};

type CodesFile = { lastChecked: string; active: ActiveCode[]; expired: ExpiredCode[]; notes: string };

const data = raw as CodesFile;

export const ACTIVE_CODES: ActiveCode[] = data.active;
export const EXPIRED_CODES: ExpiredCode[] = data.expired;
export const CODES_LAST_CHECKED: string = data.lastChecked;
export const CODES_NOTES: string = data.notes;
