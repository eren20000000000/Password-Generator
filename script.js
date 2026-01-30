const characters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", 
                   "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", 
                   "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "~", "`", "!", "@", "$", "%", "^", "&", "*", "(", ")", "_", "-", "+", "=", 
                   "{", "[", "}", "]", "|", ":", ";", "<", ">", ".", "?"];

                   let password_1 = document.querySelector("#password_1")
                   let password_2 = document.querySelector("#password_2")
                   let btn = document.querySelector("#btn")


                   btn.addEventListener("click", ()=>{
                    password_1.innerText = ""
                    password_2.innerText = ""
                     for( let i = 0 ; i < 15 ; i++){

                        password_1.innerText += characters[Math.floor(Math.random()*88)] 
                        password_2.innerText += characters[Math.floor(Math.random()*88)] 
                    }
                    
                   } )

                   password_1.addEventListener("click", ()=>{
                    navigator.clipboard.writeText(password_1.innerText)
                   })

                   password_2.addEventListener("click", ()=>{
                    navigator.clipboard.writeText(password_2.innerText)
                   }) 
                   

                   
                   