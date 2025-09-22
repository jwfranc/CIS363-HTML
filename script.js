function lastModified() {
    var last_date = new Date(document.lastModified);
    var full_date = (last_date.getMonth() + 1) + "-" + last_date.getDate() + "-" + last_date.getFullYear();
    return full_date
}

function GetTime() {
    var last_date = new Date();
    var seconds

    if (last_date.getSeconds() < 10) {
        seconds = "0" + last_date.getSeconds();
    } else {
        seconds = last_date.getSeconds();
    }

    var last_date = new Date();
    var currTime = last_date.getHours() + ":" + String(last_date.getMinutes()).padStart(2,"0") + ":" + seconds
    return currTime
}


function playTheme() {
    var tsong = new Audio('theme_song.mp3');
    tsong.play();
}
