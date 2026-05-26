const drumPads = document.querySelectorAll(".drum-pad");
const display = document.getElementById("display")
drumPads.forEach((pad) =>{
pad.addEventListener("click",() =>{ 
const id = pad.textContent.trim();
playDrum(id);
display.innerText = pad.getAttribute("id");
pad.classList.add("highlight")
setTimeout(() => {
 pad.classList.remove("highlight");
    }, 1000);
});
})

function playDrum(id){
  const audio = document.getElementById(id);
if(audio){
  audio.play();
}
};
document.addEventListener("keydown", (event) =>{
  const key = event.key.toUpperCase();
  playDrum(key);
}
)
function random(){
  const keys = ["Q", "W", "E", "A", "S", "D", "Z", "X"]
let index = Math.floor(Math.random()*keys.length)
return keys[index]
}
console.log(random())
const button = document.getElementById("play")
button.addEventListener("click",() =>{
  
  let key = random()
  let audio = document.getElementById(key);
  if(audio){
    let pad = audio.parentElement;
pad.classList.add("highlight");
setTimeout(() => {
 pad.classList.remove("highlight")},3000)
playDrum(key);
display.innerText = pad.getAttribute("id");
}})
const volumeSlider = document.getElementById("volume-slider")
volumeSlider.addEventListener('input', (event) => {
  const volume = event.target.value; // Получаем значение от 0 до 1
  
  // Находим все аудио-элементы и меняем им громкость
  const allAudios = document.querySelectorAll('.clip');
  allAudios.forEach(audio => {
    audio.volume = volume;
  });

  // Отображаем процент громкости в дисплее (опционально)
  display.innerText = "Громкость: " + Math.round(volume * 100) + "%";
});