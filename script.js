//Завдання 1

class SvgElement {
    constructor(tagName) {
        this.tagName = tagName;
        this.attributes = {};
        this.styles = {};
        this.children = [];
    }

    setAttribute(name, value) {
        this.attributes[name] = value;
    }

    setStyle(name, value) {
        this.styles[name] = value;
    }

    appendChild(element) {
        this.children.push(element);
    }

    getSvg() {
        let attrs = "";

        for (let key in this.attributes) {
            attrs += `${key}="${this.attributes[key]}" `;
        }

        let styleString = "";
        for (let key in this.styles) {
            styleString += `${key}:${this.styles[key]};`;
        }

        if (styleString.length > 0) {
            attrs += `style="${styleString}" `;
        }

        let childrenSvg = "";
        this.children.forEach(child => {
            childrenSvg += child.getSvg();
        });

        return `<${this.tagName} ${attrs}>${childrenSvg}</${this.tagName}>`;
    }
}

//Завдання 2

class SvgStyle {
    constructor(className) {
        this.className = className;
        this.styles = {};
    }

    setStyle(name, value) {
        this.styles[name] = value;
    }

    removeStyle(name) {
        delete this.styles[name];
    }

    getCss() {
        let css = `.${this.className}{`;

        for (let key in this.styles) {
            css += `${key}:${this.styles[key]};`;
        }

        css += "}";

        return css;
    }
}

//Завдання 3

class SvgBlock {
    constructor() {
        this.styles = [];
        this.root = new SvgElement("svg");

        this.root.setAttribute("width", "400");
        this.root.setAttribute("height", "250");
    }

    addStyle(style) {
        this.styles.push(style);
    }

    getCode() {
        let css = "<style>";

        this.styles.forEach(style => {
            css += style.getCss();
        });

        css += "</style>";

        return css + this.root.getSvg();
    }
}


const block = new SvgBlock();

const circleStyle = new SvgStyle("circleStyle");
circleStyle.setStyle("fill", "red");
circleStyle.setStyle("stroke", "black");
circleStyle.setStyle("stroke-width", "2");

const rectStyle = new SvgStyle("rectStyle");
rectStyle.setStyle("fill", "blue");
rectStyle.setStyle("stroke", "black");
rectStyle.setStyle("stroke-width", "2");

block.addStyle(circleStyle);
block.addStyle(rectStyle);

const circle = new SvgElement("circle");
circle.setAttribute("cx", "120");
circle.setAttribute("cy", "80");
circle.setAttribute("r", "50");
circle.setAttribute("class", "circleStyle");

const rect = new SvgElement("rect");
rect.setAttribute("x", "180");
rect.setAttribute("y", "130");
rect.setAttribute("width", "120");
rect.setAttribute("height", "70");
rect.setAttribute("class", "rectStyle");

const group = new SvgElement("g");
group.appendChild(circle);
group.appendChild(rect);

block.root.appendChild(group);

document.getElementById("svgContainer").innerHTML = block.getCode();


//Завдання 4

const box = document.getElementById("box");

let animationRunning = false;
let position = 0;
let interval;

function startAnimation() {
    if (animationRunning) return;

    animationRunning = true;

    interval = setInterval(() => {
        position += 5;

        if (position > 400) {
            position = 0;
        }

        box.style.left = position + "px";
    }, 20);
}

function stopAnimation() {
    clearInterval(interval);
    animationRunning = false;
}

function changeColor() {
    const colors = [
        "red",
        "green",
        "blue",
        "orange",
        "purple",
        "yellow"
    ];

    const randomColor =
        colors[Math.floor(Math.random() * colors.length)];

    box.style.backgroundColor = randomColor;
}