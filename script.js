const video = document.getElementById('video');
const play = document.getElementById('play');
const stop = document.getElementById('stop');
const progress = document.getElementById('progress');
const timestamp = document.getElementById('timestamp');

// There is an article that shows effective tricks for the custom player.
// I did not use them, but they are must read! It has more features!
// https://www.cincopa.com/learn/building-a-custom-player-from-scratch-with-vanilla-js

// Play and Pause video
function toggleVideoStatus() {
    if (video.paused) {
        video.play();
    } else {
        video.pause();
    }
}

// Update Play/Pause icon
function updatePlayIcon() {
    if (video.paused) {
        play.innerHTML = '<i class="fa fa-play fa-2x"></i>';
    } else {
        play.innerHTML = '<i class="fa fa-pause fa-2x"></i>';    
    }
}

// Update progress and timestamp
function updateProgress() {
    progress.value = (video.currentTime / video.duration) * 100;  /* The progress bar as a percentage of a video duration */

    // Get minutes
    let mins = Math.floor(video.currentTime / 60);
    if (mins < 10) {
        mins = '0' + String(mins);
    }

    // Get seconds
    let seconds = Math.floor(video.currentTime % 60);    /* Modulus operator - remainder of 60 for seconds */
    if (seconds < 10) {
        seconds = '0' + String(seconds);
    }

    timestamp.innerHTML = `${mins}:${seconds}`;
}

// Set video time to progress
function setVideoProgress() {
    video.currentTime = (+progress.value * video.duration) / 100;  /* Make sure progress.value is a number. It is a value [0..100] so that if we multiply it to duration and divide by 100, we get the time of video */
}

// Stop video
function stopVideo() {
    video.currentTime = 0;
    video.pause();
}

// Event listeners
video.addEventListener('click', toggleVideoStatus);  /* Pause video if playing, and play if paused */
video.addEventListener('pause', updatePlayIcon);
video.addEventListener('play', updatePlayIcon);

progress.addEventListener('change', setVideoProgress); /* Because input is a range - progress*/

video.addEventListener('timeupdate', updateProgress); /* Time passes and this is the event */

play.addEventListener('click', toggleVideoStatus);

stop.addEventListener('click', stopVideo);





