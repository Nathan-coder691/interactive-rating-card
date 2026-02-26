let rate = document.querySelectorAll('.ratings a')
let sec = document.getElementById('sec')
let select = document.getElementById('selected')
let submit = document.getElementById('submit')
let r = document.getElementById('r')
let score = 0;
rate.forEach((btn, index)=>{
     btn.addEventListener('click', (e)=>{
     	e.preventDefault()
     	 score = btn.innerText
     	rate.forEach(items=>{items.classList.remove('active')})

     	btn.classList.add('active')
       
       

   console.log(score)

     })
  

       

 
})
submit.addEventListener('click', ()=>{
    if(score > 0){
       r.classList.add('hide')
       sec.classList.remove('hide')
       select.textContent = `You selected ${score} out of 5`
    }else{
    	alert('please choose')
    }
})     
