// KODE RAHASIA
function checkCode(code) {
    const message = document.getElementById("code-message");

    if (code === "281225") {
        message.textContent = "Yeay! You found it ♡";

        setTimeout(() => {
            showPage("welcome-page");
        }, 800);

    } else {
        message.textContent = "Hmm, coba ingat-ingat lagi yaa ♡";
    }
}

// PINDAH HALAMAN
function showPage(pageId) {
    const pages = document.querySelectorAll(".page");

    pages.forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// KEJUTAN TERAKHIR
function openLetter() {
    const letter = document.getElementById("birthday-letter");

    letter.style.display = "block";
    letter.classList.remove("show-letter");

    void letter.offsetWidth;

    letter.classList.add("show-letter");

    letter.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}
function openPhoto(photo) {
    const modal = document.getElementById("photo-modal");
    const expandedPhoto = document.getElementById("expanded-photo");

    expandedPhoto.src = photo.src;
    modal.style.display = "flex";
}

function closePhoto() {
    document.getElementById("photo-modal").style.display = "none";
}