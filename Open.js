const btn = document.querySelector('.talk');
const content = document.querySelector('.content');

function speak(sentence) {
    const text_speak = new SpeechSynthesisUtterance(sentence);

    text_speak.rate = 1;
    text_speak.pitch = 1;

    window.speechSynthesis.speak(text_speak);
}

function wishMe() {
    var day = new Date();
    var hr = day.getHours();

    if(hr >= 0 && hr < 12) {
        speak("Good Morning Boss");
    }

    else if(hr == 12) {
        speak("Good noon Boss");
    }

    else if(hr > 12 && hr <= 17) {
        speak("Good Afternoon Boss");
    }

    else {
        speak("Good Evening Boss");
    }
}

window.addEventListener('load', ()=>{
    speak("Activating Claraa");
    speak("Going online");
    wishMe();
})

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();

recognition.onresult = (event) => {
    const current = event.resultIndex;
    const transcript = event.results[current][0].transcript;
    content.textContent = transcript;
    speakThis(transcript.toLowerCase());
}

btn.addEventListener('click', ()=>{
    recognition.start();
})

function speakThis(message) {
    const speech = new SpeechSynthesisUtterance();

    speech.text = "I did not understand what you said please try again";

    if(message.includes('hey') || message.includes('hello')) {
        const finalText = "Hello Boss";
        speech.text = finalText;
    }

    else if(message.includes('how are you')) {
        const finalText = "I am fine boss tell me how can i help you";
        speech.text = finalText;
    }

    else if(message.includes('name')) {
        const finalText = "My name is Claraa";
        speech.text = finalText;
    }

    else if(message.includes('open google')) {
        window.open("https://google.com", "_blank");
        const finalText = "Opening Google";
        speech.text = finalText;
    }

    else if(message.includes('open instagram')) {
        window.open("https://instagram.com", "_blank");
        const finalText = "Opening instagram";
        speech.text = finalText;
    }

    else if(message.includes('open youtube')) {
        window.open("https://youtube.com", "_blank");
        const finalText = "Opening Google";
        speech.text = finalText;
    }

    else if(message.includes('what is') || message.includes('who is') || message.includes('what are')) {
        window.open(`https://www.google.com/search?q=${message.replace(" ", "+")}`, "_blank");
        const finalText = "This is what i found on internet regarding " + message;
        speech.text = finalText;
    }

    else if(message.includes('wikipedia')) {
        window.open(`https://en.wikipedia.org/wiki/${message.replace("wikipedia", "")}`, "_blank");
        const finalText = "This is what i found on wikipedia regarding " + message;
        speech.text = finalText;
    }

    else if(message.includes('time')) {
        const time = new Date().toLocaleString(undefined, {hour: "numeric", minute: "numeric"})
        const finalText = time;
        speech.text = finalText;
    }

    else if(message.includes('date')) {
        const date = new Date().toLocaleString(undefined, {month: "short", day: "numeric"})
        const finalText = date;
        speech.text = finalText;
    }
    else if(message.includes('alarm')) {
        window.open('Clock1.html')
        const finalText = "Now set the alarm";
        speech.text = finalText;
    }


    else if(message.includes('calculator')) {
        window.open('Calculator:///')
        const finalText = "Opening Calculator";
        speech.text = finalText;
    }

    else if(message.includes('excel')) {
        window.open('https://docs.google.com/spreadsheets/u/0/?ec=wgc-sheets-hero-goto')
        const finalText = "Opening excel";
        speech.text = finalText;
    }

    else if(message.includes('word')) {
        window.open('https://www.filestash.app/word-online.html')
        const finalText = "Opening Word";
        speech.text = finalText;
    }

    else if(message.includes('powerpoint')) {
        window.open('https://www.microsoft.com/en-in/microsoft-365/powerpoint')
        const finalText = "Opening PowerPoint";
        speech.text = finalText;
    }

    else if(message.includes('whatsapp')) {
        window.open('WhatsApp:///')
        const finalText = "Opening WhatsApp";
        speech.text = finalText;
    }

    else if(message.includes('camera')) {
        window.open('Camera:///')
        const finalText = "Opening Camera";
        speech.text = finalText;
    }

    else if(message.includes('paint')) {
        window.open('Paint:///')
        const finalText = "Opening Paint";
        speech.text = finalText;
    }

    else if(message.includes('calculate')) {
        window.open('Chatgpt.html')
        const finalText = "Now Calculate the expression";
        speech.text = finalText;
    }

    else if(message.includes('photos'))
    {
        window.open('Photos:///')
        const finalText = "Opening photos";
        speech.text = finalText;
    }
    else if(message.includes('play music')) 
    {
        window.open(`spotify://search?q=${message.replace(" ", "+")}`, "_blank");
        const finalText = "Playing Music" +  message;
        speech.text = finalText;

    }
    else {
        window.open(`https://www.google.com/search?q=${message.replace(" ", "+")}`, "_blank");
        const finalText = "I found some information for " + message + " on google";
        speech.text = finalText;
    }

    speech.volume = 1;
    speech.pitch = 1;
    speech.rate = 1;

    window.speechSynthesis.speak(speech);
}