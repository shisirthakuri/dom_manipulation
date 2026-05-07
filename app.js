
 const text = document.querySelector(".shisir")
//  text.textContent = "bye world"


 const button = document.getElementsByTagName('button')[0]
//  button.textContent = "byeworld"


button.addEventListener('click',function(){
    text.textContent = "aago aago"

     const newParagraph = document.createElement('p')
     newParagraph.textContent = "learning dom"
     document.body.appendChild(newParagraph)

})

 












