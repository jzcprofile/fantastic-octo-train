console.log('Hello World!');

// basic info
const name = "Jeziah Cortez"; 
let downloadCount = 0;

// skills array (moved to top)
let skills = ["HTML", "CSS", "C++", "Cybersecurity"];

// projects (fixed to required object format)
const projects = [
    {
        title: "Portfolio Site",
        description: "Responsive site built with Flexbox, Grid, bootstrap and java script.",
        deadline: new Date("2025-12-01"),
        imageURL: "https://via.placeholder.com/300"
    },
    {
        title: "C++ Practice Stuff",
        description: "Zybooks labs from chapters 1 to 8.",
        deadline: new Date("2025-10-01"),
        imageURL: "https://via.placeholder.com/300"
    },
    {
        title: "Network Check",
        description: "Cybersecurity projects (none yet).",
        deadline: new Date("2026-06-01"),
        imageURL: "https://via.placeholder.com/300"
    }
];

// better navigation tabs
const navItems = [
    { name: "Summary", link: "#summary" },
    { name: "Education", link: "#education" },
    { name: "Projects", link: "#experience" },
    { name: "Skills", link: "#skills" },
    { name: "Contact", link: "#contact" }
];

function renderNav() {
    const navContainer = $(".navbar-nav");
    navContainer.empty();

    navItems.forEach(item => {
        navContainer.append(`
            <li class="nav-item">
                <a class="nav-link nav-scroll" href="${item.link}">${item.name}</a>
            </li>
        `);
    });
}

// greeting message
function showGreeting(userName) {
    const hour = new Date().getHours();
    let timeGreeting;

    if (hour < 12) timeGreeting = "Early day";
    else if (hour < 18) timeGreeting = "close to/or sunset ";
    else timeGreeting = "Moon's out, any stars tonight?";

    return `Good ${timeGreeting}, I'm ${userName}. Welcome to my site!`;
}

// render skills
function renderSkills() {
    $("#skills-list").empty();

    skills.forEach((skill, index) => {
        const skillCard = $(`
            <div class="col-md-3">
                <div class="card p-3 shadow-sm">
                    <span class="skill-text">${skill}</span><br>
                    <button class="btn btn-sm btn-danger mt-2 delete-btn" data-index="${index}">Delete</button>
                </div>
            </div>
        `).hide().fadeIn();

        $("#skills-list").append(skillCard);
    });
}

// add skill
function addSkill() {
    const skill = $("#skill-input").val().trim();

    if (skill === "") return;

    if (skills.includes(skill)) {
        alert("Skill already exists!");
        return;
    }

    skills.push(skill);
    $("#skill-input").val("");

    renderSkills();
}

// delete skill
$(document).on("click", ".delete-btn", function () {
    const index = $(this).data("index");

    $(this).closest(".col-md-3").slideUp(() => {
        skills.splice(index, 1);
        renderSkills();
    });
});

// edit skill
$(document).on("click", ".skill-text", function () {
    const index = $(this).parent().find(".delete-btn").data("index");
    const newSkill = prompt("Edit skill:", skills[index]);

    if (newSkill && !skills.includes(newSkill)) {
        skills[index] = newSkill.trim();
        renderSkills();
    }
});

// search
$("#skill-search").on("input", function () {
    const value = $(this).val().toLowerCase();

    const filtered = skills.filter(skill =>
        skill.toLowerCase().includes(value)
    );

    $("#skills-list").empty();

    filtered.forEach(skill => {
        $("#skills-list").append(`
            <div class="col-md-3">
                <div class="card p-3 shadow-sm">${skill}</div>
            </div>
        `);
    });
});

// render projects
function renderProjects() {
    $("#projects-container").empty();

    projects.forEach(project => {
        $("#projects-container").append(`
            <div class="col-md-4">
                <div class="card h-100 shadow-sm">
                    <img src="${project.imageURL}" class="card-img-top">
                    <div class="card-body">
                        <h5>${project.title}</h5>
                        <p>${project.description}</p>
                        <p><strong>Due:</strong> ${project.deadline.toDateString()}</p>
                    </div>
                </div>
            </div>
        `);
    });
}

// sort projects
function sortProjects() {
    projects.sort((a, b) => a.deadline - b.deadline);
    renderProjects();
}

//Smooth scrolling 
$(document).on("click", ".nav-scroll", function (e) {
    e.preventDefault();

    const target = $(this).attr("href");

    $("html, body").animate({
        scrollTop: $(target).offset().top
    }, 600);
});

// school + experience data
const educationData = [
    ["northern arizona univercity ", "Cs", "2025 ~ 2029"]
];

const experienceData = [
    ["Student", "NAU", "2025 - Now"],
    ["Personal Projects", "Self", "2025 - Now"]
];

// build a table from data
function createTable(data, headers, containerId) {
    const container = document.getElementById(containerId);

    let table = "<table class='table table-striped text-center'>";
    
    table += "<thead class='table-dark'><tr>";
    headers.forEach(h => table += `<th>${h}</th>`);
    table += "</tr></thead><tbody>";

    data.forEach(row => {
        table += "<tr>";
        row.forEach(cell => table += `<td>${cell}</td>`);
        table += "</tr>";
    });

    table += "</tbody></table>";

    container.innerHTML = table;
}

// dark mode toggle
function toggleTheme() {
    document.body.classList.toggle("dark-mode");
}

// loading I think 
$(document).ready(function () {

    $("#greeting-display").text(showGreeting(name));

    renderSkills();
    renderNav();
    renderProjects();

    createTable(educationData, ["School", "Focus", "Years"], "education-table");
    createTable(experienceData, ["What I Do", "Where", "Time"], "experience-table");

    $("#download-btn").click(function () {
        downloadCount++;
        $("#download-count").text(downloadCount);
    });

    // keyboard events moved here (fix)
    $("#skill-input").on("keydown", function (e) {
        if (e.key === "Enter") {
            addSkill();
        }

        if (e.key === "Escape") {
            $(this).val("");
        }
    });

});