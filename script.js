/*UPPGIFT 2 


Anrop innan blocket:
Ingen av dem skrivs ut, men "var" går att anropa utan att det ger ett fel.
Deklarationen av "var" hoistas, alltså lyfts över blocket och vi får värdet undefined.
*/
 //console.log(color);
 //console.log(sound);
 console.log(animal);
 

 /*Anrop i blocket:
 Alla variablerna går att anropa när de ligger inuti blocket efter deklarationen.
 */ 
{
    let color = "brown";
    const sound = "voff";
    var animal = "dog";
    console.log(color);
    console.log(sound);
    console.log(animal);
}
    
    
/*Anrop efter blocket:
 Endast "var" kan anropas efter blocket eftersom att den är en global variabel.
*/ 
 //console.log(color);
 //console.log(sound);
 console.log(animal);
 


 /*Reflektion uppgift 2

 1.Variablerna "let" och "const" är "block scoped" och är bara definierade i 
 blocket och kan endast anropas inom sitt block. "Const" går inte att ändra värde 
 på men det kan du göra med "let" och "var".
 "Var" har "function scope" och kan anropas utanför ett block, och är då
 deklarerad som en global variabel.
 Men skulle "var" vara deklarerad i en funktion så kommer den endast att existera 
 inuti den funktionen. "Var" kan även användas innan den deklareras som vi ser på 
 rad 10, men det kan inte variablerna "let" och "const".

 2. Reflektion om placerig av anrop av variablerna finns på rad 4, 14 och 27.


//Uppgift 3

/*Exempel */
/*1.*/
console.log("3" == 3); /*True*/
/*2.*/
console.log("3" === 3);/*False*/
/*3.*/
console.log(NaN == NaN);/*False*/
/*4*/
console.log(NaN === NaN);/*False*/
/*5.*/
console.log(null == undefined);/*True*/
/*6.*/
console.log(null === undefined);/*False*/
/*7.*/
console.log(undefined ? "truthy" : "falsy");/*Falsy*/


/*
Reflektion uppgift 3


Exempel 1 & 2

Operatorerna == och === kontrollerar om värden är lika eller skiljet sig åt,
de returnerar true om operanderna är lika och false om de skiljer sig.

I exempel 1. används == operatorn och returnerar true fast vi jämför en sträng 
och ett nummer. Detta är på grund av att == operatorn utför en typkonvertering 
och värderar strängen 3 och numret 3 som lika.


=== operatorn däremot gör en strik jämförelse och returnerar endast true om 
operanderna är exakt lika och utför ingen typkonvertering.
Detta ser vi i exempel 2. där den istället returnerar false.


Exempel 3 & 4

NaN (not a number) innebär att värdet är vad som helst men inte en siffra.
NaN är inte likvärdigt något annat värde, inte ens sig självt.

Detta ser vi i exempel 3 & 4 där resultatet blir false med både == och 
=== operatorerna. 


Exempel 5 & 6

Null indikerar att det inte finns något värde. En variabel kan medvetet tilldelas värdet
null när den saknar ett värde.

Undefined indikerar också avsaknad av värde, men undefined är värdet av variabler 
som ännu inte har initierats.
Även funktioner som inte returnerar något ger värdet undefined.

I exempel 5 returneras true då == operatorn anser att de är lika.

I exempel 6 returneras false då vi anväder === operatorn som gör en strikt jämförelse.


Exempel 7

Alla värden kan konverteras till boolean värden och följande sex värden konverterar 
till false och kallas falsy värden:
undefined
null
0
-0
NaN
""
Alla andra värden konverterar till true och kallas för truthy värden.

I exempel 7 anväder vi ternary operatorn för att avgöra om undefined är truthy eller
falsy. Eftersom undefined är ett av värdena som konverteras till false så värderas
den till falsy.


Ett uttryck som står för sig själv i en ternary operator eller i en if sats kommer
att värderas till truthy eller falsy.
Vad den returnerar beror på om värdet är ett av de sex värden som nämndes i exempel
7 (rad 111), då returneras falsy. Är värdet något annat än någon av de sex värderna 
returnes truthy.
*/




//Uppgift 4

console.log(greet("Emelie"))//Funktionsdeklarationen kan anropas innan i och med att funktionen hoistas.

//console.log(name); Kan inte anropas innan eftersom variabeln name inte har deklarerats än.

//name = "Leopold"; Felmeddelande.

//Funktionsdeklaration
function greet(name) {
    console.log(name); //Kan skriva ut när den ligger i funktionen
    name = "Leopold";//funkar, namnet ändras
    return "Hej " + name; //returnerar Hej Leopold  
}


const greetValue = greet("Emelie");
console.log(greet("Emelie"));//Skriver ut Hej Leopold

let name = "Leo";
console.log(name);//Skriver ut Leo


/*

Reflektion uppgift 4
1.
Funktionsdeklaration
En funktionsdekaration består av nyckelordet function och en identifierare som ger 
funktionen sitt namn. Den består även av paranteser som innehåller parametrar och 
måsvingar som är funktionens body.
Funktionens namn blir till en variabel och värdet är själva funktionen.
En funktionsdeklaration "hoistas" till toppen av scriptet vilket gör att funktionen
kan anropas innan den deklareras.
I mitt kodexemplel valde jag att använda mig av en funktionsdeklaration eftersom att 
den går att anropa på flera ställen i koden vilket gjorde det enklare att visa flera
exempel på ufskrifter. 

Funktionsuttryck
När det kommer till funktionsuttryck är funktionsnamnet frivilligt och funktionen
deklarerar inte en variabel. Du behöver själv tilldela den till en variabel 
om den ska användas flera gånger.
Om ett funktionsuttryck innehåller ett namn så blir funktionsnamnet en lokal variabel 
inne i funktionen och kan inte anropas utanför funktionen.
En annan skillnad mot funktionsdeklarationen är att ett funktionsuttryck inte "hoistas"
och måste definieras och tilldelas en variabel innan den kan anropas.

Arrowfunktion
Arrowfunktioner använder => "arrow" för att separera funktionenes parametrar från från bodyn.
Den använder inte nyckelordet function och eftersom arrow funktioner är uttryck behövs 
inte hellernågot funktionsnamn vilket gör att de har en väldigt kompakt syntax.

2. En funktionsdeklaration kan anropas innan funktionen har deklarerats men det kan inte 
funktionsuttryck eller en arrow funktion. Detta ser vi även exempel på i koden där 
funktionsdeklarationen testas att anropas innan och det fungerar.

3. Om vi ändrar variabeln name innan funktionen så får vi ett felmeddelande, detta är för att
variablen name inte har dekarerats än.
Om vi ändrar variabeln i funktionen så fungerar det och det nya namnet skrivs ut, detta är för
att parametern name i funktionen ändras till det nya värdet på name.

4.
Parametrar är värden inom parentes som skickar in värden till en funktion.

En variabel är namnet på referensen till värdet och den kan deklareras med "var", "let" eller "const".

Ett argument är ett värde inom paranteser som vi kan skicka med in i en funktion.

*/