// Review-only counters: browser-local, aggregate events, no personal information.
(() => {
    const key = 'ts-review-analytics-v1';
    const today = () => new Date().toLocaleDateString('en-CA');
    const empty = () => ({ days: {}, pages: {} });
    function read() {
        try { return JSON.parse(localStorage.getItem(key)) || empty(); }
        catch { return empty(); }
    }
    function record(event, page) {
        const data = read();
        const date = today();
        data.days[date] ||= {};
        data.days[date][event] = (data.days[date][event] || 0) + 1;
        if (page) {
            data.days[date].pages ||= {};
            data.days[date].pages[page] = (data.days[date].pages[page] || 0) + 1;
        }
        try { localStorage.setItem(key, JSON.stringify(data)); } catch { /* Storage may be blocked. */ }
    }
    window.TSReviewAnalytics = { read, record, today };
    if (document.body.dataset.analytics !== 'public') return;
    try {
        if (!sessionStorage.getItem('ts-review-session')) {
            sessionStorage.setItem('ts-review-session', '1');
            record('visits');
        }
    } catch { /* No session count if storage is unavailable. */ }
    record('views', document.body.dataset.page);
    document.addEventListener('click', event => {
        const link = event.target.closest('a');
        if (!link) return;
        if (link.hostname === 'wa.me') record('whatsapp');
        else if (link.classList.contains('paper-link') && /\.(pdf|zip)(?:$|[?#])/i.test(link.href)) record('resources');
    });
    document.querySelector('#bookingForm')?.addEventListener('submit', () => {
        record('enquiries');
        record('whatsapp');
    });
})();
