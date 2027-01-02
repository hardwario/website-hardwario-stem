---
slug: iot-soil-monitor-experiment
title: Experiment
description: "Experiment k lekci L109: studenti připojí kapacitní půdní senzor k Sadě Sensor, zobrazí vlhkost a teplotu půdy a překročení limitů signalizují LED páskem."
title_meta: "Experiment (L109: IoT monitor půdy)"
---
import Image from '@theme/IdealImage';

**Časová dotace**: 10 min.

## Popis experimentu 

Ze sady **Sensor** stavebnice HARDWARIO TOWER sestavíme senzor vlhkosti a teploty půdy. Naměřená data zobrazíme v grafu v prostředí **Node-RED**. Připojený **LED pásek** zároveň barevně signalizuje, když naměřené hodnoty překročí nastavené limity.

V rámci experimentu pochopíme:

* jak měřit vlhkost půdy kapacitním senzorem
* jak se mění vlhkost různých typů půdy

<div class="container">
  <div class="row">
    <Image img={require('./stem-soil-sensor.avif')} loading="eager" alt="Senzor půdní vlhkosti se stupnicí hloubky zapíchnutý v květináči s kvetoucí rostlinou"/>
  </div>
</div>

## Kroky experimentu

1.	Sestavení sady Sensor (Core Module, Mini Battery Module, Sensor Module)
2.	Připojení půdního senzoru k sadě Sensor
3.	Spárování sady Sensor s Radio Dongle
4.	Zobrazení dat o teplotě a vlhkosti v grafu
5.	Signalizace překročení limitů pomocí LED pásku
6.	Extra: spínání relé

### Sestavení sady Sensor

<div class="container">
  <div class="row">
    <Image img={require('./stem-sensor-set-canvas.avif')} alt="Díly sady Sensor: Mini Battery Module, Sensor Module, Core Module, kryt, baterie, O-kroužky a oranžová krabička"/>
  </div>
</div>

### Připojení půdního senzoru k sadě Sensor

<div class="container">
  <div class="row">
    <Image img={require('./stem-sensor-set-schema.avif')} alt="Sonda senzoru Soil Sensor se stupnicí hloubky a stočeným kabelem zakončeným třemi značenými vodiči"/>
  </div>
</div>

### Spárování sady Sensor s Radio Dongle

