const audio = document.getElementById('audio');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const trackName = document.getElementById('trackName');
const prevBtn = document.getElementById('prevBtn')
const nextBtn = document.getElementById('nextBtn')

const playlist = [
    {title: 'Glue Song', src='Chloe.mp3'},
    {title: 'Pagtingin', src='CJ.mp3'},
    {title: 'Merry Christmas, Please Dont Call', src='Me.mp3'},
    {title: 'Abyss', src='Clif.mp3'},
    {title: 'When the Chips are Down', src='Ignis.mp3'},
    {title: 'Writing on The Wall', src='Akio.mp3'}
];


let audioCtx;
let analyzer;
let data;
let currentTrack = 0;

function loadTrack(index, shouldPlay = false) {
    currentTrack = (index + playlist.length) % playlist.length;
    const track = playlist[currentTrack];
    audio.src  = track.src;
    trackName.textContent = track.title;

    if (shouldPlay){
        audio.play;
    }
}

prevBtn.addEventListener('click',()=> {
    loadTrack(currentTrack - 1, !audio.paused)
});

nextvBtn.addEventListener('click',()=> {
    loadTrack(currentTrack + 1, true)
});
audio.onplay = () => { 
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
};

function draw() { 
    requestAnimationFrame(draw);

    analyzer.getByteFrequencyData(data);

    ctx.clearRect(0, 0, canvas.width, canvas.height); 
    const barWidth = canvas.width / data.length; 
    ctx.fillStyle = 'white';

    centerX = canvas.width / 2;
    centerY = canvas.height / 2;

    for (let i = 0; i < data.length; i++) { 

        const progress = i / (data.length - 1);
        const tilt = Math.pow(1- progress, 4) * 0.75 + 0.25;
        const heightScale = 0.4;

        const normalized =  (data[i] /255) * tilt;
        const height = normalized * canvas.height * heightScale;
        const y = centerY - height;
        const fullHeight = height * 2;
        const w = Math.max(1, barWidth - 1);
        
        ctx.fillRect(centerX + i * barWidth, y, w, fullHeight); 
        ctx.fillRect(centerX - (i + 1) * barWidth, y, w, fullHeight);

    }
}



file.onchange = () => {
  if (!file.files.length) return;

  const uploadedFile = file.files[0];

  if (currentUrl) URL.revokeObjectURL(currentUrl);
  currentUrl = URL.createObjectURL(uploadedFile);
  audio.src = currentUrl;

  trackName.textContent = uploadedFile.name.replace(/\.[^/.]+$/, '');
};

