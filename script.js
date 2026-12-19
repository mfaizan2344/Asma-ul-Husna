// Data for the 99 Names: Arabic, transliteration and a short English meaning.
const names = [
["الرَّحْمَٰنُ","Ar-Rahman","The Most Compassionate"],
["الرَّحِيمُ","Ar-Raheem","The Most Merciful"],
["الْمَلِكُ","Al-Malik","The King"],
["الْقُدُّوسُ","Al-Quddus","The Most Holy"],
["السَّلَامُ","As-Salam","The Source of Peace"],
["الْمُؤْمِنُ","Al-Mu'min","The Giver of Security"],
["الْمُهَيْمِنُ","Al-Muhaymin","The Guardian"],
["الْعَزِيزُ","Al-Aziz","The Almighty"],
["الْجَبَّارُ","Al-Jabbar","The Compeller"],
["الْمُتَكَبِّرُ","Al-Mutakabbir","The Supreme"],
["الْخَالِقُ","Al-Khaliq","The Creator"],
["الْبَارِئُ","Al-Bari","The Originator"],
["الْمُصَوِّرُ","Al-Musawwir","The Fashioner"],
["الْغَفَّارُ","Al-Ghaffar","The All-Forgiving"],
["الْقَهَّارُ","Al-Qahhar","The All-Prevailing"],
["الْوَهَّابُ","Al-Wahhab","The Bestower"],
["الرَّزَّاقُ","Ar-Razzaq","The Provider"],
["الْفَتَّاحُ","Al-Fattah","The Opener"],
["الْعَلِيمُ","Al-Alim","The All-Knowing"],
["الْقَابِضُ","Al-Qabid","The Withholder"],
["الْبَاسِطُ","Al-Basit","The Expander"],
["الْخَافِضُ","Al-Khafid","The Reducer"],
["الرَّافِعُ","Ar-Rafi","The Exalter"],
["الْمُعِزُّ","Al-Mu'izz","The Giver of Honor"],
["الْمُذِلُّ","Al-Mudhill","The One Who Humbles"],
["السَّمِيعُ","As-Sami","The All-Hearing"],
["الْبَصِيرُ","Al-Basir","The All-Seeing"],
["الْحَكَمُ","Al-Hakam","The Judge"],
["الْعَدْلُ","Al-Adl","The Utterly Just"],
["اللَّطِيفُ","Al-Latif","The Most Subtle"],
["الْخَبِيرُ","Al-Khabir","The All-Aware"],
["الْحَلِيمُ","Al-Halim","The Forbearing"],
["الْعَظِيمُ","Al-Azim","The Magnificent"],
["الْغَفُورُ","Al-Ghafur","The Great Forgiver"],
["الشَّكُورُ","Ash-Shakur","The Appreciative"],
["الْعَلِيُّ","Al-Ali","The Most High"],
["الْكَبِيرُ","Al-Kabir","The Most Great"],
["الْحَفِيظُ","Al-Hafiz","The Preserver"],
["الْمُقِيتُ","Al-Muqit","The Sustainer"],
["الْحَسِيبُ","Al-Hasib","The Reckoner"],
["الْجَلِيلُ","Al-Jalil","The Majestic"],
["الْكَرِيمُ","Al-Karim","The Most Generous"],
["الرَّقِيبُ","Ar-Raqib","The Watchful"],
["الْمُجِيبُ","Al-Mujib","The Responsive"],
["الْوَاسِعُ","Al-Wasi","The All-Encompassing"],
["الْحَكِيمُ","Al-Hakim","The All-Wise"],
["الْوَدُودُ","Al-Wadud","The Most Loving"],
["الْمَجِيدُ","Al-Majid","The Most Glorious"],
["الْبَاعِثُ","Al-Ba'ith","The Resurrector"],
["الشَّهِيدُ","Ash-Shahid","The Witness"],
["الْحَقُّ","Al-Haqq","The Absolute Truth"],
["الْوَكِيلُ","Al-Wakil","The Trustee"],
["الْقَوِيُّ","Al-Qawiyy","The All-Strong"],
["الْمَتِينُ","Al-Matin","The Firm"],
["الْوَلِيُّ","Al-Waliyy","The Protecting Friend"],
["الْحَمِيدُ","Al-Hamid","The Praiseworthy"],
["الْمُحْصِي","Al-Muhsi","The All-Counting"],
["الْمُبْدِئُ","Al-Mubdi","The Initiator"],
["الْمُعِيدُ","Al-Mu'id","The Restorer"],
["الْمُحْيِي","Al-Muhyi","The Giver of Life"],
["الْمُمِيتُ","Al-Mumit","The Bringer of Death"],
["الْحَيُّ","Al-Hayy","The Ever-Living"],
["الْقَيُّومُ","Al-Qayyum","The Self-Subsisting"],
["الْوَاجِدُ","Al-Wajid","The Finder"],
["الْمَاجِدُ","Al-Majid","The Noble"],
["الْوَاحِدُ","Al-Wahid","The One"],
["الصَّمَدُ","As-Samad","The Eternal Refuge"],
["الْقَادِرُ","Al-Qadir","The All-Powerful"],
["الْمُقْتَدِرُ","Al-Muqtadir","The Determiner"],
["الْمُقَدِّمُ","Al-Muqaddim","The One Who Advances"],
["الْمُؤَخِّرُ","Al-Mu'akhkhir","The One Who Delays"],
["الْأَوَّلُ","Al-Awwal","The First"],
["الْآخِرُ","Al-Akhir","The Last"],
["الظَّاهِرُ","Az-Zahir","The Manifest"],
["الْبَاطِنُ","Al-Batin","The Hidden"],
["الْوَالِي","Al-Wali","The Governor"],
["الْمُتَعَالِي","Al-Muta'ali","The Most Exalted"],
["الْبَرُّ","Al-Barr","The Source of Goodness"],
["التَّوَّابُ","At-Tawwab","The Accepter of Repentance"],
["الْمُنْتَقِمُ","Al-Muntaqim","The Just Requiter"],
["الْعَفُوُّ","Al-Afuww","The Pardoner"],
["الرَّؤُوفُ","Ar-Ra'uf","The Most Kind"],
["مَالِكُ الْمُلْكِ","Malik-ul-Mulk","The Owner of Sovereignty"],
["ذُو الْجَلَالِ وَالْإِكْرَامِ","Dhul-Jalali wal-Ikram","The Lord of Majesty and Honor"],
["الْمُقْسِطُ","Al-Muqsit","The Equitable"],
["الْجَامِعُ","Al-Jami","The Gatherer"],
["الْغَنِيُّ","Al-Ghani","The Self-Sufficient"],
["الْمُغْنِي","Al-Mughni","The Enricher"],
["الْمَانِعُ","Al-Mani","The Preventer"],
["الضَّارُّ","Ad-Darr","The One Who Can Bring Adversity"],
["النَّافِعُ","An-Nafi","The Benefactor"],
["النُّورُ","An-Nur","The Light"],
["الْهَادِي","Al-Hadi","The Guide"],
["الْبَدِيعُ","Al-Badi","The Incomparable Originator"],
["الْبَاقِي","Al-Baqi","The Everlasting"],
["الْوَارِثُ","Al-Warith","The Inheritor"],
["الرَّشِيدُ","Ar-Rashid","The Guide to the Right Path"],
["الصَّبُورُ","As-Sabur","The Most Patient"]
];

