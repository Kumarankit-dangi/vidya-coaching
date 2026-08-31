// =====================================================
// MOBILE MENU
// =====================================================

function toggleMenu() {

    const navMenu = document.getElementById("navMenu");

    navMenu.classList.toggle("open");

}


// Close mobile menu after clicking a link

document.querySelectorAll("#navMenu a").forEach(function(link) {

    link.addEventListener("click", function() {

        document
            .getElementById("navMenu")
            .classList.remove("open");

    });

});


// =====================================================
// ADMISSION MODAL
// =====================================================

function openAdmission() {

    document
        .getElementById("admissionModal")
        .classList.add("show");

}


function closeAdmission() {

    document
        .getElementById("admissionModal")
        .classList.remove("show");

}


// Close modal when clicking outside

document
    .getElementById("admissionModal")
    .addEventListener("click", function(event) {

        if (event.target === this) {

            closeAdmission();

        }

    });


// =====================================================
// COURSE ADMISSION
// =====================================================

function courseAdmission(courseName) {

    openAdmission();

    setTimeout(function() {

        alert(
            "You selected: " +
            courseName +
            "\n\nPlease fill the admission form."
        );

    }, 100);

}


// =====================================================
// ADMISSION FORM
// =====================================================

function submitAdmission(event) {

    event.preventDefault();


    const name =
        document.getElementById("studentName").value.trim();

    const phone =
        document.getElementById("studentPhone").value.trim();

    const studentClass =
        document.getElementById("studentClass").value;


    if (
        name === "" ||
        phone === "" ||
        studentClass === ""
    ) {

        alert("Please fill all details.");

        return;

    }


    alert(
        "Admission enquiry submitted successfully! 🎓\n\n" +
        "Student: " + name + "\n" +
        "Class: " + studentClass + "\n\n" +
        "Our team will contact you soon."
    );


    document
        .querySelector("#admissionModal form")
        .reset();


    closeAdmission();

}


// =====================================================
// CONTACT FORM
// =====================================================

function submitContact(event) {

    event.preventDefault();


    const name =
        document
            .getElementById("contactName")
            .value
            .trim();


    alert(
        "Thank you, " +
        name +
        "! 📚\n\n" +
        "Your message has been received.\n" +
        "Our team will contact you soon."
    );


    document
        .querySelector(".contact-form")
        .reset();

}


// =====================================================
// ESCAPE KEY
// =====================================================

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeAdmission();

    }

});


// =====================================================
// NAVBAR SHADOW ON SCROLL
// =====================================================

window.addEventListener("scroll", function() {

    const navbar =
        document.querySelector(".navbar");


    if (window.scrollY > 20) {

        navbar.style.boxShadow =
            "0 5px 20px rgba(20, 40, 80, 0.06)";

    }

    else {

        navbar.style.boxShadow = "none";

    }

});


// =====================================================
// SIMPLE SCROLL ANIMATION
// =====================================================

const animatedItems =
    document.querySelectorAll(
        ".course-card, .teacher-card, .feature, .stat"
    );


const observer =
    new IntersectionObserver(
        function(entries) {

            entries.forEach(function(entry) {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";

                }

            });

        },
        {
            threshold: 0.15
        }
    );


animatedItems.forEach(function(item) {

    item.style.opacity = "0";

    item.style.transform =
        "translateY(20px)";

    item.style.transition =
        "opacity 0.5s ease, transform 0.5s ease";

    observer.observe(item);

});