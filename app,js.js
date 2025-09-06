body {
  margin: 0;
  font-family: 'Segoe UI', sans-serif;
  background: linear-gradient(135deg, #ff9a9e, #fad0c4, #fad0c4);
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

.form-container {
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  padding: 30px;
  width: 300px;
  box-shadow: 0 0 20px rgba(0,0,0,0.2);
  text-align: center;
  color: #fff;
}

form input {
  width: 100%;
  padding: 10px;
  margin: 10px 0;
  border: none;
  border-radius: 8px;
  background: rgba(255,255,255,0.3);
  color: #333;
  font-size: 16px;
}

form input::placeholder {
  color: #666;
}

form button {
  width: 100%;
  padding: 10px;
  background: #ff6f91;
  border: none;
  border-radius: 8px;
  color: white;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.3s ease;
}

form button:hover {
  background: #ff3c6f;
}

.response {
  margin-top: 20px;
  background: rgba(255,255,255,0.3);
  padding: 15px;
  border-radius: 10px;
  color: #fff;
}