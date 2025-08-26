const bulbON = document.getElementById('bulbON')
const bulbOFF = document.getElementById('bulbOFF')
const imgBulb = document.getElementById('imgBulb')

bulbOFF.addEventListener('click',()=>{
    imgBulb.src = 'lightoff.png'
})
bulbON.addEventListener('click',()=>{
    imgBulb.src='lighton.png'
})

