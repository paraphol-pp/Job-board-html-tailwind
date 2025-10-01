const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if(window.scrollY > 90) {
        navbar.classList.add('shadow-md');
    } else {
        navbar.classList.remove('shadow-md');
    }
});


document.querySelectorAll(".openJobModal").forEach(button => {
    button.addEventListener("click", () => {
        document.getElementById("jobModal").classList.remove("hidden");
    });
});

document.getElementById("closeModal").addEventListener("click", function () {
    document.getElementById("jobModal").classList.add("hidden");
});


window.addEventListener("click", function (event) {
    const modal = document.getElementById("jobModal");
    if (event.target === modal) {
        modal.classList.add("hidden");
    }
});


const openModalBtns = document.querySelectorAll('.btn-view-details');
const modal2 = document.getElementById('jobModal');
const closeModal = document.getElementById('closeModal');


const jobData = {
    software: {
        title: "Software Developer <br> Chilindo Co., Ltd.",
        location: "บางนา 01-Sep-25",
        position: "Software Developer",
        description: `
            Chilindo is looking to recruit additional software developers for our in-house team based in Bearing close to the BTS line. Under supervision of the CTO and Project Manager you will get the chance to create and maintain cool scalable software applications to support our key business processes within the Ecommerce field. The development team is consisting of both foreign and thai talent. The ideal candidate have experience within C#/.NET/ASP or similar frameworks. We are however open to applicants with experience in other OOP-languages like PHP, Ruby, Python etc.
        `,
        responsibilities: [
            "Develop high quality and well-documented applications to support our key business processes based on user requirement",
            "Investigate and implement new technologies to improve our current applications and ensuring we have the best tech-stack to make our services scalable",
            "Perform testing of ongoing development projects to ensure the code is immaculate and ready for deployment",
            "Suggest new ways to improve our development track and future projects"
        ],
        requirements: [
            "Bachelor/Master degree in Computer Science, Software Development, MIS or similar",
            "1+ years of experience in a web or software development context (Fresh grads are welcome to apply too!)",
            "Experience with C#/ASP/.NET or similar object oriented programming languages",
            "Knowledge about agile software development methodologies (SCRUM)",
            "Github/BitBucket or other repository with some well-written code and documentation",
            "Strong background in object oriented programming, understand data structures and design patterns",
            "Strong problem solving skills",
            "Unit Test/ Selenium Test/ Mocha Test"
        ],
        salary: "80,000-200,000 THB/monthly depending on skills and experience"
    },
    uiux: {
        title: "UI/UX Designer <br> Chilindo Co., Ltd.",
        location: "บางนา 01-Sep-25",
        position: "UI/UX Designer",
        description: `
            We are looking for a creative and detail-oriented UI/UX Designer to join our growing ecommerce development team. 
            You will be responsible for designing user interfaces and creating seamless user experiences for our web and mobile platforms. 
            You will collaborate closely with developers, product managers, and other designers to deliver high-quality designs.
        `,
        responsibilities: [
            "Design wireframes, mockups, and prototypes for new features and applications",
            "Conduct user research and usability testing to validate design decisions",
            "Collaborate with developers to ensure smooth implementation of designs",
            "Create and maintain a consistent design system and UI guidelines",
            "Analyze user behavior and propose design improvements"
        ],
        requirements: [
            "Bachelor’s degree in Design, Human-Computer Interaction, or related field",
            "1–3 years of experience as a UI/UX Designer (fresh grads are welcome)",
            "Proficiency in design tools such as Figma, Adobe XD, or Sketch",
            "Understanding of responsive design and accessibility standards",
            "Portfolio that demonstrates strong design and problem-solving skills",
            "Good communication skills and ability to work in cross-functional teams"
        ],
        salary: "50,000–120,000 THB/monthly depending on skills and experience"
    },
    pm: {
        title: "Project Manager <br> Chilindo Co., Ltd.",
        location: "บางนา 01-Sep-25",
        position: "Project Manager",
        description: `
            We are seeking a highly organized and proactive Project Manager to lead and oversee software and ecommerce development projects. 
            You will be responsible for planning, executing, and delivering projects on time, while ensuring communication and collaboration across all stakeholders.
        `,
        responsibilities: [
            "Plan, execute, and deliver projects within scope, time, and budget",
            "Coordinate between developers, designers, and business stakeholders",
            "Facilitate daily stand-ups, sprint planning, and retrospectives (Agile/Scrum)",
            "Monitor project progress and report to senior management",
            "Identify risks, resolve issues, and ensure project quality"
        ],
        requirements: [
            "Bachelor/Master in IT, Business Admin, or related field",
            "2–5 years of experience in project management (IT or software field preferred)",
            "KKnowledge of Agile/Scrum methodologies",
            "Strong leadership, communication, and organizational skills",
            "PMP, CSM, or other project management certifications is a plus"
        ],
        salary: "70,000–150,000 THB/monthly depending on skills and experience"
    }
};