Aplikace musí být nainstalovaná a Radio Dongle i oba moduly Core Module potřebují svůj firmware. Obojí se dělá před lekcí, viz [Před lekcí](L109-introduction.md#before-the-lesson).

* Zasuňte **Radio Dongle** do USB portu počítače
* Otevřete TOWER Playground a počkejte, až bude v nabídce dole **Brána je online**
* Vložte do sady Sensor baterie
* Otevřete **Uzly** a klikněte na **Spárovat uzel**
* Držte tlačítko na Core Module **5 sekund**, dokud LED nezačne rychle blikat, a pak ho pusťte. Když LED 2 sekundy svítí, je sada spárovaná. Pojmenujte ji a otevřete **Přehled**: na její kartě uvidíte vlhkost a teplotu půdy

### Zobrazení dat o teplotě a vlhkosti v grafu

V aplikaci TOWER Playground otevřete **Flows**.

V nabídce editoru (vpravo nahoře) zvolte **Import**, vložte tento **flow pro půdní senzor** a potvrďte tlačítkem **Import**:

```json
[{"id":"soil","type":"tab","label":"Monitor půdy","disabled":false,"info":"","env":[]},{"id":"soil-group","type":"ui-group","name":"Monitor půdy","page":"tower-page","width":"6","height":"1","order":2,"showTitle":true,"className":"","visible":"true","disabled":"false","groupType":"default"},{"id":"soil-moisture","type":"mqtt in","z":"soil","name":"","topic":"tower/nodes/+/state/moisture","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":80,"wires":[["soil-moisture-gauge","soil-limits"]]},{"id":"soil-moisture-gauge","type":"ui-gauge","z":"soil","name":"","group":"soil-group","order":1,"value":"payload.value","valueType":"msg","width":"3","height":"3","gtype":"gauge-half","gstyle":"rounded","title":"Vlhkost půdy","alwaysShowTitle":false,"floatingTitlePosition":"top-left","units":"%","icon":"","prefix":"","suffix":"","segments":[{"from":"0","color":"#0d74ce","text":"","textType":"value"}],"min":0,"max":100,"sizeThickness":16,"sizeGap":4,"sizeKeyThickness":8,"styleRounded":true,"styleGlow":false,"className":"","x":440,"y":60,"wires":[[]]},{"id":"soil-temperature","type":"mqtt in","z":"soil","name":"","topic":"tower/nodes/+/state/temperature/soil","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":340,"wires":[["soil-temperature-gauge"]]},{"id":"soil-temperature-gauge","type":"ui-gauge","z":"soil","name":"","group":"soil-group","order":2,"value":"payload.value","valueType":"msg","width":"3","height":"3","gtype":"gauge-half","gstyle":"rounded","title":"Teplota půdy","alwaysShowTitle":false,"floatingTitlePosition":"top-left","units":"°C","icon":"","prefix":"","suffix":"","segments":[{"from":"-20","color":"#d97706","text":"","textType":"value"}],"min":-20,"max":70,"sizeThickness":16,"sizeGap":4,"sizeKeyThickness":8,"styleRounded":true,"styleGlow":false,"className":"","x":490,"y":340,"wires":[[]]},{"id":"soil-limits","type":"switch","z":"soil","name":"limity vlhkosti","property":"payload.value","propertyType":"msg","rules":[{"t":"lt","v":"30","vt":"num"},{"t":"gt","v":"70","vt":"num"},{"t":"else"}],"checkall":"false","repair":false,"outputs":3,"x":340,"y":180,"wires":[["soil-red","soil-on"],["soil-blue","soil-off"],["soil-green","soil-off"]]},{"id":"soil-red","type":"change","z":"soil","name":"červená","rules":[{"t":"set","p":"payload","pt":"msg","to":"#ff0000","tot":"str"}],"action":"","property":"","from":"","to":"","reg":false,"x":520,"y":120,"wires":[["soil-strips"]]},{"id":"soil-blue","type":"change","z":"soil","name":"modrá","rules":[{"t":"set","p":"payload","pt":"msg","to":"#0000ff","tot":"str"}],"action":"","property":"","from":"","to":"","reg":false,"x":520,"y":160,"wires":[["soil-strips"]]},{"id":"soil-green","type":"change","z":"soil","name":"zelená","rules":[{"t":"set","p":"payload","pt":"msg","to":"#00ff00","tot":"str"}],"action":"","property":"","from":"","to":"","reg":false,"x":520,"y":200,"wires":[["soil-strips"]]},{"id":"soil-on","type":"change","z":"soil","name":"relé zapnout","rules":[{"t":"set","p":"payload","pt":"msg","to":"true","tot":"bool"}],"action":"","property":"","from":"","to":"","reg":false,"x":520,"y":240,"wires":[["soil-relays"]]},{"id":"soil-off","type":"change","z":"soil","name":"relé vypnout","rules":[{"t":"set","p":"payload","pt":"msg","to":"false","tot":"bool"}],"action":"","property":"","from":"","to":"","reg":false,"x":520,"y":280,"wires":[["soil-relays"]]},{"id":"soil-strips","type":"function","z":"soil","name":"každý pásek","func":"// msg.payload je barva: rozsvítí se v ní každý LED pásek.\nconst known = flow.get(\"known\") || {};\nconst set = (addr, what, value) => ({ topic: `tower/nodes/${addr}/set/${what}`, payload: { value } });\nreturn [Object.keys(known).flatMap((addr) => [\n    set(addr, \"strip-effect\", \"solid\"),\n    set(addr, \"strip-color\", msg.payload),\n    set(addr, \"strip\", true),\n])];","outputs":1,"timeout":0,"noerr":0,"initialize":"","finalize":"","libs":[],"x":700,"y":160,"wires":[["soil-set"]]},{"id":"soil-relays","type":"function","z":"soil","name":"každé relé","func":"// msg.payload je true (zapnout), nebo false (vypnout): přepne se každé relé.\nconst known = flow.get(\"known\") || {};\nreturn [Object.keys(known).map((addr) => ({\n    topic: `tower/nodes/${addr}/set/power-relay`,\n    payload: { value: msg.payload },\n}))];","outputs":1,"timeout":0,"noerr":0,"initialize":"","finalize":"","libs":[],"x":700,"y":260,"wires":[["soil-set"]]},{"id":"soil-set","type":"mqtt out","z":"soil","name":"nastavit","topic":"","qos":"1","retain":"false","respTopic":"","contentType":"","userProps":"","correl":"","expiry":"","broker":"tower-broker","x":860,"y":210,"wires":[]},{"id":"soil-known","type":"mqtt in","z":"soil","name":"","topic":"tower/nodes/+/state/strip","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":420,"wires":[["soil-remember"]]},{"id":"soil-remember","type":"function","z":"soil","name":"zapamatovat uzly","func":"// Prázdná zpráva říká, že byl uzel odebrán.\nconst known = flow.get(\"known\") || {};\nconst addr = msg.topic.split(\"/\").slice(-3)[0];\nif (typeof msg.payload.value === \"boolean\") known[addr] = true;\nelse delete known[addr];\nflow.set(\"known\", known);","outputs":0,"timeout":0,"noerr":0,"initialize":"","finalize":"","libs":[],"x":440,"y":420,"wires":[]}]
```

Klikněte na **Deploy**.

Nad editorem se přepněte na **Dashboard**. Uvidíte budíky s teplotou a vlhkostí půdy.

<div class="container">
  <div class="row">
    <Image img={require('./soil-dashboard.webp')} alt="Dashboard s budíky vlhkosti půdy, 48,5 %, a teploty půdy, 21,56 °C"/>
  </div>
</div>

Vložte půdní senzor do sklenice s vodou a sledujte, jak se mění vlhkost a teplota.

*Pozn.:*  
*1. Sada měří každou minutu. Vlhkost odešle, když se změní alespoň o 2 %, teplotu, když se změní alespoň o 0,5 °C, jinak každých 15 minut.*  
*2. 0 % je údaj v suché půdě a 100 % v mokré. Každý senzor ukazuje trochu jinak: na stránce sady můžete na záložce **Nastavení** zadat, co ukazuje ten váš (**Údaj v suché půdě**, **Údaj v mokré půdě**).*

### Signalizace překročení limitů pomocí LED pásku

K sadě **Control** připojte **LED pásek** a její adaptér zapojte do zásuvky. V aplikaci TOWER Playground otevřete **Uzly**, klikněte na **Spárovat uzel** a držte tlačítko na Core Module této sady **5 sekund**, stejně jako u sady Sensor.

LED pásek mění barvu podle vlhkosti půdy: červeně svítí, když je půda suchá (pod 30 %), zeleně, když je vlhkost v pořádku, a modře, když je půda moc mokrá (nad 70 %).

Ve **Flows** můžete měnit limity vlhkosti (blok **limity vlhkosti**) a barvy LED pásku (bloky **červená**, **zelená** a **modrá**).

<div class="container">
  <div class="row">
    <Image img={require('./soil-flow.webp')} alt="Flow Monitor půdy v Node-RED: vlhkost vede do budíku a do bloku limity vlhkosti, který řídí barvy LED pásku a relé"/>
  </div>
</div>

### Extra: spínání relé

Importovaný flow ovládá i relé na modulu Power Module: relé je sepnuté, dokud je půda suchá. V bloku **limity vlhkosti** můžete změnit hodnotu, při které relé sepne. Relé tak může například automaticky zapnout zavlažování, když je vlhkost půdy nízká.
