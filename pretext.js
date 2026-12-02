document.addEventListener("DOMContentLoaded", () => {
    const wrap = document.getElementById("hero-copy-wrap");
    const canvas = document.getElementById("hero-canvas");
    if (!wrap || !canvas) return;

    const ctx = canvas.getContext("2d");

    function resize() {
        canvas.width = wrap.clientWidth;
        canvas.height = wrap.clientHeight;
    }
    window.addEventListener("resize", resize);
    resize();

    let x = -20;
    let y = canvas.height / 2;
    const speed = 2.5;
    let mouthAngle = 0.2;
    let mouthSpeed = 0.02;

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Update mouth animation
        mouthAngle += mouthSpeed;
        if (mouthAngle > 0.4 || mouthAngle < 0.05) {
            mouthSpeed = -mouthSpeed;
        }

        // Keep y-centered inside hero wrap
        y = canvas.height / 2;

        // Draw Pacman
        ctx.beginPath();
        ctx.arc(x, y, 14, mouthAngle * Math.PI, (2 - mouthAngle) * Math.PI);
        ctx.lineTo(x, y);
        ctx.fillStyle = "#8A6D3B"; // Matching --brass theme color
        ctx.fill();
        ctx.closePath();

        // Loop horizontal movement
        x += speed;
        if (x > canvas.width + 20) {
            x = -20;
        }

        requestAnimationFrame(animate);
    }

    animate();
});