// modal
const modal = document.getElementById("jobModal");
const modalContent = modal.querySelector(".overflow-y-auto");

// ผูกปุ่มกด
document.querySelectorAll(".btn-view-details").forEach((btn, index) => {
    btn.addEventListener("click", () => {
        let jobKey = index === 0 ? "software" : index === 1 ? "uiux" : "pm";
        let job = jobData[jobKey];

        modalContent.innerHTML = `
            <h2 class="text-2xl font-bold mb-4">${job.title}</h2>
            <p class="mb-4">${job.location}</p>
            <h2 class="text-2xl font-bold mb-4">${job.position}</h2>
            <p>${job.description}</p>
            <h2 class="text-2xl font-bold mb-4">Key responsibilities:</h2>
            ${job.responsibilities.map(r => `<p class="ml-10 mb-4">${r}</p>`).join("")}
            <h2 class="text-2xl font-bold mb-4">What we would like to see:</h2>
            ${job.requirements.map(req => `<p class="ml-10 mb-4">${req}</p>`).join("")}
            <h2 class="text-2xl font-bold mb-4">Salary range and compensation:</h2>
            <p class="mb-4">${job.salary}</p>
        `;

        modal.classList.remove("hidden");
    });
});

// ปิด modal
document.getElementById("closeModal").addEventListener("click", () => {
    modal.classList.add("hidden");
});


document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        let isValid = true;


        function showError(id, message) {
            const input = document.getElementById(id);
            let error = document.getElementById(id + "Error");
            if (!error) {
                error = document.createElement("p");
                error.id = id + "Error";
                error.className = "text-red-500 text-sm mt-1";
                input.insertAdjacentElement("afterend", error);
            }
            error.innerText = message;
            error.classList.remove("hidden");
            isValid = false;
        }


        function clearError(id) {
            const error = document.getElementById(id + "Error");
            if (error) {
                error.classList.add("hidden");
            }
        }

        const username = document.getElementById("username").value.trim();
        if (username === "") showError("username", "Username is required.");
        else clearError("username");

        const pass = document.getElementById("pass").value.trim();
        if (pass.length < 6) showError("pass", "Password must be at least 6 characters.");
        else clearError("pass");

        const fname = document.getElementById("fname").value.trim();
        if (fname === "") showError("fname", "First name is required.");
        else clearError("fname");

        const lname = document.getElementById("lname").value.trim();
        if (lname === "") showError("lname", "Last name is required.");
        else clearError("lname");

        const email = document.getElementById("email").value.trim();
        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        if (!emailPattern.test(email)) showError("email", "Please enter a valid email.");
        else clearError("email");

        const address = document.getElementById("address").value.trim();
        if (address === "") showError("address", "Address is required.");
        else clearError("address");

        const country = document.getElementById("country").value;
        if (country === "") showError("country", "Please select a country.");
        else clearError("country");

        const zip = document.getElementById("zip").value.trim();
        if (zip === "") showError("zip", "ZIP code is required.");
        else clearError("zip");

        const job = document.getElementById("job").value;
        if (job === "") showError("job", "Please select a job position.");
        else clearError("job");

        const language = document.querySelectorAll("input[name='language']:checked");
        if (language.length === 0) alert("Please select at least one language.");

        const gender = document.querySelector("input[name='gender']:checked");
        if (!gender) alert("Please select your gender.");

        if (isValid && language.length > 0 && gender) {
            alert("Form submitted successfully!");
            form.submit();
        }
    });
});
