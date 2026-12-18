const form = document.querySelector('#bookingForm');
if (form) {
    const grade = form.elements.grade;
    for (let i = 1; i <= 12; i++) grade.add(new Option('Grade ' + i, i));
    const status = document.getElementById('status');
    const submit = form.querySelector('button[type="submit"]');
    const consent = form.querySelector('input[type="checkbox"]');
    const consentText = consent.closest('label').querySelector('span');
    consentText.textContent = 'I am the parent or guardian and agree that TS Tutoring may store these details in its Supabase database in Germany and use them to respond to my enquiry.';
    form.elements.parent.maxLength = 120;
    form.elements.parent.minLength = 2;
    form.elements.email.maxLength = 254;
    form.elements.phone.maxLength = 30;
    form.elements.phone.minLength = 7;
    form.elements.phone.pattern = '[0-9+\\(\\) \\-]+';
    form.elements.message.maxLength = 800;
    form.elements.message.placeholder = 'Please do not include sensitive learner information.';
    submit.textContent = 'Submit booking enquiry';
    status.textContent = 'Submit your enquiry to TS Tutoring. You can then continue to WhatsApp. This is not a confirmed booking.';
    let submitting = false;
    form.addEventListener('submit', async event => {
        event.preventDefault();
        if (submitting || !consent.checked || !form.reportValidity()) return;
        submitting = true;
        submit.disabled = true;
        const data = new FormData(form);
        const enquiry = {
            guardian_name: String(data.get('parent')).trim(),
            email: String(data.get('email')).trim(),
            phone: String(data.get('phone')).trim(),
            grade: Number(data.get('grade')),
            service: String(data.get('service')).trim(),
            details: String(data.get('message') || '').trim().slice(0, 1000),
            consent: consent.checked
        };
        const message = [
            'Hello TS Tutoring, I would like to request a booking.',
            'Parent/guardian: ' + enquiry.guardian_name,
            'Email: ' + enquiry.email,
            'Phone: ' + enquiry.phone,
            'Grade: ' + enquiry.grade,
            'Support: ' + enquiry.service,
            'Details: ' + enquiry.details
        ].join('\n');
        const whatsapp = document.createElement('a');
        whatsapp.href = 'https://wa.me/27693610757?text=' + encodeURIComponent(message);
        whatsapp.textContent = 'Continue to WhatsApp ↗';
        whatsapp.className = 'btn';
        status.textContent = 'Submitting your enquiry…';
        try {
            const response = await fetch('https://kbulksoaoxmzyfkxglbn.supabase.co/rest/v1/booking_enquiries', {
                method: 'POST',
                headers: {
                    apikey: 'sb_publishable_JnpI5AVJv2I2YCLZQvNIdw_oUhzUyuN',
                    'Content-Type': 'application/json',
                    Prefer: 'return=minimal'
                },
                body: JSON.stringify(enquiry),
                signal: AbortSignal.timeout(12000)
            });
            if (!response.ok) throw new Error('Booking save failed');
            status.textContent = 'Enquiry saved. TS Tutoring will contact you to confirm availability. ';
            status.append(whatsapp);
            submit.textContent = 'Enquiry submitted';
        } catch {
            status.textContent = 'We could not verify that your enquiry was saved. You can still continue to WhatsApp and send it directly. ';
            status.append(whatsapp);
            submitting = false;
            submit.disabled = false;
        }
    });
}
// Whole-tile actions, keyboard-accessible native buttons.
if (form) {
    const selection = document.getElementById('tile-selection');
    const service = form.elements.service;
    const grade = form.elements.grade;
    const status = document.getElementById('status');
    const defaultStatus = status.textContent;
    let feeChoice = '', scheduleChoice = '';
    document.querySelectorAll('button.tile-action').forEach(button => {
        button.addEventListener('click', () => {
            if (form.querySelector('button[type="submit"]').disabled) return;
            let target = form.elements.parent;
            let message = '';
            if (button.dataset.service) {
                service.value = button.dataset.service;
                message = 'Selected support: ' + service.value;
            } else if (button.dataset.grades) {
                feeChoice = button.dataset.fee;
                const [min, max] = button.dataset.grades.split('-').map(Number);
                if (Number(grade.value) < min || Number(grade.value) > max) grade.value = '';
                message = 'Selected fee option: ' + feeChoice + '. Please choose the learner’s grade (' + min + '–' + max + ').';
                target = grade;
            } else if (button.dataset.schedule) {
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
    form.addEventListener('formdata', event => {
        const details = [event.formData.get('message'), feeChoice && 'Fee option: ' + feeChoice, scheduleChoice && 'Preferred schedule: ' + scheduleChoice].filter(Boolean);
        event.formData.set('message', details.join('\n'));
    });
    grade.addEventListener('change', () => {
        const chosen = document.querySelector('[data-fee="' + feeChoice + '"]');
        if (!chosen) return;
        const [min, max] = chosen.dataset.grades.split('-').map(Number);
        if (Number(grade.value) < min || Number(grade.value) > max) {
            feeChoice = '';
            selection.textContent = 'Fee option cleared because the selected grade is outside its range.';
        }
    });
}
