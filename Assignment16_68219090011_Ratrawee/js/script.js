// ตรวจสอบฟอร์มในหน้าติดต่อเรา (contact.html)
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const result = document.getElementById("result");

        if (!name || !email || !subject || !message) {
            result.style.color = "red";
            result.textContent = "กรุณากรอกข้อมูลให้ครบทุกช่อง";
        } else {
            result.style.color = "green";
            result.textContent = "ส่งข้อมูลเรียบร้อยแล้ว ขอบคุณคุณ " + name + " ที่ติดต่อเรา!";
            this.reset();
        }
    });
}