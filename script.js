$(document).ready(function() {
    // All possible symbols (add more if you want)
    let allSymbols = ["🍎","🍌","🍇","🍓","🍒","🍍","🥝","🍉","🍋","🍑","🍊","🍏","🍈","🍐","🥥","🥭"];
    let pairsCount = { easy: 6, medium: 8, hard: 12 };

    let symbols, cards, firstCard = null, secondCard = null, lockBoard = false;
    let moves = 0, matched = 0, timer = 0, timerInterval, gameStarted = false, currentDifficulty = "medium";

    function startGame() {
        $("#gameBoard").empty();
        $("#winMessage").hide();
        moves = 0;
        matched = 0;
        timer = 0;
        $("#moves").text(0);
        $("#timer").text(0);
        clearInterval(timerInterval);
        gameStarted = false;

        // Set symbols based on difficulty
        let numPairs = pairsCount[currentDifficulty];
        symbols = allSymbols.slice(0, numPairs);

        cards = symbols.concat(symbols);
        cards.sort(() => 0.5 - Math.random());
        for (let i = 0; i < cards.length; i++) {
            let card = $("<div></div>");
            card.addClass("card");
            card.attr("data-symbol", cards[i]);
            card.text("?");
            $("#gameBoard").append(card);
        }
    }

    $(document).on("click", ".card", function() {
        if (lockBoard) return;
        if ($(this).hasClass("flipped")) return;
        if (!gameStarted) {
            timerInterval = setInterval(function() {
                timer++;
                $("#timer").text(timer);
            }, 1000);
            gameStarted = true;
        }
        $(this).addClass("flipped");
        $(this).text($(this).data("symbol"));
        if (!firstCard) {
            firstCard = $(this);
        } else {
            secondCard = $(this);
            lockBoard = true;
            moves++;
            $("#moves").text(moves);
            if (firstCard.data("symbol") === secondCard.data("symbol")) {
                matched++;
                document.getElementById('matchSound').play();
                resetTurn();
                if (matched === symbols.length) {
                    clearInterval(timerInterval);
                    $("#winMessage").fadeIn();
                }
            } else {
                document.getElementById('wrongSound').play();
                setTimeout(function() {
                    firstCard.removeClass("flipped").text("?");
                    secondCard.removeClass("flipped").text("?");
                    resetTurn();
                }, 1000);
            }
        }
    });

    function resetTurn() {
        firstCard = null;
        secondCard = null;
        lockBoard = false;
    }

    $("#restart").click(function() {
        startGame();
    });

    $("#difficulty").change(function() {
        currentDifficulty = $(this).val();
        startGame();
    });

    startGame();
});
