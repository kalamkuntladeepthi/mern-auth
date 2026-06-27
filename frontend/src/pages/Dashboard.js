import React from "react";

function Dashboard() {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  const logoutHandler = () => {
    localStorage.removeItem("userInfo");
    window.location.href = "/";
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Dashboard</h1>

      <h3>Welcome {userInfo?.name}</h3>
      <p>Email: {userInfo?.email}</p>

      <button onClick={logoutHandler}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;