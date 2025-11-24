const dayInput = document.getElementById('day');
        const monthInput = document.getElementById('month');
        const yearInput = document.getElementById('year');
        const calculateBtn = document.getElementById('calculateBtn');
        const yearsDisplay = document.getElementById('years');
        const monthsDisplay = document.getElementById('months');
        const daysDisplay = document.getElementById('days');

        function calculateAge() {
            const day = parseInt(dayInput.value);
            const month = parseInt(monthInput.value);
            const year = parseInt(yearInput.value);

            if (isNaN(day) || isNaN(month) || isNaN(year)) {
                return;
            }

            const birthDate = new Date(year, month - 1, day);
            const today = new Date();

            if (isNaN(birthDate.getTime())) {
                return;
            }

            let years = today.getFullYear() - birthDate.getFullYear();
            let months = today.getMonth() - birthDate.getMonth();
            let days = today.getDate() - birthDate.getDate();

            if (days < 0) {
                months--;
                const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
                days += prevMonth.getDate();
            }

            if (months < 0) {
                years--;
                months += 12;
            }

            yearsDisplay.textContent = years;
            monthsDisplay.textContent = months;
            daysDisplay.textContent = days;
        }

        // Calculate on button click
        calculateBtn.addEventListener('click', calculateAge);

        // Calculate on input change
        dayInput.addEventListener('input', calculateAge);
        monthInput.addEventListener('input', calculateAge);
        yearInput.addEventListener('input', calculateAge);

  
