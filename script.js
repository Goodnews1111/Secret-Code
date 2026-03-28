function myPage(id) {
    //hide all element
    document.querySelectorAll('.page').forEach (page => {
        page.style.display = "none";
});
 //show selected option
const page = document.getElementById(id);

if (page) {
    page.style.display = ' flex';
    }
}

function encryptText() {
    let text = document.getElementById("inputText").value;
   
     let encrypted = " ";
    for(let i = 0; i < text.length; i++) {
    
        let char = text[i];

        let newchar = 
          String.fromCharCode(char.charCodeAt(0) + 2 );

          encrypted += newchar;
    }
    document.getElementById("encryptedText").textContent = encrypted;

}

function decryptText () {
    let text = document.getElementById("decryptInput").value;

    let decrypted = " ";
    for (let i = 0; i < text.length; i++) {

        let char = text[i];

        let newchar =
        String.fromCharCode(char.charCodeAt(0) - 2 );

        decrypted += newchar;
    }
    document.getElementById("decryptedText").textContent = decrypted;
}

function copyencryptText() {
    let text = document.getElementById("encryptedText").textContent;

    navigator.clipboard.writeText(text);

    alert("Copied");

}
function copydecryptText() {
    let text1 = document.getElementById("decryptedText").textContent;

    navigator.clipboard.writeText(text1);

    alert("Copied");

}