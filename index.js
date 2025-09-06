const buttonColours = ["red", "blue", "yellow", "purple"];
let randomChosenColour;
let gamePattern = [];
let userClickedPattern = [];
let level = 0;
let oneClickStart = true;
//Check keyPress to start the game
    $(document).on("keypress", function(event){
        if(oneClickStart){
            nextSequence();
            oneClickStart = false;
        }
    });

$(".square").on("click", function(){
    let userChosenColour = $(this).attr("id");
    userClickedPattern.push(userChosenColour);

    let lastIndex = userClickedPattern.length - 1;
    let answer = checkAnswer(lastIndex);
    if(answer){
        if(userClickedPattern.length === gamePattern.length){
            setTimeout(function(){
                nextSequence();
                userClickedPattern = [];
            }, 1000);
        }
    }else{
        $(".title").html("You failed, chupapi! Press a key to restart");
        let bodyClass = $("body");
        bodyClass.attr("style", "background-image: url(Wallpaper/red.png);");
        setTimeout(function(){
            bodyClass.attr("style", "background-image: url(Wallpaper/minecraft_bg.png);");
        }, 100);
        oneClickStart = true;
        level = 0;
        gamePattern = [];
        userClickedPattern = [];
    }
    animatePress(userChosenColour);
    playSound(userChosenColour);


})
function animatePress(name){
    $("#" + name).fadeOut(125).fadeIn(125);
}
function nextSequence(){
    level++;
    let randNum= Math.floor(Math.random() * 4);
    randomChosenColour = buttonColours[randNum];
    gamePattern.push(randomChosenColour);
    $(".title").html("Level " + level);
    $("#" + randomChosenColour).fadeOut(125).fadeIn(125);
}
function playSound(name){
    const audioPath = new Audio("Audio/" + name + ".mp3");
    audioPath.play();
}
function checkAnswer(lastIndex){
    let lastGamePatternIndx = gamePattern.length - 1;
        if(userClickedPattern[lastIndex] === gamePattern[lastIndex]){
            return true;
        }
}