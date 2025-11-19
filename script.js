// FitTrack - Gym Planner JavaScript


let workouts = JSON.parse(localStorage.getItem('workouts')) || [];
let meals = JSON.parse(localStorage.getItem('meals')) || [];
let calorieGoal = parseInt(localStorage.getItem('calorieGoal')) || 2000;
let waterGlasses = parseInt(localStorage.getItem('waterGlasses')) || 0;
let currentWorkoutId = null;


const quotes = [
    "The only bad workout is the one that didn't happen.",
    "Fitness is not about being better than someone else. It's about being better than you used to be.",
    "Your body can do it. It's your mind you have to convince.",
    "The hardest lift of all is lifting your butt off the couch.",
    "Sweat is just fat crying.",
    "Train insane or remain the same.",
    "No pain, no gain. Shut up and train.",
    "Excuses don't burn calories.",
    "You miss 100% of the shots you don't take.",
    "Believe you can and you're halfway there."
];


const dietPlans = {
    lose: {
        monday: {
            breakfast: "Lemon water + 5 almonds, Oats with milk + 1 fruit",
            lunch: "Brown rice + dal + salad",
            dinner: "Soup + 1 roti + sabzi",
            snacks: "Green tea + roasted chana"
        },
        tuesday: {
            breakfast: "Warm water + chia seeds, Vegetable poha",
            lunch: "2 rotis + mixed vegetables + curd",
            dinner: "Grilled paneer + salad",
            snacks: "Green tea + makhana"
        },
        wednesday: {
            breakfast: "Green tea + 1 banana, Besan chilla + chutney",
            lunch: "Brown rice + dal + boiled egg",
            dinner: "Khichdi + salad",
            snacks: "Black coffee + nuts"
        },
        thursday: {
            breakfast: "Lemon water + almonds, Upma + sprouts",
            lunch: "2 rotis + dal + sabzi",
            dinner: "Vegetable soup + 1 roti",
            snacks: "Coconut water + fruit"
        },
        friday: {
            breakfast: "Green tea + soaked methi seeds, Oats + apple",
            lunch: "Brown rice + sambar + salad",
            dinner: "Grilled chicken + veggies",
            snacks: "Tea + roasted peanuts"
        },
        saturday: {
            breakfast: "Cumin water + 5 almonds, Idli + sambar",
            lunch: "2 rotis + dal + sabzi",
            dinner: "Clear vegetable soup + roti",
            snacks: "Green tea + sprouts"
        },
        sunday: {
            breakfast: "Lemon water + fruit, Smoothie (oats + banana)",
            lunch: "Veg pulao + raita",
            dinner: "Light khichdi + salad",
            snacks: "Tea + fox nuts"
        }
    },
    maintain: {
        monday: {
            breakfast: "Almonds + warm milk, 2 boiled eggs + toast",
            lunch: "2 rotis + rice + dal + sabzi",
            dinner: "Paneer curry + rice",
            snacks: "Tea + fruits"
        },
        tuesday: {
            breakfast: "Lemon water + dry fruits, Upma + curd",
            lunch: "Roti + chole + salad",
            dinner: "Chicken curry + roti",
            snacks: "Coffee + peanuts"
        },
        wednesday: {
            breakfast: "Milk + banana, Poha + sprouts",
            lunch: "Rice + dal + fish/paneer",
            dinner: "Khichdi + curd",
            snacks: "Tea + makhana"
        },
        thursday: {
            breakfast: "Almonds + water, Dosa + sambar",
            lunch: "2 rotis + sabzi + dal",
            dinner: "Grilled paneer + soup",
            snacks: "Coconut water + fruit"
        },
        friday: {
            breakfast: "Milk + dry fruits, Oats with milk",
            lunch: "2 rotis + rajma + salad",
            dinner: "Rice + dal + sabzi",
            snacks: "Tea + nuts"
        },
        saturday: {
            breakfast: "Lemon water + almonds, Paratha + curd",
            lunch: "Rice + chicken/fish + veggies",
            dinner: "Roti + dal + vegetables",
            snacks: "Coffee + sandwich"
        },
        sunday: {
            breakfast: "Milk + dry fruits, Smoothie + oats",
            lunch: "Rice + dal + paneer curry",
            dinner: "Khichdi + salad",
            snacks: "Tea + nuts"
        }
    },
    gain: {
        monday: {
            breakfast: "Milk + banana + almonds, Paratha + curd + paneer",
            lunch: "Rice + dal + chicken curry",
            dinner: "Roti + rice + dal + milk",
            snacks: "Peanut butter sandwich"
        },
        tuesday: {
            breakfast: "Milkshake + dry fruits, 3 boiled eggs + toast",
            lunch: "Rice + rajma + sabzi",
            dinner: "Paneer curry + rice",
            snacks: "Milk + banana"
        },
        wednesday: {
            breakfast: "Milk + almonds, Poha + omelette",
            lunch: "Chicken biryani + curd",
            dinner: "Roti + dal + ghee",
            snacks: "Nuts + smoothie"
        },
        thursday: {
            breakfast: "Banana + milk, Paratha + paneer",
            lunch: "Rice + dal + fish curry",
            dinner: "Khichdi + milk",
            snacks: "Fruit + peanut butter"
        },
        friday: {
            breakfast: "Milk + almonds, Bread omelette + banana",
            lunch: "Rice + rajma + sabzi + curd",
            dinner: "Paneer curry + rice",
            snacks: "Milkshake + nuts"
        },
        saturday: {
            breakfast: "Milk + banana, Dosa + chutney + eggs",
            lunch: "3 rotis + chicken curry",
            dinner: "Dal + rice + milk",
            snacks: "Peanut butter sandwich"
        },
        sunday: {
            breakfast: "Milk + dates, Poha + boiled eggs",
            lunch: "Biryani or pulao + curd",
            dinner: "Roti + dal + ghee",
            snacks: "Nuts + smoothie"
        }
    }
};


