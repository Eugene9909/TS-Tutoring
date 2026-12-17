const form = document.querySelector('#bookingForm');
if (form) {
    const grade = form.elements.grade;
    for (let i = 1; i <= 12; i++)
        grade.add(new Option('Grade ' + i, i));
    // Prepare a WhatsApp enquiry; no server or email delivery is involved.
    form.addEventListener('submit', event => {
        event.preventDefault();
        const data = new FormData(form);
        const message = [
            'Hello TS Tutoring, I would like to request a booking.',
            `Parent/guardian: ${data.get('parent')}`,
            `Email: ${data.get('email')}`,
            `Phone: ${data.get('phone')}`,
            `Grade: ${data.get('grade')}`,
            `Support: ${data.get('service')}`,
            `Details: ${data.get('message')}`
        ].join('\n');
        location.href = 'https://wa.me/27693610757?text=' + encodeURIComponent(message);
        document.querySelector('#status').textContent =
            'Please send the prepared message in WhatsApp to complete your enquiry.';
    });
}
// V7: whole-tile actions, keyboard-accessible native buttons.
if (form) {
    const selection = document.getElementById('tile-selection');
    const service = form.elements.service;
    const grade = form.elements.grade;
    const status = document.getElementById('status');
    const defaultStatus = status.textContent;
    let feeChoice = '', scheduleChoice = '';
    document.querySelectorAll('button.tile-action').forEach(button => {
        button.addEventListener('click', () => {
            let target = form.elements.parent;
            let message = '';
            if (button.dataset.service) {
                service.value = button.dataset.service;
                message = 'Selected support: ' + service.value;
            }
            else if (button.dataset.grades) {
                feeChoice = button.dataset.fee;
                const [min, max] = button.dataset.grades.split('-').map(Number);
                if (Number(grade.value) < min || Number(grade.value) > max)
                    grade.value = '';
                message = 'Selected fee option: ' + feeChoice + '. Please choose the learner’s grade (' + min + '–' + max + ').';
                target = grade;
            }
            else if (button.dataset.schedule) {
                scheduleChoice = button.dataset.schedule;
                message = 'Preferred schedule: ' + scheduleChoice + '. Availability is subject to confirmation.';
            }
            selection.hidden = false;
            selection.textContent = message;
            status.textContent = defaultStatus;
            document.getElementById('booking').scrollIntoView({ block: 'start' });
            target.focus({ preventScroll: true });
        });
    });
    // Capture selected options in the submitted enquiry without overwriting user notes.
    form.addEventListener('formdata', event => {
        const details = [event.formData.get('message'), feeChoice && 'Fee option: ' + feeChoice, scheduleChoice && 'Preferred schedule: ' + scheduleChoice].filter(Boolean);
        event.formData.set('message', details.join('\n'));
    });
    grade.addEventListener('change', () => {
        const chosen = document.querySelector('[data-fee="' + feeChoice + '"]');
        if (!chosen)
            return;
        const [min, max] = chosen.dataset.grades.split('-').map(Number);
        if (Number(grade.value) < min || Number(grade.value) > max) {
            feeChoice = '';
            selection.textContent = 'Fee option cleared because the selected grade is outside its range.';
        }
    });
}
