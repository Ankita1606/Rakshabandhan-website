document.addEventListener("DOMContentLoaded", () => {

    /* ================================
       Smooth Image Reveal
       ================================ */

    const images = document.querySelectorAll(
        'main section:nth-child(2) img'
    );

    images.forEach((img, index) => {
        img.style.opacity = "0";
        img.style.transform = "translateY(30px)";
        img.style.transition =
            "opacity 0.8s ease, transform 0.8s ease";

        setTimeout(() => {
            img.style.opacity = "1";
            img.style.transform = "translateY(0)";
        }, 150 * (index + 1));

        /*
         * If an image source is missing, show a placeholder.
         */
        img.addEventListener("error", () => {
            img.style.opacity = "1";
            img.style.transform = "translateY(0)";
            img.alt = `Add your Raksha Bandhan photo ${index + 1}`;
        });
    });


    /* ================================
       Scroll Reveal Animation
       ================================ */

    const sections = document.querySelectorAll("main section");

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("show-section");
                }

            });
        },
        {
            threshold: 0.15
        }
    );

    sections.forEach((section) => {
        section.style.opacity = "0";
        section.style.transform = "translateY(40px)";
        section.style.transition =
            "opacity 1s ease, transform 1s ease";

        observer.observe(section);
    });


    /* ================================
       Add Animation Class
       ================================ */

    const animationStyle = document.createElement("style");

    animationStyle.textContent = `
        .show-section {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;

    document.head.appendChild(animationStyle);


    /* ================================
       Click Effect on Images
       ================================ */

    images.forEach((img) => {

        img.addEventListener("click", () => {

            if (!img.src || img.getAttribute("src") === "") {
                alert(
                    "Add your favorite Raksha Bandhan photo here ❤️"
                );
                return;
            }

            img.classList.toggle("image-selected");

        });

    });


    /* ================================
       Image Selection Animation
       ================================ */

    const imageStyle = document.createElement("style");

    imageStyle.textContent = `
        .image-selected {
            transform: scale(1.05) !important;
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.25);
            transition: transform 0.3s ease,
                        box-shadow 0.3s ease;
        }
    `;

    document.head.appendChild(imageStyle);


    /* ================================
       Rakhi Heart Effect
       ================================ */

    const heart = document.querySelector("header div");

    if (heart) {

        heart.addEventListener("click", () => {

            for (let i = 0; i < 10; i++) {

                const smallHeart = document.createElement("span");

                smallHeart.innerHTML = "❤️";

                smallHeart.style.position = "fixed";
                smallHeart.style.left =
                    Math.random() * 100 + "vw";
                smallHeart.style.top = "80vh";
                smallHeart.style.fontSize =
                    Math.random() * 15 + 15 + "px";
                smallHeart.style.pointerEvents = "none";
                smallHeart.style.zIndex = "9999";
                smallHeart.style.transition =
                    "transform 2s ease, opacity 2s ease";

                document.body.appendChild(smallHeart);

                setTimeout(() => {
                    smallHeart.style.transform =
                        `translateY(-${Math.random() * 400 + 200}px)`;
                    smallHeart.style.opacity = "0";
                }, 50);

                setTimeout(() => {
                    smallHeart.remove();
                }, 2100);
            }

        });

    }


    /* ================================
       Console Message
       ================================ */

    console.log(
        "❤️ Happy Raksha Bandhan! ❤️"
    );

});