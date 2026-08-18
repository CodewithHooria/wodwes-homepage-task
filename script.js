function toggleFaq(button) {
    const item = button.closest('.faq-item');
    const answer = item.querySelector('.faq-answer');
    const plus = item.querySelector('.faq-plus');
    const minus = item.querySelector('.faq-minus');
    const isOpen = !answer.classList.contains('hidden');

    // close every FAQ item first
    document.querySelectorAll('.faq-item').forEach(el => {
        el.querySelector('.faq-answer').classList.add('hidden');
        el.querySelector('.faq-plus').classList.remove('hidden');
        el.querySelector('.faq-minus').classList.add('hidden');
    });

    // reopen the clicked one only if it wasn't already open
    if (!isOpen) {
        answer.classList.remove('hidden');
        plus.classList.add('hidden');
        minus.classList.remove('hidden');
    }
}