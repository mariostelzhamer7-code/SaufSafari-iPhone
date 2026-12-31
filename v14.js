(function source14(){
'use strict';
window.SaufSafariV14=function(){
if(window.__saufsafari14)return;window.__saufsafari14=true;
Object.assign(TR.de,{difficulty:'Schwierigkeit',easy:'Leicht',medium:'Mittel',hard:'Schwer',skipPlayer:'⏭ Spieler überspringen',duelStart:'⚔️ Sieger wählen',duelTitle:'⚔️ Wer hat gewonnen?',duelInfo:'Wähle den Sieger des Duells.',voteStart:'🗳️ Jetzt abstimmen',voteTitle:'🗳️ Gruppen-Abstimmung',voteInfo:'Stimmt nacheinander ab. Bis zum Ergebnis bleiben die Stimmen geheim.',votePerson:'ist an der Reihe',votePass:'Stimme auslassen',voteResult:'🏆 Abstimmungsergebnis',voteFinish:'🍻 Weiter zur Schluckverteilung',voteVotes:'Stimmen',voteDone:'Abstimmung abgeschlossen.',rule14t:'🎯 Schwierigkeit, Duelle & Abstimmungen',rule14:'Je schwieriger die Frage, desto mehr Schlucke. Bei Duellen wählst du den Gewinner; bei Gruppenfragen stimmen alle nacheinander ab. Spieler können eine Runde aussetzen.',version:'Version 1.4.5 · Created by MS'});
Object.assign(TR.en,{difficulty:'Difficulty',easy:'Easy',medium:'Medium',hard:'Hard',skipPlayer:'⏭ Skip player',duelStart:'⚔️ Choose winner',duelTitle:'⚔️ Who won?',duelInfo:'Select the winner of the challenge.',voteStart:'🗳️ Start voting',voteTitle:'🗳️ Group vote',voteInfo:'Vote one by one. Choices stay private until the results.',votePerson:'is voting',votePass:'Skip vote',voteResult:'🏆 Voting result',voteFinish:'🍻 Continue to sip allocation',voteVotes:'votes',voteDone:'Voting complete.',rule14t:'🎯 Difficulty, duels & voting',rule14:'Harder challenges carry more sips. Choose a winner in duels, vote together on group questions, and skip a player for a round.',version:'Version 1.4.5 · Created by MS'});
if(!Array.isArray(state.recentTopics))state.recentTopics=[];
const add=(id,de,en,sex,diff,topic,opt={})=>{if(DATA.cards.some(c=>c[0]===id))return;DATA.cards.push([id,'Neue Runde',opt.task?'Aufgabe':'Frage',de,opt.min||2,!!opt.malePresent,!!opt.femalePresent,!!opt.male,!!opt.female,en,!!sex,diff,topic,!!opt.vote,!!opt.duel]);};
const F=[
['{spieler}, Klartext: Wie viele Zentimeter traust du {mann} beim besten Stück zu? Nenne eine genaue Zahl!','{spieler}, be bold: how many centimetres do you reckon {mann} is packing? Give an exact number!',1,3,'body',{female:1,malePresent:1}],
['{spieler}, welchem Mann hier traust du am ehesten zu, im Bett richtig zu überraschen – und warum?','{spieler}, which guy here do you reckon would be the biggest surprise in bed, and why?',1,2,'attraction',{female:1,malePresent:1}],
['{spieler}, rate bei {frau} die BH-Größe: Umfang und Körbchen. Wie sicher bist du dir?','{spieler}, guess {frau}’s bra size: band and cup. How confident are you?',1,3,'body',{male:1,femalePresent:1}],
['{spieler}, mit welchem Mann hier würdest du am ehesten für eine heiße Nacht verschwinden?','{spieler}, which guy here would you most want to sneak away with for a steamy night?',1,3,'choice',{female:1,malePresent:1}],
['{spieler}, welche Frau hier würdest du am liebsten leidenschaftlich küssen?','{spieler}, which woman here would you most love to kiss passionately?',1,2,'kissing',{male:1,femalePresent:1}],
['{spieler}, welchem Mann dieser Runde traust du den größten Penis zu? Nur eine Vermutung!','{spieler}, which guy here do you think has the biggest penis? Take a guess!',1,3,'body',{female:1,malePresent:1}],
['{spieler}, welcher Frau hier würdest du am ehesten eine richtig versaute Nachricht schicken?','{spieler}, which woman here would you most likely send a filthy message to?',1,3,'secrets',{male:1,femalePresent:1}],
['{spieler}, welcher Mann hier könnte dich vermutlich am schnellsten verführen?','{spieler}, which guy here could probably seduce you the fastest?',1,2,'attraction',{female:1,malePresent:1}],
['{spieler}, wer hat für dich den attraktivsten Hintern unter den Frauen dieser Runde? Entscheide dich!','{spieler}, which woman here has the most attractive bum in your opinion? Pick one!',1,3,'body',{male:1,femalePresent:1}],
['{spieler}, eine Nacht im Hotel: {ziel} oder {ziel2}? Wen wählst du, und warum?','{spieler}, one hotel night: {ziel} or {ziel2}? Who gets your vote, and why?',1,3,'choice',{min:3}],
['{spieler}, welche Frau hier würde beim Sex wohl am ehesten die Kontrolle übernehmen?','{spieler}, which woman here would most likely take charge in bed?',1,3,'secrets',{male:1,femalePresent:1}],
['{spieler}, welchen Mann aus der Runde würdest du am ehesten spontan küssen?','{spieler}, which guy in this group would you most likely kiss on the spot?',1,2,'kissing',{female:1,malePresent:1}],
['{spieler}, Hand aufs Herz: Hast du bei deiner Penislänge schon einmal ein paar Zentimeter dazugeschummelt?','{spieler}, hand on heart: have you ever exaggerated your penis size by a few centimetres?',1,3,'confession',{male:1}],
['{spieler}, hast du deinen Ausschnitt schon einmal ganz bewusst zum Flirten eingesetzt?','{spieler}, have you ever deliberately used a revealing neckline to flirt?',1,2,'confession',{female:1}],
['{spieler}, welche Frau hier könnte dich mit einem einzigen Kuss völlig aus dem Konzept bringen?','{spieler}, which woman here could leave you speechless with just one kiss?',1,2,'kissing',{male:1,femalePresent:1}],
['{spieler}, welchem Mann hier traust du die wildeste Nacht zu?','{spieler}, which guy here do you reckon would make for the wildest night?',1,3,'attraction',{female:1,malePresent:1}],
['{spieler}, welcher Körperteil einer Frau zieht deinen Blick als Erstes an? Sei ehrlich!','{spieler}, which part of a woman’s body catches your eye first? Be honest!',1,2,'body',{male:1}],
['{spieler}, wie viele One-Night-Stands hattest du bisher? Eine ungefähre Zahl reicht.','{spieler}, roughly how many one-night stands have you had?',1,3,'confession',{female:1}],
['{spieler}, was war dein peinlichster Moment beim Sex? Erzähl, wenn du magst!','{spieler}, what was your most embarrassing moment during sex? Share it if you want!',1,3,'confession',{male:1}],
['{spieler}, hast du schon einmal daran gedacht, jemanden aus dieser Runde zu küssen?','{spieler}, have you ever thought about kissing someone here?',1,2,'kissing',{female:1}],
['{spieler}, welche Frau hier würdest du für ein Wochenende im Hotel auswählen?','{spieler}, which woman here would you choose for a weekend away at a hotel?',1,3,'choice',{male:1,femalePresent:1}],
['{spieler}, was ist die gewagteste Nachricht, die du je verschickt hast?','{spieler}, what’s the boldest message you’ve ever sent?',1,2,'confession',{female:1}],
['{spieler}, wie viele Männer hier hatten deiner Meinung nach schon beim ersten Date Sex?','{spieler}, how many of the guys here do you think have had sex on a first date?',1,3,'secrets',{female:1,malePresent:1}],
['{spieler}, welche Frau hier würde beim Blind Date wohl am selbstbewusstesten auftreten?','{spieler}, which woman here would be the most confident on a blind date?',1,2,'attraction',{male:1,femalePresent:1}],
['Alle stimmen ab: Wer hatte schon einmal Sex an einem Ort, an dem jederzeit jemand hätte hereinkommen können?','Everyone: who has had sex somewhere they could have been caught at any moment?',1,3,'confession',{}],
['{spieler}, ist dir die Körpergröße bei Männern wichtig? Wenn ja: Wie groß muss ein Mann mindestens sein, damit er für dich infrage kommt? Nenne Zentimeter!','{spieler}, does height matter to you in a man? If so, what is your minimum height in centimetres?',0,2,'attraction',{female:1}],
['{spieler}, {ziel} oder {ziel2}: Wen würdest du lieber küssen? Begründe deine Wahl!','{spieler}, {ziel} or {ziel2}: who would you rather kiss? Explain your choice!',0,2,'choice',{min:3}],
['{spieler}, {ziel} oder {ziel2}: Mit wem würdest du lieber auf ein heimliches Date gehen?','{spieler}, {ziel} or {ziel2}: who would you rather go on a secret date with?',0,2,'choice',{min:3}],
['{spieler}, {ziel} oder {ziel2}: Mit wem würdest du lieber die Nacht verbringen?','{spieler}, {ziel} or {ziel2}: who would you rather spend the night with?',1,3,'choice',{min:3}],
['{spieler}, wer hier wirkt unschuldig, hat aber vermutlich die wildesten Fantasien?','{spieler}, who looks innocent but probably has the wildest fantasies?',1,3,'secrets',{}],
['{spieler}, welche Person hier würdest du am ehesten nach einem heißen Date fragen?','{spieler}, who here would you most likely ask on a steamy date?',1,2,'choice',{}],
['{spieler}, {ziel} oder {ziel2}: Mit wem könntest du am schlechtesten ein Geheimnis teilen?','{spieler}, {ziel} or {ziel2}: who would you trust less with a secret?',0,2,'choice',{min:3}],
['{spieler}, wer hier würde sich wohl am ehesten beim Flirten verplappern?','{spieler}, who here is most likely to put their foot in it while flirting?',0,1,'flirting',{}],
['{spieler}, {ziel} oder {ziel2}: Wer würde eher den ersten Schritt machen?','{spieler}, {ziel} or {ziel2}: who would be more likely to make the first move?',0,2,'choice',{min:3}],
['{spieler}, {ziel} oder {ziel2}: Wer wäre bei einem ersten Date mutiger?','{spieler}, {ziel} or {ziel2}: who would be bolder on a first date?',0,2,'choice',{min:3}],
['{spieler}, welcher Mitspieler würde bei einer geheimen Romanze zuerst auffliegen?','{spieler}, who here would be the first to get caught having a secret romance?',0,2,'secrets',{}],
['{spieler}, wer hier würde beim ersten Kuss am ehesten die Nerven verlieren?','{spieler}, who here would be most likely to get nervous before a first kiss?',0,2,'kissing',{}]
];
F.forEach((x,i)=>add(1001+i,...x));
const D=[
['{spieler} und {ziel}: Armdrücken! Wer gewinnt?','{spieler} and {ziel}: arm wrestling! Who wins?',3],
['{spieler} gegen {ziel}: Wer hält beim Blickduell länger durch?','{spieler} versus {ziel}: who wins the staring contest?',2],
['{spieler} gegen {ziel}: Drei Runden Schere, Stein, Papier. Best of three!','{spieler} versus {ziel}: best of three at rock, paper, scissors!',1],
['{spieler} gegen {ziel}: Daumen-Wrestling!','{spieler} versus {ziel}: thumb wrestling!',2],
['{spieler} gegen {ziel}: Wer schafft mehr Liegestütze in 30 Sekunden?','{spieler} versus {ziel}: who can do more press-ups in 30 seconds?',3],
['{spieler} gegen {ziel}: Wer kann länger auf einem Bein stehen?','{spieler} versus {ziel}: who can balance on one leg for longer?',1],
['{spieler} gegen {ziel}: Wer kann den schwierigsten Zungenbrecher schneller fehlerfrei sagen?','{spieler} versus {ziel}: who can say a tricky tongue-twister first without a mistake?',2],
['{spieler} gegen {ziel}: Wer hält einen Unterarmstütz länger durch?','{spieler} versus {ziel}: who can hold a plank for longer?',3]
];
D.forEach((x,i)=>add(1038+i,x[0],x[1],false,x[2],'duel',{duel:true,task:true}));
const V=[
['Alle stimmen ab: Wer würde beim ersten Date am ehesten den ersten Schritt machen?','Everyone votes: who would most likely make the first move on a first date?',0,2],
['Alle stimmen ab: Wer kann am besten flirten, ohne ein Wort zu sagen?','Everyone votes: who is best at flirting without saying a word?',0,2],
['Alle stimmen ab: Wer bekommt beim Küssen am schnellsten rote Ohren?','Everyone votes: who would blush the most during a kiss?',0,1],
['Alle stimmen ab: Wer hat die geheimnisvollste Ausstrahlung?','Everyone votes: who gives off the most mysterious vibe?',0,1],
['Alle stimmen ab: Wer würde sich am ehesten auf ein Blind Date einlassen?','Everyone votes: who would be most up for a blind date?',0,2],
['Alle stimmen ab: Wer würde bei einem Flirtduell gewinnen?','Everyone votes: who would win a flirting contest?',0,2],
['Alle stimmen ab: Wer erzählt wohl die heißesten Dating-Geschichten?','Everyone votes: who probably has the steamiest dating stories?',1,2],
['Alle stimmen ab: Wer würde am ehesten einen One-Night-Stand geheim halten?','Everyone votes: who is most likely to keep a one-night stand secret?',1,3],
['Alle stimmen ab: Wer würde bei einer erotischen Nachricht am ehesten rot werden?','Everyone votes: who would blush most at a saucy text?',1,2],
['Alle stimmen ab: Wer hätte wohl die gewagtesten Sexfantasien?','Everyone votes: who probably has the wildest sexual fantasies?',1,3],
['Alle stimmen ab: Wer würde am ehesten beim ersten Date im Bett landen?','Everyone votes: who would be most likely to have sex on a first date?',1,3],
['Alle stimmen ab: Wer wirkt am unschuldigsten, könnte dich im Bett aber am meisten überraschen?','Everyone votes: who looks most innocent but might surprise you most in bed?',1,3]
];
V.forEach((x,i)=>add(1046+i,x[0],x[1],!!x[2],x[3],'vote',{vote:true}));
// SaufSafari 1.4.1: inhaltlich doppelte Fragen bekommen neue Texte.
// Karten-IDs bleiben gleich, damit gespeicherte Spielstände gültig bleiben.
const QUESTION_FIXES14={
23:['{spieler}, würdest du {frau} eher eine geheime Fantasie verraten oder eine gewagte Frage stellen? Entscheide dich – und sag warum!','{spieler}, would you rather tell {frau} a secret fantasy or ask her a daring question? Choose, and tell us why!'],
701:['{spieler}, welchen richtig frechen Anmachspruch würdest du {frau} in einer privaten Nachricht schreiben?','{spieler}, what cheeky pick-up line would you send {frau} in a private message?'],
702:['{spieler}, mit welcher Frage würdest du {frau} beim ersten Date garantiert zum Erröten bringen?','{spieler}, what question would make {frau} blush on a first date?'],
62:['{spieler}, hast du schon einmal extra länger auf einer Party ausgehalten, nur um einer bestimmten Person näherzukommen?','{spieler}, have you ever stayed at a party longer just to get closer to someone you liked?'],
211:['{spieler}, hat dich bei einem intimen Moment schon einmal eine völlig unerwartete Unterbrechung überrascht?','{spieler}, has an intimate moment ever been interrupted in a completely unexpected way?'],
755:['{spieler}, würdest du bei einem heißen Date lieber das Licht anlassen oder es ganz dunkel haben? Warum?','{spieler}, on a steamy date, would you rather leave the lights on or keep everything dark? Why?'],
22:['{spieler}, welcher Frau aus der Runde würdest du am ehesten einen richtig frechen Zettel zustecken? Was würde draufstehen?','{spieler}, which woman here would you slip a cheeky note to, and what would it say?'],
232:['{spieler}, welche deiner Flirtnachrichten wurde durch die Autokorrektur schon einmal völlig ruiniert?','{spieler}, has autocorrect ever completely ruined one of your flirty messages? What did it say?'],
57:['{spieler}, welches Kompliment im Bett würdest du dich heute am ehesten trauen auszusprechen?','{spieler}, what compliment in bed would you be brave enough to say out loud?'],
205:['{spieler}, hast du schon einmal bei einem intimen Moment plötzlich eine Ausrede gebraucht, um zu verschwinden?','{spieler}, have you ever needed an excuse to leave in the middle of an intimate moment?'],
192:['{spieler}, wann hast du das letzte Mal den ersten Schritt gemacht, obwohl du richtig nervös warst?','{spieler}, when did you last make the first move even though you were really nervous?'],
178:['{spieler}, hast du schon einmal bei einem Kuss plötzlich gemerkt, dass die Chemie doch nicht stimmt?','{spieler}, have you ever realised halfway through a kiss that the chemistry just was not there?'],
949:['{spieler}, sprich zehn Sekunden lang, ohne deine Lippen zu bewegen. Versteht dich die Runde?','{spieler}, try speaking for ten seconds without moving your lips. Can the others understand you?'],
32:['{spieler}, welche weibliche Mitspielerin hätte beim Speed-Dating wohl den schlagfertigsten Spruch auf Lager?','{spieler}, which woman here would have the quickest comeback at a speed-dating event?'],
215:['{spieler}, hast du schon einmal ein Date abgesagt, obwohl du die Person eigentlich attraktiv fandest? Warum?','{spieler}, have you ever cancelled a date even though you found the person attractive? Why?'],
275:['{spieler}, welche völlig erfundene Geschichte über dich fanden andere schon einmal überraschend glaubwürdig?','{spieler}, what completely made-up story about you have other people surprisingly believed?'],
527:['{spieler}, sage das Alphabet rückwärts auf. Wie weit kommst du in zwanzig Sekunden?','{spieler}, say the alphabet backwards. How far can you get in twenty seconds?'],
565:['{spieler}, erfinde in zwanzig Sekunden einen verrückten Werbeslogan für {ziel}.','{spieler}, invent a ridiculous advertising slogan for {ziel} in twenty seconds.'],
922:['{spieler}, beschreibe ein Land nur mit drei Geräuschen. Kann {ziel} es erraten?','{spieler}, describe a country using only three sounds. Can {ziel} guess it?']
};
for(const c of DATA.cards){const fix=QUESTION_FIXES14[c[0]];if(fix){c[3]=fix[0];c[9]=fix[1];}}
// GENDER_FIX_142: Personenbezogene Männer-Schätzfragen nur für Spielerinnen.
// Die alte, inhaltlich gleiche Karte 8 bekommt eine eigenständige Frage.
for(const card of DATA.cards){
  if(card[0]===240){card[8]=true;card[7]=false;card[5]=true;}
  if(card[0]===8){
    card[3]='{spieler}, welchem männlichen Mitspieler traust du am ehesten zu, eine richtig versaute Sprachnachricht aus Versehen in den Familienchat zu schicken?';
    card[9]='{spieler}, which guy here is most likely to accidentally send a very naughty voice message to the family group chat?';
    card[8]=true;card[7]=false;card[5]=true;
  }
}

// SHARED_BODY_143: Körpergrößen, Schuhgrößen und sechs neue Vergleiche in allen drei Modi.
const HEIGHT_IDS_143=new Set([951,952,953,954,955,956,957]);
const HEIGHT_RATE_143={951:3,952:3,953:2,954:2,955:2,956:3,957:2};
const SHOE_TEXT_143={
  761:['{spieler}, welche Schuhgröße vermutest du bei {ziel}? Nenne eine genaue Zahl!',
       '{spieler}, what shoe size do you think {ziel} wears? Give an exact number!'],
  703:['{spieler}, ordne alle Mitspieler von der kleinsten bis zur größten vermuteten Schuhgröße. Wer hat die größten Füße?',
       '{spieler}, rank everyone from the smallest to the largest estimated shoe size. Who has the biggest feet?']
};
for(const c of DATA.cards){
  if(HEIGHT_IDS_143.has(c[0])){
    c[15]=true; c[5]=[954,956].includes(c[0]);c[6]=[955,956].includes(c[0]);
  }
  if(SHOE_TEXT_143[c[0]]){
    c[3]=SHOE_TEXT_143[c[0]][0];c[9]=SHOE_TEXT_143[c[0]][1];
    c[4]=2;c[5]=false;c[6]=false;c[7]=false;c[8]=false;
    c[10]=false;c[11]=c[0]===703?2:1;c[12]='shoes';c[15]=true;
  }
  // HEIGHT_ESTIMATE_144: Körpergröße einer beliebigen Person in allen drei Modi schätzen.
  if(c[0]===708){
    c[3]='{spieler}, wie groß schätzt du {ziel} in Zentimetern? Nenne eine genaue Zahl!';
    c[9]='{spieler}, how tall do you think {ziel} is in centimetres? Give an exact number!';
    c[4]=2;c[5]=false;c[6]=false;c[7]=false;c[8]=false;
    c[10]=false;c[11]=2;c[12]='height';c[15]=true;
  }
  // Nicht noch zusätzliche geschlechtsspezifische Hintern-Rankings spielen.
  if(c[0]===10){
    c[3]='{spieler}, welcher Mann dieser Runde hat deiner Meinung nach die ausdrucksstärksten Augen?';
    c[9]='{spieler}, which guy here has the most expressive eyes, in your opinion?';
  }
  if(c[0]===25){
    c[3]='{spieler}, welche Frau dieser Runde hat deiner Meinung nach das ansteckendste Lächeln?';
    c[9]='{spieler}, which woman here has the most contagious smile, in your opinion?';
  }
}
const COMPARE_143=[
  [1058,'{spieler}, wer aus der Runde hat deiner Meinung nach die längsten Beine? Entscheide dich für eine Person!',
   '{spieler}, who here do you think has the longest legs? Pick one person!',2,'body',false],
  [1059,'{spieler}, wer hat den größten Oberarmumfang? Alle schätzen zuerst – wer möchte, kann danach vergleichen!',
   '{spieler}, who has the largest upper-arm circumference? Guess first; comparing afterwards is optional!',2,'body',false],
  [1060,'{spieler}, welche Person dieser Runde hat deiner Meinung nach die verführerischsten Lippen?',
   '{spieler}, who in this group do you think has the most seductive lips?',1,'body',false],
  [1061,'{spieler}, wer würde einen Wettbewerb um den knackigsten Hintern gewinnen? Nenne genau eine Person!',
   '{spieler}, who would win a contest for the best-looking backside? Name just one person!',2,'body',false],
  [1062,'{spieler}, wer hat deiner Meinung nach die breitesten Schultern in dieser Runde?',
   '{spieler}, who do you think has the broadest shoulders in this group?',2,'body',false],
  [1063,'{spieler} gegen {ziel}: Setzt euch mit gestreckten Beinen hin und streckt die Hände Richtung Zehenspitzen. Wer kommt weiter? Nicht überdehnen!',
   '{spieler} versus {ziel}: sit with your legs straight and reach towards your toes. Who gets further? Do not overstretch!',2,'duel',true]
];
for(const [id,de,en,difficulty,topic,duel] of COMPARE_143){
  add(id,de,en,false,difficulty,topic,{duel,task:duel,min:2});
  const c=DATA.cards.find(x=>x[0]===id);
  if(c)c[15]=true;
}
const priorModeAllowed143=modeAllowed;
modeAllowed=function(card){return card?.[15]===true||priorModeAllowed143(card);};
function isHeight143(){return state.current?.type==='normal'&&HEIGHT_IDS_143.has(state.current.id);}
Object.assign(TR.de,{
  heightSelect143:'🍻 Betroffene auswählen',heightTitle143:'🍻 Körpergrößen-Aufgabe',
  heightInfo143:'Wähle die passenden Personen. Die Schlucke werden erst nach Bestätigung gezählt.',
  heightTall143:'Größte Person',heightShort143:'Kleinste Person',
  heightTallMan143:'Größter Mann',heightShortWoman143:'Kleinste Frau',
  heightAll143:'Betroffene Spieler',heightNone143:'Trifft auf niemanden zu? Dann ohne Auswahl bestätigen.',
  heightEach143:'pro Person',heightSave143:'✓ Schlucke übernehmen'
});
Object.assign(TR.en,{
  heightSelect143:'🍻 Choose recipients',heightTitle143:'🍻 Height challenge',
  heightInfo143:'Select the appropriate players. Sips are only counted after confirmation.',
  heightTall143:'Tallest player',heightShort143:'Shortest player',
  heightTallMan143:'Tallest man',heightShortWoman143:'Shortest woman',
  heightAll143:'Affected players',heightNone143:'Nobody qualifies? Confirm without a selection.',
  heightEach143:'per person',heightSave143:'✓ Confirm sips'
});

// Zusätzliche Sicherung gegen wortgleiche Karten (auch bei künftigen Ergänzungen).
function canonicalCard14(str){return String(str||'').toLocaleLowerCase('de').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/\{spieler\}|\{ziel2?\}|\{frau\}|\{mann\}/g,'{name}').replace(/[^\p{L}\p{N}{}]+/gu,' ').replace(/\s+/g,' ').trim();}
const seenCards14=new Set(),hiddenDuplicates14=new Set();
for(const c of DATA.cards){const key=canonicalCard14(c[3]);if(!key)continue;if(seenCards14.has(key))hiddenDuplicates14.add(c[0]);else seenCards14.add(key);}
const eligibleBeforeDedup14=isEligible;
isEligible=function(card,person){return !hiddenDuplicates14.has(card[0])&&eligibleBeforeDedup14(card,person);};
const baseFormat=formatText;
formatText=function(template,actorId,targets){let s=baseFormat(template,actorId,targets);return s.replace(/\bwelchen Frau\b/gi,'welche Frau').replace(/\bwelche Mann\b/gi,'welchen Mann').replace(/\bmit welchen Mann\b/gi,'mit welchem Mann').replace(/\bwie gross\b/gi,'wie groß').replace(/\s+([?!,.])/g,'$1').replace(/\?\?+/g,'?');};
function topicOf(c){if(c?.[12])return c[12];const s=((c?.[3]||'')+' '+(c?.[9]||'')).toLowerCase();if(/armdrück|arm wrestl|duell|contest|wettkampf|liegestütz|press-up|plank/.test(s))return 'duel';if(/penis|bh-größe|bra size|brust|breast|hinter|bum|körperteil/.test(s))return 'body';if(/one-night|sex|bett|fantasie|intim|bed/.test(s))return 'secrets';if(/küss|kiss/.test(s))return 'kissing';if(/date|flirt|verlieb|attract/.test(s))return 'flirting';if(/schätz|guess|wie viel|how many/.test(s))return 'guess';if(/wahrheit|gesteh|geheimnis|truth|secret/.test(s))return 'confession';return c?.[2]==='Aufgabe'?'challenge':'question';}
function isDuel(){const c=currentDef();if(!c)return false;if(state.current?.type==='normal'&&c[14])return true;if(state.current?.type==='special'&&/duell|duel/i.test(String(c[0])))return true;const txt=currentText();return /armdrück|arm wrestl|blickduell|staring contest|daumen.wrest|thumb wrest|schere.{0,8}stein.{0,8}papier|rock.{0,8}paper.{0,8}scissors|liegestütz.duell|press.up contest/i.test(txt)&&(state.current?.type==='special'||c[2]==='Aufgabe');}
function isVote(){const c=currentDef();return !!(state.current?.type==='normal'&&c?.[13]);}
function difficultyOf(){const c=currentDef();if(!c)return 1;if(state.current?.type==='special'){const text=currentText().toLowerCase();return /duell|duel|armdrück|arm wrestl|sex|penis|bh.größe|intim|fantasie|fantasy/.test(String(c[0]).toLowerCase()+' '+text)?3:2;}if(Number.isInteger(c[11])&&c[11]>=1&&c[11]<=3)return c[11];const tx=((c[3]||'')+' '+(c[9]||'')).toLowerCase();if(/armdrück|arm wrest|liegestütz|press.up|plank|penislänge|penisgröße|bh.größe|bra size|one.night|sexfantasie|sex fantasy|intimstes|peinlichster moment beim sex|most embarrassing.*sex/.test(tx))return 3;if(c[10]||/küssen|küss|kiss|geheimnis|truth|schätz|estimate|date|flirt|mutprobe|wette|challenge|duell/.test(tx))return 2;return c[2]==='Aufgabe'?2:1;}
getBudget=function(){let lv=Math.min(3,Math.max(1,+state.level||1)),df=difficultyOf();return [[1,2,3],[2,3,4],[3,5,6]][lv-1][df-1];};
const baseDrawSpecial=drawSpecial;
drawSpecial=function(){state.vote14=null;state.modalKind14=null;baseDrawSpecial();state.recentTopics.push('special');state.recentTopics=state.recentTopics.slice(-3);save();};
drawNormal=function(){const ps=active();if(ps.length<2){state.current=null;go('players');return;}const used=new Set(state.used);let card=null,person=null;for(let offset=0;offset<ps.length;offset++){let p=ps[(state.turn+offset)%ps.length];let candidates=DATA.cards.filter(c=>!used.has(c[0])&&modeAllowed(c)&&isEligible(c,p));if(candidates.length){const recent=state.recentTopics.slice(-2),fresh=candidates.filter(c=>!recent.includes(topicOf(c)));if(fresh.length)candidates=fresh;const hot=candidates.filter(c=>c[10]===true);card=state.mode==='all'&&hot.length&&Math.random()<.4?pick(hot):pick(candidates);person=p;state.turn+=offset;break;}}
if(!card){state.current=null;go('game');return;}state.used.push(card[0]);const targets=chooseTargets(state.lang==='en'?card[9]:card[3],person);state.current={cardKey:'N'+card[0],type:'normal',id:card[0],personId:person.id,targets,closed:false};state.stage='card';state.modal=false;state.modalKind14=null;state.vote14=null;prepareTimer(state.lang==='en'?card[9]:card[3],card[2]);state.recentTopics.push(topicOf(card));state.recentTopics=state.recentTopics.slice(-3);save();render();voiceCard();};
const baseVoiceCard=voiceCard;
voiceCard=function(force=false){if(isVote())voiceSay(currentText(),force);else baseVoiceCard(force);};
const baseOpenDist=openDistribute;
openDistribute=function(outcome){state.modalKind14='allocation';baseOpenDist(outcome);};
const baseConfirmDist=confirmDistribution;
confirmDistribution=function(){const vote=state.vote14&&isVote()?JSON.parse(JSON.stringify(state.vote14)):null;baseConfirmDist();if(state.current?.closed&&!state.modal&&vote){const last=state.history[state.history.length-1];if(last?.card===state.current.cardKey)last.vote=vote;state.vote14=null;save();render();}};
const baseCloseModal=closeModal;
closeModal=function(){state.modalKind14=null;baseCloseModal();};
function playersForDuel(){const a=curActor(),ps=active(),other=findPlayer(state.current?.targets?.ziel)||findPlayer(state.current?.targets?.mann)||findPlayer(state.current?.targets?.frau)||ps.find(p=>p.id!==a?.id);if(!a||!other||a.id===other.id)return ps.slice(0,2);return [a,other];}
function popup(title,info,body){return `<div class="modal-scrim"><section class="modal-sheet" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="modal-top"><div><div class="eyebrow">🦁 SAUFSAFARI</div><h2>${esc(title)}</h2><p>${esc(info)}</p></div><button class="modal-x" type="button" data-action="closeModal" aria-label="${esc(t('close'))}">×</button></div>${body}<div class="stack">${btn(t('close'),'closeModal','ghost')}</div></section></div>`;}
const baseRenderModal=renderModal;
renderModal=function(){const root=$('modal-root');if(!root)return;if(!state.modal||!state.current){baseRenderModal();return;}if(state.modalKind14==='duel'){document.body.classList.add('modal-open');const ps=playersForDuel();root.innerHTML=popup(t('duelTitle'),t('duelInfo'),`<div class="allocate-list">${ps.map(p=>`<div class="allocate-row"><span class="allocate-name">${esc(p.name)}</span><button class="round-btn winner-select" data-action="duelWinner14" data-id="${esc(p.id)}" aria-label="${esc(p.name)}">🏆</button></div>`).join('')}</div><p class="modal-note">🍻 ${getBudget()} ${t('sips')} · ${t(['easy','medium','hard'][difficultyOf()-1])}</p>`);return;}
if(state.modalKind14==='vote'){document.body.classList.add('modal-open');let v=state.vote14;if(!v){state.modal=false;state.modalKind14=null;return baseRenderModal();}if(v.index<v.voters.length){const voter=findPlayer(v.voters[v.index]);root.innerHTML=popup(t('voteTitle'),t('voteInfo'),`<div class="allocate-budget"><strong>${v.index+1} / ${v.voters.length}</strong><span>${esc(voter?.name||'')} ${t('votePerson')}</span></div><div class="allocate-list">${active().map(p=>`<div class="allocate-row"><span class="allocate-name">${esc(p.name)}</span><button class="round-btn winner-select" data-action="voteFor14" data-id="${esc(p.id)}" aria-label="${esc(p.name)}">✓</button></div>`).join('')}</div><div class="stack">${btn(t('votePass'),'votePass14','secondary')}</div>`);return;}
const ranked=active().map(p=>({p,n:+v.counts[p.id]||0})).sort((a,b)=>b.n-a.n);root.innerHTML=popup(t('voteResult'),t('voteDone'),`<div class="allocate-list">${ranked.map((x,i)=>`<div class="allocate-row"><div class="allocate-name">${i===0&&x.n>0?'🏆 ':''}${esc(x.p.name)}</div><strong>${x.n} ${t('voteVotes')}</strong></div>`).join('')}</div><div class="stack">${btn(t('voteFinish'),'voteFinish14','primary')}</div>`);return;}
baseRenderModal();};
function duelStart(){if(!isDuel()||state.current.closed)return;stopTimer();silence();state.modal=true;state.modalKind14='duel';save();renderModal();}
function duelWinner(id){if(!state.modal||state.modalKind14!=='duel'||state.current?.closed)return;let ps=playersForDuel(),win=ps.find(p=>p.id===id);if(!win||ps.length!==2)return;let loser=ps.find(p=>p.id!==id),sips=getBudget();if(!loser)return;const st=state.stats[loser.id]||{received:0};st.received=Math.max(0,(+st.received||0))+sips;state.stats[loser.id]=st;state.history.push({card:state.current.cardKey,actor:state.current.personId,winner:id,loser:loser.id,at:Date.now(),sips:{[loser.id]:sips},result:'duel'});state.current.winner=id;state.current.loser=loser.id;state.current.closed=true;state.modal=false;state.modalKind14=null;save();render();}
function voteStart(){if(!isVote()||state.current.closed)return;stopTimer();silence();if(!state.vote14||state.vote14.cardKey!==state.current.cardKey)state.vote14={cardKey:state.current.cardKey,voters:active().map(p=>p.id),index:0,counts:{},ballots:{}};state.modal=true;state.modalKind14='vote';save();renderModal();}
function voteFor(id){const v=state.vote14;if(!state.modal||state.modalKind14!=='vote'||!v||v.index>=v.voters.length)return;if(id&&!active().some(p=>p.id===id))return;const voter=v.voters[v.index];if(Object.hasOwn(v.ballots,voter))return;v.ballots[voter]=id||null;if(id)v.counts[id]=(+v.counts[id]||0)+1;v.index++;save();renderModal();}
function skipPlayer(){if(!state.current||state.current.closed||state.modal)return;state.history.push({card:state.current.cardKey,actor:state.current.personId,at:Date.now(),skipped:true,result:'skip'});state.vote14=null;state.modalKind14=null;nextCard();}
const baseRenderGame=renderGame;
renderGame=function(){const c=state.current;if(!c)return baseRenderGame();const actor=curActor(),n=state.used.length,tot=state.lang==='en'?DATA.cards.filter(x=>x[9]).length:DATA.cards.length,df=difficultyOf(),kind=['easy','medium','hard'][df-1],timer=state.timer.total?`<div class="timer"><span>⏱️ ${state.timer.left} ${t('seconds')}</span></div><div class="btn-row">${btn(state.timer.run?t('pause'):state.timer.left===0?t('restart'):'▶ '+t('timer'),'timer','secondary')}${btn(t('reset'),'resetTimer','ghost')}</div>`:'';
let endInfo='';if(c.closed&&c.winner){const win=findPlayer(c.winner),los=findPlayer(c.loser);endInfo=`<p class="success">🏆 ${esc(win?.name||'')} · ${esc(los?.name||'')} +${state.history.findLast?.(h=>h.card===c.cardKey)?.sips?.[c.loser]||getBudget()} 🍻</p>`;}else if(c.closed)endInfo=`<p class="success">✓ ${t('cardDone')}</p>`;
const primary=c.closed?btn(t('next'),'next','primary'):isDuel()?btn(t('duelStart'),'duelStart14','primary'):isVote()?btn(t('voteStart'),'voteStart14','primary'):`<div class="btn-row choice-row">${btn(t('done'),'win','primary')}${btn(t('failed'),'fail','orange')}</div>`;
return `<div class="eyebrow">${t('round')} ${Math.floor(state.turn/Math.max(active().length,1))+1} · ${t('played')}: ${n}/${tot}</div><div class="meter"><span style="width:${Math.min(100,Math.round(n/Math.max(1,tot)*100))}%"></span></div><h2 class="game-actor">${isVote()?t('voteTitle'):esc(actor?.name||'Player')+' '+t('turn')}</h2><section class="panel game-card"><div class="level-marker level-${df}">${['🟢','🟠','🔴'][df-1]} ${t('difficulty')}: ${t(kind)}</div><p class="card-text">${esc(currentText())}</p>${timer}<div class="sip-hint">🍻 ${getBudget()} ${t('sips')}</div></section>${endInfo?panel(endInfo):''}<div class="stack">${primary}${state.voice?btn(t('read'),'read','secondary'):''}<div class="btn-row">${!c.closed?btn(t('skipPlayer'),'skipPlayer14','ghost'):''}${btn(t('manageDuring'),'playersGame','ghost')}</div>${!c.closed?btn(t('skip'),'changeCard','ghost'):''}${btn(t('stats'),'stats','ghost')}${btn(t('home'),'home','ghost')}</div>`;};
const baseRenderSetup=renderSetup;
renderSetup=function(){return baseRenderSetup().replace(/<small>([246]) ([^<]+)<\/small>/g,(all,n,label)=>`<small>${({'2':'1–3','4':'2–4','6':'3–6'})[n]} ${label}</small>`);};
const baseRenderRules=renderRules;
renderRules=function(){return baseRenderRules().replace('<div class="stack space-top">',panel(`<p>${t('rule14')}</p>`,t('rule14t'))+'<div class="stack space-top">');};
const baseHandle14=handle;
handle=function(action,el){switch(action){case 'skipPlayer14':skipPlayer();return;case 'duelStart14':duelStart();return;case 'duelWinner14':duelWinner(el.dataset.id);return;case 'voteStart14':voteStart();return;case 'voteFor14':voteFor(el.dataset.id);return;case 'votePass14':voteFor(null);return;case 'voteFinish14':if(state.vote14&&state.vote14.index===state.vote14.voters.length)openDistribute('vote');return;default:return baseHandle14(action,el);}};
// Refresh incompatible active card 240 after an app update, without losing turn or statistics.
if(state.current?.type==='normal'&&state.current.id===240&&!state.current.closed&&curActor()?.gender!=='w')differentCard();
// HEIGHT_MODAL_143: Fixe 2 bzw. 3 Schlucke JE betroffener Person, auch bei mehreren Spielern.
const budgetBeforeHeight143=getBudget;
getBudget=function(){return isHeight143()?HEIGHT_RATE_143[state.current.id]:budgetBeforeHeight143();};
const distributionBeforeHeight143=openDistribute;
openDistribute=function(outcome){
  if(!isHeight143())return distributionBeforeHeight143(outcome);
  if(state.current?.closed)return;
  stopTimer();silence();
  state.stage='distribution';state.modal=true;state.modalKind14='height143';
  state.heightChoices143={top:null,bottom:null,multi:[]};
  state.outcome=outcome;save();renderModal();
};
function heightPlayerAllowed143(role,p){
  if(!p||p.active===false)return false;
  const id=state.current?.id;
  if(id===956&&role==='top')return p.gender==='m';
  if(id===956&&role==='bottom')return p.gender==='w';
  if(id===954)return p.gender==='m';
  if(id===955)return p.gender==='w';
  return true;
}
function heightSelect143(role,id){
  if(!isHeight143()||!state.modal||state.modalKind14!=='height143'||state.current.closed)return;
  const p=findPlayer(id);
  if(!heightPlayerAllowed143(role,p)||!active().some(x=>x.id===id))return;
  const selected=state.heightChoices143;
  if(role==='multi'){
    selected.multi=selected.multi.includes(id)?selected.multi.filter(x=>x!==id):[...selected.multi,id];
  }else if(role==='top'||role==='bottom'){
    if(selected[role]===id)selected[role]=null;
    else if(selected[role==='top'?'bottom':'top']!==id)selected[role]=id;
  }else return;
  save();renderModal();
}
function heightSelectedIds143(){
  const id=state.current?.id,choice=state.heightChoices143||{};
  if(id===951)return choice.top?[choice.top]:[];
  if(id===952)return choice.bottom?[choice.bottom]:[];
  if(id===953||id===956)return choice.top&&choice.bottom&&choice.top!==choice.bottom?[choice.top,choice.bottom]:[];
  return Array.isArray(choice.multi)?[...new Set(choice.multi)]:[];
}
function heightReady143(){
  const id=state.current?.id,n=heightSelectedIds143().length;
  return id===951||id===952?n===1:id===953||id===956?n===2:true;
}
function heightConfirm143(){
  if(!isHeight143()||!state.modal||state.modalKind14!=='height143'||state.current.closed||!heightReady143())return;
  const ids=heightSelectedIds143(),cardId=state.current.id;
  const choices=state.heightChoices143||{};
  if(ids.some(id=>!active().some(p=>p.id===id)))return;
  if((cardId===954&&ids.some(id=>findPlayer(id)?.gender!=='m'))||
     (cardId===955&&ids.some(id=>findPlayer(id)?.gender!=='w'))||
     (cardId===956&&(findPlayer(choices.top)?.gender!=='m'||findPlayer(choices.bottom)?.gender!=='w')))return;
  const count=HEIGHT_RATE_143[cardId],sips={};
  for(const id of ids){
    sips[id]=count;
    const old=state.stats[id]||{received:0};
    old.received=Math.max(0,(+old.received||0))+count;
    state.stats[id]=old;
  }
  state.history.push({card:state.current.cardKey,actor:state.current.personId,at:Date.now(),sips,result:'height',heightCard:cardId});
  state.current.closed=true;state.modal=false;state.modalKind14=null;
  state.heightChoices143=null;state.stage='card';save();render();
}
const renderModalBeforeHeight143=renderModal;
renderModal=function(){
  if(!isHeight143()||!state.modal||state.modalKind14!=='height143')return renderModalBeforeHeight143();
  document.body.classList.add('modal-open');
  const id=state.current.id,choice=state.heightChoices143||{top:null,bottom:null,multi:[]},players=active();
  const row=function(title,role,list){
    let h='<h3 class="height-head143">'+esc(title)+'</h3><div class="allocate-list">';
    for(const player of list){
      const on=role==='multi'?choice.multi?.includes(player.id):choice[role]===player.id;
      h+='<div class="allocate-row"><span class="allocate-name">'+esc(player.name)+'</span>'+
         '<button type="button" class="round-btn winner-select'+(on?' height-chosen143':'')+
         '" data-action="heightPick143" data-role="'+role+'" data-id="'+esc(player.id)+
         '" aria-pressed="'+(on?'true':'false')+'">'+(on?'✓':'○')+'</button></div>';
    }
    return h+'</div>';
  };
  let controls='';
  if(id===951)controls=row(t('heightTall143'),'top',players);
  else if(id===952)controls=row(t('heightShort143'),'bottom',players);
  else if(id===953)controls=row(t('heightTall143'),'top',players)+row(t('heightShort143'),'bottom',players);
  else if(id===956)controls=row(t('heightTallMan143'),'top',players.filter(p=>p.gender==='m'))+
                                row(t('heightShortWoman143'),'bottom',players.filter(p=>p.gender==='w'));
  else {
    let eligible=players.filter(p=>heightPlayerAllowed143('multi',p));
    controls=row(t('heightAll143'),'multi',eligible)+
        '<p class="modal-note">'+t('heightNone143')+'</p>';
  }
  const per=HEIGHT_RATE_143[id],unit=state.lang==='en'?'sips':'Schlucke';
  const allocation='<p class="modal-note">🍻 '+per+' '+unit+
      ([951,952].includes(id)?'':' '+t('heightEach143'))+'</p>';
  const confirm=btn(t('heightSave143'),'heightConfirm143','primary',heightReady143()?'':'disabled');
  $('modal-root').innerHTML=popup(t('heightTitle143'),t('heightInfo143'),controls+allocation+confirm);
};
const renderGameBeforeHeight143=renderGame;
renderGame=function(){
  let html=renderGameBeforeHeight143();
  if(!isHeight143())return html;
  const id=state.current.id,unit=state.lang==='en'?'sips':'Schlucke';
  const hint='🍻 '+HEIGHT_RATE_143[id]+' '+unit+([951,952].includes(id)?'':' '+t('heightEach143'));
  html=html.replace(/<div class="sip-hint">[^<]*<\/div>/,'<div class="sip-hint">'+hint+'</div>');
  if(!state.current.closed)html=html.replace(/<div class="btn-row choice-row">[\s\S]*?<\/div>/,
    btn(t('heightSelect143'),'heightStart143','primary'));
  return html;
};
const handleBeforeHeight143=handle;
handle=function(action,el){
  if(action==='heightStart143'){if(isHeight143()&&!state.current.closed)openDistribute('height');return;}
  if(action==='heightPick143'){heightSelect143(el.dataset.role,el.dataset.id);return;}
  if(action==='heightConfirm143'){heightConfirm143();return;}
  return handleBeforeHeight143(action,el);
};
const heightStyle143=document.createElement('style');
heightStyle143.textContent='.height-head143{font-size:17px;margin:19px 3px 8px;color:#6b3e19}'+
  '.height-chosen143{background:#37764b;color:#fff7d0;border-color:#1d4f2d}';
document.head.appendChild(heightStyle143);

// TURN_ORDER_144: Jeder aktive Spieler bekommt genau einen regulären Zug pro Runde.
// Spieler-IDs statt Array-Indizes verhindern Verschiebungen bei Zu- und Abgängen.
// Neue Mitspieler steigen erst beim Beginn der nächsten Runde ein.
function turnState144(){
  let q=state.turnOrder144;
  if(!q||!Array.isArray(q.roster)||!q.roster.length||!Number.isInteger(q.slot)||!Number.isInteger(q.round)){
    const roster=active().map(p=>p.id);
    const actor=state.current?.personId;
    let slot=roster.indexOf(actor);
    if(slot<0)slot=Math.max(0,Math.floor(+state.turn||0))%Math.max(1,roster.length);
    q={roster,slot,round:Math.floor(Math.max(0,+state.turn||0)/Math.max(1,roster.length))+1};
    state.turnOrder144=q;
  }
  return q;
}
function advanceTurn144(){
  const q=turnState144();
  const max=active().length+q.roster.length+3;
  for(let attempts=0;attempts<max;attempts++){
    q.slot++;
    if(q.slot>=q.roster.length){
      q.roster=active().map(p=>p.id);
      q.slot=0;
      q.round++;
    }
    if(!q.roster.length)return null;
    const candidate=q.roster[q.slot];
    if(active().some(p=>p.id===candidate))return candidate;
  }
  return null;
}
const oldStartGame144=startGame;
startGame=function(){
  if(active().length>=2)state.turnOrder144={roster:active().map(p=>p.id),slot:0,round:1};
  return oldStartGame144();
};
drawNormal=function(){
  const players=active();
  if(players.length<2){state.current=null;go('players');return;}
  const used=new Set(state.used),q=turnState144();
  let card=null,person=null;
  const maxAttempts=players.length+q.roster.length+2;
  for(let attempts=0;attempts<maxAttempts;attempts++){
    const actor=active().find(p=>p.id===q.roster[q.slot]);
    if(actor){
      let candidates=DATA.cards.filter(c=>!used.has(c[0])&&modeAllowed(c)&&isEligible(c,actor));
      if(candidates.length){
        const recent=(state.recentTopics||[]).slice(-2);
        const fresh=candidates.filter(c=>!recent.includes(topicOf(c)));
        if(fresh.length)candidates=fresh;
        const spicy=candidates.filter(c=>c[10]===true);
        card=state.mode==='all'&&spicy.length&&Math.random()<.4?pick(spicy):pick(candidates);
        person=actor;
        break;
      }
    }
    if(!advanceTurn144())break;
  }
  if(!card){state.current=null;go('game');return;}
  state.used.push(card[0]);
  const targets=chooseTargets(state.lang==='en'?card[9]:card[3],person);
  state.current={cardKey:'N'+card[0],type:'normal',id:card[0],personId:person.id,targets,closed:false};
  state.stage='card';state.modal=false;state.modalKind14=null;state.vote14=null;
  prepareTimer(state.lang==='en'?card[9]:card[3],card[2]);
  state.recentTopics.push(topicOf(card));state.recentTopics=state.recentTopics.slice(-3);
  save();render();voiceCard();
};
drawSpecial=function(){
  state.vote14=null;state.modalKind14=null;
  const players=active();
  if(players.length<2)return drawNormal();
  const options=specialPool().filter(s=>
    !state.usedSpecial.includes((s.enSpecial?'E':'D')+s.id)&&
    (state.mode==='all'||(state.mode==='sex')===s.sex));
  if(!options.length)return drawNormal();
  const q=turnState144();
  let person=players.find(p=>p.id===q.roster[q.slot]);
  if(!person){advanceTurn144();person=active().find(p=>p.id===q.roster[q.slot]);}
  if(!person)return drawNormal();
  const special=pick(options),other=pick(players.filter(p=>p.id!==person.id));
  state.usedSpecial.push((special.enSpecial?'E':'D')+special.id);
  state.current={cardKey:'S'+special.id+(special.enSpecial?'E':'D'),
    type:'special',id:special.id,personId:person.id,
    targets:chooseTargets(special.de,person,other?.id),
    enSpecial:special.enSpecial,closed:false};
  state.stage='card';state.modal=false;
  prepareTimer(special.de,'Aufgabe');
  state.recentTopics.push('special');state.recentTopics=state.recentTopics.slice(-3);
  save();render();voiceCard();
};
nextCard=function(){
  stopTimer();silence();
  state.turn=Math.max(0,+state.turn||0)+1;
  advanceTurn144();
  state.untilSpecial--;
  if(state.untilSpecial<=0){
    state.untilSpecial=3+Math.floor(Math.random()*4);
    drawSpecial();
  }else drawNormal();
};
differentCard=function(){stopTimer();silence();drawNormal();};
const removePlayerBefore144=removePlayer;
removePlayer=function(id){
  const wasActive=findPlayer(id)?.active!==false&&!!findPlayer(id);
  removePlayerBefore144(id);
  if(wasActive&&findPlayer(id)?.active===false&&state.current?.personId===id)nextCard();
};
const renderGameBefore144=renderGame;
renderGame=function(){
  let html=renderGameBefore144();
  if(!state.current)return html;
  const oldRound=Math.floor(state.turn/Math.max(active().length,1))+1;
  const prefix='<div class="eyebrow">'+t('round')+' ';
  return html.replace(prefix+oldRound+' ·',prefix+turnState144().round+' ·');
};
if(state.current&&active().length>=2)turnState144();

// PWA_UPDATE_145: echter Update-Download in den Einstellungen mit Datei-Fortschritt.
// Updates werden anhand der frisch geladenen sw.js-Version erkannt.
// Die Prozentanzeige zählt ausschließlich vollständig geladene und gespeicherte Dateien.
const LOCAL_VERSION_145=(TR.de.version||'').match(/Version (\d+\.\d+\.\d+)/)?.[1]||'1.4.5';
const update145={phase:'idle',latest:'',done:0,total:0,bytes:0,error:''};
const busy145=()=>['checking','downloading','activating'].includes(update145.phase);
function setUpdate145(phase,details={}){
  Object.assign(update145,details,{phase});
  if(state.view==='settings')render();
}
function compareVersions145(a,b){
  const left=String(a).split('.').map(Number),right=String(b).split('.').map(Number);
  for(let i=0;i<Math.max(left.length,right.length);i++){
    const d=(left[i]||0)-(right[i]||0);
    if(d)return Math.sign(d);
  }
  return 0;
}
function parseRemoteWorker145(source){
  const v=source.match(/const\s+CACHE\s*=\s*['"]saufsafari-iphone-v(\d+\.\d+\.\d+)['"]/);
  const a=source.match(/const\s+ASSETS\s*=\s*\[([^\]]+)\]/);
  if(!v||!a)throw new Error(t('updateBadRelease145'));
  const assets=[...a[1].matchAll(/['"](\.[^'"]+)['"]/g)].map(x=>x[1]);
  if(!assets.includes('./index.html')||!assets.includes('./v14.js')||assets.length<2)
    throw new Error(t('updateBadRelease145'));
  return {version:v[1],assets:[...new Set(assets)]};
}
function scopedUrl145(path){
  const url=new URL(path,new URL('./',location.href));
  const scope=new URL('./',location.href);
  if(url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))
    throw new Error(t('updateBadRelease145'));
  return url;
}
async function downloadFile145(path,latest,cache,nonce){
  const canonical=scopedUrl145(path),network=new URL(canonical.href);
  network.searchParams.set('ss_download',nonce);
  const response=await fetch(network.href,{cache:'no-store',credentials:'same-origin'});
  if(!response.ok)throw new Error(t('updateNetwork145')+' ('+response.status+')');
  const chunks=[];let total=0;
  if(response.body&&typeof response.body.getReader==='function'){
    const reader=response.body.getReader();
    for(;;){
      const part=await reader.read();
      if(part.done)break;
      if(part.value?.byteLength){
        chunks.push(part.value);total+=part.value.byteLength;
        update145.bytes+=part.value.byteLength;
      }
    }
  }else{
    const chunk=new Uint8Array(await response.arrayBuffer());
    chunks.push(chunk);total=chunk.byteLength;update145.bytes+=total;
  }
  if(!total)throw new Error(t('updateNetwork145'));
  const body=new Uint8Array(total);let offset=0;
  for(const chunk of chunks){body.set(chunk,offset);offset+=chunk.byteLength;}
  if(path==='./'||path==='./index.html'||path==='./v14.js'){
    const code=new TextDecoder().decode(body);
    const correct=path==='./v14.js'
      ?code.includes('Version '+latest+' · Created by MS')
      :code.includes('Version '+latest+'</title>');
    if(!correct)throw new Error(t('updateIncomplete145'));
  }
  const type=response.headers.get('Content-Type')||'application/octet-stream';
  await cache.put(canonical.href,new Response(body,{status:200,headers:{'Content-Type':type}}));
  update145.done++;
  if(state.view==='settings')render();
}
function workerVersion145(worker){
  if(!worker||typeof MessageChannel==='undefined')return Promise.resolve(null);
  return new Promise(resolve=>{
    const channel=new MessageChannel();let finished=false;
    const finish=value=>{
      if(finished)return;finished=true;clearTimeout(timer);
      channel.port1.close();channel.port2.close();resolve(value);
    };
    const timer=setTimeout(()=>finish(null),700);
    channel.port1.onmessage=event=>finish(event.data?.version||null);
    try{worker.postMessage({type:'SAUFSAFARI_GET_VERSION'},[channel.port2]);}
    catch(e){finish(null);}
  });
}
async function waitForWorker145(reg,version){
  const until=Date.now()+16000;
  while(Date.now()<until){
    const current=(await navigator.serviceWorker.getRegistration('./'))||reg;
    if(current?.active?.state==='activated'&&(await workerVersion145(current.active))===version)
      return true;
    await new Promise(resolve=>setTimeout(resolve,300));
  }
  return false;
}
async function runUpdate145(){
  if(busy145())return;
  setUpdate145('checking',{latest:'',done:0,total:0,bytes:0,error:''});
  try{
    if(!('serviceWorker'in navigator)||!('caches'in window))
      throw new Error(t('updateUnsupported145'));
    const check=scopedUrl145('./sw.js');
    check.searchParams.set('ss_check',String(Date.now()));
    const response=await fetch(check.href,{cache:'no-store',credentials:'same-origin'});
    if(!response.ok)throw new Error(t('updateNetwork145')+' ('+response.status+')');
    const source=await response.text();
    const remote=parseRemoteWorker145(source);
    if(compareVersions145(remote.version,LOCAL_VERSION_145)<=0){
      setUpdate145('current',{latest:remote.version});return;
    }
    const latest=remote.version;
    // SW-Skript wurde bereits real vom Server geladen; die weiteren Dateien
    // werden danach vollständig heruntergeladen und im neuen Offline-Cache gespeichert.
    const nonce=latest+'-'+Date.now();
    const cache=await caches.open('saufsafari-iphone-v'+latest);
    setUpdate145('downloading',{
      latest,total:remote.assets.length+1,done:1,
      bytes:new TextEncoder().encode(source).byteLength
    });
    for(const asset of remote.assets)
      await downloadFile145(asset,latest,cache,nonce);
    setUpdate145('activating');
    let reg=await navigator.serviceWorker.getRegistration('./');
    if(!reg)
      reg=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'});
    await reg.update();
    const activated=await waitForWorker145(reg,latest);
    setUpdate145(activated?'ready':'pending');
  }catch(error){
    console.error('SaufSafari update:',error);
    setUpdate145('error',{error:String(error?.message||error)});
  }
}
Object.assign(TR.de,{
  updateTitle145:'App-Update',updateVersion145:'Installierte Version',
  updateCheck145:'⬇️ Nach Updates suchen',updateBusy145:'Update läuft …',
  updateChecking145:'Suche nach neuer Version …',
  updateDownloading145:'Lade Version {version} herunter …',
  updateActivating145:'Dateien geladen. Update wird aktiviert …',
  updateCurrent145:'✅ Du hast bereits die neueste Version.',
  updateReady145:'✅ Version {version} ist bereit. Starte die App neu, um sie zu verwenden.',
  updatePending145:'Die Dateien sind geladen. Die Aktivierung konnte noch nicht bestätigt werden. Lade die App neu und prüfe die Version.',
  updateError145:'Update fehlgeschlagen: {error}',
  updateRestart145:'🔄 Jetzt neu starten',updateFiles145:'Dateien geladen',
  updateDownloaded145:'KB übertragen',
  updateNetwork145:'Download nicht möglich',updateUnsupported145:'Dieser Browser unterstützt keine App-Updates. Öffne SaufSafari in Safari.',
  updateBadRelease145:'Die Versionsinformationen sind ungültig.',
  updateIncomplete145:'Die neue Version ist noch nicht vollständig online. Versuche es später erneut.'
});
Object.assign(TR.en,{
  updateTitle145:'App update',updateVersion145:'Installed version',
  updateCheck145:'⬇️ Check for updates',updateBusy145:'Updating …',
  updateChecking145:'Checking for a newer version …',
  updateDownloading145:'Downloading version {version} …',
  updateActivating145:'Files downloaded. Activating update …',
  updateCurrent145:'✅ You already have the latest version.',
  updateReady145:'✅ Version {version} is ready. Restart the app to use it.',
  updatePending145:'Files are downloaded but activation could not be confirmed. Reload the app and check its version.',
  updateError145:'Update failed: {error}',
  updateRestart145:'🔄 Restart now',updateFiles145:'Files downloaded',
  updateDownloaded145:'KB transferred',
  updateNetwork145:'Download unavailable',updateUnsupported145:'This browser does not support in-app updates. Open SaufSafari in Safari.',
  updateBadRelease145:'The release information is invalid.',
  updateIncomplete145:'The new version is not yet fully online. Please try again later.'
});
function updateText145(){
  const p=update145.phase,v=update145.latest;
  if(p==='checking')return t('updateChecking145');
  if(p==='downloading')return t('updateDownloading145').replace('{version}',v);
  if(p==='activating')return t('updateActivating145');
  if(p==='ready')return t('updateReady145').replace('{version}',v);
  if(p==='pending')return t('updatePending145');
  if(p==='error')return t('updateError145').replace('{error}',update145.error);
  if(p==='current')return t('updateCurrent145');
  return '';
}
const settingsBeforeUpdate145=renderSettings;
renderSettings=function(){
  const p=update145.phase;
  const showProgress=['downloading','activating','ready','pending'].includes(p);
  const percent=update145.total?Math.round(update145.done/update145.total*100):0;
  const stats=update145.done+' / '+update145.total+' '+t('updateFiles145')+
    ' · '+(update145.bytes/1024).toLocaleString(state.lang==='en'?'en-GB':'de-AT',{maximumFractionDigits:0})+
    ' '+t('updateDownloaded145');
  const message=p==='idle'?'':'<p class="ss-update-status145" role="status" aria-live="polite">'+esc(updateText145())+'</p>';
  const bar=showProgress?
    '<div class="ss-update-track145" role="progressbar" aria-label="'+esc(t('updateTitle145'))+
      '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+percent+'">'+
      '<span style="width:'+percent+'%"></span></div>'+
      '<p class="ss-update-stats145">'+percent+'% · '+esc(stats)+'</p>':'';
  const action=p==='ready'||p==='pending'
    ?btn(t('updateRestart145'),'updateRestart145','primary')
    :btn(busy145()?t('updateBusy145'):t('updateCheck145'),'updateCheck145','secondary',busy145()?'disabled':'');
  const section='<section class="panel ss-update-panel145"><h3>⬇️ '+t('updateTitle145')+
    '</h3><p class="ss-update-current145">'+t('updateVersion145')+': '+LOCAL_VERSION_145+
    '</p>'+action+message+bar+'</section>';
  return settingsBeforeUpdate145().replace('<div class="notice">',section+'<div class="notice">');
};
const handleBeforeUpdate145=handle;
handle=function(action,el){
  if(action==='updateCheck145'){runUpdate145();return;}
  if(action==='updateRestart145'){save();location.reload();return;}
  return handleBeforeUpdate145(action,el);
};
const updateCss145=document.createElement('style');
updateCss145.textContent='.ss-update-panel145{margin-top:16px}.ss-update-panel145 h3{margin:0 0 8px}'+
  '.ss-update-current145,.ss-update-stats145{font-size:13px;opacity:.78;margin:4px 0 12px}'+
  '.ss-update-status145{margin:12px 0 4px;line-height:1.55}'+
  '.ss-update-track145{height:13px;width:100%;border-radius:999px;background:#d8cab1;overflow:hidden;margin-top:12px}'+
  '.ss-update-track145 span{display:block;height:100%;background:#428854;border-radius:999px;transition:width .15s ease}';
document.head.appendChild(updateCss145);

const css=document.createElement('style');css.textContent='.level-marker{display:inline-block;margin:0 auto 4px;padding:7px 12px;border-radius:30px;background:#efd1a4;color:#794518;font-size:12px;font-weight:900}.level-3{background:#ffb5a1;color:#8e2d1b}.level-2{background:#ffdc97}.level-1{background:#cce9b6;color:#335b25}.winner-select{width:52px;height:46px;font-size:22px}.modal-sheet .allocate-row strong{white-space:nowrap}.modal-sheet .allocate-list{max-height:52dvh;overflow:auto}';document.head.appendChild(css);
};
})();