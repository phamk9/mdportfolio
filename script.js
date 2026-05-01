// Teaching Philosophy Text Split into Two Paragraphs
const philosophyText1 = `Hi, I'm Kenrick. I'm a student at Mater Dei High School and I am currently learning web design. My projects this year include games, tools, and interactive projects using HTML, CSS, and JavaScript`;

const philosophyText2 = `I'm interested in gaming. Outside of coding I make UGC (User Generated Clothing) on the platform Roblox. These projects show what I've learned so far.`;

const para1 = document.getElementById("philosophy-text-1");
const para2 = document.getElementById("philosophy-text-2");

let index1 = 0;
let index2 = 0;

// Type first paragraph
function typePhilosophy1() {
  if (index1 < philosophyText1.length) {
    para1.textContent += philosophyText1.charAt(index1);
    index1++;
    setTimeout(typePhilosophy1, 50);
  } else {
    // Start second paragraph after a short delay
    setTimeout(typePhilosophy2, 500);
  }
}

// Type second paragraph
function typePhilosophy2() {
  if (index2 < philosophyText2.length) {
    para2.textContent += philosophyText2.charAt(index2);
    index2++;
    setTimeout(typePhilosophy2, 50);
  }
}

window.addEventListener("DOMContentLoaded", () => {
  typePhilosophy1();
});