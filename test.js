class Test {
    moveCircle(wrapper) {
        const svgContent = 
        `<svg width="100%" height="400" viewBox="0 0 100% 400">
            <circle r="40" fill="cyan" class="interactive-ball" style="transform: translate(50px,50px)"/>
            <rect width="100%" height="400" fill="none" stroke="black" stroke-width="0.2"/>
        </svg>`;
        wrapper.innerHTML = svgContent;
        const ballEl = wrapper.querySelector(".interactive-ball");
        const svg = wrapper.querySelector("svg");


        if (ballEl) {
            // prevent touch from scrolling the page
            wrapper.addEventListener("touchmove", (e) => { e.preventDefault() });
            wrapper.addEventListener("pointermove", (event) => {
                let ctm = svg.getScreenCTM().inverse();
                let point = svg.createSVGPoint();
                point.x = event.clientX;
                point.y = event.clientY;
                let localPt = point.matrixTransform(ctm);
                ballEl.style.transform = `translate(${localPt.x}px,${localPt.y}px)`;
            });
        }
        else {
            wrapper.innerHTML += `<br> <font color="red">Note: this thing did not initialize properly, click won't work.</font>`;
        }
    }
}

window.onload = () => {
    let mainthing = document.querySelector('.mainthing');
    let newthing = document.createElement("span");
    mainthing.appendChild(newthing);
    let test = new Test;
    test.moveCircle(newthing);
}

