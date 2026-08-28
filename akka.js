// ============================================
// PAGE 1 → NOTE PAGE
// ============================================

function openSurprise() {

    const welcomePage =
        document.getElementById("welcomePage");

    const notePage =
        document.getElementById("notePage");

    if (!welcomePage || !notePage) return;

    welcomePage.style.display = "none";

    notePage.style.display = "flex";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Start music
    const music =
        document.getElementById("bgMusic");

    if (music) {

        music.play().catch(function () {

            console.log(
                "Music requires user interaction."
            );

        });

    }

    createConfetti();
}



// ============================================
// BACK → PAGE 1
// ============================================

function goToWelcome() {

    const welcomePage =
        document.getElementById("welcomePage");

    const notePage =
        document.getElementById("notePage");

    if (!welcomePage || !notePage) return;

    notePage.style.display = "none";

    welcomePage.style.display = "flex";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}



// ============================================
// SORRY BUTTON
// ============================================

let sorryAttempts = 0;


function sorryClicked() {

    const button =
        document.getElementById("sorryButton");

    const message =
        document.getElementById("sorryMessage");

    if (!button || !message) return;

    sorryAttempts++;


    // FIRST 5 ATTEMPTS

    if (sorryAttempts <= 2) {

        message.innerHTML =
            "😂 Try again... catch me!";

        const x =
            Math.random() * 600 - 300;

        const y =
            Math.random() * 500 - 250;

        button.style.transform =
            `translate(${x}px, ${y}px)`;

        return;
    }


    // // ATTEMPTS 6 - 10

    // if (sorryAttempts <= 10) {

    //     message.innerHTML =
    //         "😂😂 I'm getting faster now!";

    //     const x =
    //         Math.random() * 500 - 250;

    //     const y =
    //         Math.random() * 300 - 150;

    //     button.style.transform =
    //         `translate(${x}px, ${y}px)`;

    //     return;
    // }


    // AFTER 10 ATTEMPTS

    message.innerHTML =
        "Okay okay! 😂 You caught me! ❤️";

    button.innerHTML =
        "❤️ Okay, Sorry Brother";

    button.style.transform =
        "translate(0, 0)";

    button.onclick =
        function () {

            goToMemories();

        };

}



// ============================================
// GO TO MEMORIES
// ============================================

function goToMemories() {

    const notePage =
        document.getElementById("notePage");

    const memoryPage =
        document.getElementById("memoryPage");

    if (!notePage || !memoryPage) return;

    notePage.style.display = "none";

    memoryPage.style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}



// ============================================
// BACK → NOTE PAGE
// ============================================

function goToNote() {

    const notePage =
        document.getElementById("notePage");

    const memoryPage =
        document.getElementById("memoryPage");

    if (!notePage || !memoryPage) return;

    memoryPage.style.display = "none";

    notePage.style.display = "flex";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}



// ============================================
// NO BUTTON
// ============================================

function noClicked() {

    const noButton =
        document.getElementById("noButton");

    const yesButton =
        document.getElementById("yesButton");

    const message =
        document.getElementById("yesMessage");

    if (!noButton || !yesButton || !message) return;

    message.innerHTML =
        "😂 Nice try! The NO button doesn't work! ❤️";

    noButton.style.position =
        "absolute";

    const x =
        Math.random() * 300 - 150;

    const y =
        Math.random() * 150 - 75;

    noButton.style.transform =
        `translate(${x}px, ${y}px)`;

    yesButton.style.transform =
        "scale(1.12)";

}



// ============================================
// YES BUTTON
// ============================================