const arabicName = document.getElementById("arabicName");
const transliteration = document.getElementById("transliteration");
const meaning = document.getElementById("meaning");
const currentNumber = document.getElementById("currentNumber");
const progressBar = document.getElementById("progressBar");
const nameSelect = document.getElementById("nameSelect");
const playBtn = document.getElementById("playBtn");

let currentIndex = 0;
let slideshowTimer = null;

function showName(index) {
  currentIndex = (index + names.length) % names.length;
  const name = names[currentIndex];

  arabicName.textContent = name[0];
  transliteration.textContent = name[1];
  meaning.textContent = name[2];
  currentNumber.textContent = currentIndex + 1;
  progressBar.style.width = ((currentIndex + 1) / names.length * 100) + "%";
  nameSelect.value = currentIndex;
}

function nextName() { showName(currentIndex + 1); }
function previousName() { showName(currentIndex - 1); }

function startSlideshow() {
  if (slideshowTimer) {
    clearInterval(slideshowTimer);
    slideshowTimer = null;
    playBtn.textContent = "▶ Start Slideshow";
  } else {
    slideshowTimer = setInterval(nextName, 2000);
    playBtn.textContent = "Ⅱ Pause Slideshow";
  }
}

// Populate the dropdown using a loop.
names.forEach((name, index) => {
  const option = document.createElement("option");
  option.value = index;
  option.textContent = `${index + 1}. ${name[1]}`;
  nameSelect.appendChild(option);
});

document.getElementById("nextBtn").addEventListener("click", nextName);
document.getElementById("previousBtn").addEventListener("click", previousName);
playBtn.addEventListener("click", startSlideshow);
nameSelect.addEventListener("change", () => {
  if (nameSelect.value !== "") showName(Number(nameSelect.value));
});
document.getElementById("randomBtn").addEventListener("click", () => {
  showName(Math.floor(Math.random() * names.length));
});

showName(0);
