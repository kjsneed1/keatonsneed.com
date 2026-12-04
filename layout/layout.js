//Get Layout HTML to add content into
const layout = document.createElement("html");
const layoutPage = await fetch("/layout/layout.html");
layout.innerHTML = await layoutPage.text();
document.body.appendChild(layout);

//Easy function for linking styles to page
const linkStyle = (href) => {
    let styleLink = document.createElement("link");
    styleLink.rel = "stylesheet";
    styleLink.type = "text/css";
    styleLink.href = href;
    document.getElementsByTagName("HEAD")[0].appendChild(styleLink);
};

window.linkStyle = linkStyle;

//Add content to layout section

const contents = document.querySelector("div.important");
const contentHolder = document.getElementsByClassName("contentWidthForce")[0];

for (let c of contents.children) {
    if (c.nodeName === "SCRIPT") {
        const script = document.createElement("script");
        if (c.src !== "") {
            script.src = c.src;
        }
        script.type = c.type;
        script.text = c.text;
        script.async = c.async;

        contentHolder.appendChild(script);
    } else {
        const clone = c.cloneNode(true);
        contentHolder.appendChild(clone);
    }
}

contents.remove();

//Set nav bar links

const navButtons = document.getElementsByClassName("nav")[0].children;

document.getElementById("pageTitle").text = pageTitle;
document.getElementById("headerTitle").textContent = pageTitle;

let firstLinkId = location.pathname.split("/")[1];

if (firstLinkId === "" || firstLinkId === undefined) {
    firstLinkId = "home";
}

const firstLink = document.getElementById(firstLinkId);

firstLink.classList.add("selected");

let isWide = window.matchMedia("(min-width: 769px)");

isWide.addEventListener("change", function () {
    navWidthCheck(isWide);
});

let navOpen = isWide.matches;

const navToggle = function () {
    if (!navOpen) {
        document.getElementsByClassName("nav")[0].style.width = "166px";
        document.getElementsByClassName("nav")[0].style.borderRight =
            "1px solid var(--border)";
    } else {
        document.getElementsByClassName("nav")[0].style.width = "0px";
        document.getElementsByClassName("nav")[0].style.borderRight = "none";
    }
    navOpen = !navOpen;
};

const navToggleButton = document.getElementById("navToggleButton");
navToggleButton.addEventListener("click", navToggle);

const navWidthCheck = function (isWide) {
    if (isWide.matches) {
        if (!navOpen) {
            navToggle();
        }
    } else {
        if (navOpen) {
            navToggle();
        }
    }
};

const clickOffNav = function () {
    if (navOpen && !isWide.matches) {
        navToggle();
    }
};

const main = document.getElementById("main");
main.addEventListener("click", clickOffNav);

const setRoute = async function (route, pop = false) {
    if (!pop) {
        window.history.pushState(route, "", route);
        playSound("select");
    }

    let newContent = document.createElement("div");
    newContent.innerHTML = await (await fetch(route)).text();

    while (contentHolder.firstChild) {
        contentHolder.removeChild(contentHolder.lastChild);
    }

    const contents = newContent.querySelector("div.important");

    for (let c of contents.children) {
        if (c.nodeName === "SCRIPT") {
            const script = document.createElement("script");
            if (c.src !== "") {
                script.src = c.src;
            }
            script.type = c.type;
            script.text = c.text;
            script.async = c.async;

            contentHolder.appendChild(script);
        } else {
            const clone = c.cloneNode(true);
            contentHolder.appendChild(clone);
        }
    }

    let content = document.getElementsByClassName("content")[0];

    content.scrollTop = 0;

    contentHolder.scrollTop = 0;

    document.getElementById("pageTitle").text = pageTitle;
    document.getElementById("headerTitle").textContent = pageTitle;

    const currentSelected = document.getElementsByClassName("selected")[0];

    if (currentSelected !== undefined) {
        currentSelected.classList.remove("selected");
    }

    let linkId = location.pathname.split("/")[1];

    if (linkId === "" || linkId === undefined) {
        linkId = "home";
    }

    let link = document.getElementById(linkId);

    link.classList.add("selected");

    clickOffNav();
};

