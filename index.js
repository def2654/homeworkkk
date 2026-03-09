


alert("Lütfen işlem yapmak için 'tamam' a basınız.");
let sayi1=prompt("Lütfen birinci sayıyı giriniz: ");
let sayi2=prompt("Lütfen ikinci sayıyı giriniz: ");
let islem=prompt("Lütfen yapmak istediğiniz işlemi seçiniz: +, -, *, /");

let sonuc;
if(islem=="+"){
    sonuc=sayi1+sayi2;
    alert("Sonuç: " + sonuc);
}
else if(islem=="-"){
    sonuc=sayi1-sayi2;
    alert("Sonuç: " + sonuc);
} 
else if(islem=="*"){
    sonuc=sayi1*sayi2;
    alert("Sonuç: " + sonuc);
}
else if(islem=="/"){
    if(sayi2==0){
         sonuc=sayi1/sayi2;
        alert("Sonuç: " + sonuc);
    }

}
else{
    alert("Geçersiz işlem seçtiniz.");
}


console.log("1. Sayı:", sayi1);
console.log("2. Sayı:", sayi2);
console.log("İşlem:", islem);
console.log("Sonuç:", sonuc);