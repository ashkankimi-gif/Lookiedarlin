const sections = {
    mind: {
        title: "The Mind",
        text: "Thoughts, philosophy, psychology, identity and the architecture of my thinking."
    },

    archive: {
        title: "The Archive",
        text: "Books, cinema, music, discoveries and everything worth remembering."
    },

    laboratory: {
        title: "The Laboratory",
        text: "Neuroscience, biology, engineering, mathematics and experiments."
    },

    atelier: {
        title: "The Atelier",
        text: "Fashion, art, design, materials, textures and creative ideas."
    }
};

const buttons = document.querySelectorAll("[data-section]");
const display = document.querySelector("#display");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const section = sections[button.dataset.section];

        display.innerHTML = `
            <h2>${section.title}</h2>
            <p>${section.text}</p>
        `;
    });
});