window.setRoute = setRoute;

for (let a of navButtons) {
    const href = a.href;
    a.addEventListener("click", async () => {
        await setRoute(href);
    });
    a.removeAttribute("href");
}

window.history.replaceState(location.pathname, "");

onpopstate = (event) => {
    setRoute(event.state, true);
};

//Set up sound effects and mute button
let muted = localStorage.getItem("muted") === "true" || false;

const audio = {
    select: new Audio("/sounds/select.ogg"),
    mute: new Audio("/sounds/mute.ogg"),
    unmute: new Audio("/sounds/unmute.ogg"),
    paint: new Audio("/sounds/paint.ogg"),
    lightMode: new Audio("/sounds/lightMode.ogg"),
    darkMode: new Audio("/sounds/darkMode.ogg"),
    expand: new Audio("/sounds/expand.ogg"),
    compress: new Audio("/sounds/compress.ogg"),
};

const playSound = function (sound) {
    if (!muted) {
        if (Array.isArray(audio[sound])) {
            let sChoice = Math.floor(Math.random() * audio[sound].length);

            audio[sound][sChoice].currentTime = 0;
            audio[sound][sChoice].play();
        } else {
            audio[sound].currentTime = 0;
            audio[sound].play();
        }
    }
};

const muteIcon = document.getElementById("muteIcon");

if (muted) {
    muteIcon.src = "/icons/volume-slash.svg";
}

const handleMute = function () {
    if (muted) {
        muted = false;
        playSound("unmute");
        muteIcon.src = "/icons/volume.svg";
    } else {
        playSound("mute");
        muted = true;
        muteIcon.src = "/icons/volume-slash.svg";
    }

    localStorage.setItem("muted", muted);
};

const muteButton = document.getElementById("muteButton");
muteButton.addEventListener("click", handleMute);

//Set up fullscreen button
let fullscreen = localStorage.getItem("fullscreen") === "true" || false;

const handleFullscreen = function () {
    fullscreen = !fullscreen;
    localStorage.setItem("fullscreen", fullscreen);

    if (fullscreen) {
        center.classList.add("fullscreen");
        fullscreenIcon.src = "/icons/compress.svg";
        playSound("expand");
    } else {
        center.classList.remove("fullscreen");
        fullscreenIcon.src = "/icons/expand.svg";
        playSound("compress");
    }
};
const fullscreenIcon = document.getElementById("fullscreenIcon");

const center = document.getElementsByClassName("center")[0];

if (fullscreen) {
    center.classList.add("fullscreen");
    fullscreenIcon.src = "/icons/compress.svg";
}

const fullscnreenButton = document.getElementById("fullscreenButton");
fullscnreenButton.addEventListener("click", handleFullscreen);

//Set up banner
let bannerString = btoa(document.getElementsByClassName("banner")[0].innerText);

const closeBanner = function () {
    let banner = document.getElementsByClassName("banner")[0];

    localStorage.setItem("bannerClosed", bannerString);

    banner.classList.add("closed");
};

const bannerCloseButton = document.getElementById("bannerCloseButton");
bannerCloseButton.addEventListener("click", closeBanner);

if (localStorage.getItem("bannerClosed") === bannerString) {
    closeBanner();
}

//Set up theme changer
let themeIsOpen = false;

const hideThemePopup = function () {
    themeIsOpen = false;

    const themePopup = document.getElementsByClassName("themePopup")[0];
    themePopup.classList.remove("visible");
};

const myflex = document.getElementById("myflex");
myflex.addEventListener("click", hideThemePopup);

const handleThemeOpen = function () {
    themeIsOpen = !themeIsOpen;

    const themePopup = document.getElementsByClassName("themePopup")[0];

    if (themeIsOpen) {
        themePopup.classList.add("visible");
    } else {
        themePopup.classList.remove("visible");
    }
};

const themeButton = document.getElementById("themeButton");
themeButton.addEventListener("click", handleThemeOpen);

let theme = localStorage.getItem("theme") || "theme1";

const setTheme = function (t) {
    body.classList.remove(theme);
    body.classList.add(t);

    localStorage.setItem("theme", t);

    theme = t;

    playSound("paint");
};

