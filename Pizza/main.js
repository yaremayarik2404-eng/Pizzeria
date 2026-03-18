$(document).ready(() => {
    let ingredientGram = {
        mozzarella: 0, parmesan: 0, "goat-cheese": 0,
        pepperoni: 0, sausage: 0, ham: 0, bacon: 0,
        tomato: 0, mushroom: 0, olive: 0, "bell-pepper": 0, onion: 0,
        "black-crust": 0, tomatoes: 0 
    };

    const valueIngredient = {
        mozzarella: 30, parmesan: 10, "goat-cheese": 20,
        pepperoni: 15, sausage: 20, ham: 20, bacon: 15,
        tomato: 1, mushroom: 10, olive: 5, "bell-pepper": 10, onion: 5,
        "black-crust": 1, tomatoes: 1
    };

    let selectedIngredients = [];
    let totalPrice = 9.99;
    let currentOrderIndex = 0; 

    const pizzaBuyer = [
        { 
            name: "Mike", age: 20, wanna: "Хочу таку піцу, щоб сир тягнувся до стелі!", 
            price: 200, emoje: "🧒", favoritePizza: "Cheese Blast", rating: 5, 
            goodview: "Бро, це сирний рай! Я ледь не заплутався в цих нитках моцарели. Респект!",
            badview: "Чувак, де сир? Він мав тягнутися до стелі, а тут навіть до зубів не дістає.",
            composition: { 
                vegetables: [], meat: [], 
                cheese: [{ item: "mozzarella", amount: 150 }, { item: "parmesan", amount: 50 }], 
                extraOptions: [{ option: "double-cheese", amount: 1 }, { option: "extra-cheese", amount: 1 }] 
            } 
        },
        { 
            name: "Svitlana", age: 25, wanna: "Мені щось легке і з овочами, стежу за фігурою.", 
            price: 180, emoje: "👩‍🦰", favoritePizza: "Garden Fresh", rating: 4, 
            goodview: "Яка свіжість! Овочі хрумтять, а легкість просто неймовірна. Дякую за баланс!",
            badview: "Вибачте, але це занадто важка страва. Здається, з інгредієнтами щось наплутали.",
            composition: { 
                vegetables: [{ item: "tomato", amount: 3 }, { item: "mushroom", amount: 40 }, { item: "bell-pepper", amount: 30 }, { item: "onion", amount: 10 }, { item: "olive", amount: 8 }], 
                meat: [], cheese: [{ item: "mozzarella", amount: 100 }], extraOptions: [] 
            } 
        },
        { 
            name: "Oleg", age: 34, wanna: "М'яса! Більше м'яса! І гострого перцю!", 
            price: 250, emoje: "🧔", favoritePizza: "Meat Lover", rating: 5, 
            goodview: "Оце я розумію — вечеря справжнього вікінга! М'яса стільки, що серце радіє.",
            badview: "Де мій бекон? Я замовив м'ясну бомбу, а отримав якусь дієтичну пародію!",
            composition: { 
                vegetables: [{ item: "onion", amount: 20 }], 
                meat: [{ item: "pepperoni", amount: 12 }, { item: "sausage", amount: 60 }, { item: "bacon", amount: 40 }, { item: "ham", amount: 50 }], 
                cheese: [{ item: "mozzarella", amount: 120 }], extraOptions: [{ option: "black-crust", amount: 1 }] 
            } 
        },
        { 
            name: "Yulia", age: 19, wanna: "Хочу піцу з ананасами, і нехай хейтери мовчать.", 
            price: 210, emoje: "👧", favoritePizza: "Hawaiian Plus", rating: 3, 
            goodview: "Смак дитинства! Солоденько, соковито і саме так, як я люблю. Всім хейтерам назло!",
            badview: "Якось не склалося... Смак зовсім не той, на який я розраховувала. Мало ананасового настрою.",
            composition: { 
                vegetables: [{ item: "tomato", amount: 2}], 
                meat: [{ item: "ham", amount: 70 }, { item: "bacon", amount: 30 }], 
                cheese: [{ item: "mozzarella", amount: 120 }], extraOptions: [{ option: "tomatoes", amount: 1 }] 
            } 
        },
        { 
            name: "Andriy", age: 42, wanna: "Класика на чорному тісті — це стильно.", 
            price: 190, emoje: "👨‍💼", favoritePizza: "Black Margherita", rating: 5, 
            goodview: "Вишукано. Чорне тісто додає особливого шарму, а начинка підкреслює статус.",
            badview: "Стиль є, а смаку немає. Ви порушили гармонію класичної рецептури.",
            composition: { 
                vegetables: [{ item: "tomato", amount: 6 }], meat: [], 
                cheese: [{ item: "mozzarella", amount: 130 }, { item: "parmesan", amount: 20 }], 
                extraOptions: [{ option: "black-crust", amount: 1 }, { option: "tomatoes", amount: 1 }] 
            } 
        },
        { 
            name: "Olena", age: 31, wanna: "Люблю багато грибів та козячий сир.", 
            price: 240, emoje: "👩‍🎨", favoritePizza: "Gourmet Mushroom", rating: 5, 
            goodview: "Неймовірне поєднання! Козячий сир і гриби — це справжнє мистецтво на тарілці.",
            badview: "Моя муза покинула мене після першого шматочка. Інгредієнти зовсім не збалансовані.",
            composition: { 
                vegetables: [{ item: "mushroom", amount: 100 }, { item: "onion", amount: 15 }], 
                meat: [], cheese: [{ item: "goat-cheese", amount: 60 }, { item: "parmesan", amount: 30 }], 
                extraOptions: [{ option: "extra-cheese", amount: 1}] 
            } 
        },
        { 
            name: "Taras", age: 28, wanna: "Максимальний набір інгредієнтів!", 
            price: 350, emoje: "👱‍♂️", favoritePizza: "Full House", rating: 4, 
            goodview: "Оце так щедрість! Тут є все і навіть більше. Моє поваження кухарю!",
            badview: "Виглядає як хаос. Ви щось забули покласти, або навпаки — всього забагато.",
            composition: { 
                vegetables: [{ item: "tomato", amount: 3 }, { item: "mushroom", amount: 30 }, { item: "bell-pepper", amount: 20 }], 
                meat: [{ item: "pepperoni", amount: 8 }, { item: "sausage", amount: 40 }, { item: "ham", amount: 40 }], 
                cheese: [{ item: "mozzarella", amount: 150 }], extraOptions: [{ option: "double-cheese", amount: 1 }] 
            } 
        },
        { 
            name: "Igor", age: 22, wanna: "Пікантна піца з беконом.", 
            price: 205, emoje: "🧑‍💻", favoritePizza: "Bacon Crisp", rating: 4, 
            goodview: "Код написаний без багів! Бекон хрумтить ідеально, пікантність на висоті.",
            badview: "404 Error: Бекон не знайдено або він не тієї консистенції. Потрібен рефакторинг рецепта.",
            composition: { 
                vegetables: [{ item: "onion", amount: 25 }, { item: "tomato", amount: 3 }], 
                meat: [{ item: "bacon", amount: 80 }], cheese: [{ item: "mozzarella", amount: 120 }], extraOptions: [] 
            } 
        },
        { 
            name: "Viktoria", age: 27, wanna: "Мрію про оливки та багато пармезану.", 
            price: 215, emoje: "👩‍💻", favoritePizza: "Olive Deluxe", rating: 5, 
            goodview: "Мрії збуваються! Оливки надають того самого середземноморського настрою. Божественно!",
            badview: "Це не та піца, про яку я мріяла. Мало пармезану, а оливки десь загубилися.",
            composition: { 
                vegetables: [{ item: "olive", amount: 15 }, { item: "bell-pepper", amount: 40 }], 
                meat: [{ item: "ham", amount: 40 }], 
                cheese: [{ item: "parmesan", amount: 60 }, { item: "mozzarella", amount: 80 }], 
                extraOptions: [{ option: "extra-cheese", amount: 1}] 
            } 
        },
        { 
            name: "Dmitro", age: 50, wanna: "Проста піца з салямі.", 
            price: 185, emoje: "👨‍🦳", favoritePizza: "Classic Pepperoni", rating: 3, 
            goodview: "Стара добра класика. Нічого зайвого, все по справі. Гарна робота.",
            badview: "Навіть просту річ можна зіпсувати. Сьогодні ви не впоралися з пропорціями.",
            composition: { 
                vegetables: [{ item: "tomato", amount: 4  }], meat: [{ item: "pepperoni", amount: 15  }], 
                cheese: [{ item: "mozzarella", amount: 130 }], extraOptions: [] 
            } 
        }
    ];
    // 2. ФУНКЦІЇ КНИГИ РЕЦЕПТІВ
    const $recipeContainer = $("#recipeBookContainer");

    function renderRecipeList() {
        let html = `<div class="recipe-list-view"><h3>📖 Книга Рецептів</h3><div class="recipe-grid">`;
        pizzaBuyer.forEach((buyer, index) => {
            html += `<div class="recipe-card" data-index="${index}">🍕 ${buyer.favoritePizza}</div>`;
        });
        html += `</div></div>`;
        $recipeContainer.html(html);
    }

    function renderRecipeDetail(index) {
        const pizza = pizzaBuyer[index];
        const comp = pizza.composition;
        const makeList = (items) => {
            if (!items || items.length === 0) return "<li><em>Немає</em></li>";
            return items.map(i => `<li>${i.item || i.option} <span>${i.amount}</span></li>`).join('');
        };

        let html = `
            <div class="recipe-detail-view" style="display: block;">
                <div class="recipe-detail-header">
                    <h3>${pizza.favoritePizza}</h3>
                    <button class="back-to-recipes-btn">⬅ Назад</button>
                </div>
                <div class="recipe-composition">
                    <div class="composition-category"><h4>Овочі</h4><ul>${makeList(comp.vegetables)}</ul></div>
                    <div class="composition-category"><h4>М'ясо</h4><ul>${makeList(comp.meat)}</ul></div>
                    <div class="composition-category"><h4>Сир</h4><ul>${makeList(comp.cheese)}</ul></div>
                    <div class="composition-category"><h4>Додаткові опції</h4><ul>${makeList(comp.extraOptions)}</ul></div>

                </div>
            </div>`;
        $recipeContainer.hide().html(html).fadeIn(300);
    }

    function showRandomOrder() {
        currentOrderIndex = Math.floor(Math.random() * pizzaBuyer.length);
        const buyer = pizzaBuyer[currentOrderIndex];
        
        $("#buyer-name").text(`${buyer.name}, ${buyer.age} років`);
        $("#buyer-emoji").text(buyer.emoje);
        $("#buyer-wanna").text(`"${buyer.wanna}"`);
        $("#buyer-favorite").text(`❤ Улюблена: ${buyer.favoritePizza}`);
        $("#buyer-rating").text(`⭐ Рейтинг: ${buyer.rating}/5`);
        $(".order-details").hide().fadeIn(500);
    }

    function CheckIngredientInPizza() {
        const pizza = pizzaBuyer[currentOrderIndex];
        const comp = pizza.composition;
        let errors = [];

        const requirements = [...comp.vegetables, ...comp.meat, ...comp.cheese, ...comp.extraOptions];

        console.log(requirements)
        
        requirements.forEach(req => {
            const name = req.item || req.option;
            const need = req.amount;
            const have = ingredientGram[name] || 0;

            if (have < need) {
                errors.push(`Мало ${name}: треба ${need}, а у вас ${have}`);
            } else if (have > need + 40) {
                errors.push(`Забагато ${name}!`);
            }
        });
        function restartGame(){
            $("#ingredients").empty(); 
            for (let key in ingredientGram) ingredientGram[key] = 0;
            totalPrice = 9.99;
            $(".order-status").text(`Статус: Очікування...`)
            $(".option-item").removeClass("active")
            $(".pizzaPrice p").text("9.99$");
        }
        if (errors.length === 0) {
            $("#buyer-wanna").text(`${pizzaBuyer[currentOrderIndex].goodview}`)
            $(".order-status").text(`Оцінка: ✅👍😋😍`)
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });

            setTimeout(()=>{
                restartGame()
                showRandomOrder()
            }, 7000)
        } else {
            $("#buyer-wanna").text(`${pizzaBuyer[currentOrderIndex].badview}`)
            $(".order-status").text(`Оцінка: 👎❌`)
                window.scrollTo({
                top: 0,
                behavior: 'smooth'
                });

            setTimeout(()=>{
                restartGame()
                showRandomOrder()
            }, 7000)

        }
    }

    renderRecipeList();

    $recipeContainer.on("click", ".recipe-card", function() {
        renderRecipeDetail($(this).data("index"));
    });

    $recipeContainer.on("click", ".back-to-recipes-btn", function() {
        renderRecipeList();
    });

    function GoOnMain(){
        $(this).css({ width: "100%", marginTop: "1%", transform: "translateY(-25%)", opacity: "0.9" });
        $(".reviewGame").fadeOut(400);
        $(".contPizza").show().addClass("aniPizza");
        setTimeout(() => {
            $(".main").fadeIn(800).css("display", "flex");
            showRandomOrder(); 
        }, 500);
    }
    $(".contIntro").click(GoOnMain);

    $(".category-tab").click(function() {
        $(".category-tab").removeClass("active");
        $(this).addClass("active");
        $(".ingredients-grid").hide();
        $(`.ingredients-grid[data-category="${$(this).data("category")}"]`).fadeIn();
    });

    $(".ingredient-item").on("click", function(){
        const ingredient = $(this).data("ingredient");
        const price = Number($(this).data("price"));
        
        ingredientGram[ingredient] += valueIngredient[ingredient];
        
        selectedIngredients.push({ ingredient, price });
        updatePrice(price);
        addIngredientToPizza(ingredient);
    });

    $(".option-item").on("click", function(){
        const type = $(this).data("option");
        $(this).toggleClass("active");
        const active = $(this).hasClass("active");
        
        ingredientGram[type] = active ? 1 : 0;
        updatePrice(active ? 2.0 : -2.0);

        if(type === "black-crust") $(".base-dough").css("background", active ? "#222" : "#f4d06f");
        if(type === "tomatoes") active ? $("#sauce").fadeIn() : $("#sauce").fadeOut();
    });

    function addIngredientToPizza(ingredient){
        const $el = $(`<div class="pizza-ingredient ${ingredient}" data-ingredient="${ingredient}"></div>`);
        const pos = getRandomPosition();
        $el.css({ left: pos.x + "px", top: pos.y + "px" });

        $el.on("click", function(){
            const name = $(this).data("ingredient");
            ingredientGram[name] -= valueIngredient[name];
            
            const idx = selectedIngredients.findIndex(o => o.ingredient === name);
            if(idx !== -1) updatePrice(-selectedIngredients.splice(idx, 1)[0].price);
            
            $(this).remove();
        });
        $("#ingredients").append($el);
    }

    function updatePrice(amount) {
        totalPrice += amount;
        $(".pizzaPrice p").text(totalPrice.toFixed(2) + "$");
    }

    function getRandomPosition() {
        const radius = Math.random() * 130;
        const angle = Math.random() * Math.PI * 2;
        return { x: 200 + radius * Math.cos(angle) - 15, y: 200 + radius * Math.sin(angle) - 15 };
    }

    $("<button class='check-pizza-btn'>Подати піцу</button>").appendTo(".contToTakePizza").click(() => CheckIngredientInPizza());
    $(".next-order-btn").on("click", showRandomOrder)
});