 console.log("js file loaded");
 let milli=0;
let sec=0;
let min=0;
let hr=0;
let running=false;
function start(){
    if(running)return;
    running=true;
tick();
}

function stop(){
    running=false;
}
function reset(){
running=false;
    milli=sec=min=hr=0;
    Update();
}
function tick(){
    if(!running)return;
        milli++;
        if(milli==100){
            milli=0;
            sec++;
        }
        if(sec==60){
            sec=0;
            min++;
        }
        if(min==60){
            min=0;
            hr++;

        }
        update();
        setTimeout(tick,10);
    }
    function update(){
    
    
    document.getElementById("milli").innerText=String(milli).padStart(2,"0");
    document.getElementById("sec").innerText=String(sec).padStart(2,"0");
    document.getElementById("min").innerText=String(min).padStart(2,"0");
    document.getElementById("hr").innerText=String(hr).padStart(2,"0");
        
    }

