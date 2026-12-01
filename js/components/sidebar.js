const root = document.getElementById("sidebar-root");

root.innerHTML = `
    <div id="sidebar">
        <aside id="menu">
            <h2>Projects</h2>
            <button class="project">Project 1</button>
            <button class="project">Project 2</button>
            <button class="project">Project 3</button>
        </aside>

        <button class="toggle" id="toggle" aria-expanded="true">
            Hide
        </button>
    </div>
`;

const side = document.getElementById("sidebar");
const toggle = document.getElementById("toggle");

toggle.addEventListener("click", () => {
    const hidden = side.classList.toggle("hide");
    toggle.textContent = hidden ? "Show" : "Hide";
    toggle.setAttribute("aria-expanded", String(!hidden));
});

