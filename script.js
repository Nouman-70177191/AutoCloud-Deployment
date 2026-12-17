function showVersion() {
    const version = document.getElementById("version").textContent;

    document.getElementById("versionMessage").textContent =
        "Current application version: " + version;
}

document.getElementById("year").textContent =
    new Date().getFullYear();
