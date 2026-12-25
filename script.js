
/* tut from yt below, old audio visualizer above, dont forget to combine both later on note to self*/

let currentMusic = 0;

const audio = document.querySelector('audio');


const trackName = document.querySelector('#trackName');
const currentTime = document.querySelector('.currentTime');
const songDuration = document.querySelector('.songDuration');
const playBtn = document.querySelector('.playBtn');
const prevBtn = document.querySelector('.prevBtn');
const nextBtn = document.querySelector('.nextBtn');


let songs = [
    {trackName: 'Glue Song', src:'Chloe.mp3'},
    {trackName: 'Pagtingin', src:'CJ.mp3'},
    {trackName: 'Merry Christmas, Please Dont Call', src:'Me.mp3'},
    {trackName: 'Abyss', src:'Clif.mp3'},
    {trackName: 'When the Chips are Down', src:'Ignis.mp3'},
    {trackName: 'Writing on The Wall', src:'Akio.mp3'}
];

const setMusic = (i) => {
    const song = songs[i];
    currentMusic= i;
    audio.src = song.src;

    trackName.textContent = song.trackName;
    currentTime.textContent ='00:00';
}

audio.addEventListener('loadedmetadata',() => {
    songDuration.textContent = formatTime(audio.duration);
});

audio.addEventListener('timeupdate',() => {
    currentTime.textContent = formatTime(audio.currentTime);
});

playBtn.addEventListener('click',() => {
    if (audio.paused) {
        audio.play();
        playBtn.textContent = 'Pause';

    } else {
        audio.pause();
        playBtn.textContent = 'Play';
    }
}
)

prevBtn.addEventListener('click', () => {
    const prevIndex = (currentMusic - 1 + songs.length) % songs.length;
    setMusic(prevIndex);
    audio.play();
    playBtn.textContent = 'Pause';
});

nextBtn.addEventListener('click', () => {
    const nextIndex = (currentMusic + 1) % songs.length;
    setMusic(nextIndex);
    audio.play();
    playBtn.textContent = 'Pause';
});

audio.addEventListener('ended', () => {
    nextBtn.click();
});

setMusic(0);

const formatTime = (time) => {
    if (!Number.isFinite(time)) return '00:00';
    let min = Math.floor(time / 60);
    if (min<10){
        min = '0${min}'
    }

    let sec = Math.floor(time % 60);
    if (sec < 10) {
        sec = '0${sec}';
    }

    return '${min} : ${sec}';
};


