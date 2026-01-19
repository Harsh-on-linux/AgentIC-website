document.addEventListener('DOMContentLoaded', () => {
    initTerminal();
});

const terminalContent = [
    { type: 'command', text: 'npx agent-ic init' },
    { type: 'output', text: '> Initializing Agent-IC environment...' },
    { type: 'output', text: '> Connecting to neural interface...' },
    { type: 'success', text: '> Agent Ready.' },
    { type: 'command', text: 'agent-ic create-app "MyNextBigThing"' },
    { type: 'output', text: '> Analyzing request...' },
    { type: 'output', text: '> Generating implementation plan...' },
    { type: 'success', text: '> DONE! Project created in ./MyNextBigThing' }
];

async function initTerminal() {
    const terminalBody = document.getElementById('terminal-content');
    if (!terminalBody) return;

    // Create cursor
    const cursor = document.createElement('span');
    cursor.classList.add('cursor');
    terminalBody.appendChild(cursor);

    for (const line of terminalContent) {
        if (line.type === 'command') {
            await typeText(terminalBody, cursor, '$ ' + line.text, 'command-line');
            await delay(500);
        } else {
            const el = document.createElement('span');
            el.className = line.type === 'success' ? 'output-line success-line' : 'output-line';
            el.textContent = line.text;
            terminalBody.insertBefore(el, cursor);
            // Auto scroll to bottom
            terminalBody.scrollTop = terminalBody.scrollHeight;
            await delay(300);
        }
    }
}

function typeText(container, cursor, text, className) {
    return new Promise(resolve => {
        const lineEl = document.createElement('span');
        lineEl.className = className;
        container.insertBefore(lineEl, cursor);
        
        let charIndex = 0;
        
        function type() {
            if (charIndex < text.length) {
                lineEl.textContent += text.charAt(charIndex);
                charIndex++;
                container.scrollTop = container.scrollHeight;
                setTimeout(type, 50 + Math.random() * 50); // Random typing speed
            } else {
                resolve();
            }
        }
        type();
    });
}

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function copyCommand() {
    const text = "npm install -g agent-ic";
    navigator.clipboard.writeText(text).then(() => {
        const feedback = document.getElementById('copy-feedback');
        const original = feedback.textContent;
        feedback.textContent = '✅';
        
        setTimeout(() => {
            feedback.textContent = original;
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy: ', err);
    });
}
