const attempts = new Map<string, number[]>();
export function checkRateLimit(key:string){const now=Date.now(),windowMs=10*60*1000,limit=5;const recent=(attempts.get(key)||[]).filter(time=>now-time<windowMs);if(recent.length>=limit)return false;recent.push(now);attempts.set(key,recent);if(attempts.size>1000)for(const [entry,times] of attempts)if(times.every(time=>now-time>=windowMs))attempts.delete(entry);return true;}

