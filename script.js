var screen = document.querySelector('.container .screen')
var btn = document.querySelectorAll('.container .btn-container button')
btn.forEach((btn)=>{
  btn.addEventListener('click',()=>{
    if(btn.innerHTML==='='){
      let result=eval(screen.innerHTML).toFixed(2 )
      screen.innerHTML=result
    }
    else if(screen.innerHTML===" " & btn.innerHTML==="del"){
      screen.innerHTML='0'
    }
    else if(btn.innerHTML==="C"){
      screen.innerHTML='0'
    }
    else if(btn.innerHTML==="del"){
      screen.innerHTML=screen.innerHTML.slice(0,-1)

    }
    else if(screen.innerHTML==='0'){
      
      if(btn.innerHTML==="del"){
        screen.innerHTML="0"
      }
      else if(btn.innerHTML==="C"){
        screen.innerHTML="0"
      }
      else{
        screen.innerHTML=btn.innerHTML
      }


    }
    else{
      screen.innerHTML+=btn.innerHTML
    }
    
  })
})