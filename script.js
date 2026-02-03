document.addEventListener('DOMContentLoaded', () => {
    const body = document.getElementById('body');
    const modal = document.getElementById('custom-modal');
    const canvas = document.getElementById('lightning-canvas');
    const ctx = canvas.getContext('2d');
    let userChoice = "";
    let noCount = 0;

    const darlamaSorulari = [
        "Emin misin? Bak son karar mı? 🤔",
        "Gerçekten bunu mu istiyorsun Nisa? 🤨",
        "Trip atmak seni yormadı mı be? 😩",
        "Bak panda ve ayıcıklar çok üzgün şu an... 🐼😭",
        "Dostluk bu kadar ucuz mu yani? 💔",
        "Sana son bir şans daha veriyorum, iyi düşün... ⏳",
        "Hala mı hayır? İnadın batsın! 😤",
        "Bak birazdan canavarlar gelmeye başlayacak, korkma? 👻",
        "Son 2 soru... Vazgeçmek için hala vaktin var. 🛑",
        "TAMAM LAN! Gerçekten hayır mı? (Son kez soruyorum) 🔥"
    ];

    // Formspree Bildirim Fonksiyonu
    function sendToFormspree(status) {
        fetch('https://formspree.io/f/xjgowgvr', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                nisa_karar: status,
                mesaj: status === "EVET" ? "Nisa barıştı! ✨" : "Nisa 10 kere hayır dedi, hala tripte! 👹",
                tarih: new Date().toLocaleString()
            })
        });
    }

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    setInterval(() => {
        document.getElementById('clock').innerText = new Date().toLocaleTimeString();
    }, 1000);

    document.getElementById('start-btn').onclick = () => {
        document.getElementById('step-1').classList.add('hidden');
        document.getElementById('step-2').classList.remove('hidden');
    };

    document.getElementById('yes-trigger').onclick = () => {
        userChoice = "EVET";
        document.getElementById('modal-text').innerText = "Valla mı? Barışıyor muyuz? ✨";
        modal.classList.remove('modal-hidden');
    };

    document.getElementById('no-trigger').onclick = () => {
        noCount = 0;
        userChoice = "HAYIR_SORGUSU";
        document.getElementById('modal-text').innerText = darlamaSorulari[noCount];
        modal.classList.remove('modal-hidden');
    };

    document.getElementById('modal-cancel').onclick = () => modal.classList.add('modal-hidden');

    document.getElementById('modal-confirm').onclick = () => {
        if (userChoice === "EVET") {
            modal.classList.add('modal-hidden');
            sendToFormspree("EVET"); // Mail gönder
            executeFinalStep("EVET");
        } 
        else if (userChoice === "HAYIR_SORGUSU") {
            if (noCount === darlamaSorulari.length - 1) {
                // Son sorudayken "Kesin Kararım" dediyse
                modal.classList.add('modal-hidden');
                sendToFormspree("HAYIR"); // Mail gönder
                executeFinalStep("HAYIR");
            } else {
                noCount++;
                document.getElementById('modal-text').innerText = darlamaSorulari[noCount];
            }
        }
    };

    function executeFinalStep(answer) {
        document.getElementById('step-2').classList.add('hidden');
        document.getElementById('step-3').classList.remove('hidden');

        if (answer === 'EVET') {
            body.classList.add('bg-yes');
            document.getElementById('final-title').innerText = "Teşekkür ederim NİSA! 🤜🤛";
            document.getElementById('final-response').innerText = "Küslüğümüzü bitirdiğin için sağolll. Panda ve ayıcıklar senin için yağıyor. ✨🩰";
            startRain(['🐼', '🧸', '❄️', '✨', '🤜', '🤛', '🩰', '˚˖𓍢', '🦢', '✧˚.', '🎀',
                '☁️', '🫧', '🌸', '🌷', '🦋', '🤍', '⋆𐙚₊˚⊹', '𓍢ִ໋🌷͙֒', '🐰', '🍓', '🍰', 'ʚɞ'
            ]);  
        } else {        
            body.classList.add('bg-no');
            document.getElementById('final-title').innerText = "TRİPTE SON LEVEL... 💀";
            document.getElementById('final-response').innerText = "Olsun... Sen yine de ben küs değilim. Bence barışmalıyız. Ama kanlı şölen başlasın! 😂🩸";
            startLightning();
            startMonsters();
            startBloodSplatter();
        }
    }

    // --- Efekt Fonksiyonları (Rain, Monster, Blood, Lightning) ---
    function startRain(items) {
        setInterval(() => {
            const el = document.createElement('div');
            el.className = 'floating';
            el.innerHTML = items[Math.floor(Math.random() * items.length)];
            el.style.left = Math.random() * 95 + 'vw';
            document.getElementById('effect-layer').appendChild(el);
            setTimeout(() => el.remove(), 4000);
        }, 150);
    }

    function startMonsters() {
        const monsters = ['👹', '💀', '👹','👹', '🧟','🧟', '☠︎︎','🕸','𖤐','⚰️','🕷','𖤐','⚰️','🕷'];
        setInterval(() => {
            const m = document.createElement('div');
            m.className = 'monster';
            m.innerHTML = monsters[Math.floor(Math.random() * monsters.length)];
            m.style.left = Math.random() * 85 + 'vw';
            m.style.top = Math.random() * 85 + 'vh';
            document.getElementById('monster-layer').appendChild(m);
            setTimeout(() => m.remove(), 2500);
        }, 700);
    }

    function startBloodSplatter() {
        setInterval(() => {
            const splatter = document.createElement('div');
            splatter.className = 'blood-splatter';
            const size = 60 + Math.random() * 140;
            splatter.style.width = size + 'px';
            splatter.style.height = size + 'px';
            splatter.style.left = Math.random() * window.innerWidth + 'px';
            splatter.style.top = Math.random() * window.innerHeight + 'px';
            document.getElementById('effect-layer').appendChild(splatter);
            setTimeout(() => splatter.remove(), 2000);
        }, 350);
    }

    function startLightning() {
        setInterval(() => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            if (Math.random() > 0.8) {
                ctx.strokeStyle = '#fff'; ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.moveTo(Math.random() * canvas.width, 0);
                ctx.lineTo(Math.random() * canvas.width, canvas.height);
                ctx.stroke();
                setTimeout(() => ctx.clearRect(0, 0, canvas.width, canvas.height), 60);
            }
        }, 150);
    }
});