---
slug: iot-push-button-experiment
title: Experiment
description: "Experiment k lekci L103: studenti spárují IoT tlačítko s Radio Dongle a na dashboardu v Node-RED zobrazí počet stisků a teplotu tlačítka."
title_meta: "Experiment (L103: IoT tlačítko)"
---
import Image from '@theme/IdealImage';

**Časová dotace**: 10 min. 

## Posíláme stisky IoT tlačítka

### Popis experimentu

Ze stavebnice HARDWARIO si postavíme IoT tlačítko. Tlačítko bude odesílat informaci o každém stisku a my s ní budeme dál pracovat. 

Tlačítko bude komunikovat bezdrátově s Radio Dongle zasunutým do USB portu počítače. Stisky nejdřív uvidíme v aplikaci TOWER Playground a pak jejich počet zobrazíme na vlastním dashboardu. Ten vytvoříme v Node-RED, prostředí pro vizuální programování, které je v aplikaci vestavěné.

### Kroky experimentu

1. Postavení tlačítka
2. Připojení tlačítka k aplikaci TOWER Playground
3. Zobrazení počtu stisků a teploty tlačítka na vlastním dashboardu

### Postavení tlačítka

#### Moduly v sestavě:

* Core Module
* Mini Battery Module
* Push Button Module

<div class="container">
  <div class="row">
    <Image img={require('./push-button-canvas.webp')} alt="Díly IoT tlačítka: Core Module, Mini Battery Module s bateriemi, Push Button Module a tištěná krabička"/>
  </div>
</div>

Postavte si jednotku podle [videonávodu](https://www.youtube.com/watch?v=OCPPKXzCBg0)

### Připojení tlačítka k aplikaci TOWER Playground

Aplikace musí být nainstalovaná a Radio Dongle i Core Module potřebují svůj firmware. Obojí se dělá před lekcí, viz [Před lekcí](L103-introduction.md#before-the-lesson).

* Zasuňte **Radio Dongle** do USB portu počítače
* Otevřete TOWER Playground a počkejte, až bude v nabídce dole **Brána je online**
* Vložte do tlačítka baterie
* Otevřete **Uzly** a klikněte na **Spárovat uzel**
* Držte tlačítko **5 sekund**, dokud LED nezačne rychle blikat, a pak ho pusťte. Když LED 2 sekundy svítí, je tlačítko spárované.
* Pojmenujte tlačítko a otevřete **Přehled**. Stiskněte tlačítko: na jeho kartě uvidíte stisk a teplotu.

### Zobrazení počtu stisků a teploty tlačítka

* Otevřete **Flows**
* V nabídce editoru (vpravo nahoře) zvolte **Import**, vložte tento flow a potvrďte tlačítkem **Import**:

```json
[{"id":"iot-button","type":"tab","label":"IoT tlačítko","disabled":false,"info":"","env":[]},{"id":"iot-button-group","type":"ui-group","name":"IoT tlačítko","page":"tower-page","width":"6","height":"1","order":2,"showTitle":true,"className":"","visible":"true","disabled":"false","groupType":"default"},{"id":"iot-button-event","type":"mqtt in","z":"iot-button","name":"","topic":"tower/nodes/+/event/button","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":80,"wires":[["iot-button-presses"]]},{"id":"iot-button-presses","type":"ui-text","z":"iot-button","group":"iot-button-group","order":1,"width":"6","height":"1","name":"","label":"Počet stisků","value":"payload.count","valueType":"msg","format":"{{msg.payload}}","layout":"row-spread","style":false,"font":"","fontSize":16,"color":"#717171","wrapText":false,"className":"","x":490,"y":80,"wires":[]},{"id":"iot-button-state","type":"mqtt in","z":"iot-button","name":"","topic":"tower/nodes/+/state/temperature/system","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":160,"wires":[["iot-button-temperature"]]},{"id":"iot-button-temperature","type":"ui-text","z":"iot-button","group":"iot-button-group","order":2,"width":"6","height":"1","name":"","label":"Teplota (°C)","value":"payload.value","valueType":"msg","format":"{{msg.payload}}","layout":"row-spread","style":false,"font":"","fontSize":16,"color":"#717171","wrapText":false,"className":"","x":490,"y":160,"wires":[]}]
```

* Změny potvrďte tlačítkem **Deploy**

<div class="container">
  <div class="row">
    <Image img={require('./iot-button-flow.webp')} alt="Flow IoT tlačítko v Node-RED: dva fialové bloky s topicy tlačítka a jeho teploty, každý spojený s modrým blokem dashboardu"/>
  </div>
</div>

* Nad editorem se přepněte na **Dashboard**. Několikrát stiskněte tlačítko a sledujte počet.

<div class="container">
  <div class="row">
    <Image img={require('./iot-button-dashboard.webp')} alt="Dashboard s počtem stisků, 8, a teplotou tlačítka, 24,06 °C"/>
  </div>
</div>

### Jak flow funguje

* Fialový blok (**mqtt in**) přijímá zprávy z tlačítka. Které to jsou, říká topic, který je na něm napsaný: u stisku končí `event/button`, u teploty `state/temperature/system`. Samotné zprávy uvidíte v aplikaci na stránce **Zprávy**.
* Modrý blok (**text**) ukazuje na dashboardu jednu hodnotu ze zprávy: `count` je počet stisků od vložení baterií, `value` je teplota.

*Pozn.:*  
*1. Stisk odešle tlačítko okamžitě.*  
*2. Teplotu měří každou minutu a odešle ji, když se změní alespoň o 0,5 °C, jinak každých 15 minut.*  
*3. Chcete-li vidět novou teplotu dřív, podržte tlačítko v ruce nebo na něj dýchněte.*  
