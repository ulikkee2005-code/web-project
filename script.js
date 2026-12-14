// แสดงข้อความเมื่อเปิดเว็บไซต์
console.log("Web Project is running!");

// ฟังก์ชันแสดงข้อความ
function showMessage() {
    document.getElementById("result").textContent =
        "Hello! Welcome to My Website!";
}

// รับการคลิกจากปุ่ม
document.getElementById("messageButton").addEventListener("click", function() {
    showMessage();
});