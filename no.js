window.addEventListener('load', () => {
    const mainTextStr = "You really Dont know?????";
    const mainTextEl = document.getElementById('main-text');
    let mainIndex = 0;

    // Hide badam text bubble initially so it doesn't show before it's needed
    gsap.set('#badam-text', { scale: 0, transformOrigin: "bottom left" });

    // Phase 1: Typing animation for the bold exaggerated text
    function typeMainText() {
        if (mainIndex < mainTextStr.length) {
            mainTextEl.textContent += mainTextStr.charAt(mainIndex);
            mainIndex++;
            setTimeout(typeMainText, 100);
        } else {
            // Wait a little before showing images
            setTimeout(startAnimations, 500);
        }
    }

    typeMainText();

    // Phase 2: The complex GSAP animation sequence
    function startAnimations() {
        const tl = gsap.timeline();

        // Ensure elements are set to their initial states (hidden/off-screen)
        // Center image starts below
        gsap.set('.bitchy-center', { yPercent: 100, opacity: 1 }); 
        // Left image starts below-left, inclined 45deg inward
        gsap.set('.bitchy-left', { xPercent: -100, yPercent: 100, rotation: 30, opacity: 1 });
        // Right image starts below-right, inclined 45deg inward (-45deg)
        gsap.set('.bitchy-right', { xPercent: 100, yPercent: 100, rotation: -30, opacity: 1 });
        
        gsap.set('#badam-container', { yPercent: 100, opacity: 1 });

        // Step 1: Bitchy faces come up smoothly from their respective corners/bottom
        tl.to('.bitchy-face', {
            yPercent: 0,
            xPercent: 0,
            duration: 1.5,
            ease: "power2.out"
        })

            // Step 2: Bitchy faces fall out of the viewing screen back to corners after 1 second delay
            .to('.bitchy-face', {
                yPercent: 1000, // Move it far down
                xPercent: (i, target) => {
                    if (target.classList.contains('bitchy-left')) return -100;
                    if (target.classList.contains('bitchy-right')) return 100;
                    return 0;
                },
                duration: 1,
                ease: "power2.in"
            }, "+=1")
            // Hide the main text at the exact same time
            .to('#main-text', {
                opacity: 0,
                duration: 1,
                ease: "power2.in"
            }, "<")

            // Step 3: Badam image comes up smoothly
            .to('#badam-container', {
                yPercent: 0,
                duration: 1.5,
                ease: "power2.out",
                onStart: typeBadamText // Start typing simultaneously when this animation starts
            }, "+=0.2") // Add a tiny delay after the face falls
            
            // Step 4: Badam image and text falls out of viewing screen
            .to('#badam-container', {
                yPercent: 1000,
                duration: 1,
                ease: "power2.in"
            }, "+=2.5") // Wait ~2.5s (allows typing to finish + 1 second wait)

            // Step 5: Display "TRY AGAIN!!!!!"
            .set('#main-text', { textContent: "TRY AGAIN!!!!!", opacity: 0 })
            .to('#main-text', {
                opacity: 1,
                duration: 1,
                ease: "power1.inOut"
            })

            // Step 6: Fade out screen and return to index.html
            .to('body', {
                opacity: 0,
                duration: 1,
                delay: 1.5, // Read time
                onComplete: () => {
                    window.location.href = 'index.html';
                }
            });
    }

    // Typing animation for "badam khao"
    function typeBadamText() {
        const badamStr = "Ye lo badam khao yaad aa jaega";
        const badamEl = document.getElementById('badam-text');
        badamEl.style.opacity = "1"; // Show the container
        let bIndex = 0;

        function type() {
            if (bIndex < badamStr.length) {
                badamEl.textContent += badamStr.charAt(bIndex);
                bIndex++;
                setTimeout(type, 100);
            }
        }

        // Initial state for speech bubble
        gsap.set(badamEl, { scale: 0, transformOrigin: "bottom left" });
        gsap.to(badamEl, { scale: 1, duration: 0.5, ease: "back.out", onComplete: type });
    }
});
