import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

import { getAuth , GoogleAuthProvider , signInWithPopup  } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyARugKmr5qHd0bTydfzsFs6oWN694uKvBM",
    authDomain: "fir-overview-ff349.firebaseapp.com",
    projectId: "fir-overview-ff349",
    storageBucket: "fir-overview-ff349.firebasestorage.app",
    messagingSenderId: "795666167238",
    appId: "1:795666167238:web:09550a6c07c34b89a72ec7"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app)


  const provider = new GoogleAuthProvider();


  export {initializeApp , auth , provider , signInWithPopup, GoogleAuthProvider}



