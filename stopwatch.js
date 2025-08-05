let timer;
        let running = false;
        let seconds = 0, minutes = 0, hours = 0,lapcount=0;
        const timeLabel = document.querySelector('.time-label');
        const startStopBtn = document.getElementById('startStop');
        const lapResetBtn = document.getElementById('lapReset');
        const lapsList = document.getElementById('laps');

function updatetime(){
 seconds++;
 if(seconds==60){
    seconds=0;
    minutes++;
 }
 if(minutes==60){
    minutes=0;
    hours++;
 }

 timeLabel.textContent = 
                `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        

}

startStopBtn.addEventListener('click', function () {
            if (running) {
                clearInterval(timer);
                running = false;
                startStopBtn.textContent = 'Start';
                startStopBtn.classList.remove('stop');
                lapResetBtn.textContent = 'Reset';
            } else {
                timer = setInterval(updatetime, 50);
                running = true;
                startStopBtn.textContent = 'Stop';
                startStopBtn.classList.add('stop');
                lapResetBtn.textContent = 'Lap';
            }
        });

        lapResetBtn.addEventListener('click', function () {
            if (running) {
                lapcount++;
                const lapItem = document.createElement('li');
                lapItem.textContent = `Lap ${lapcount}\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0
                \u00A0\u00A0\u00A0\u00A0${timeLabel.textContent}`;
                lapsList.append(lapItem);
                const hr=document.createElement("hr");
                lapsList.append(hr);
            } else {
                clearInterval(timer);
                running = false;
                seconds = minutes = hours =lapcount= 0;
                timeLabel.textContent = "00:00:00";
                lapsList.innerHTML = '';
                startStopBtn.textContent = 'Start';
                startStopBtn.classList.remove('stop');
                lapResetBtn.textContent = 'Lap';
            }
        });
 