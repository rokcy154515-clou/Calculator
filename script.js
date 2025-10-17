const btnsEle=document.querySelectorAll("button");
const inputEle=document.getElementById("result");
for(let i=0;i<btnsEle.length;i++){
    btnsEle[i].addEventListener("click",function(){
        const btnValue=btnsEle[i].textContent
        if(btnValue==="C"){
            inputEle.value="";
        }
        else if(btnValue==="="){
            try{
                inputEle.value = eval(inputEle.value.replace(/\^/g, "**"));
            }
            catch(e){
                inputEle.value="Error";
            }
        }
        else{
            inputEle.value+=btnValue;
        }
})}