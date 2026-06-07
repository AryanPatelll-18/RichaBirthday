// Typing effect for greeting
const greetingText = "hint : its yourr bdayyyyyyy😃😃"
const greetingElement = document.querySelector('.greeting');
let charIndex = 0;

function typeGreeting() {
    if (greetingElement && charIndex < greetingText.length) {
        greetingElement.textContent += greetingText.charAt(charIndex);
        charIndex++;
        setTimeout(typeGreeting, 100);
    }
}

// Create floating elements
const floatingElements = ['😘', '✨', '🌸', '😍', '💕'];
function createFloating() {
    const element = document.createElement('div');
    element.className = 'floating';
    element.textContent = floatingElements[Math.floor(Math.random() * floatingElements.length)];
    element.style.left = Math.random() * 100 + 'vw';
    element.style.top = Math.random() * 100 + 'vh';
    element.style.fontSize = (Math.random() * 20 + 20) + 'px';
    document.body.appendChild(element);

    gsap.to(element, {
        y: -500,
        x: Math.random() * 100 - 50,
        rotation: Math.random() * 360,
        duration: Math.random() * 5 + 5,
        opacity: 1,
        ease: "none",
        onComplete: () => element.remove()
    });
}

// Initialize animations
window.addEventListener('load', () => {
    // Title animation
    gsap.to('h1', {
        opacity: 1,
        duration: 1,
        y: 20,
        ease: "bounce.out"
    });

    // Button animation
    gsap.to('.cta-button', {
        opacity: 1,
        duration: 1,
        y: -20,
        ease: "back.out"
    });

    // Start typing effect
    typeGreeting();

    // Create floating elements periodically
    setInterval(createFloating, 1000);

    // Bottom images bounce animation
    gsap.fromTo(['.bottom-left-image', '.bottom-right-image'], 
        { yPercent: 100, opacity: 0 },
        {
            yPercent: 0,
            opacity: 1,
            duration: 1.8,
            ease: "elastic.out(1, 0.6)",
            delay: 0.3,
            stagger: 0.2
        }
    );
});

