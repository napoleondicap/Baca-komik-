<script>
//<![CDATA[
// multi login fitur post by www.wendycode.com
// last update 20-04-2022 + localStroge
var storeS = localStorage.getItem("users");
if(storeS==null){
  var users = [
    { username: "aryatesting29@gmail.com", password: "testing 321" },
    { username: "MEMBER1", password: "MRXLUCIVERT666" },
    { username: "vanzzzgodd994@gmail.com", password: "vanzzz godd__"},
    { username: "megasastra78@gmail.com", password: "Ega Ganteng"},
    { username: "chtg0876@gmail.com", password: "CHT GPT"},
    { username: "rappervoid2@gmail.com", password: "rappervoid"},
    { username: "wahidibrahiim888@gmail.com", password: "Wahid Ibrahim"},
    { username: "satriaekek74@gmail.com", password: "Satria Ekek66"},
    { username: "alizainhafy@gmail.com", password: "Hafy Alizain"},
    { username: "aditiamursid7@gmail.com", password: "Frost Diamond"},
    { username: "fatirredmi67@gmail.com", password: "Fatir Fatir"},
    { username: "okeeeyaaa30@gmail.com", password: "Yaaa Okeee"},
    { username: "akunmurahgg19@gmail.com", password: "Akunn Murah19"},
    { username: "buatapacb@gmail.com", password: "buat apacb"},
    { username: "aknp904@gmail.com", password: "Akun Percobaan"},
    { username: "dp3599954@gmail.com", password: "Dika Putra"},
    { username: "felixbagus77@gmail.com", password: "felix bagus"},
    { username: "syahrulhidayanto6@gmail.com", password: "Syahrul Hidayanto"},
    { username: "akuuariff946@gmail.com", password: "Muhammad Arif"},
    { username: "nmovitt@gmail.com", password: "Novian Movit"},
    { username: "tegarsyahdiah@gmail.com", password: "Tegar Syahdiah"},
    { username: "ssefdi9@gmail.com", password: "ss efdi123"},
    { username: "ihsannnhhh@gmail.com", password: "ihsann nhhh"},
    { username: "vontershype@gmail.com", password: "Vonter Shype"},
    { username: "sitepujojo4@gmail.com", password: "jonathan fs"},
    { username: "ardimazzpro@gmail.com", password: "ardimazzpro"},
    { username: "MEMBER2", password: "MRXLUCIVERTVIP"},
    { username: "MEMBER3", password: "VIP666"}
];
    localStorage.setItem("users",JSON.stringify(users));
}
function getUserUsername(username) {
    return JSON.parse(localStorage.getItem('users')).filter(users => users.username === username)
}
function ceklog(){
  var login = localStorage.getItem("login");
  if(login!=null && login=="true"){
document.querySelector(".wendyloginwrap").classList.add("hidden");        
      }
    }
ceklog();

function startlog(){
  var username= document.querySelector("#username").value;
  var password= document.querySelector("#password").value;
   
 if(getUserUsername(username.trim()).length>0){
   var user = getUserUsername(username.trim())[0];
   if(user.password == password.trim()){
     document.querySelector(".wendyloginwrap").classList.add("hidden");
     localStorage.setItem("login","true");
     }else{       
       document.querySelector("#akses").innerHTML = "username atau password salah!";
      }
    }else{
      document.querySelector("#akses").innerHTML = "user tidak terdaftar";
    }
  }
  
const show = () =>{
  var password = document.querySelector("#password");
  var sandi = document.querySelector(".icon1");
  var sandidua = document.querySelector(".icon2");
  if (password.type === "password"){
    password.type = "text";
    sandidua.style.opacity = "1";
    sandi.style.opacity = "0";
  }else{
    password.type = "password";
    sandidua.style.opacity = "0";
    sandi.style.opacity = "1";
  }
}
//]]> 
</script>
