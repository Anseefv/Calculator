let setInput=(e)=>{
    if(e.target.innerText == '=') 
    {
        let result=display.value.replaceAll('x','*')
        re=eval(result)
        display.value=re
    }
    else if(e.target.innerText == 'AC'){

        document.getElementById('display').value=" "

    }

    else if(e.target.innerText == 'C'){

        document.getElementById('display').value =document.getElementById('display').value.slice(0,-1)

    }

    else
    {
        document.getElementById('display').value +=e.target.innerText
    }
    
}