// Hover effects
// Hover effects
document.querySelectorAll('.cta-button').forEach(button => {
    button.addEventListener('mouseenter', () => {
        gsap.to(button, {
            scale: 1.1,
            duration: 0.3
        });
    });

    button.addEventListener('mouseleave', () => {
        gsap.to(button, {
            scale: 1,
            duration: 0.3
        });
    });

    // Smooth page transition on click
    button.addEventListener('click', () => {
        if (button.id === 'btn-no') {
            gsap.to('body', {
                opacity: 0,
                duration: 1,
                onComplete: () => {
                    window.location.href = 'no.html';
                }
            });
        } else if (button.id === 'btn-yes') {
            // Hide the container to unload the buttons and h1 text
            document.querySelector('.container').style.display = 'none';

            // Let's create the bold text
            const bdayText = document.createElement('div');
            bdayText.innerHTML = "Thats Right Its Your BIRTHDAYYYYY";
            bdayText.style.position = "fixed";
            bdayText.style.top = "50%";
            bdayText.style.left = "50%";
            bdayText.style.transform = "translate(-50%, -50%)";
            bdayText.style.fontSize = "4rem";
            bdayText.style.fontWeight = "bold";
            bdayText.style.color = "#ff3366";
            bdayText.style.textShadow = "0 0 20px #fff, 0 0 30px #ff3366";
            bdayText.style.zIndex = "90";
            bdayText.style.textAlign = "center";
            bdayText.style.width = "100%";
            bdayText.style.pointerEvents = "none";
            bdayText.id = "bday-text-dancing";
            document.body.appendChild(bdayText);

            // Confetti explosions
            const duration = 3000;
            const animationEnd = Date.now() + duration;
            const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 80 };

            function randomInRange(min, max) {
              return Math.random() * (max - min) + min;
            }

            const interval = setInterval(function() {
              const timeLeft = animationEnd - Date.now();
              if (timeLeft <= 0) {
                return clearInterval(interval);
              }
              const particleCount = 50 * (timeLeft / duration);
              confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.9), y: Math.random() - 0.2 } }));
            }, 250);

            // Dance bottom images energetically
            gsap.to(['.bottom-left-image', '.bottom-right-image'], {
                x: "random(-30, 30)",
                y: "random(-30, 30)",
                rotation: "random(-20, 20)",
                scale: "random(0.9, 1.2)",
                duration: 0.1,
                repeat: 30, // ~3 seconds
                repeatRefresh: true
            });

            // Dance text with just slight movements
            gsap.to('#bday-text-dancing', {
                x: "random(-5, 5)",
                y: "random(-5, 5)",
                rotation: "random(-3, 3)",
                scale: "random(0.98, 1.02)",
                duration: 0.1,
                repeat: 30, // ~3 seconds
                repeatRefresh: true,
                onComplete: () => {
                    // Reset positions
                    gsap.set(['.bottom-left-image', '.bottom-right-image', '#bday-text-dancing'], {clearProps: "all"});
                    if(document.getElementById('bday-text-dancing')) {
                        document.getElementById('bday-text-dancing').style.display = 'none';
                    }
                    
                    const tl = gsap.timeline();
                    // Show the overlay (it starts at opacity 0)
                    document.getElementById('transition-overlay').style.display = 'flex';
                    
                    const sentText = document.getElementById('sentimental-text');
                    
                    const text1 = "hmmmmmm....";
                    const text2 = "Do you know why you are sooo important to me ?";
                    const text3 = "Lets see...";
                    
                    sentText.textContent = "";
                    gsap.set(sentText, { opacity: 1, y: 0 }); // ensure visible, not moved down
                    
                    const proxy1 = { length: 0 };
                    const proxy2 = { length: 0 };
                    const proxy3 = { length: 0 };
                    
                    // 1. Slowly fade in the black overlay to black out everything
                    tl.to('#transition-overlay', {
                        opacity: 1,
                        duration: 2.5,
                        ease: "power2.inOut"
                    })
                    // 2. Type in "hmmmmmm...."
                    .to(proxy1, {
                        length: text1.length,
                        duration: 1.5,
                        ease: "none",
                        onUpdate: () => {
                            sentText.textContent = text1.substring(0, Math.round(proxy1.length));
                        }
                    })
                    // 3. Wait 
                    .to({}, { duration: 1.5 })
                    // 4. Fade out "hmmmmmm...."
                    .to(sentText, {
                        opacity: 0,
                        y: -20,
                        duration: 1.5,
                        ease: "power2.in"
                    })
                    // 5. Swap text to the next sentence
                    .call(() => {
                        sentText.textContent = "";
                        gsap.set(sentText, { opacity: 1, y: 0 }); // reset position and opacity for next type in
                    })
                    // 6. Type in the sentimental text
                    .to(proxy2, {
                        length: text2.length,
                        duration: 2.5,
                        ease: "none",
                        onUpdate: () => {
                            sentText.textContent = text2.substring(0, Math.round(proxy2.length));
                        }
                    })
                    // 7. Wait
                    .to({}, { duration: 1.5 })
                    // 8. Fade out the sentimental text
                    .to(sentText, {
                        opacity: 0,
                        y: -20,
                        duration: 1.5,
                        ease: "power2.in"
                    })
                    // 9. Swap text to the final sentence
                    .call(() => {
                        sentText.textContent = "";
                        gsap.set(sentText, { opacity: 1, y: 0 }); // reset position and opacity for next type in
                    })
                    // 10. Type in "Lets see..."
                    .to(proxy3, {
                        length: text3.length,
                        duration: 1.5,
                        ease: "none",
                        onUpdate: () => {
                            sentText.textContent = text3.substring(0, Math.round(proxy3.length));
                        }
                    })
                    // 11. Wait
                    .to({}, { duration: 1 })
                    // 12. Fade to first.html
                    .add(() => {
                        window.location.href = 'first.html';
                    });
                }
            });
        }
    });
});