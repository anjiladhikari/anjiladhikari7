// Reads and updates the visitor count kept by the Google Apps Script in /google-apps-script
const API_URL = import.meta.env.VITE_VISITOR_COUNTER_URL;

// Only the live site records visits; anywhere else the count is read and left alone
const LIVE_HOSTS = ['anjiladhikari.com.np', 'www.anjiladhikari.com.np'];

// Holds this tab's visit id until the visit is confirmed, then COUNTED
const STORAGE_KEY = 'visitor-count';
const COUNTED = 'counted';

const load = () => {
    try {
        return sessionStorage.getItem(STORAGE_KEY);
    } catch {
        return null;
    }
};

const save = (value) => {
    try {
        sessionStorage.setItem(STORAGE_KEY, value);
    } catch {
        // Storage is blocked: the visit still counts, but a refresh can count again
    }
};

const createId = () =>
    Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, '0')).join('');

const request = async (options) => {
    if (!API_URL) throw new Error('VITE_VISITOR_COUNTER_URL is not set');
    const response = await fetch(API_URL, {
        cache: 'no-store',
        credentials: 'omit',
        signal: AbortSignal.timeout(10000),
        ...options,
    });
    const data = await response.json();
    if (data?.success !== true || !Number.isSafeInteger(data.views) || data.views < 1) {
        throw new Error('Visitor count unavailable');
    }
    return data.views;
};

// Re-sends the same id until it is confirmed, so a refresh or a lost reply is never counted twice
const recordVisit = async () => {
    const id = load() || createId();
    save(id);
    const views = await request({ method: 'POST', body: id, keepalive: true });
    save(COUNTED);
    return views;
};

const fetchCount = () => {
    if (!LIVE_HOSTS.includes(window.location.hostname) || load() === COUNTED) return request();
    return recordVisit().catch(() => request());
};

// Shared by every mount, so one page load never records more than one visit
let count;
export const getVisitorCount = () => (count ??= fetchCount());
