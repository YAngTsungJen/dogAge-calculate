    const table = {
      mini:   [0, 15, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 68, 72, 76, 80],
      small:  [0, 15, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 68, 72, 76, 80],
      medium: [0, 15, 24, 28, 32, 36, 42, 47, 51, 56, 60, 65, 69, 74, 78, 83, 87],
      large:  [0, 15, 24, 28, 32, 36, 45, 50, 55, 61, 66, 72, 77, 82, 88, 93, 99],
      giant:  [0, 12, 22, 31, 38, 45, 49, 56, 64, 71, 79, 86, 93, 100, 107, 114, 121]
    };

    function saveToLocalStorage(birth, size) {
      localStorage.setItem('dogBirthdate', birth);
      localStorage.setItem('dogSize', size);
    }

    function loadFromLocalStorage() {
      const savedBirth = localStorage.getItem('dogBirthdate');
      const savedSize = localStorage.getItem('dogSize');

      if (savedBirth) {
        document.getElementById('birthdate').value = savedBirth;
      }
      if (savedSize) {
        document.getElementById('size').value = savedSize;
      }
    }

    function calculate() {
      const birth = document.getElementById('birthdate').value;
      const size = document.getElementById('size').value;
      const resultDiv = document.getElementById('result');

      if (!birth) {
        resultDiv.textContent = '⚠️ 請選擇出生日期。';
        return;
      }

      // 儲存使用者輸入
      saveToLocalStorage(birth, size);

      const birthDate = new Date(birth);
      const now = new Date();

      let ageDog = (now - birthDate) / (1000 * 60 * 60 * 24 * 365.25);
      const wholeDogYears = Math.floor(ageDog);

      const index = wholeDogYears <= 16 ? wholeDogYears : 16;
      const humanYears = table[size][index];

      resultDiv.innerHTML = `🐕‍🦺 狗狗實際年齡：約 <strong>${ageDog.toFixed(2)}</strong> 歲<br>
        📆（整數：${wholeDogYears} 歲）<br>
        👨‍👩‍👧 相當於人類：<strong>${humanYears}</strong> 歲`;
    }

    window.onload = () => {
      loadFromLocalStorage();

      // 若沒有 localStorage 資料，使用預設生日
      if (!localStorage.getItem('dogBirthdate')) {
        document.getElementById('birthdate').value = '2023-02-28';
      }
    };