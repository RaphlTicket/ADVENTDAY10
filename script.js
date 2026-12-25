/* tut from yt below, old audio visualizer above, dont forget to combine both later on note to self */
const file = document.getElementById('file');
const audio = document.getElementById('audio');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const trackName = document.querySelector('#trackName');
const currentTime = document.querySelector('.currentTime');
const songDuration = document.querySelector('.songDuration');
const playBtn = document.querySelector('.playBtn');
const prevBtn = document.querySelector('.prevBtn');
const nextBtn = document.querySelector('.nextBtn');

const songs = [
  { trackName: 'Glue Song', src: 'music/Chloe.mp3' },
  { trackName: 'Pagtingin', src: 'music/CJ.mp3' },
  { trackName: 'Merry Christmas, Please Dont Call', src: 'music/Me.mp3' },
  { trackName: 'Abyss', src: 'music/Clif.mp3' },
  { trackName: 'When the Chips are Down', src: 'music/Ignis.mp3' },
  { trackName: 'Writing on The Wall', src: 'music/Akio.mp3' }
];

let currentMusic = 0;
let audioCtx;
let analyzer;
let data;
let currentURL;

const formatTime = (time) => {
  if (!Number.isFinite(time)) return '00:00';
  let min = Math.floor(time / 60);
  if (min < 10) min = `0${min}`;
  let sec = Math.floor(time % 60);
  if (sec < 10) sec = `0${sec}`;
  return `${min}:${sec}`;
};

const setMusic = (i) => {
  const song = songs[i];
  currentMusic = i;
  audio.src = song.src;
  trackName.textContent = song.trackName;
  currentTime.textContent = '00:00';
};

const playAudio = () => {
  audio.play().catch((err) => {
    console.error('Playback failed:', err);
  });
};

audio.addEventListener('error', () => {
  console.error('Could not load:', audio.currentSrc, audio.error);
});


audio.addEventListener('play', () => {
  if (!audioCtx) {
    audioCtx = new AudioContext();
    const source = audioCtx.createMediaElementSource(audio);
    analyzer = audioCtx.createAnalyser();
    source.connect(analyzer);
    analyzer.connect(audioCtx.destination);
    analyzer.fftSize = 1024;
    analyzer.smoothingTimeConstant = 0.2;
    data = new Uint8Array(analyzer.frequencyBinCount);
    draw();
  }
  audioCtx.resume();
  playBtn.textContent = 'Pause';
});

audio.addEventListener('pause', () => {
  playBtn.textContent = 'Play';
});

function draw() {
  requestAnimationFrame(draw);
  analyzer.getByteFrequencyData(data);
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const barWidth = centerX / data.length;
  ctx.fillStyle = 'white';

  for (let i = 0; i < data.length; i++) {
    const progress = i / (data.length - 1);
    const tilt = Math.pow(1 - progress, 4) * 0.75 + 0.25;
    const heightScale = 0.4;
    const normalized = (data[i] / 255) * tilt;
    const height = normalized * canvas.height * heightScale;
    const y = centerY - height;
    const fullHeight = height * 2;
    const w = Math.max(1, barWidth - 1);

    ctx.fillRect(centerX + i * barWidth, y, w, fullHeight);
    ctx.fillRect(centerX - (i + 1) * barWidth, y, w, fullHeight);
  }
}

if (file) {
  file.onchange = () => {
    if (!file.files.length) return;
    const uploadedFile = file.files[0];
    if (currentURL) URL.revokeObjectURL(currentURL);
    currentURL = URL.createObjectURL(uploadedFile);
    audio.src = currentURL;
    trackName.textContent = uploadedFile.name.replace(/\.[^/.]+$/, '');
    playAudio();
  };
}

audio.addEventListener('loadedmetadata', () => {
  songDuration.textContent = formatTime(audio.duration);
});

audio.addEventListener('timeupdate', () => {
  currentTime.textContent = formatTime(audio.currentTime);
});

playBtn.addEventListener('click', () => {
  if (audio.paused) {
    playAudio();
  } else {
    audio.pause();
  }
});

prevBtn.addEventListener('click', () => {
  const prevIndex = (currentMusic - 1 + songs.length) % songs.length;
  setMusic(prevIndex);
  playAudio();
});

nextBtn.addEventListener('click', () => {
  const nextIndex = (currentMusic + 1) % songs.length;
  setMusic(nextIndex);
  playAudio();
});

audio.addEventListener('ended', () => {
  nextBtn.click();
});

setMusic(0);
