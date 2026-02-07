// public/js/tracker.js

document.addEventListener('DOMContentLoaded', () => {
    const rozaCheck = document.getElementById('rozaCheck');
    const tarawihCheck = document.getElementById('tarawihCheck');
    
    // আজকের তারিখ (যা ড্যাশবোর্ড থেকে hidden input বা meta tag হিসেবে নেওয়া ভালো, এখানে সিম্পল রাখা হলো)
    const todayDate = new Date().toISOString().split('T')[0];

    async function updateStatus(field, value, subField = null) {
        try {
            const res = await fetch('/api/tracker/update', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    date: todayDate,
                    field: field,
                    subField: subField,
                    value: value
                })
            });
            const data = await res.json();
            console.log('Tracker Updated:', data);
        } catch (err) {
            console.error('Update Failed:', err);
            alert('Something went wrong!');
        }
    }

    if(rozaCheck) {
        rozaCheck.addEventListener('change', (e) => {
            updateStatus('roza', e.target.checked);
        });
    }

    if(tarawihCheck) {
        tarawihCheck.addEventListener('change', (e) => {
            updateStatus('tarawih', e.target.checked);
        });
    }
});