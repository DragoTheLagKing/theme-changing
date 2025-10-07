const lightButton = document.getElementById("lightBtn");
const darkButton = document.getElementById('darkBtn');

lightButton.onclick = function() {
    document.documentElement.style.setProperty('--theme', 'hsl(0, 0%, 100%)');
    document.documentElement.style.setProperty('--text-color', 'hsl(0, 0%, 0%)');
    document.documentElement.style.setProperty('--lightness', 'hsl(0, 0%, 0%)');
    document.documentElement.style.setProperty('--percentage', '0%');
}

darkButton.onclick = function() {
    document.documentElement.style.setProperty('--theme', 'hsl(0, 0%, 0%)');
    document.documentElement.style.setProperty('--text-color', 'hsl(0, 0%, 100%)');
    document.documentElement.style.setProperty('--lightness', 'hsl(0, 0%, 100%)');
    document.documentElement.style.setProperty('--percentage', '10%');
}