document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    loadTheme();
    setupEventListeners();
    renderDashboard();
    renderWorkouts();
    renderMeals();
    updateCalorieProgress();
    updateWaterProgress();
    displayRandomQuote();
}

// Theme Management
function loadTheme() {
    const theme = localStorage.getItem('theme') || 'light';
    document.body.classList.toggle('dark-mode', theme === 'dark');
    updateThemeIcon();
}

function toggleTheme() {
    const isDark = document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeIcon();
}

function updateThemeIcon() {
    const icon = document.querySelector('#theme-toggle i');
    const isDark = document.body.classList.contains('dark-mode');
    icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
}


function setupEventListeners() {
  
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);

  
    document.getElementById('workout-form').addEventListener('submit', handleWorkoutSubmit);

   
    document.getElementById('meal-form').addEventListener('submit', handleMealSubmit);

    
    document.getElementById('bmi-form').addEventListener('submit', calculateBMI);



    
    document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            targetElement.scrollIntoView({ behavior: 'smooth' });
        });
    });
}


function renderDashboard() {
    updateCompletedWorkouts();
    updateCaloriesConsumed();
    updateBMIDisplay();
    renderCharts();
}

function updateCompletedWorkouts() {
    const completed = workouts.filter(w => w.completed).length;
    document.getElementById('completed-workouts').textContent = completed;
}

function updateCaloriesConsumed() {
    const today = new Date().toDateString();
    const todayMeals = meals.filter(m => new Date(m.date).toDateString() === today);
    const total = todayMeals.reduce((sum, meal) => sum + meal.calories, 0);
    document.getElementById('calories-consumed').textContent = total;
}

function updateBMIDisplay() {
    const bmi = localStorage.getItem('bmi');
    const category = localStorage.getItem('bmiCategory');
    if (bmi && category) {
        document.getElementById('bmi-result').textContent = bmi;
        document.getElementById('bmi-category').textContent = category;
    }
}

function renderCharts() {
    renderWorkoutChart();
    renderCalorieChart();
}

