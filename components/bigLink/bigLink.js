if (window.linkStyle) {
    window.linkStyle("/components/bigLink/bigLink.css");
}

for (let b of document.getElementsByClassName("bigLink")) {
    const href = b.href;
    b.addEventListener("click", async () => {
        await window.setRoute(href);
    });
    b.removeAttribute("href");
}
