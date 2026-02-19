let qrText = document.getElementById("qrText");
let imgBox = document.getElementById("imgBox");
let qrImage = document.getElementById("qrImage");

function generateQR(){
    if(qrText.value.length > 0){
    qrImage.src = "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=" + qrText.value;
    }else{
        qrText.classList.add("animate-shake");
        setTimeout(()=> {
            qrText.classList.remove("animate-shake");
        }, 1000);
        qrImage.src = "";
    }
}