function renderWorkoutChart() {
    const ctx = document.getElementById('workoutChart').getContext('2d');
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
    const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const workoutCounts = days.map(day => workouts.filter(w => w.day === day).length);

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Workouts',
                data: workoutCounts,
                backgroundColor: 'rgba(102, 126, 234, 0.6)',
                borderColor: 'rgba(102, 126, 234, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

function renderCalorieChart() {
    const ctx = document.getElementById('calorieChart').getContext('2d');
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const calorieData = days.map(day => {
        const dayMeals = meals.filter(m => {
            const mealDate = new Date(m.date);
            return mealDate.toLocaleDateString('en-US', { weekday: 'short' }) === day;
        });
        return dayMeals.reduce((sum, meal) => sum + meal.calories, 0);
    });

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: days,
            datasets: [{
                label: 'Calories',
                data: calorieData,
                backgroundColor: 'rgba(255, 154, 158, 0.6)',
                borderColor: 'rgba(255, 154, 158, 1)',
                borderWidth: 2,
                fill: true
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

function displayRandomQuote() {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    document.getElementById('motivational-quote').textContent = randomQuote;
}


function handleWorkoutSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('workout-name').value;
    const sets = parseInt(document.getElementById('workout-sets').value);
    const muscle = document.getElementById('workout-muscle').value;
    const day = document.getElementById('workout-day').value;

    if (currentWorkoutId !== null) {
        
        const workout = workouts.find(w => w.id === currentWorkoutId);
        workout.name = name;
        workout.sets = sets;
        workout.muscle = muscle;
        workout.day = day;
    } else {
       
        const workout = {
            id: Date.now(),
            name,
            sets,
            muscle,
            day,
            completed: false
        };
        workouts.push(workout);
    }

    saveWorkouts();
    renderWorkouts();
    renderDashboard();
    bootstrap.Modal.getInstance(document.getElementById('workoutModal')).hide();
    e.target.reset();
    currentWorkoutId = null;
}

function renderWorkouts() {
    const container = document.getElementById('weekly-workouts');
    container.innerHTML = '';

    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

    days.forEach(day => {
        const dayWorkouts = workouts.filter(w => w.day === day);
        const dayCard = document.createElement('div');
        dayCard.className = 'col-md-12 mb-4';
        dayCard.innerHTML = `
            <div class="card workout-card">
                <div class="card-body">
                    <h5 class="card-title">${day.charAt(0).toUpperCase() + day.slice(1)}</h5>
                    <div id="workouts-${day}">
                        ${dayWorkouts.map(workout => `
                            <div class="d-flex justify-content-between align-items-center mb-2 p-2 bg-white bg-opacity-25 rounded">
                                <div>
                                    <strong>${workout.name}</strong> (${workout.muscle}) - ${workout.sets} sets
                                </div>
                                <div>
                                    <button class="btn btn-sm btn-success me-2" onclick="toggleWorkout(${workout.id})">
                                        <i class="fas ${workout.completed ? 'fa-check-circle' : 'fa-circle'}"></i>
                                    </button>
                                    <button class="btn btn-sm btn-warning me-2" onclick="editWorkout(${workout.id})">
                                        <i class="fas fa-edit"></i>
                                    </button>
                                    <button class="btn btn-sm btn-danger" onclick="deleteWorkout(${workout.id})">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
        container.appendChild(dayCard);
    });
}

function toggleWorkout(id) {
    const workout = workouts.find(w => w.id === id);
    workout.completed = !workout.completed;
    saveWorkouts();
    renderWorkouts();
    renderDashboard();
}

function editWorkout(id) {
    const workout = workouts.find(w => w.id === id);
    document.getElementById('workout-name').value = workout.name;
    document.getElementById('workout-sets').value = workout.sets;
    document.getElementById('workout-muscle').value = workout.muscle;
    document.getElementById('workout-day').value = workout.day;
    currentWorkoutId = id;
    new bootstrap.Modal(document.getElementById('workoutModal')).show();
}

function deleteWorkout(id) {
    workouts = workouts.filter(w => w.id !== id);
    saveWorkouts();
    renderWorkouts();
    renderDashboard();
}

function saveWorkouts() {
    localStorage.setItem('workouts', JSON.stringify(workouts));
}


function handleMealSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('meal-name').value;
    const calories = parseInt(document.getElementById('meal-calories').value);

    const meal = {
        id: Date.now(),
        name,
        calories,
        date: new Date().toISOString()
    };

    meals.push(meal);
    saveMeals();
    renderMeals();
    updateCalorieProgress();
    renderDashboard();
    e.target.reset();
}

function renderMeals() {
    const list = document.getElementById('meal-list');
    const today = new Date().toDateString();
    const todayMeals = meals.filter(m => new Date(m.date).toDateString() === today);

    list.innerHTML = todayMeals.map(meal => `
        <li class="list-group-item d-flex justify-content-between align-items-center">
            ${meal.name}
            <div>
                <span class="badge bg-primary rounded-pill">${meal.calories} cal</span>
                <button class="btn btn-sm btn-danger ms-2" onclick="deleteMeal(${meal.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </li>
    `).join('');
}

function deleteMeal(id) {
    meals = meals.filter(m => m.id !== id);
    saveMeals();
    renderMeals();
    updateCalorieProgress();
    renderDashboard();
}

function updateCalorieProgress() {
    const today = new Date().toDateString();
    const todayMeals = meals.filter(m => new Date(m.date).toDateString() === today);
    const total = todayMeals.reduce((sum, meal) => sum + meal.calories, 0);
    const percentage = Math.min((total / calorieGoal) * 100, 100);

    document.getElementById('total-calories').textContent = total;
    document.getElementById('calorie-progress').style.width = `${percentage}%`;
}

function saveMeals() {
    localStorage.setItem('meals', JSON.stringify(meals));
}


function showDietPlan(goal) {
    const plan = dietPlans[goal];
    const content = document.getElementById('diet-plan-content');
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

    content.innerHTML = `
        <div class="card">
            <div class="card-body">
                <h5 class="card-title">${goal.charAt(0).toUpperCase() + goal.slice(1)} Weight Plan - Full Week</h5>
                ${days.map(day => `
                    <div class="mb-4">
                        <h6 class="text-primary">${day.charAt(0).toUpperCase() + day.slice(1)}</h6>
                        <div class="row">
                            <div class="col-md-6">
                                <strong>Breakfast:</strong> ${plan[day].breakfast}<br>
                                <strong>Lunch:</strong> ${plan[day].lunch}
                            </div>
                            <div class="col-md-6">
                                <strong>Dinner:</strong> ${plan[day].dinner}<br>
                                <strong>Snacks:</strong> ${plan[day].snacks}
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}


function calculateBMI(e) {
    e.preventDefault();
    const height = parseFloat(document.getElementById('height').value) / 100;
    const weight = parseFloat(document.getElementById('weight').value);
    const bmi = (weight / (height * height)).toFixed(2);

    let category;
    if (bmi < 18.5) category = "Underweight";
    else if (bmi < 25) category = "Normal weight";
    else if (bmi < 30) category = "Overweight";
    else category = "Obese";

    document.getElementById('bmi-result').textContent = bmi;
    document.getElementById('bmi-category').textContent = category;

   
    localStorage.setItem('bmi', bmi);
    localStorage.setItem('bmiCategory', category);
}




function addGlass() {
    waterGlasses = Math.min(waterGlasses + 1, 4);
    updateWaterProgress();
    localStorage.setItem('waterGlasses', waterGlasses);
}

function resetWater() {
    waterGlasses = 0;
    updateWaterProgress();
    localStorage.setItem('waterGlasses', waterGlasses);
}

function updateWaterProgress() {
    const percentage = (waterGlasses / 4) * 100;
    document.getElementById('water-progress').style.width = `${percentage}%`;
    document.getElementById('glasses-consumed').textContent = waterGlasses;
}