function yesClicked() {

    const message =
        document.getElementById("yesMessage");

    const nextButton =
        document.getElementById(
            "memoryNextButton"
        );

    if (!message || !nextButton) return;

    message.innerHTML =
        "I knew it! 😎❤️ You definitely have to come!";

    createHeartAnimation();

    nextButton.style.display =
        "inline-block";

    setTimeout(function () {

        nextButton.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 500);

}



// ============================================
// MEMORY NEXT BUTTON → GIFT PAGE
// ============================================

function goToGifts() {

    const memoryPage =
        document.getElementById("memoryPage");

    const giftPage =
        document.getElementById("giftPage");

    if (!memoryPage || !giftPage) return;

    memoryPage.style.display =
        "none";

    giftPage.style.display =
        "flex";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}



// ============================================
// GIFT SELECTION
// ============================================

let giftSelected = false;


function chooseGift(number) {

    if (giftSelected) return;

    const result =
        document.getElementById("giftResult");

    const nextButton =
        document.getElementById(
            "giftNextButton"
        );

    const giftBoxes =
        document.querySelectorAll(
            ".gift-box"
        );

    if (!result || !nextButton) return;

    giftSelected = true;


    const giftMessages = {

        1:
            "🎁 Gift 1 selected! ❤️",

        2:
            "🎁 Gift 2 selected! 💕",

        3:
            "🎁 Gift 3 selected! 💖",

        4:
            "🎁 Gift 4 selected! 💗",

        5:
            "🎁 Gift 5 selected! 💝",

        6:
            "🎁 Gift 6 selected! 🥰"

    };


    result.innerHTML = `

        <div style="font-size:45px;">
            ❤️ 💕 💖 💗 💝
        </div>

        <br>

        <strong>
            ${giftMessages[number]}
        </strong>

        <br><br>

        No matter which gift you choose...

        <br><br>

        🎁

        <strong>
            Your Brother Is The Biggest Gift
            In Your Life! 😎❤️
        </strong>

        <br><br>

        ❤️ 💖 💕 💗 ❤️

        <br><br>

        <span style="font-size:18px;">
            Your gift is ready! 🎁❤️
        </span>

    `;


    result.style.display =
        "block";


    giftBoxes.forEach(function (box) {

        box.style.pointerEvents =
            "none";

        box.style.opacity =
            "0.6";

    });


    if (giftBoxes[number - 1]) {

        giftBoxes[number - 1].style.opacity =
            "1";

        giftBoxes[number - 1].style.transform =
            "scale(1.15)";

    }


    createHeartExplosion();


    nextButton.style.display =
        "inline-block";


    setTimeout(function () {

        result.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 300);

}



// ============================================
// GIFT NEXT → FINAL PAGE
// ============================================

function goToFinal() {

    const giftPage =
        document.getElementById("giftPage");

    const finalPage =
        document.getElementById("finalPage");

    if (!giftPage || !finalPage) return;

    giftPage.style.display =
        "none";

    finalPage.style.display =
        "flex";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}



// ============================================
// CONFETTI
// ============================================

function createConfetti() {

    const symbols = [

        "❤️",
        "💕",
        "💖",
        "💗",
        "🌸",
        "✨"

    ];


    for (let i = 0; i < 70; i++) {

        const item =
            document.createElement("div");

        item.innerHTML =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];

        item.style.position =
            "fixed";

        item.style.left =
            Math.random() * 100 + "vw";

        item.style.top =
            "-30px";

        item.style.fontSize =
            Math.random() * 20 + 10 + "px";

        item.style.zIndex =
            "9999";

        item.style.pointerEvents =
            "none";

        document.body.appendChild(item);


        const animation =
            item.animate(

                [

                    {
                        transform:
                            "translateY(0) rotate(0deg)",

                        opacity: 1
                    },

                    {
                        transform:
                            "translateY(110vh) rotate(360deg)",

                        opacity: 0
                    }

                ],

                {

                    duration:
                        Math.random() * 3000 + 2000,

                    easing:
                        "linear"

                }

            );


        animation.onfinish =
            function () {

                item.remove();

            };

    }

}



// ============================================
// HEART EXPLOSION
// ============================================

function createHeartExplosion() {

    const hearts = [

        "❤️",
        "💕",
        "💖",
        "💗",
        "💝"

    ];


    for (let i = 0; i < 45; i++) {

        const heart =
            document.createElement("div");

        heart.className =
            "heart-animation";

        heart.innerHTML =
            hearts[
                Math.floor(
                    Math.random() *
                    hearts.length
                )
            ];

        heart.style.left =
            "50%";

        heart.style.top =
            "50%";

        document.body.appendChild(
            heart
        );


        const x =
            (Math.random() - 0.5) * 800;

        const y =
            (Math.random() - 0.5) * 800;


        const animation =
            heart.animate(

                [

                    {

                        transform:
                            "translate(-50%, -50%) scale(0)",

                        opacity: 1

                    },

                    {

                        transform:
                            `translate(${x}px, ${y}px) scale(1.5)`,

                        opacity: 0

                    }

                ],

                {

                    duration:
                        2000,

                    easing:
                        "ease-out"

                }

            );


        animation.onfinish =
            function () {

                heart.remove();

            };

    }

}



// ============================================
// SMALL HEART ANIMATION
// ============================================

function createHeartAnimation() {

    const hearts = [

        "❤️",
        "💕",
        "💖"

    ];


    for (let i = 0; i < 20; i++) {

        const heart =
            document.createElement("div");

        heart.className =
            "heart-animation";

        heart.innerHTML =
            hearts[
                Math.floor(
                    Math.random() *
                    hearts.length
                )
            ];

        heart.style.left =
            Math.random() * 100 + "vw";

        heart.style.top =
            "100vh";

        document.body.appendChild(
            heart
        );


        const animation =
            heart.animate(

                [

                    {

                        transform:
                            "translateY(0)",

                        opacity: 1

                    },

                    {

                        transform:
                            "translateY(-100vh)",

                        opacity: 0

                    }

                ],

                {

                    duration:
                        Math.random() * 2000 + 1500,

                    easing:
                        "ease-out"

                }

            );


        animation.onfinish =
            function () {

                heart.remove();

            };

    }

}