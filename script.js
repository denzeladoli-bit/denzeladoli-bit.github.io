// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

console.log("Portfolio loaded successfully!");
// ===== C++ FIREWALL SIMULATION =====
const runSimBtn = document.getElementById('run-sim');
const simOutput = document.getElementById('sim-output');

if (runSimBtn) {
    runSimBtn.addEventListener('click', () => {
        // Reset output
        simOutput.innerHTML = '';

        const lines = [
            { text: "$ ./firewall_sim", cls: "" },
            { text: "Initializing DenzelShield engine...", cls: "" },
            { text: "Scanning incoming packets...", cls: "sim-warn" },
            { text: "Detected attacker IP: 192.168.45.9", cls: "sim-warn" },
            { text: "Packet flood detected: 920 packets/sec", cls: "sim-warn" },
            { text: "Evaluating firewall rules (C++ logic)...", cls: "" },
            { text: "Result: isMalicious(ip, packets) => TRUE", cls: "" },
            { text: " Firewall engaged — traffic dropped", cls: "sim-ok" },
            { text: "ACCESS DENIED — SECURED BY DENZEL", cls: "sim-block" },
            { text: "Hosting status: SAFE • Uptime 99.9%", cls: "sim-ok" }
        ];

        let i = 0;

        const printNext = () => {
            if (i < lines.length) {
                const p = document.createElement('p');
                p.className = `sim-line ${lines[i].cls}`;
                p.textContent = lines[i].text;
                simOutput.appendChild(p);
                simOutput.scrollTop = simOutput.scrollHeight;
                i++;
                setTimeout(printNext, 550);
            }
        };

        printNext();
    });
}