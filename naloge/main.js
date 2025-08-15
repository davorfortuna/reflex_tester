let zacetni;
let koncni;
let razlika;
let reflex = true;
var results = [];
var results = JSON.parse(localStorage.getItem("results"));
if (!results) {results = []}
var thebest = JSON.parse(localStorage.getItem("thebest"));
if (!thebest) thebest = {place:1,time:0}
var konec = false;
var allTime = 1000000000;
console.log(konec)
console.log(results.length)
function prepresults(razlika) {
    results.push({ time: razlika });
    console.log(results)
    results.sort((a, b) => a.time - b.time);

    

    results.forEach((item, index) => {
        item.place = index + 1;
    });

    localStorage.setItem("results",JSON.stringify(results))
    localStorage.setItem("thebest",JSON.stringify(results[0]))
    thebest = results[0]

    //writeresults(razlika)
}

function writeresults() {
    for (n=0; n<results.length; n++) {
        console.log("dela2!")
        var tr=document.createElement("tr")
        console.log("dela3!")
        document.getElementById("resultsBody").appendChild(tr)
        console.log("dela4!")
        var td=document.createElement("td")
        console.log("dela5!")
        td.innerHTML=results[n].place
        console.log("dela6!")
        tr.appendChild(td)
        console.log("dela7!") 
        var td=document.createElement("td")
        console.log("dela8!")
        td.innerHTML=results[n].time
        console.log("dela9!")
        tr.appendChild(td)
        console.log("koncno dela!!!")
    }
}

function koncajtest1() {
    if (konec == false) {
        koncni = Date.now();
        razlika = koncni - zacetni;

        if (!zacetni || razlika < 0) {
            reflex = false;
            razlika = "To early"
            document.getElementById("result").textContent = razlika;
        } else {
            document.getElementById("result").textContent = "Reaction time: " + razlika + " ms";
            prepresults(razlika)
        }
        console.log("Reaction time:", razlika, "ms");
        console.log("Valid reflex:", reflex);
        console.log(konec)
        konec = true
    }
}

function bere() {
    setTimeout(() => {
        document.body.style.backgroundColor = "red";
        zacetni = Date.now();
    }, 10000 + 1000 * Math.random());
}

function showthebest() {
    document.getElementById("h2").textContent = thebest.time;
    console.log("thebest!")
}

function reset(results) {
    var resultsBody = document.getElementById("resultsBody");
    var vrstice = resultsBody.rows.length;
    console.log(vrstice);

    for (var i = vrstice - 1; i >= 0; i--) {
        resultsBody.deleteRow(i);
    }

    results = [];
    localStorage.removeItem("results");
    // prepresults(razlika);
    // writeresults();
}