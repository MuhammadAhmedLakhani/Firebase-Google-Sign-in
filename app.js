import {initializeApp , auth , provider, signInWithPopup, GoogleAuthProvider} from './firebase.js'


console.log("ok")

let loginGoogle = ()=> {
    console.log("login")

    signInWithPopup(auth, provider)
  .then((result) => {
    // This gives you a Google Access Token. You can use it to access the Google API.
    const credential = GoogleAuthProvider.credentialFromResult(result);
    const token = credential.accessToken;
    
    const user = result.user;
    console.log(token)
    
  }).catch((error) => {
    const errorCode = error.code;
 
    const credential = GoogleAuthProvider.credentialFromError(error);

    console.log("error---->",credential)


    // ...
  });





}





let login = document.getElementById("login")

login.addEventListener("click" ,loginGoogle )