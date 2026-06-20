const input=document.getElementById('input');
const output=document.getElementById('output');
const counter=document.getElementById('counter');

const dict={
"saya":"sa","aku":"sa","kamu":"ko","mereka":"dorang","kami":"katong",
"kita":"katong","sudah":"su","belum":"balom","tidak":"tra","nggak":"tra",
"ga":"tra","mau":"mo","jangan":"jang","pergi":"pigi","lihat":"lia",
"tahu":"tau","punya":"pu","dengan":"deng","kepada":"pa","siapa":"sapa",
"kenapa":"for apa","berapa":"barapa","dulu":"dolo","lagi":"lai"
};

function translate(text){
 let t=text.toLowerCase();

 t=t.replace(/\brumah saya\b/g,"sa pu rumah");
 t=t.replace(/\brumah kamu\b/g,"ko pu rumah");
 t=t.replace(/\brumah mereka\b/g,"dorang pu rumah");

 for(const k in dict){
   t=t.replace(new RegExp("\\b"+k+"\\b","g"),dict[k]);
 }

 return t;
}

function saveHistory(src,res){
 let h=JSON.parse(localStorage.getItem("papua_history")||"[]");
 h.unshift({src,res});
 h=h.slice(0,10);
 localStorage.setItem("papua_history",JSON.stringify(h));
 renderHistory();
}

function renderHistory(){
 const ul=document.getElementById("history");
 ul.innerHTML="";
 const h=JSON.parse(localStorage.getItem("papua_history")||"[]");
 h.forEach(x=>{
   const li=document.createElement("li");
   li.textContent=`${x.src} → ${x.res}`;
   ul.appendChild(li);
 });
}

input.addEventListener("input",()=>{
 const result=translate(input.value);
 output.value=result;
 counter.textContent=input.value.length+" karakter";

 if(input.value.trim()){
   clearTimeout(window.histTimer);
   window.histTimer=setTimeout(()=>saveHistory(input.value,result),1000);
 }
});

document.getElementById("copyBtn").onclick=()=>{
 navigator.clipboard.writeText(output.value);
 alert("Hasil disalin!");
};

document.getElementById("clearBtn").onclick=()=>{
 input.value="";
 output.value="";
 counter.textContent="0 karakter";
};

document.getElementById("themeBtn").onclick=()=>{
 document.body.classList.toggle("dark");
};

document.getElementById("swapBtn").onclick=()=>{
 const a=input.value;
 input.value=output.value;
 output.value=a;
};

renderHistory();
