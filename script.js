const themeButton = document.getElementById("themeButton");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeButton.textContent = "☀️";
}

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeButton.textContent = "☀️";
        localStorage.setItem("theme", "dark");
    } else {
        themeButton.textContent = "🌙";
        localStorage.setItem("theme", "light");
    }

});

const navLinks = document.querySelectorAll(".navLinks a");

const sections = document.querySelectorAll(
    "#home, #about, #skills, #projects, #contactSection"
);

const sectionObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(item) {

        if (item.isIntersecting) {

            navLinks.forEach(function(navItem) {
                navItem.classList.remove("active");
            });

            const activeLink = document.querySelector(
                '.navLinks a[href="#' + item.target.id + '"]'
            );

            if (activeLink) {
                activeLink.classList.add("active");
            }

        }

    });

}, {
    threshold: 0.3
});

sections.forEach(function(section) {
    sectionObserver.observe(section);
});

const animatedSections = document.querySelectorAll(
    ".about, .skills, .projects, .contactSection"
);

animatedSections.forEach(function(section) {
    section.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(item) {

        if (item.isIntersecting) {
            item.target.classList.add("show");
            revealObserver.unobserve(item.target);
        }

    });

}, {
    threshold: 0.15
});

animatedSections.forEach(function(section) {
    revealObserver.observe(section);
});

const topButton = document.getElementById("topButton");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        topButton.classList.add("show");
    } else {
        topButton.classList.remove("show");
    }

});

topButton.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});