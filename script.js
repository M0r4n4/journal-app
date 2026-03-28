const prompts = [
    "What is something you’ve been holding in that you need to say?",
    "What is one thing you wish people understood about you?",
    "What is something you need to forgive yourself for?",
    "What would you tell the universe if it was listening?",
    "When was the last time you felt truly at peace?",
    "What are you currently unlearning?",
    "If you could whisper a message to your past self, what would it be?",
    "What is a fear you are ready to let go of?",
    "In what ways are you being too hard on yourself?",
    "What small quiet moment brought you joy recently?",
    "What part of yourself have you been ignoring lately?",
    "What are you most grateful for right now, in this exact moment?",
    "If you didn't have to worry about anyone else's expectations, what would you do differently?",
    "What boundary do you need to set to protect your peace?",
    "Write about a time you surprised yourself with your own strength.",
    "What is a dream you have tucked away because it felt too 'unrealistic'?",
    "What does your inner child need to hear from you today?",
    "What is a truth you have been avoiding because it would change everything?",
    "When you are alone and the noise stops, who are you underneath the roles you play?",
    "What is a compliment you have a hard time accepting, and why?",
    "If your pain could speak, what would it be trying to tell you?",
    "What is something you have outgrown that you are still trying to carry?",
    "What does 'home' feel like to you, and is it a place or a person?",
    "What is a habit that served you in the past but is now holding you back?",
    "If you were 100% certain you wouldn't fail, what is the first thing you would do?",
    "What is a secret kindness you have done for someone that no one knows about?",
    "How have you betrayed yourself recently to make someone else comfortable?",
    "What is the most courageous 'no' you have ever said?",
    "What legacy do you want to leave behind in the hearts of people you have met?",
    "What part of your life story are you finally ready to stop apologizing for?",
    "What does nourishment look like for you beyond just food?",
    "What mask do you wear most often when you are out in the world?",
    "If you could reclaim one thing you have lost (a trait, a feeling, a hobby), what would it be?",
    "What is the most beautiful thing you have ever witnessed that words cannot quite describe?",
    "What is one promise you want to make to yourself for the coming year?"

];

const getPromptBtn = document.getElementById('get-prompt-btn');
const journalSection = document.getElementById('journal-section');
const promptDisplay = document.getElementById('prompt-display');
const journalInput = document.getElementById('journal-input');
const sendBtn = document.getElementById('send-btn');
const paperWrapper = document.getElementById('paper-wrapper');
getPromptBtn.addEventListener('click', () => {
    // Pick a random prompt
    const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];
    promptDisplay.textContent = randomPrompt;
    
    // Show the journal section
    journalSection.classList.remove('hidden');
    
    // Reset textarea state
    journalInput.value = '';
    sendBtn.disabled = false;
    journalInput.disabled = false;
    
    // Focus the textarea for easy typing
    journalInput.focus();
});

sendBtn.addEventListener('click', () => {
    if (journalInput.value.trim() === '') return;
    
    sendBtn.disabled = true;
    journalInput.disabled = true;
    
    // 1. Fold left and right sides in
    paperWrapper.classList.add('fold-in-lr');
    
    setTimeout(() => {
        // 2. Fold top and bottom sides in
        paperWrapper.classList.add('fold-in-tb');
        
        setTimeout(() => {
            // 3. Fade away into the distance
            paperWrapper.classList.add('fade-away');
            
            setTimeout(() => {
                // 4. Reset and start again (hide section)
                journalSection.classList.add('hidden');
                
                // cleanup classes for the next time
                paperWrapper.classList.remove('fold-in-lr', 'fold-in-tb', 'fade-away');
                
                journalInput.value = '';
                journalInput.disabled = false;
                sendBtn.disabled = false;
                
            }, 1500);
        }, 800);
    }, 800);
});
