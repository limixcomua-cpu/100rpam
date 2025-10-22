
let lessons = [];
let mainContent = document.getElementById("mainContent");

async function loadLessons(){
    const res = await fetch('lessons.json');
    lessons = await res.json();
    showLessons();
}

function showLessons(){
    mainContent.innerHTML = '';
    lessons.forEach((lesson,lIndex)=>{
        let div=document.createElement('div');
        div.className='card';
        div.innerHTML=`<h3>${lesson.title}</h3>`;
        let btn=document.createElement('button');
        btn.innerText='Відкрити урок';
        btn.onclick=()=>showLesson(lIndex);
        div.appendChild(btn);
        mainContent.appendChild(div);
    });
}

function showLesson(lIndex){
    mainContent.innerHTML='';
    const lesson=lessons[lIndex];
    lesson.cards.forEach((card)=>{
        let div=document.createElement('div');
        div.className='card';
        let img=document.createElement('img');
        img.src=card.image;
        img.style.maxWidth='100%';
        img.style.borderRadius='10px';
        div.appendChild(img);

        let frontP=document.createElement('p');
        frontP.innerText=card.front;
        div.appendChild(frontP);

        let btnFlip=document.createElement('button');
        btnFlip.innerText='Показати переклад';
        let backShown=false;
        btnFlip.onclick=()=>{
            backShown=!backShown;
            frontP.innerText=backShown?card.back:card.front;
        };
        div.appendChild(btnFlip);

        let btnTTS=document.createElement('button');
        btnTTS.innerText='🔊 Вимовити слово';
        btnTTS.onclick=()=>{
            let utter=new SpeechSynthesisUtterance(card.front);
            utter.lang='de-DE';
            speechSynthesis.speak(utter);
        };
        div.appendChild(btnTTS);

        mainContent.appendChild(div);
    });
}

loadLessons();
