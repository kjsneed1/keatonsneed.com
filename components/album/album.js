if (window.linkStyle) {
    window.linkStyle("/components/album/album.css");
}

for (let a of document.getElementsByClassName("album")) {
    const albumName = a.querySelector("h1").textContent;

    const songs = a.querySelectorAll("li");

    for (let s of songs) {
        const songName = s.querySelector("b").textContent;

        s.addEventListener("click", () =>
            window.setMusicPlayer(albumName, songName),
        );
    }
}
