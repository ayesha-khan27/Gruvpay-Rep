document.addEventListener('DOMContentLoaded', () => {

    // 1. Sarcastic Message Rotation
    const sarcasticMessages = [
        "\"Careful bestie… your card is tired.\"",
        "\"Slow_down_shopping_queen.exe is running…\"",
        "\"Your wallet said: 'Let’s rethink.'\"",
        "\"Simulating: 'Do you really need that 5th hoodie?'\"",
        "\"Rent is due in 3 days. Just saying.\"",
        "\"I see you looking at that checkout button.\""
    ];

    const messageElement = document.querySelector('.warning-text') || document.querySelector('.sarcastic-msg');

    if (messageElement) {
        // Random message on load
        const randomMsg = sarcasticMessages[Math.floor(Math.random() * sarcasticMessages.length)];
        // Keep the structure if it has quotes already, otherwise add them if missing
        if (!randomMsg.includes('"') && !messageElement.innerText.includes('"')) {
            messageElement.innerText = `"${randomMsg}"`;
        } else {
            messageElement.innerText = randomMsg;
        }

        // Optional: Change message on click for fun
        messageElement.style.cursor = 'pointer';
        messageElement.title = "Click for another truth bomb";
        messageElement.addEventListener('click', () => {
            const newMsg = sarcasticMessages[Math.floor(Math.random() * sarcasticMessages.length)];
            messageElement.innerText = newMsg;
        });
    }


    // 2. Simple Mock Slider Interaction (if present)
    const limitBar = document.querySelector('.limit-bar');
    const limitFill = document.querySelector('.limit-fill');
    const amountText = document.querySelector('.amount');

    if (limitBar && limitFill && amountText) {
        // Just a visual effect to show "interactivity" without complex slider logic
        limitBar.style.cursor = 'crosshair';
        limitBar.title = "Visualizing budget usage";

        limitBar.addEventListener('mousemove', (e) => {
            // Calculate percentage roughly based on mouse position
            const rect = limitBar.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const width = rect.width;
            const percent = Math.min(100, Math.max(0, (x / width) * 100));

            // Update fill width visual
            // limitFill.style.width = '${percent}%'; // Uncomment to make it follow mouse hover
        });

        limitBar.addEventListener('click', (e) => {
            const rect = limitBar.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const width = rect.width;
            let percent = Math.floor((x / width) * 100);

            // Update visual
            limitFill.style.width = `${percent}%`;

            // Update text mockup
            // Assuming format "₹420 / ₹600 limit"
            const totalLimit = 600;
            const newAmount = Math.floor((percent / 100) * totalLimit);

            // This regex preserves the span structure
            const currentHTML = amountText.innerHTML;
            if (currentHTML.includes('<span>')) {
                amountText.innerHTML = `₹${newAmount} <span>/ ₹${totalLimit} limit</span>`;
            } else {
                amountText.innerText = `₹${newAmount} / ₹${totalLimit} limit`;
            }
        });
    }

    // 3. Highlight Active Navigation Link
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath) {
            link.style.color = 'var(--text-color)'; // Darker active state
            link.style.textDecoration = 'underline';
            link.style.textDecorationThickness = '2px';
            link.style.textUnderlineOffset = '4px';
        }
    });

});
