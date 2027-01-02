---
slug: iot-indoor-air-quality-monitor-experiment
title: Experiment
description: "Experiment k lekci L105: týmy sestaví monitor CO2, VOC, teploty a vlhkosti, porovnají hodnoty na dashboardu v Node-RED a zapíší je do Tabulek Google."
title_meta: "Experiment (L105: monitor vnitřního klimatu)"
---
import Image from '@theme/IdealImage';

## Experiment 1: Monitor kvality vnitřního klimatu {#experiment-1---monitor-kvality-vnitřního-klimatu}

**Časová dotace**: 15 min.

### Popis experimentu

Ze stavebnice HARDWARIO TOWER si postavíme monitor kvality vnitřního klimatu. Bude měřit koncentraci oxidu uhličitého (CO2) a těkavých organických látek (VOC), teplotu a relativní vlhkost. S počítačem bude komunikovat bezdrátově přes Radio Dongle zasunutý do USB portu. Naměřená data zobrazíme v aplikaci TOWER Playground, přesněji na dashboardu prostředí Node-RED, které je v ní vestavěné.

V rámci experimentu pochopíme:

* že teplý vzduch stoupá a proč
* co je relativní vlhkost, rosný bod a TH index
* že běžná koncentrace CO2 venku je 400 ppm, tedy 0,04 %, že v nevětrané místnosti stoupá a že vyšší koncentrace snižuje naši výkonnost
* že CO2 je těžší než vzduch
* že VOC jsou těkavé organické látky, jejich koncentrace se měří v ppb a přijatelná koncentrace TVOC (celkových VOC) je 500 ppb (0,00005 %)

### Kroky experimentu


1. Postavení monitorovací jednotky
2. Připojení jednotky k aplikaci TOWER Playground
3. Nastavení funkcí monitoringu a zobrazení dat
4. Měření teploty, vlhkosti, CO2 a VOC

**Postavení monitorovací jednotky**

<div class="container">
  <div class="row">
    <Image img={require('./stem-clime-xl.avif')} alt="Sestavená monitorovací jednotka v černém držáku, LCD Module zobrazuje naměřenou teplotu a vlhkost"/>
  </div>
</div>

**Moduly v sestavě:**

* Core Module
* Battery Module
* CO2 Module
* LCD Module
* Barometer Tag
* Humidity Tag
* VOC-LP Tag

