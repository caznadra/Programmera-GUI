function mySwitch() {
            let btn = document.getElementById('sw');
            let para = document.getElementById('p');
            if (btn.className == "red") {
                btn.className = "green";
                btn.innerText = 'On';
                para.innerHTML = 'Tänt';
            } else {
                btn.className = "red";
                btn.innerText = 'Off';
                para.innerHTML = 'Släckt';
            }
        }