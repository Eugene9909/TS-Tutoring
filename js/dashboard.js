(() => {
    const $ = id => document.getElementById(id);
    const metrics = [['visits', 'Website visits'], ['views', 'Page views'], ['whatsapp', 'WhatsApp clicks / opens'], ['enquiries', 'Enquiry form attempts'], ['resources', 'Paper / memo link clicks']];
    function dateKeys(count) {
        return Array.from({ length: count }, (_, i) => {
            const day = new Date();
            day.setDate(day.getDate() - count + i + 1);
            return day.toLocaleDateString('en-CA');
        });
    }
    function render() {
        const demo = $('mode').value === 'demo';
        const dates = dateKeys(Number($('period').value));
        const local = window.TSReviewAnalytics.read();
        const rows = dates.map((day, i) => {
            if (!demo) return local.days[day] || {};
            const visits = 35 + (i * 17 % 73);
            return { visits, views: visits * 2 + 12, whatsapp: 3 + i % 8, enquiries: i % 5, resources: 12 + i % 14 };
        });
        const sum = key => rows.reduce((total, row) => total + (row[key] || 0), 0);
        $('notice').textContent = demo ? 'DEMO DATA — fictional figures for design review, not actual website traffic.' : 'LOCAL REVIEW — counts only activity in this browser on the same site origin. Not global visitor statistics.';
        $('metrics').replaceChildren();
        for (const [key, label] of metrics) {
            const card = document.createElement('article'); card.className = 'dash-metric';
            const name = document.createElement('span'); name.textContent = label;
            const value = document.createElement('strong'); value.textContent = sum(key).toLocaleString('en-ZA');
            card.append(name, value); $('metrics').append(card);
        }
        $('trend').replaceChildren();
        const max = Math.max(1, ...rows.map(row => row.visits || 0));
        rows.forEach((row, i) => {
            const count = row.visits || 0;
            const item = document.createElement('div'); item.className = 'trend-item';
            item.title = `${dates[i]}: ${count} visits`;
            const bar = document.createElement('div'); bar.className = 'trend-bar'; bar.style.height = `${count / max * 82}%`;
            const label = document.createElement('small'); label.textContent = dates.length <= 7 || i % 7 === 0 ? dates[i].slice(-2) : ' ';
            if (dates.length <= 7) { const number = document.createElement('small'); number.textContent = count; item.append(number); }
            item.append(bar, label); $('trend').append(item);
        });
        const pages = demo ? [['Home', Math.round(sum('views') * .62)], ['Learning centre', sum('views') - Math.round(sum('views') * .62)]] : Object.entries(rows.reduce((totals, row) => {
            for (const [name, count] of Object.entries(row.pages || {})) totals[name] = (totals[name] || 0) + count;
            return totals;
        }, { Home: 0, "Learning centre": 0 }));
        $('pages').replaceChildren();
        const total = pages.reduce((n, p) => n + p[1], 0) || 1;
        for (const [name, count] of pages) {
            const row = document.createElement('div'); row.className = 'page-row';
            const label = document.createElement('div'); label.className = 'page-label';
            const text = document.createElement('span'); text.textContent = name;
            const value = document.createElement('strong'); value.textContent = count;
            label.append(text, value);
            const track = document.createElement('div'); track.className = 'page-track';
            const fill = document.createElement('div'); fill.className = 'page-fill'; fill.style.width = `${count / total * 100}%`;
            track.append(fill); row.append(label, track); $('pages').append(row);
        }
    }
    ['mode', 'period'].forEach(id => $(id).addEventListener('change', render));
    $('refresh').addEventListener('click', render);
    render();
})();
