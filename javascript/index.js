window.addEventListener("DOMContentLoaded", () => {
    fetch("API/words.json")
        .then(response => response.json())
        .then(data => {
            const wordsArray = data.words;
            const random = wordsArray[Math.floor(Math.random() * wordsArray.length)];

            const text = `${random.term} : ${random.definition}`;
            const output = document.getElementById("randomword");

            // create clickable wrapper
            const anchor = document.createElement("a");
            anchor.href = random.link;
            anchor.target = "_blank";
            anchor.classList.add("wordlink");

            output.appendChild(anchor);

            // run typewriter on the anchor text
            typeWriter(anchor, text, 100);
        })
        .catch(err => {
            console.error("Error fetching word data:", err);
            document.getElementById("randomword").textContent =
                "unable to retrieve word";
        });
});

function typeWriter(element, text, speed) {
    element.innerHTML = "";
    let i = 0;

    function typing() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        }
    }

    typing();
}

// generate soft falling "s" rain
document.addEventListener("DOMContentLoaded", () => {
    const container = document.querySelector(".s-rain");

    const NUM_S = 40; // adjust density (20 = sparse, 80 = heavy)

    for (let i = 0; i < NUM_S; i++) {
        const s = document.createElement("span");
        s.textContent = "s";

        // random horizontal position
        s.style.left = Math.random() * 100 + "vw";

        // random animation duration (fall speed)
        s.style.animationDuration = 4 + Math.random() * 6 + "s";

        // random delay so they don't fall in sync
        s.style.animationDelay = Math.random() * 5 + "s";

        // random size variation for depth effect
        const size = 0.8 + Math.random() * 1;
        s.style.fontSize = size + "rem";
        s.style.opacity = (0.1 + Math.random() * 0.3).toString();

        container.appendChild(s);
    }
});


document.addEventListener("DOMContentLoaded", () => {
    const TWINKLES_PER_CYCLE = 15; // <-- increase for more frequent twinkling

    setInterval(() => {
        const cols = document.querySelectorAll(".s-col");

        for (let i = 0; i < TWINKLES_PER_CYCLE; i++) {
            const col = cols[Math.floor(Math.random() * cols.length)];
            const items = col.children;

            if (items.length === 0) continue;

            const s = items[Math.floor(Math.random() * items.length)];

            s.style.transition = "opacity 0.8s ease";
            s.style.opacity = s.style.opacity === "1" ? "0.2" : "1";
        }
    }, 400);
});

document.addEventListener("DOMContentLoaded", () => {
    const items = document.querySelectorAll(".s-col span");

    items.forEach(s => {
        s.classList.add("twinkle");
        s.style.animationDelay = Math.random() * 6 + "s"; // random offset per letter
    });
});

/* CHAOTIC S COLUMN GENERATION */
document.addEventListener("DOMContentLoaded", () => {
    const container = document.querySelector(".s-background");

    const NUM_COLS = 55;
    const MAX_ITEMS = 60;
    const MIN_ITEMS = 10;

    for (let i = 0; i < NUM_COLS; i++) {
        const col = document.createElement("div");
        col.classList.add("s-col");

        const count = Math.floor(Math.random() * (MAX_ITEMS - MIN_ITEMS)) + MIN_ITEMS;

        col.style.left = Math.random() * 100 + "vw";
        col.style.top = "-" + (Math.random() * 40) + "vh";

        const duration = 30 + Math.random() * 45;
        col.style.animation = `fall ${duration}s linear infinite`;

        for (let j = 0; j < count; j++) {
            const span = document.createElement("span");
            span.textContent = "s";

            span.style.opacity = (0.2 + Math.random() * 0.8).toFixed(2);
            col.appendChild(span);
        }

        container.appendChild(col);
    }
});

