const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");
const songName = document.getElementById("song-name");
const bannerImage = document.getElementById("banner-img");

let songs = [];
let songIndex = 0;
let isPlaying = false;

async function loadSongs() {
  songs = await window.musicAPI.getSongs();
  console.log(songs);

  songIndex = 0;
  loadSong(songs[songIndex]);
}

function loadSong(song) {
  songName.textContent = song.name;
  audio.src = `file://${song.fullPath.replace(/\\/g, "/")}`;
}

function playSong() {
  audio.play();
  isPlaying = true;
  playBtn.textContent = "⏸";
  bannerImage.style.animationPlayState = "running";
}

function pauseSong() {
  audio.pause();
  isPlaying = false;
  playBtn.textContent = "▶";
  bannerImage.style.animationPlayState = "paused";
}

playBtn.onclick = () => {
  isPlaying ? pauseSong() : playSong();
};

prevBtn.onclick = () => {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
};

nextBtn.onclick = () => {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
};

audio.ontimeupdate = () => {
  progress.value = (audio.currentTime / audio.duration) * 100 || 0;
};

progress.oninput = () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
};

loadSongs();
