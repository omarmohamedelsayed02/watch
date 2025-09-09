     class DigitalClock {
            constructor() {
                this.is24Hour = false;
                this.showSeconds = true;
                this.showAnalog = true;
                
                this.digitalTimeElement = document.getElementById('digitalTime');
                this.ampmElement = document.getElementById('ampm');
                this.secondsElement = document.getElementById('seconds');
                this.dateElement = document.getElementById('currentDate');
                
                this.hourHand = document.getElementById('hourHand');
                this.minuteHand = document.getElementById('minuteHand');
                this.secondHand = document.getElementById('secondHand');
                
                this.bindEvents();
                this.startClock();
            }
            
            bindEvents() {
                document.getElementById('formatToggle').addEventListener('click', () => this.toggleFormat());
                document.getElementById('secondsToggle').addEventListener('click', () => this.toggleSeconds());
                document.getElementById('analogToggle').addEventListener('click', () => this.toggleAnalog());
            }
            
            startClock() {
                this.updateTime();
                setInterval(() => this.updateTime(), 1000);
            }
            
            updateTime() {
                const now = new Date();
                
                // Update digital clock
                this.updateDigitalClock(now);
                
                // Update analog clock
                if (this.showAnalog) {
                    this.updateAnalogClock(now);
                }
                
                // Update date
                this.updateDate(now);
                
                // Update world clocks
                this.updateWorldClocks(now);
            }
            
            updateDigitalClock(now) {
                let hours = now.getHours();
                const minutes = now.getMinutes();
                const seconds = now.getSeconds();
                
                let ampm = '';
                if (!this.is24Hour) {
                    ampm = hours >= 12 ? 'PM' : 'AMM';
                    hours = hours % 12;
                    hours = hours ? hours : 12;
                }
                
                const timeString = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
                
                this.digitalTimeElement.textContent = timeString;
                this.ampmElement.textContent = ampm;
                
                if (this.showSeconds) {
                    this.secondsElement.textContent = seconds.toString().padStart(2, '0');
                    this.secondsElement.style.display = 'block';
                } else {
                    this.secondsElement.style.display = 'none';
                }
            }
            
            updateAnalogClock(now) {
                const hours = now.getHours() % 12;
                const minutes = now.getMinutes();
                const seconds = now.getSeconds();
                
                const hourAngle = (hours * 30) + (minutes * 0.5);
                const minuteAngle = minutes * 6;
                const secondAngle = seconds * 6;
                
                this.hourHand.style.transform = `rotate(${hourAngle}deg)`;
                this.minuteHand.style.transform = `rotate(${minuteAngle}deg)`;
                this.secondHand.style.transform = `rotate(${secondAngle}deg)`;
            }
            
            updateDate(now) {
                const options = { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                };
                const arabicDate = now.toLocaleDateString('ar-SA', options);
                this.dateElement.textContent = arabicDate;
            }
            
            updateWorldClocks(now) {
                // Riyadh (UTC+3)
                const riyadh = new Date(now.getTime() + (3 * 60 * 60 * 1000) - (now.getTimezoneOffset() * 60 * 1000));
                document.getElementById('riyadhTime').textContent = this.formatWorldTime(riyadh);
                
                // Cairo (UTC+2)
                const cairo = new Date(now.getTime() + (2 * 60 * 60 * 1000) - (now.getTimezoneOffset() * 60 * 1000));
                document.getElementById('cairoTime').textContent = this.formatWorldTime(cairo);
                
                // London (UTC+0)
                const london = new Date(now.getTime() - (now.getTimezoneOffset() * 60 * 1000));
                document.getElementById('londonTime').textContent = this.formatWorldTime(london);
                
                // New York (UTC-5)
                const ny = new Date(now.getTime() + (-5 * 60 * 60 * 1000) - (now.getTimezoneOffset() * 60 * 1000));
                document.getElementById('nyTime').textContent = this.formatWorldTime(ny);
            }
            
            formatWorldTime(date) {
                let hours = date.getHours();
                const minutes = date.getMinutes();
                const seconds = date.getSeconds();
                
                if (!this.is24Hour) {
                    const ampm = hours >= 12 ? 'PM' : 'AM';
                    hours = hours % 12;
                    hours = hours ? hours : 12;
                    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')} ${ampm}`;
                }
                
                return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            }
            
            toggleFormat() {
                this.is24Hour = !this.is24Hour;
                const button = document.getElementById('formatToggle');
                button.textContent = this.is24Hour ? 'cancel' : 'active';
                button.className = this.is24Hour ? 'bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-all duration-200' : 'bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-all duration-200';
            }
            
            toggleSeconds() {
                this.showSeconds = !this.showSeconds;
                const button = document.getElementById('secondsToggle');
                button.textContent = this.showSeconds ? 'activated' : 'OFF';
                button.className = this.showSeconds ? 'bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-all duration-200' : 'bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-all duration-200';
            }
            
            toggleAnalog() {
                this.showAnalog = !this.showAnalog;
                const button = document.getElementById('analogToggle');
                const analogClock = document.querySelector('.analog-clock').parentElement;
                
                button.textContent = this.showAnalog ? 'activated' : 'OFF';
                button.className = this.showAnalog ? 'bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-all duration-200' : 'bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-all duration-200';
                
                analogClock.style.display = this.showAnalog ? 'block' : 'none';
            }
        }
        
        // Initialize the clock
        const clock = new DigitalClock();



(function()
{function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');
    d.innerHTML="window.__CF$cv$params={r:'97c6d26f3016e6f0',t:'MTc1NzQyMjMzOC4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";
    b.getElementsByTagName('head')[0].appendChild(d)}}
if(document.body)
    {var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';
        a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';
        document.body.appendChild(a);if('loading'!==document.readyState)c();
    else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);
    else{var e=document.onreadystatechange||
        function(){};document.onreadystatechange=function(b){e(b);
            'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();
