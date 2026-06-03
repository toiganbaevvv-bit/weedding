document.getElementById("openInvite").addEventListener("click", () => {

    document.body.classList.add("fade-out");

    setTimeout(() => {
        window.location.href = "invite.html";
    }, 1500);

});