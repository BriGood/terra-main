// Shared by the browser (lib/privacy.ts) and the server (app/api/privacy-choice).
export const OPT_OUT_COOKIE = 'data_opt_out';
// Browsers cap cookies at 400 days.
export const OPT_OUT_MAX_AGE = 400 * 24 * 60 * 60;