const themes = document.getElementsByClassName("themePuck");
for (let t of themes) {
    t.addEventListener("click", () => {
        setTheme(t.classList[1]);
    });
}

let darkTheme;
const darkThemeStorage = localStorage.getItem("darkTheme");

if (darkThemeStorage === "false") {
    darkTheme = false;
} else {
    darkTheme = true;
}

const toggleTheme = function () {
    darkTheme = !darkTheme;
    localStorage.setItem("darkTheme", darkTheme);

    if (darkTheme) {
        body.classList.remove("light");
        body.classList.add("dark");
        playSound("darkMode");
    } else {
        body.classList.remove("dark");
        body.classList.add("light");
        playSound("lightMode");
    }
};

const themeSlider = document.getElementById("themeSlider");
themeSlider.addEventListener("click", toggleTheme);

const body = document.getElementById("body");

body.classList.add(theme);

if (darkTheme) {
    body.classList.add("dark");
} else {
    body.classList.add("light");
}

//Set up muisc player

const musicPlayer = document.getElementById("musicPlayer");
const musicCurrentTime = document.getElementById("musicCurrentTime");
const musicDuration = document.getElementById("musicDuration");
const playPauseIcon = document.getElementById("playPauseIcon");
const musicTrack = document.querySelector("#musicTrack input");

let musicTimeInterval;

const playMusic = function () {
    musicPlayer.play();
    playPauseIcon.attributes.href.value = "/icons/pause.svg#pause-icon";
    musicTimeInterval = setInterval(updateMusicTime, 100);
};

const pauseMusic = function () {
    musicPlayer.pause();
    playPauseIcon.attributes.href.value = "/icons/play.svg#play-icon";
    clearInterval(musicTimeInterval);
};

const playPauseMusic = function () {
    if (musicPlayer.paused) {
        playMusic();
    } else {
        pauseMusic();
    }
};

const playPauseButton = document.getElementById("playPauseButton");
playPauseButton.addEventListener("click", playPauseMusic);

async function makeChromeSeekable() {
    var uReader = new XMLHttpRequest();
    uReader.open("GET", musicPlayer.src, true);
    uReader.responseType = "blob";
    uReader.onload = () => {
        musicPlayer.src = URL.createObjectURL(uReader.response);
        playMusic();
    };
    uReader.send();
}

const setMusicPlayer = async function (album, song) {
    musicPlayer.src = `/music/${album}/${song}.mp3`;

    const songTitle = document.getElementById("musicTitles").querySelector("b");
    const albumTitle = document
        .getElementById("musicTitles")
        .querySelector("p");

    songTitle.textContent = song;
    albumTitle.textContent = album;

    const albumImage = document.getElementById("musicBar").querySelector("img");
    albumImage.src = `/images/albumCovers/${album}.png`;

    clearInterval(musicTimeInterval);

    console.log("test");

    await makeChromeSeekable();
};

window.setMusicPlayer = setMusicPlayer;

let trackDrag = false;

const updateMusicTime = function () {
    const currentTime = Math.floor(musicPlayer.currentTime);
    const duration = Math.floor(musicPlayer.duration);
    const minutes = String(Math.floor(currentTime / 60));
    const seconds = String(currentTime % 60);

    musicCurrentTime.textContent = `${minutes}:${seconds.padStart(2, "0")}`;

    if (!trackDrag) {
        musicTrack.value = Math.floor(
            (musicPlayer.currentTime / duration) * 1000,
        );
    }
};

const setMusicDuration = function () {
    const durationTime = Math.round(musicPlayer.duration);
    const minutes = String(Math.floor(durationTime / 60));
    const seconds = String(durationTime % 60);

    musicDuration.textContent = `${minutes}:${seconds.padStart(2, "0")}`;
};

musicPlayer.addEventListener("durationchange", setMusicDuration);

musicTrack.addEventListener("change", () => {
    musicPlayer.currentTime = musicPlayer.duration * (musicTrack.value / 1000);
    updateMusicTime();
});

musicTrack.addEventListener("mousedown", () => {
    trackDrag = true;
});
musicTrack.addEventListener("mouseup", () => {
    trackDrag = false;
});
