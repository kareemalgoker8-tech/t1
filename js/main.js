
function convertData(){
    var dollar = document.getElementById("dollar").value;
    var result = document.getElementById("result");

    if(dollar==""){
        result.innerHTML ="Enter Value";        
    }else if (isNaN(dollar)){
        result.innerHTML = "Enter Number Not Text";
    }else if (dollar<0){
        result.innerHTML = "Entre Postive Number";
    }else if (dollar==0){
        result.innerHTML = "Enter Number Rather then Zero"
    }
    else{
        result.innerHTML = dollar*50 + "Egyption pound"
        return false;
    }
}