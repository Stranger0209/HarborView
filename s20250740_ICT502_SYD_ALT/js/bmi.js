// BMI calculator
const form = document.getElementById('bmi-form');
const result = document.getElementById('bmi-result');

function classify(b){
  if(b < 18.5) return 'Underweight';
  if(b < 25) return 'Normal';
  if(b < 30) return 'Overweight';
  return 'Obese';
}

if(form){
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const h = parseFloat(document.getElementById('height').value);
    const unit = document.getElementById('heightUnit').value;
    const w = parseFloat(document.getElementById('weight').value);
    if(!h || !w){ result.textContent = 'Please enter valid values.'; return; }
    const meters = unit === 'cm' ? h/100 : h;
    const bmi = w / (meters * meters);
    result.innerHTML = `<h3>Your BMI is ${bmi.toFixed(1)} — ${classify(bmi)}</h3>`;
  });
}