Postavte si jednotku podle [videonávodu](https://www.youtube.com/watch?v=jGxjl5v7kqE)

### Připojení jednotky k aplikaci TOWER Playground

Aplikace musí být nainstalovaná a Radio Dongle i Core Module potřebují svůj firmware. Obojí se dělá před lekcí, viz [Před lekcí](L105-introduction.md#before-the-lesson).

* Zasuňte **Radio Dongle** do USB portu počítače
* Otevřete TOWER Playground a počkejte, až bude v nabídce dole **Brána je online**
* Vložte do jednotky baterie, pokud v ní ještě nejsou. Displej se zapne
* Otevřete **Uzly** a klikněte na **Spárovat uzel**
* Držte pravé tlačítko na LCD Module, dokud se na displeji neotevře nabídka. Je v ní vybraná položka **Pair**: potvrďte ji tak, že pravé tlačítko podržíte ještě jednou. Displej ukáže **pairing** a po spárování **paired**.
* Pojmenujte jednotku a otevřete **Přehled**. Na její kartě uvidíte naměřené hodnoty, koncentraci CO2 asi za minutu po startu.

**Nastavení funkcí monitoringu a zobrazení dat**

* Otevřete **Flows**
* V nabídce editoru (vpravo nahoře) zvolte **Import**, vložte tento flow a potvrďte tlačítkem **Import**:

```json
[{"id":"air","type":"tab","label":"Kvalita vzduchu","disabled":false,"info":"","env":[]},{"id":"air-group","type":"ui-group","name":"Kvalita vzduchu","page":"tower-page","width":"6","height":"1","order":2,"showTitle":true,"className":"","visible":"true","disabled":"false","groupType":"default"},{"id":"air-co2","type":"mqtt in","z":"air","name":"","topic":"tower/nodes/+/state/co2","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":60,"wires":[["air-co2-gauge"]]},{"id":"air-co2-gauge","type":"ui-gauge","z":"air","name":"","group":"air-group","order":1,"value":"payload.value","valueType":"msg","width":"3","height":"3","gtype":"gauge-half","gstyle":"rounded","title":"CO₂","alwaysShowTitle":false,"floatingTitlePosition":"top-left","units":"ppm","icon":"","prefix":"","suffix":"","segments":[{"from":"0","color":"#0d74ce","text":"","textType":"value"}],"min":0,"max":3000,"sizeThickness":16,"sizeGap":4,"sizeKeyThickness":8,"styleRounded":true,"styleGlow":false,"className":"","x":490,"y":60,"wires":[[]]},{"id":"air-voc","type":"mqtt in","z":"air","name":"","topic":"tower/nodes/+/state/tvoc","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":120,"wires":[["air-voc-gauge"]]},{"id":"air-voc-gauge","type":"ui-gauge","z":"air","name":"","group":"air-group","order":2,"value":"payload.value","valueType":"msg","width":"3","height":"3","gtype":"gauge-half","gstyle":"rounded","title":"TVOC","alwaysShowTitle":false,"floatingTitlePosition":"top-left","units":"ppb","icon":"","prefix":"","suffix":"","segments":[{"from":"0","color":"#0d74ce","text":"","textType":"value"}],"min":0,"max":1000,"sizeThickness":16,"sizeGap":4,"sizeKeyThickness":8,"styleRounded":true,"styleGlow":false,"className":"","x":490,"y":120,"wires":[[]]},{"id":"air-t","type":"mqtt in","z":"air","name":"","topic":"tower/nodes/+/state/temperature/system","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":180,"wires":[["air-t-gauge"]]},{"id":"air-t-gauge","type":"ui-gauge","z":"air","name":"","group":"air-group","order":3,"value":"payload.value","valueType":"msg","width":"3","height":"3","gtype":"gauge-half","gstyle":"rounded","title":"Teplota","alwaysShowTitle":false,"floatingTitlePosition":"top-left","units":"°C","icon":"","prefix":"","suffix":"","segments":[{"from":"0","color":"#0d74ce","text":"","textType":"value"}],"min":0,"max":40,"sizeThickness":16,"sizeGap":4,"sizeKeyThickness":8,"styleRounded":true,"styleGlow":false,"className":"","x":490,"y":180,"wires":[[]]},{"id":"air-h","type":"mqtt in","z":"air","name":"","topic":"tower/nodes/+/state/humidity","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":240,"wires":[["air-h-gauge"]]},{"id":"air-h-gauge","type":"ui-gauge","z":"air","name":"","group":"air-group","order":4,"value":"payload.value","valueType":"msg","width":"3","height":"3","gtype":"gauge-half","gstyle":"rounded","title":"Vlhkost","alwaysShowTitle":false,"floatingTitlePosition":"top-left","units":"%","icon":"","prefix":"","suffix":"","segments":[{"from":"0","color":"#0d74ce","text":"","textType":"value"}],"min":0,"max":100,"sizeThickness":16,"sizeGap":4,"sizeKeyThickness":8,"styleRounded":true,"styleGlow":false,"className":"","x":490,"y":240,"wires":[[]]}]
```

* Změny potvrďte tlačítkem **Deploy**

<div class="container">
  <div class="row">
    <Image img={require('./air-quality-flow.webp')} alt="Flow Kvalita vzduchu v Node-RED: topicy CO₂, TVOC, teploty a vlhkosti, každý spojený s budíkem"/>
  </div>
</div>

* Nad editorem se přepněte na **Dashboard**. Uvidíte budíky s aktuálně naměřenou teplotou, vlhkostí, CO2 a VOC.

<div class="container">
  <div class="row">
    <Image img={require('./air-quality-dashboard.webp')} alt="Dashboard se čtyřmi budíky: CO₂ 912 ppm, TVOC 74 ppb, teplota 24,31 °C a vlhkost 45,2 %"/>
  </div>
</div>

*Pozn.:*
1. *Chcete-li vidět nové hodnoty dřív, dýchněte na jednotku.*
2. *Jednotka měří teplotu, vlhkost a VOC každou minutu a CO2 každých 5 minut.*
3. *Jednotka odesílá data nejpozději každých 15 minut.*
4. *Pokud se od posledního odeslání změní teplota alespoň o 0,5 °C, relativní vlhkost alespoň o 2 %, CO2 alespoň o 50 ppm nebo TVOC alespoň o 50 ppb, jednotka novou hodnotu odešle hned po změření.*
5. *Senzor VOC bere jako nulu nejčistší vzduch za poslední hodiny. Hodnota tedy říká, o kolik horší je vzduch teď.*

### Měření teploty, vlhkosti, CO2 a VOC

* Zasoutěžte si v týmech, kdo dechem vyhřeje senzor na nejvyšší teplotu<br />
*Otázka pro tým s nejnižší teplotou*<br />
**Proč teplý vzduch stoupá?**

* Porovnejte mezi týmy naměřenou vlhkost<br />
*Otázka pro všechny týmy*<br />
**Naměřená vlhkost je relativní. Vysvětlete pojmy relativní vlhkost a rosný bod.**

* Porovnejte mezi týmy naměřené koncentrace CO2 a VOC<br />
*Otázka pro všechny týmy*<br />
**Čím vysvětlíte rozdíly v naměřených hodnotách?**


## Experiment 2: Integrace monitoru kvality ovzduší s Tabulkami Google {#experiment-2---integrace-monitoru-kvality-ovzduší-s-tabulkami-google}

**Časová dotace**: 15 min.

### Popis experimentu

Na experiment 1 může navázat propojení s Tabulkami Google. Naměřená data z monitoru kvality vnitřního ovzduší se budou ukládat do tabulky, ze které pak vytvoříme přehledné grafy.

V rámci experimentu pochopíme:

* jak propojit Tabulky Google s aplikací TOWER Playground
* jak vytvořit přehledné grafy zobrazující závislost naměřených hodnot na rozvrhu hodin a počtu žáků ve třídě

### Kroky experimentu

* Založte si **účet Google**
* Vytvořte novou tabulku Google, např. přes [sheets.new](https://sheets.new)
* Přejmenujte aktuální list z **List1** na **Data**: na tento název budeme v kódu odkazovat
* Do prvního řádku můžete také napsat názvy sloupců. Data budou přicházet v tomto pořadí: **CO₂, Teplota, Vlhkost, TVOC**
* V nabídce **Rozšíření** vyberte **Apps Script**
* Vložte tento **skript** a uložte ho klávesami **Ctrl + S**

```javascript
function doPost(e) {
  var sheet;
  var rawData = e.parameter.val; // Data arrives in format "CO2;temp;hum;TVOC"
  sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Data");

  var cuttedData = rawData.split(";"); //This cuts arrived data into separated values
  sheet.appendRow([cuttedData[0], cuttedData[1], cuttedData[2], cuttedData[3], new Date()]); //Data arrives in this order: "CO2, Temperature, Humidity, TVOC"
}
```

* **Pojmenujte projekt** podle svého týmu
* Vpravo nahoře klikněte na tlačítko pro nasazení a vytvořte nové nasazení. Jako typ nasazení zvolte webovou aplikaci.
* Aplikaci nechte spouštět pod svým účtem a přístup k ní povolte komukoli, i bez přihlášení. Pak nasazení potvrďte.
* Udělte projektu přístup ke svému účtu Google. Pokud se zobrazí upozornění, že aplikace není ověřená, otevřete rozšířené možnosti, pokračujte na svůj projekt (označený jako nebezpečný) a přístup povolte.
* Zkopírujte si zobrazenou **URL adresu** webové aplikace (**Ctrl + C**), budete ji ještě potřebovat. Pak dialog zavřete.
* V aplikaci TOWER Playground otevřete **Flows** a importujte tento **flow**:

```json
[{"id":"sheets","type":"tab","label":"Tabulky Google","disabled":false,"info":"","env":[]},{"id":"sheets-0","type":"mqtt in","z":"sheets","name":"","topic":"tower/nodes/+/state/co2","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":60,"wires":[["sheets-keep"]]},{"id":"sheets-1","type":"mqtt in","z":"sheets","name":"","topic":"tower/nodes/+/state/temperature/system","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":120,"wires":[["sheets-keep"]]},{"id":"sheets-2","type":"mqtt in","z":"sheets","name":"","topic":"tower/nodes/+/state/humidity","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":180,"wires":[["sheets-keep"]]},{"id":"sheets-3","type":"mqtt in","z":"sheets","name":"","topic":"tower/nodes/+/state/tvoc","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":240,"wires":[["sheets-keep"]]},{"id":"sheets-keep","type":"function","z":"sheets","name":"poslední hodnoty","func":"// Drží poslední hodnotu každé veličiny.\nflow.set(msg.topic.split(\"/state/\")[1], msg.payload.value);\nreturn msg;","outputs":1,"timeout":0,"noerr":0,"initialize":"","finalize":"","libs":[],"x":470,"y":150,"wires":[["sheets-wait"]]},{"id":"sheets-wait","type":"trigger","z":"sheets","name":"2 s nic nového","op1":"","op2":"","op1type":"nul","op2type":"payl","duration":"2","extend":true,"overrideDelay":false,"units":"s","reset":"","bytopic":"all","topic":"topic","outputs":1,"x":660,"y":150,"wires":[["sheets-row"]]},{"id":"sheets-row","type":"function","z":"sheets","name":"Data Parser","func":"// Jeden řádek tabulky: CO2;teplota;vlhkost;TVOC. -1: zatím nezměřeno.\nconst last = (name) => flow.get(name) ?? -1;\nmsg.payload = {\n    val: [last(\"co2\"), last(\"temperature/system\"), last(\"humidity\"), last(\"tvoc\")].join(\";\"),\n};\nmsg.headers = { \"content-type\": \"application/x-www-form-urlencoded\" };\nreturn msg;","outputs":1,"timeout":0,"noerr":0,"initialize":"","finalize":"","libs":[],"x":850,"y":150,"wires":[["sheets-send"]]},{"id":"sheets-send","type":"http request","z":"sheets","name":"","method":"POST","ret":"txt","paytoqs":"ignore","url":"","tls":"","persist":false,"proxy":"","insecureHTTPParser":false,"authType":"","senderr":false,"headers":[],"x":1020,"y":150,"wires":[[]]}]
```

<div class="container">
  <div class="row">
    <Image img={require('./google-sheets-flow.webp')} alt="Importovaný flow v Node-RED: čtyři topicy senzorů vedou do bloku poslední hodnoty a dál do Data Parser, který je odešle přes http request"/>
  </div>
</div>


* Ve flow dvakrát klikněte na blok **http request**, do pole **URL** vložte adresu své webové aplikace a klikněte na **Done**
* Blok **poslední hodnoty** si drží poslední hodnotu každé veličiny. Dvě sekundy po poslední zprávě z nich **Data Parser** sestaví jeden řádek tabulky.

<div class="container">
  <div class="row">
    <Image img={require('./google-sheets-url.webp')} alt="Nastavení bloku http request s metodou POST a adresou Google skriptu v poli URL"/>
  </div>
</div>


* Změny potvrďte tlačítkem **Deploy**
* Otevřete svou **tabulku Google**: do jednotlivých sloupců by se měly zapisovat naměřené hodnoty.
* Pokud v některém sloupci vidíte hodnotu **-1**, znamená to, že daný senzor ještě neodeslal žádná data.
* Na konci měření doplňte do tabulky **rozvrh hodin a počet žáků** a výsledky pak představte ostatním.
