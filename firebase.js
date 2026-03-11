const firebaseConfig = {
  apiKey: "AIzaSyAIfjirZVlHpJIOPSJ_qY6TioHQL6ttnhk",
  authDomain: "medicine-dispenser-a3f67.firebaseapp.com",
  databaseURL: "https://medicine-dispenser-a3f67-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "medicine-dispenser-a3f67",
  storageBucket: "medicine-dispenser-a3f67.firebasestorage.app",
  messagingSenderId: "557017810446",
  appId: "1:557017810446:web:4f4767bf7cca8342c8de5f"
};

firebase.initializeApp(firebaseConfig);

const database = firebase.database();