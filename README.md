# Wallart webapp with Speech API and Image API integration

## Start by setting up a basic NodeJS server with basic front-end

## Integrate the basic OpenAI Image generation code

### Make sure you select the NodeJS (not Python) code from this sample:
> start "" "C:\Program Files\Google\Chrome\Application\chrome.exe" "https://platform.openai.com/docs/guides/image-generation#generate-images"

### Set your OpenAI key
> set OPENAI_API_KEY=abcd

### Run the project
> node index.js

### Wait for a minute or less ;)

### Add a textarea and a button to your HTML, give both an appropriate ID attribute

### Add a JavaScript <script> block to your HTML that adds an eventlistener to your button:
window.onload = function() {
	document.getElementById("knopje").addEventListener("click", (ev)=>{
		// add code here to read the data from ev.target.value
		// retrieve the textArea and save it in a variable
		// send the content of the textArea field to the Image API as the prompt
	});
}

### Test if this works :)

### Now ask ChatGPT how to use the microphone of your device in a simple web application
> your prompt here ;)

### Change the eventlistener so that *WHILE* pressing the button, audio is being recorded

### Add an eventlistener to the same button so that when the button is *RELEASED*, the audio is sent to the STT API
### Documentation on the Speech to text API: 
> https://platform.openai.com/docs/guides/speech-to-text#transcriptions

### Use the output of the SST API as input to the Image API

### Does this work? Then show the image stored on disk in your HTML with an <img> element

### Bonus: add a save/favorites button, a side-bar that displays all your favorite images and an click handler when a favorite is clicked to update the showing image
