// Learning centre: filter controls, paper cards and publisher collections.
const $ = id => document.getElementById(id);
const fields = ['grade', 'subject', 'year', 'term'];
const options = {
    grade: Array.from({ length: 12 }, (_, i) => i + 1),
    subject: [...new Set(papers.map(p => p.subject))].sort(),
    year: [...new Set(papers.map(p => p.year))].sort((a, b) => b - a),
    term: [...new Set(papers.map(p => p.term))].sort()
};

const ec = 'https://www.ecexams.co.za/ExaminationPapers.htm';
const ana = 'https://www.education.gov.za/Curriculum/AnnualNationalAssessments.aspx';
const wced = 'https://wcedeportal.westerncape.gov.za/school-based-assessment-exemplars';
const nsc = 'https://www.education.gov.za/Curriculum/NationalSeniorCertificate%28NSC%29Examinations/NSCPastExaminationpapers.aspx';

function populateFilters() {
    for (const key of fields) {
        for (const value of options[key]) {
            $(key).add(new Option(key === 'grade' ? 'Grade ' + value : value, value));
        }
    }
}

function link(url, label, className = 'paper-link') {
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.textContent = label + ' ↗';
    anchor.className = className;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    return anchor;
}

function card(title, meta, description) {
    const article = document.createElement('article');
    article.className = 'card paper-card';
    const badge = document.createElement('div');
    badge.className = 'num';
    badge.textContent = meta;
    const heading = document.createElement('h3');
    heading.textContent = title;
    const paragraph = document.createElement('p');
    paragraph.textContent = description;
    article.append(badge, heading, paragraph);
    return article;
}

function matchingPapers() {
    const query = $('query').value.trim().toLowerCase();
    return papers.filter(paper => {
        const matchesFilters = fields.every(key =>
            !$(key).value || String(paper[key]) === $(key).value
        );
        const searchText = `grade ${paper.grade} ${paper.subject} ${paper.year} ${paper.term} paper ${paper.paper} ${paper.source}`.toLowerCase();
        return matchesFilters && query.split(/\s+/).every(word => searchText.includes(word));
    });
}

function renderPapers() {
    const found = matchingPapers();
    $('results').replaceChildren();
    $('count').textContent = found.length + ' individual paper and memo sets found';

    for (const paper of found) {
        const article = card(
            paper.subject + ' • Paper ' + paper.paper,
            `GRADE ${paper.grade} · ${paper.year} · ${paper.term.toUpperCase()}`,
            paper.source + ' · ' + paper.format
        );
        article.append(
            link(paper.question, paper.question.endsWith('.zip') ? 'Download question paper (ZIP)' : 'Open question paper (PDF)'),
            link(paper.memo, paper.memo.endsWith('.zip') ? 'Download memorandum (ZIP)' : 'Open memorandum (PDF)')
        );
        $('results').append(article);
    }
    if (!found.length) {
        $('results').append(card('No individual papers match', 'KEEP EXPLORING', 'Try clearing a filter or browse the source collections below.'));
    }
}

function collectionLinks(grade) {
    if (grade <= 9) return [[ana, 'DBE assessment exemplars'], [wced, 'WCED assessment exemplars'], [ec, 'Provincial resource directory']];
    if (grade === 12) return [[nsc, 'DBE NSC archive'], [ec, 'Eastern Cape exam archive']];
    return [[ec, 'Eastern Cape exam archive'], [wced, 'WCED assessment exemplars']];
}

function renderCollections() {
    $('collections').replaceChildren();
    const grades = $('grade').value ? [Number($('grade').value)] : options.grade;
    for (const grade of grades) {
        const article = card('Grade ' + grade, grade <= 9 ? 'PRACTICE & EXEMPLARS' : 'EXAM COLLECTIONS', 'Browse the original publisher for additional resources. Collection contents vary.');
        for (const [url, title] of collectionLinks(grade)) {
            article.append(link(url, title));
        }
        const message = 'Hello TS Tutoring, please assist with Grade ' + grade + ' study materials.';
        article.append(link('https://wa.me/27693610757?text=' + encodeURIComponent(message), 'Request materials', 'request-link'));
        $('collections').append(article);
    }
}

function render() {
    renderPapers();
    renderCollections();
}

function resetFilters() {
    for (const key of fields) $(key).value = '';
    $('query').value = '';
    render();
}

populateFilters();
for (const key of fields) $(key).addEventListener('change', render);
$('query').addEventListener('input', render);
$('reset').addEventListener('click', resetFilters);
render();
