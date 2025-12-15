
import countries from './countries.js';


document.addEventListener('DOMContentLoaded', function() {
    const selectTags = document.querySelectorAll(".lang-select");
    const fromText = document.getElementById("fromtext");
    const toText = document.getElementById("totext");
    const fromCharCount = document.getElementById("fromCharCount");
    const toCharCount = document.getElementById("toCharCount");
    const translateBtn = document.getElementById("transfer");
    
  
    fromCharCount.textContent = fromText.value.length;
    toCharCount.textContent = toText.value.length;

    fromText.addEventListener("input", function() {
        fromCharCount.textContent = this.value.length;
    });
    
    toText.addEventListener("input", function() {
        toCharCount.textContent = this.value.length;
    });
    
    
    selectTags.forEach((tag) => {
      
        tag.innerHTML = "";
        
      
        for (const countryCode in countries) {
            let option = document.createElement("option");
            option.value = countryCode;
            option.textContent = countries[countryCode];
            
         
            if (tag.id === "from-select" && countryCode === "en-US") {
                option.selected = true;
            }
            if (tag.id === "to-select" && countryCode === "ur-PK") {
                option.selected = true;
            }
            
            tag.appendChild(option);
        }
    });
    
   
    if (translateBtn) {
        translateBtn.addEventListener("click", async function() {
            const text = fromText.value.trim();
            const fromLang = document.getElementById("from-select").value;
            const toLang = document.getElementById("to-select").value;
            
            if (text === "") {
                alert("Please enter text to translate");
                return;
            }
            
           
            translateBtn.classList.add("loading-btn");
            translateBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Translating...';
            toText.value = "Translating...";
            
            try {
               
                const encodedText = encodeURIComponent(text);
                const apiurl = `https://api.mymemory.translated.net/get?q=${encodedText}&langpair=${fromLang}|${toLang}`;
                
               
                const response = await fetch(apiurl);
                const data = await response.json();
                
                if (data.responseStatus === 200 && data.responseData.translatedText) {
                    toText.value = data.responseData.translatedText;
                    toCharCount.textContent = data.responseData.translatedText.length;
                } else {
                    toText.value = "Translation failed. Please try again.";
                }
            } catch (error) {
                console.error("Translation error:", error);
                toText.value = "Error: Unable to translate. Please check your connection.";
            } finally {
               
                translateBtn.classList.remove("loading-btn");
                translateBtn.innerHTML = '<i class="fas fa-language"></i> Translate Text';
            }
        });
    }
    
 
    document.querySelectorAll('.speaker-icon').forEach(btn => {
        btn.addEventListener('click', function() {
            const select1 = this.closest('.select1');
            const textarea = select1.previousElementSibling;
            const text = textarea.value;
            if (text.trim()) {
                if ('speechSynthesis' in window) {
                    const utterance = new SpeechSynthesisUtterance(text);
                    utterance.lang = select1.querySelector('select').value;
                    speechSynthesis.speak(utterance);
                } else {
                    alert("Text-to-speech not supported in this browser");
                }
            }
        });
    });
    

    document.querySelectorAll('.copy-icon').forEach(btn => {
        btn.addEventListener('click', function() {
            const textarea = this.closest('.select1').previousElementSibling;
            textarea.select();
            textarea.setSelectionRange(0, 99999); 
            try {
                navigator.clipboard.writeText(textarea.value).then(() => {
                   
                    const originalHTML = this.innerHTML;
                    this.innerHTML = '<i class="fas fa-check"></i>';
                    setTimeout(() => {
                        this.innerHTML = originalHTML;
                    }, 1000);
                }).catch(err => {
                    console.error('Failed to copy: ', err);
                   
                    document.execCommand('copy');
                    alert("Text copied to clipboard!");
                });
            } catch (err) {
               
                document.execCommand('copy');
                alert("Text copied to clipboard!");
            }
        });
    });
    

    document.querySelector('.swap-icon').addEventListener('click', function() {
        const fromSelect = document.getElementById('from-select');
        const toSelect = document.getElementById('to-select');
        const fromTextValue = fromText.value;
        const toTextValue = toText.value;
        
    
        const tempLang = fromSelect.value;
        fromSelect.value = toSelect.value;
        toSelect.value = tempLang;
        
    
        fromText.value = toTextValue;
        toText.value = fromTextValue;
        
       
        fromCharCount.textContent = fromText.value.length;
        toCharCount.textContent = toText.value.length;
    });
});


document.querySelectorAll('.copy-icon').forEach(btn => {
    btn.addEventListener('click', function() {
       
        const selectArea = this.closest('.selectarea');
        const select1 = this.closest('.select1');
        
        
        let textarea;
        
       
        if (select1 === document.querySelector('.selectarea .select1:first-child')) {
            textarea = document.getElementById('fromtext');
        } 
       
        else if (select1 === document.querySelector('.selectarea .select1:last-child')) {
            textarea = document.getElementById('totext');
        }
        
        if (textarea && textarea.value.trim() !== '') {
            textarea.select();
            textarea.setSelectionRange(0, 99999); 
            
            try {
                navigator.clipboard.writeText(textarea.value).then(() => {
                  
                    const originalHTML = this.innerHTML;
                    this.innerHTML = '<i class="fas fa-check"></i>';
                    setTimeout(() => {
                        this.innerHTML = originalHTML;
                    }, 1000);
                }).catch(err => {
                    console.error('Failed to copy: ', err);
                  
                    document.execCommand('copy');
                    
                    const originalHTML = this.innerHTML;
                    this.innerHTML = '<i class="fas fa-check"></i>';
                    setTimeout(() => {
                        this.innerHTML = originalHTML;
                    }, 1000);
                });
            } catch (err) {
               
                document.execCommand('copy');
                const originalHTML = this.innerHTML;
                this.innerHTML = '<i class="fas fa-check"></i>';
                setTimeout(() => {
                    this.innerHTML = originalHTML;
                }, 1000);
            }
        } else {
         
            const originalHTML = this.innerHTML;
            this.innerHTML = '<i class="fas fa-exclamation"></i>';
            setTimeout(() => {
                this.innerHTML = originalHTML;
            }, 1000);
        }
    });
});